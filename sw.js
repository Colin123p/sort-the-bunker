// Macht das Spiel offline startbar. Online-Welten liegen auf dem Server, Solo-Welten in der IndexedDB, nie hier.
const VERSION = 'bunker-2941879619'
const FILES = ['./', 'spiel.js', 'style.css', 'config.js', 'start.js', 'karten/1.json', 'karten/1.bin', 'karten/1.webp', 'karten/bilder.webp', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png', 'anton-400.woff2', 'lobster-400.woff2', 'bowlby-one-400.woff2', 'exo-2-600.woff2', 'exo-2-800.woff2', 'playfair-display-800.woff2']
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('bunker-') && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())))
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin || /^\/(auth|rest|realtime|post|_)/.test(u.pathname)) return
  // Bauplan und Bilder jeder Karte, die man einmal geöffnet hat, bleiben auf dem Gerät. Die Kennung hinter dem ? wechselt mit jeder Fassung
  if (/\/karten\/\d+\./.test(u.pathname)) { e.respondWith(caches.open('bunkerkarten').then(async c => { const da = await c.match(e.request); if (da) return da; try { const r = await fetch(e.request); if (r.ok) { for (const k of await c.keys()) if (new URL(k.url).pathname === u.pathname) await c.delete(k); await c.put(e.request, r.clone()) } return r } catch (x) { const alt = await caches.match(e.request, { ignoreSearch: true }); if (alt) return alt; throw x } })); return }
  if (e.request.mode === 'navigate') { e.respondWith(caches.open(VERSION).then(c => c.match('./')).then(r => r || fetch(e.request))); return }
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)))
})
