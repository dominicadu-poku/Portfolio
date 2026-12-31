// Domy's Kitchen moved to https://doms-recipebook.vercel.app/. This replaces the old worker on devices that saved the copy kept here: it clears that copy and steps aside.
addEventListener('install', () => skipWaiting());
addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (/^(app|photos)-\d+$/.test(k)) await caches.delete(k);
  await registration.unregister();
  for (const w of await clients.matchAll({ type: 'window', includeUncontrolled: true })) if (w.url.startsWith(registration.scope)) w.navigate(w.url).catch(() => {});
})()));
