// sw-admin.js — Service Worker mínimo de la consola TimbreAR Admin (hace instalable la app; no guarda nada en caché)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* sin caché: siempre la versión nueva */ });
