const CACHE_NAME = "stipacka-ai-2025-cache-v1";
const urlsToCache = [
  "index.html",
  "manifest.json",
  "icon-512.png",
  "Dochazkovy_list_mesicni_RomanFApps.pdf"
];

// Instalace SW
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
  console.log("💾 Štípačka AI: cache vytvořena");
});

// Načtení z cache při offline
self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(resp => {
      return resp || fetch(e.request);
    })
  );
});

// Aktualizace cache
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    )
  );
});
