
const CACHE_NAME = 'rukem-cache-v1';

self.addEventListener('install', function(event) {
  self.skipWaiting();
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    self.clients.claim()
  );
});

self.addEventListener('fetch', function(event) {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Hanya menangani halaman utama aplikasi.
  if (event.request.mode === 'navigate' && url.origin === self.location.origin) {
    event.respondWith(
      fetch(event.request)
        .then(function(response) {
          if (response.ok) {
            const salinan = response.clone();
            caches.open(CACHE_NAME).then(function(cache) {
              cache.put('/', salinan);
            });
          }
          return response;
        })
        .catch(async function() {
          const halamanTersimpan = await caches.match('/');
          if (halamanTersimpan) return halamanTersimpan;
          return Response.error();
        })
    );
  }
});
