const CACHE_NAME = "la-noi-acasa-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request).catch(() =>
      new Response("Ești offline momentan. Verifică internetul și reîncearcă! 🏡", {
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      })
    )
  );
});
