// Cache hors ligne (version web uniquement : l'APK ne l'utilise pas). Ne met jamais en cache les autres sites.
const CACHE = 'faaapu-v0.1.0';
const PLANTES = ['ananas','aubergine','banane','chou','citron','coco','concombre','gingembre','giraumon','laitue','mangue','manioc','papaye','pasteque','patate','piment','pomelo','taro','tomate','uru','vanille'];
const FICHIERS = ['./', './index.html', './manifest.json', './icon.svg', './icon.png', './img/accueil.webp', './img/tiare.webp', './lib/jspdf.umd.min.js']
  .concat(PLANTES.map(p => './img/plantes/' + p + '.webp'));
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
