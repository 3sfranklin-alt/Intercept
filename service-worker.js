
const CACHE_NAME = 'interceptacao-pwa-v1';

const urlsToCache = [
  './',
  './index.html',
  './bootstrap.min.css',
  './bootstrap.min.js',
  './jquery.min.js',
  './scripts.js',
  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
