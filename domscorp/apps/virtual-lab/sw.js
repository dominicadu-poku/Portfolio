// DomsCorp Virtual Lab moved to https://doms-virtual-lab.vercel.app/. This replaces the old worker on devices that saved the copy kept here: it clears that copy and steps aside.
addEventListener('install', () => skipWaiting());
addEventListener('activate', e => e.waitUntil((async () => {
  await caches.delete('domscorp-virtual-lab');
  await registration.unregister();
  for (const w of await clients.matchAll({ type: 'window', includeUncontrolled: true })) if (w.url.startsWith(registration.scope)) w.navigate(w.url).catch(() => {});
})()));
