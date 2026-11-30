/* La Herencia: service worker mínimo. No guarda nada: siempre muestra la versión más reciente. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:sans-serif;background:#5D6E48;color:#EFDFAB;text-align:center;padding:40vh 24px 0">Sin conexión a internet. Revisa tu señal e intenta de nuevo.</body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});

/* Avisos en el celular (Firebase Cloud Messaging): el servidor manda titulo, cuerpo y url */
self.addEventListener('push', function (e) {
  var d = {};
  try { var j = e.data ? e.data.json() : {}; d = j.data || (j.notification ? { titulo: j.notification.title, cuerpo: j.notification.body } : j); } catch (x) { d = { cuerpo: e.data ? e.data.text() : '' }; }
  var titulo = d.titulo || 'La Herencia', url = d.url || self.registration.scope;
  e.waitUntil(self.registration.showNotification(titulo, { body: d.cuerpo || '', icon: 'icon-192-v3.png', badge: 'icon-192-v3.png', data: { url: url }, tag: 'lh-' + titulo.slice(0, 20) }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) { if (cs[i].url.indexOf(self.registration.scope) === 0 && 'focus' in cs[i]) { cs[i].navigate(url).catch(function () {}); return cs[i].focus(); } }
    return self.clients.openWindow(url);
  }));
});
