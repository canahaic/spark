// Lets Sparkwright be installed and played offline. The newest files are used whenever there is a connection.
const STORE = 'sparkwright', FILES = ['./', 'lexicon.js', 'powers.js', 'traits.js', 'atlas.js', 'cargo-art.js', 'toons.js', 'art.js', 'craft.js', 'wares.js', 'rigs.js', 'pics-data.js', 'pics.js', 'app.js', 'manifest.json', 'icon-192.png', 'icon-512.png'], HOME = new URL('./', self.location).href;
self.addEventListener('install', e => e.waitUntil(caches.open(STORE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), font = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname); if (e.request.method !== 'GET' || !font && !u.href.startsWith(HOME)) return;
  const key = e.request.mode === 'navigate' ? HOME : u.href;
  e.respondWith(fetch(e.request, font ? {} : { cache: 'no-cache' }).then(async r => { if (r.ok) await (await caches.open(STORE)).put(key, r.clone()); return r; }).catch(async () => await caches.match(key) || Response.error()));
});