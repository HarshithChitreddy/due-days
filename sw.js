// Keeps Due days working offline. The page comes from the network when it can, so updates arrive on the next visit.
const PREFIX = 'due-days-', CACHE = PREFIX + 'v1';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
const FONTS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});

// Other projects on the same github.io address share this storage, so only delete our own old caches.
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

async function page(e) {
  const cache = await caches.open(CACHE), saved = await cache.match('./');
  const fresh = fetch(e.request).then(async r => { if (r.ok) await cache.put('./', r.clone()); return r; });
  e.waitUntil(fresh.catch(() => {}));
  if (!saved) return fresh;
  // On a slow connection, show the saved page after 3 seconds.
  const slow = new Promise(done => setTimeout(done, 3000, saved));
  return Promise.race([fresh.then(r => r.ok ? r : saved, () => saved), slow]);
}

async function asset(e) {
  const cache = await caches.open(CACHE), saved = await cache.match(e.request);
  const fresh = fetch(e.request).then(async r => { if (r.ok || r.type === 'opaque') await cache.put(e.request, r.clone()); return r; });
  if (!saved) return fresh;
  e.waitUntil(fresh.catch(() => {}));
  return saved;
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url), scope = new URL(self.registration.scope);
  const home = url.origin === scope.origin && [scope.pathname, scope.pathname + 'index.html'].includes(url.pathname);
  if (e.request.mode === 'navigate') { if (home) e.respondWith(page(e)); return; }
  const ours = FILES.slice(1).some(f => new URL(f, scope).href === url.href);
  if (ours || FONTS.includes(url.origin)) e.respondWith(asset(e));
});
