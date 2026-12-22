// Network first, so updates show up right away; the cache is only a fallback offline.
const CACHE = "everysound-v5", MODELS = "everysound-models-v1";
const SHELL = ["./", "index.html", "manifest.json", "icon.svg", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE && k !== MODELS).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.hostname.endsWith("sign-speak.com")) return;
  // The sound model and its code never change at a given address: use the saved copy first,
  // so the app starts fast and keeps working without internet.
  if (/cdn\.jsdelivr\.net$|storage\.googleapis\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(MODELS).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok) c.put(e.request, res.clone());
      return res;
    }))));
    return;
  }
  const cacheable = url.origin === location.origin || /googleapis/.test(url.hostname);
  if (!cacheable) return;
  e.respondWith(
    // no-cache: always ask GitHub whether there's a newer file (its CDN caches for 10 minutes)
    fetch(url.origin === location.origin ? new Request(e.request, { cache: "no-cache" }) : e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
