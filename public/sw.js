self.addEventListener("install", (event) => {
  event.waitUntil(caches.open("bioclass-v1").then((cache) => cache.addAll(["/"])));
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request).then((r) => r || caches.match("/"))),
  );
});
