/* Offline cache for the academy shell. External media is fetched from the network. */
const V = "magic-academy-v6";
const SHELL = ["./", "index.html", "css/main.css", "js/data1.js", "js/data2.js", "js/data3.js", "js/data4.js", "js/data5.js", "js/media.js", "css/polish.css", "js/fx.js", "css/depth.css", "js/labs.js", "js/stage.js", "js/mentalism.js", "js/app.js", "img/icon.svg", "manifest.webmanifest",
  "fonts/frank-ruhl-libre-hebrew-wght-normal.woff2", "fonts/frank-ruhl-libre-latin-wght-normal.woff2", "fonts/heebo-hebrew-wght-normal.woff2", "fonts/heebo-latin-wght-normal.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(V).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
