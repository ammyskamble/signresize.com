/* Runs on demand in a classic worker so inference never blocks the studio. */
const MODEL_PATH = '/models/selfie-segmenter-256-v1.tflite';
const WASM_PATH = '/vendor/mediapipe-0.10.32/wasm';
const CACHE_KEY = 'signresize-portrait-v1';

let runtimeLoaded = false;
let filesPromise = null;
let modelBuffer = null;

async function loadModelBytes() {
  if (modelBuffer) return modelBuffer;
  if (typeof fetch !== 'function') return null;
  try {
    let response = null;
    if (typeof caches !== 'undefined') {
      const cache = await caches.open(CACHE_KEY).catch(() => null);
      if (cache) {
        response = await cache.match(MODEL_PATH);
        if (!response) {
          const fetched = await fetch(MODEL_PATH);
          if (fetched.ok) {
            await cache.put(MODEL_PATH, fetched.clone()).catch(() => {});
            response = fetched;
          }
        }
      }
    }
    if (!response) {
      response = await fetch(MODEL_PATH);
    }
    if (!response || !response.ok) return null;
    modelBuffer = new Uint8Array(await response.arrayBuffer());
    return modelBuffer;
  } catch {
    return null;
  }
}

async function getVisionFiles() {
  if (!runtimeLoaded) {
    importScripts('/vendor/mediapipe-0.10.32/vision_bundle.js');
    runtimeLoaded = true;
  }
  if (!filesPromise) {
    filesPromise = vision.FilesetResolver.forVisionTasks(WASM_PATH).catch((err) => {
      filesPromise = null;
      throw err;
    });
  }
  return filesPromise;
}

self.onmessage = async ({ data: { image, background: fill = '#ffffff', edge = 0 } }) => {
  let segmenter;
  try {
    if (image.width * image.height > 20_000_000) throw new Error('Use an image below 20 megapixels.');
    self.postMessage({ status: 'Loading AI portrait engine…' });
    const [files, modelBytes] = await Promise.all([getVisionFiles(), loadModelBytes()]);
    const baseOptions = modelBytes
      ? { modelAssetBuffer: modelBytes.slice(), delegate: 'CPU' }
      : { modelAssetPath: MODEL_PATH, delegate: 'CPU' };
    segmenter = await vision.ImageSegmenter.createFromOptions(files, {
      baseOptions,
      runningMode: 'IMAGE', outputCategoryMask: false, outputConfidenceMasks: true,
    });
    self.postMessage({ status: 'Separating the portrait and refining its edges…' });
    const result = segmenter.segment(image);
    try {
      const maskData = result.confidenceMasks?.[0];
      if (!maskData) throw new Error('No portrait mask returned. Please try a clearer photo.');
      const labels = typeof segmenter.getLabels === 'function' ? segmenter.getLabels() : [];
      const firstLabel = String(labels?.[0] || '').toLowerCase();
      const isForegroundMask = firstLabel === 'selfie' || firstLabel === 'person' || firstLabel === 'foreground';
      const confidence = maskData.getAsFloat32Array();
      const mask = new OffscreenCanvas(maskData.width, maskData.height);
      const maskContext = mask.getContext('2d');
      const pixels = maskContext.createImageData(mask.width, mask.height);
      let foreground = 0;
      const shift = Math.max(-.15, Math.min(.15, Number(edge) / 100));
      for (let i = 0; i < confidence.length; i++) {
        const probability = isForegroundMask ? confidence[i] : 1 - confidence[i];
        if (probability > .5) foreground++;
        // Keep uncertain boundary pixels soft instead of cutting hard edges.
        const t = Math.max(0, Math.min(1, (probability - .1 - shift) / .8));
        pixels.data[i * 4 + 3] = Math.round(255 * t * t * (3 - 2 * t));
      }
      if (foreground / confidence.length < .015 || foreground / confidence.length > .98) {
        throw new Error('Could not confidently separate a person. Try a clearer head-and-shoulders photo.');
      }
      maskContext.putImageData(pixels, 0, 0);
      const canvas = new OffscreenCanvas(image.width, image.height);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(image, 0, 0);
      ctx.globalCompositeOperation = 'destination-in';
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(mask, 0, 0, canvas.width, canvas.height);
      if (fill !== 'transparent') {
        ctx.globalCompositeOperation = 'destination-over';
        ctx.fillStyle = /^#[0-9a-f]{6}$/i.test(fill) ? fill : '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      self.postMessage({ blob: await canvas.convertToBlob({ type: 'image/png' }) });
    } finally { result.close(); }
  } catch (error) {
    self.postMessage({ error: error instanceof Error ? error.message : 'Background removal failed. Please retry.' });
  } finally { image.close(); segmenter?.close(); }
};
