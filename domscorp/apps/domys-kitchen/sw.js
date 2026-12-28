// Offline support. App files come from the phone first and refresh quietly in the background.
const APP = "app-13", PHOTOS = "photos-1";
const FILES = ["./", "app.css", "splash.js", "app.js", "recipes.js", "pantry.js", "sign.woff2", "manifest.webmanifest", "icon-192.png"];

self.addEventListener("install", e => e.waitUntil(caches.open(APP).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => /^(app|photos)-\d+$/.test(k) && k !== APP && k !== PHOTOS).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.hostname === "upload.wikimedia.org") {
    e.respondWith(caches.open(PHOTOS).then(async c => {
      const hit = await c.match(url.href);
      if (hit) return hit;
      const res = await fetch(url.href, { mode: "cors", credentials: "omit" });
      if (res.ok) c.put(url.href, res.clone());
      return res;
    }));
  } else if (url.origin === location.origin) {
    e.respondWith(caches.open(APP).then(async c => {
      const key = e.request.mode === "navigate" ? "./" : e.request;
      const hit = await c.match(key);
      const fresh = fetch(e.request, { cache: "no-cache" }).then(res => { if (res.ok) c.put(key, res.clone()); return res; });
      if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
      return fresh;
    }));
  }
});
