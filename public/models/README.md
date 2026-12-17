# Portrait segmentation model

`selfie-segmenter-256-v1.tflite` is the pinned float16 version of Google's MediaPipe Selfie Segmenter model (~249 KB).

Source: https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite

Model documentation: https://ai.google.dev/edge/mediapipe/solutions/vision/image_segmenter#selfie_segmenter_model

The runtime is `@mediapipe/tasks-vision` 0.10.32 (Apache-2.0), installed through npm and copied into `public/vendor` by `scripts/prepare-portrait-assets.mjs` before development and builds. The worker and model are requested only after the visitor selects background removal. Images are processed on the visitor's device.

This is portrait segmentation, not a professional matting service. Fine hair, transparent items, occlusion and busy backgrounds may leave imperfect edges. The interface preserves the original and offers undo; it does not certify exam acceptance.
