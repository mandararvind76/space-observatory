const CACHE_NAME = 'pso-v2.0.0';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/logo.jpg',
  './src/styles/app.css',
  './src/outreach/astroCompanion.js',
  './src/outreach/guidedTour.js',
  './src/outreach/helpView.js',
  './src/services/autoCatalogPipeline.js'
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
  const url = new URL(event.request.url);

  // Never cache live external astronomy TAP API calls
  if (
    url.hostname.includes('simbad.cds.unistra.fr') ||
    url.hostname.includes('exoplanetarchive.ipac.caltech.edu')
  ) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
