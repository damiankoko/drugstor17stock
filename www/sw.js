// Service worker: cachea la app para que funcione sin conexión (modo web/PWA)
const CACHE = 'pedidoscan-v2';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'vendor/zxing.min.js', 'vendor/jspdf.min.js', 'vendor/autotable.min.js', 'vendor/xlsx.min.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; // API de productos: siempre red
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
