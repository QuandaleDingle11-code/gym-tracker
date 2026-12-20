// Offline support: keeps the app's own files on the device. Firebase data is handled by Firebase itself.
const CACHE = 'gym-shell-2026.12.20-bc3c11';
const ASSETS = ["./","./index.html","./app.bc3c11d431.js","./manifest.webmanifest","./apple-touch-icon.png","./favicon-64.png","./icon-192.png","./icon-512.png","./maskable-512.png"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('gym-shell-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') { e.respondWith(caches.match('./index.html').then((r) => r || fetch(req))); return; }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req)));
});
