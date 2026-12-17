// Service Worker for SignResize.in (Offline Capability & Cache Management)
const CACHE_NAME = 'signresize-v5';
const CORE_ASSETS = [
  '/favicon-96x96.png',
  '/favicon.svg',
  '/favicon.ico',
  '/apple-touch-icon.png',
  '/site.webmanifest',
  '/web-app-manifest-192x192.png',
  '/web-app-manifest-512x512.png'
];

// Install: Cache core static assets (icons/manifest only - never cache root HTML on install)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Activate: Clean up all stale caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch strategy:
// 1. Navigation / HTML pages: Always Network-First to guarantee fresh chunk references
// 2. Static Assets (fonts, images, js, css): Cache-first with network fallback
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // A worker installed during a previous visit must not cache Vite's mutable
  // development modules. Production bundles use hashed /_astro/ URLs.
  if (url.origin === self.location.origin && /^\/(?:@vite|@id|@fs|src|node_modules)\//.test(url.pathname)) {
    return;
  }

  // Skip non-GET requests or external analytics
  if (request.method !== 'GET' || url.hostname.includes('google') || url.hostname.includes('analytics')) {
    return;
  }

  // HTML / Navigation: Network First
  if (request.mode === 'navigate' || request.destination === 'document') {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // Offline fallback
          return caches.match(request);
        })
    );
    return;
  }

  // Static Assets (fonts, images, js, css) and versioned portrait AI runtime/models
  if (
    request.destination === 'style' ||
    request.destination === 'script' ||
    request.destination === 'image' ||
    request.destination === 'font' ||
    (url.origin === self.location.origin && /^\/(?:vendor|models)\//.test(url.pathname))
  ) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(request).then((networkResponse) => {
          // Only cache successful 200 responses
          if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
            return networkResponse;
          }
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseToCache);
          });
          return networkResponse;
        }).catch(() => {
          return caches.match(request);
        });
      })
    );
    return;
  }
});
