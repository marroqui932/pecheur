// Permet d'ouvrir l'outil sans réseau. Les commandes, elles, sont gardées par Firestore.
// Fichiers du site : réseau d'abord (pour avoir la dernière version), copie locale si ça ne répond pas.
// Firebase et police : copie locale d'abord (adresses versionnées, elles ne changent pas).
const CACHE = 'pecheur-v1';
const FB = 'https://www.gstatic.com/firebasejs/10.14.1/';
const FILES = ['./', 'firebase-config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
  FB + 'firebase-app.js', FB + 'firebase-firestore.js', FB + 'firebase-auth.js'];
const WAIT = 4000;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('pecheur-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function siteFile(e) {
  const c = await caches.open(CACHE), key = e.request.mode === 'navigate' ? './' : e.request;
  const net = fetch(e.request, { cache: 'no-cache' }).then(async r => { if (r.ok) await c.put(key, r.clone()); return r; });
  e.waitUntil(net.catch(() => {}));
  const saved = await c.match(key, { ignoreSearch: true });
  if (!saved) return net;
  const late = new Promise(ok => setTimeout(() => ok(saved), WAIT));
  return Promise.race([net.then(r => r.ok ? r : saved, () => saved), late]);
}
async function fixedFile(e) {
  const c = await caches.open(CACHE), saved = await c.match(e.request);
  if (saved) return saved;
  const r = await fetch(e.request);
  if (r.ok || r.type === 'opaque') e.waitUntil(c.put(e.request, r.clone()));
  return r;
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin === location.origin) e.respondWith(siteFile(e));
  else if (e.request.url.startsWith(FB) || u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') e.respondWith(fixedFile(e));
});
