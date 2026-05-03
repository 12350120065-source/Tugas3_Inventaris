// Basic Service Worker for PWA caching
const CACHE_NAME = 'inventaris-pwa-v1';
const urlsToCache = [
  '/',
  '/login',
  '/manifest.json',
  '/next.svg',
  '/favicon.ico'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => response || fetch(event.request))
  );
});
