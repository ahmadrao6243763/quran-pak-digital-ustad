const C = "quran-pak-digital-ustad-v5";
const FILES = ["./", "index.html", "style.css", "app-core.js", "app-practice.js", "app-verify.js", "app-pay.js", "app-views.js", "manifest.json", "icon-192.png", "icon-512.png", "logo.webp", "assets/makkah.webp", "assets/madinah.webp"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return; // Quran text/audio/prayer stream from internet
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    const copy = r.clone();
    caches.open(C).then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match("index.html"))));
});
