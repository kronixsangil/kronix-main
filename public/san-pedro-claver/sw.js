/* ==========================================================================
   Service Worker — Demo PWA Centro de Bienestar del Anciano San Pedro Claver
   Cache local de activos básicos para experiencia offline de demostración.
   ========================================================================== */

const CACHE_NAME = 'spc-sangil-demo-v1.3.0';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './src/styles/main.css',
  './src/config/centro.config.js',
  './src/data/contenido.data.js',
  './src/scripts/app.js',
  './assets/icons/logo-san-pedro-claver.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/images/hero-portada-desktop.png',
  './assets/images/hero-portada-mobile.png',
  './assets/images/historia-arquitectura.jpg',
  './assets/images/espacio-jardin-patio.jpg',
  './assets/images/espacio-zonas-verdes.jpg',
  './assets/images/espacio-patio-descanso.jpg',
  './assets/images/espacio-corredor-ladrillo.jpg',
  './assets/images/espacio-areas-comunes.jpg',
  './assets/images/espacio-bienestar-interior.jpg',
  './assets/images/espacio-salon-encuentro.jpg',
  './assets/images/espacio-fachada-entorno.jpg',
  './assets/images/espacio-galeria-interior.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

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

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});

