const CACHE_NAME = 'igp-repo';
const ASSETS = [
  './',
  './index.html',
  './irrigator-est-logo-512.ico',
  './irrigator-est-logo-128.ico',
  './irrigator-web-logo.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
