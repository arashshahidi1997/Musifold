// Musifold service worker (template). scripts/build-pwa.ts fills in the BUILD constant after every render and
// writes the result to _site/sw.js. The cache name carries a hash of all precached files, so a new
// deploy gets a new cache and the old one is deleted on activate.
const BUILD = __BUILD__; // { version, files: [site-relative paths], external: [CDN script URLs] }
const CACHE = "musifold-" + BUILD.version;
const CDN_CACHE = "musifold-cdn"; // versioned third-party files (MathJax); kept across deploys
const CDN_HOSTS = ["cdn.jsdelivr.net", "cdnjs.cloudflare.com"];
const scope = self.registration.scope;
// On localhost go network-first so `quarto preview` edits show up; offline still falls back to the cache.
const DEV = ["localhost", "127.0.0.1", "[::1]"].includes(self.location.hostname);

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // All-or-nothing: if any file fails, the install fails and the old worker stays in charge.
    await Promise.all(BUILD.files.map((f) => cache.add(new Request(new URL(f, scope), { cache: "reload" }))));
    const cdn = await caches.open(CDN_CACHE);
    await Promise.all(BUILD.external.map(async (u) => {
      if (await cdn.match(u)) return;
      try { await cdn.add(new Request(u, { mode: "cors" })); } catch (e) { /* best effort: only math needs it */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) {
      if (k.startsWith("musifold-") && k !== CACHE && k !== CDN_CACHE) await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

async function fromNetwork(req, cacheName) {
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") {
    const copy = res.clone();
    caches.open(cacheName).then((c) => c.put(req, copy)).catch(() => {});
  }
  return res;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const lookup = () => cache.match(req, { ignoreSearch: true });
      if (!DEV) {
        const hit = await lookup();
        if (hit) return hit;
      }
      try {
        return await fromNetwork(req, CACHE);
      } catch (err) {
        const hit = await lookup();
        if (hit) return hit;
        if (req.mode === "navigate") { const home = await cache.match(new URL("./", scope)); if (home) return home; }
        throw err;
      }
    })());
  } else if (CDN_HOSTS.includes(url.hostname)) {
    event.respondWith((async () => {
      const cdn = await caches.open(CDN_CACHE);
      const hit = await cdn.match(req);
      if (hit) return hit;
      return fromNetwork(req, CDN_CACHE);
    })());
  }
});
