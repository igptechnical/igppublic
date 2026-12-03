const CACHE_NAME = 'igp-repo';
const ASSETS = [
  '/igppublic/',
  '/igppublic/index.html',
  '/igppublic/irrigator_web_logo.png',
  '/igppublic/irrigator_est_logo_144px.ico',
  '/igppublic/irrigator_est_logo_128px.ico',
  '/igppublic/irrigator_est_logo_512px.ico',
  '/igppublic/irrigator_est_logo.png'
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
