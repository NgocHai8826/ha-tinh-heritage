const CACHE_VERSION = "v1";
const STATIC_CACHE = `ht-heritage-static-${CACHE_VERSION}`;
const RUNTIME_CACHE = `ht-heritage-runtime-${CACHE_VERSION}`;
const ACTIVE_CACHES = new Set([STATIC_CACHE, RUNTIME_CACHE]);

const PRECACHE_ASSETS = [
  "/",
  "/manifest.webmanifest",
  "/icons/icon-192x192.png",
  "/icons/icon-512x512.png",
  "/icons/apple-touch-icon.png",
  "/images/hero-non-hong-song-la.jpg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_ASSETS.map((url) =>
            cache.add(new Request(url, { cache: "reload" }))
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !ACTIVE_CACHES.has(key))
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

function isCacheablePublicApi(pathname) {
  return (
    pathname === "/api/heritage" ||
    pathname === "/api/heritage/nearby" ||
    pathname === "/api/vi-giam"
  );
}

function isStaticAsset(pathname) {
  return (
    pathname.startsWith("/_next/static/") ||
    pathname.startsWith("/icons/") ||
    pathname.startsWith("/images/") ||
    /\.(?:png|jpg|jpeg|webp|svg|ico|css|js|woff2?)$/i.test(pathname)
  );
}

async function networkFirst(request, cacheName, allowCacheFallback = true) {
  try {
    const response = await fetch(request);
    if (allowCacheFallback && response && response.status === 200) {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone()).catch(() => undefined);
    }
    return response;
  } catch (err) {
    if (allowCacheFallback) {
      const cached = await caches.match(request);
      if (cached) return cached;
      if (request.mode === "navigate") {
        const homeFallback = await caches.match("/");
        if (homeFallback) return homeFallback;
      }
    }
    throw err;
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const networkPromise = fetch(request)
    .then((response) => {
      if (response && response.status === 200) {
        cache.put(request, response.clone()).catch(() => undefined);
      }
      return response;
    })
    .catch(() => undefined);

  return cached || (await networkPromise);
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept or cache auth, admin, quiz, chat, or media binary endpoints
  if (url.pathname.startsWith("/api/")) {
    if (isCacheablePublicApi(url.pathname)) {
      event.respondWith(networkFirst(request, RUNTIME_CACHE, true));
    }
    return;
  }

  // Network-First for HTML/page navigation so fresh web content is always served
  if (
    request.mode === "navigate" ||
    (request.headers.get("accept") || "").includes("text/html")
  ) {
    event.respondWith(networkFirst(request, RUNTIME_CACHE, true));
    return;
  }

  // Stale-While-Revalidate for versioned static assets & icons
  if (isStaticAsset(url.pathname)) {
    event.respondWith(staleWhileRevalidate(request, STATIC_CACHE));
  }
});
