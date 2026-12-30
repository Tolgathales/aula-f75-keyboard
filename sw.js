// Keeps one saved copy of the program so it opens without internet. A new version is stored only when the user presses Update in the program.
const C = 'aula-f75-keyboard', FILES = ['manifest.webmanifest', 'ikon.svg', 'ikon-192.png', 'ikon-512.png'];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(C);
  if (!await c.match('./')) { const r = await fetch('./index.html', { cache: 'no-store' }); if (!r.ok) throw Error('index'); await c.put('./', new Response(await r.text(), { headers: { 'content-type': 'text/html; charset=utf-8' } })); }
  await Promise.all(FILES.map(f => fetch(f, { cache: 'no-store' }).then(r => r.ok && c.put(f, r)).catch(() => {})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), root = new URL('./', self.registration.scope);
  if (e.request.method !== 'GET' || u.origin !== root.origin) return;
  const page = u.pathname === root.pathname || u.pathname === root.pathname + 'index.html';
  if (page && e.request.mode === 'navigate') e.respondWith(caches.open(C).then(async c => await c.match('./') || fetch(e.request)));
  else if (!page && FILES.some(f => u.pathname === root.pathname + f)) e.respondWith(caches.open(C).then(async c => await c.match(e.request, { ignoreSearch: true }) || fetch(e.request)));
});
