// Minimalny service worker: tylko po to, by przeglądarka pozwoliła zainstalować aplikację.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
