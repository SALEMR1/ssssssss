const CACHE_NAME = 'salemrizk-v3';

// Pages and assets to pre-cache on install
const PRECACHE_URLS = [
  '/',
  '/offline',
  '/logo.png',
  '/favicon.ico',
  '/icon-192.png',
];

// ── Install: pre-cache critical assets ──────────────────────────────────────
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  // Activate immediately — don't wait for old SW to become idle
  self.skipWaiting();
});

// ── Activate: delete old caches ──────────────────────────────────────────────
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// ── Fetch: network-first for navigation, cache-first for assets ──────────────
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Only handle same-origin requests
  if (url.origin !== self.location.origin) return;

  // Never intercept Next.js internals, HMR, or the worker itself
  if (
    url.pathname.startsWith('/_next/') ||
    url.pathname.startsWith('/__next') ||
    url.pathname === '/sw.js'
  ) {
    return;
  }

  // Navigation requests (HTML pages) — network first, fall back to cache/offline.
  // Do not cache HTML documents: replaying them makes the browser report
  // transferSize 0, which breaks Next.js and can force a reload loop.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() =>
        caches.match(request).then(
          (cached) => cached || caches.match('/offline')
        )
      )
    );
    return;
  }

  // Static assets — cache first, then network
  if (
    request.destination === 'image' ||
    request.destination === 'script' ||
    request.destination === 'style' ||
    request.destination === 'font'
  ) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
            return response;
          })
      )
    );
  }
});
