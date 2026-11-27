/* La Herencia: service worker mínimo. No guarda nada: siempre muestra la versión más reciente. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:sans-serif;background:#5D6E48;color:#EFDFAB;text-align:center;padding:40vh 24px 0">Sin conexión a internet. Revisa tu señal e intenta de nuevo.</body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
