const CACHE_NAME = 'tienda-pwa-v1';
const urlsToCache = [
  '/',
  '/index.html',
  // Agrega aquí rutas a tus archivos CSS, JS y otros activos importantes.
  // En un proyecto React moderno, la herramienta de construcción (como Webpack) 
  // generalmente genera esta lista por ti.
];

self.addEventListener('install', event => {
  // Realiza la instalación de archivos
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache abierta');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  // Intercepta peticiones para servir desde la caché
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Devuelve el recurso desde la caché si lo encuentra
        if (response) {
          return response;
        }
        // Si no está en caché, va a la red
        return fetch(event.request);
      })
  );
});