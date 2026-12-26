/**
 * Keeps the game on the device, so it opens at once and plays without internet.
 * Each visit shows the saved copy and quietly fetches the newest one for next time.
 */
const CACHE = 'dino-runner';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => skipWaiting()));
});
addEventListener('activate', (e) => e.waitUntil(clients.claim()));

addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Every page address is the same single page.
  const key = e.request.mode === 'navigate' ? new URL('./', registration.scope).href : url.origin + url.pathname;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(key);
    const newest = fetch(key, { cache: 'no-cache' }).then(async (r) => {
      if (r.ok && !r.redirected && saved) await cache.put(key, r.clone());
      return r;
    });
    if (!saved) return newest;
    e.waitUntil(newest.catch(() => {}));
    return saved;
  })());
});
