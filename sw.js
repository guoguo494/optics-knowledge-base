const scope = new URL(self.registration.scope);
const cachePrefix = `process-knowledge:${scope.href}:`;
const cacheName = `${cachePrefix}v7`;
const urls = [
  "index.html",
  "style.css",
  "data-stages.js",
  "data-routes.js",
  "data-reference.js",
  "script.js",
  "manifest.json",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "assets/diagrams/cnc.svg",
  "assets/diagrams/coating.svg",
  "assets/diagrams/datum.svg",
  "assets/diagrams/fringe-reading.svg",
  "assets/diagrams/ibf.svg",
  "assets/diagrams/metrology.svg",
  "assets/diagrams/mrf.svg",
  "assets/diagrams/offaxis.svg",
  "assets/diagrams/ring.svg",
  "assets/diagrams/robot.svg",
  "assets/diagrams/spherical-lap.svg",
  "assets/equipment/elma-elmasystem-neo.png",
  "assets/equipment/keyence-vk-x3000.png",
  "assets/equipment/mitutoyo-crysta-apex-v-544.png",
  "assets/equipment/optipro-glassmaster-520.jpg",
  "assets/equipment/optorun-otfc.png",
  "assets/equipment/qed-q-flex-mrf-300.png",
  "assets/equipment/sag-tek-rpc.webp",
  "assets/equipment/satisloh-spm-200.png",
  "assets/equipment/scia-finish-1500.jpg",
  "assets/equipment/zygo-verifire-atz.jpg",
].map((path) => new URL(path, scope).href);
const indexUrl = urls[0];
const assetUrls = new Set(urls);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(cacheName).then((cache) => {
      return cache.addAll(urls.map((url) => new Request(url, { cache: "reload" })));
    }),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    const stale = names.filter((name) => name.startsWith(cachePrefix) && name !== cacheName);
    await Promise.all(stale.map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") {
    event.waitUntil(self.skipWaiting());
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== scope.origin) return;

  const isHome = request.mode === "navigate" &&
    (url.pathname === scope.pathname || url.pathname === new URL(indexUrl).pathname);
  const target = isHome ? indexUrl : url.href;
  if (!assetUrls.has(target)) return;

  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(target);
    return cached || fetch(request);
  })());
});
