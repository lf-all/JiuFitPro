// ─── JiuFit PRO — Service Worker ─────────────────────────────────────────────
// Versão: incrementar aqui força a limpeza do cache antigo nos usuários
const CACHE_VERSION = "v3";
const CACHE_NAME = `jiufit-cache-${CACHE_VERSION}`;

// Arquivos essenciais que ficam em cache para funcionar offline
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json"
];

// CDNs externas — cacheadas na primeira visita
const CDN_ASSETS = [
  "https://cdn.tailwindcss.com",
  "https://unpkg.com/dexie@4.0.1/dist/dexie.js",
  "https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-solid-900.woff2",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-brands-400.woff2"
];

// ─── Install: pré-cacheia os arquivos locais ──────────────────────────────────
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(STATIC_ASSETS))
      .catch(err => console.error("[SW] Erro no install:", err))
  );
  self.skipWaiting();
});

// ─── Activate: remove caches antigos ─────────────────────────────────────────
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => {
            console.log("[SW] Removendo cache antigo:", key);
            return caches.delete(key);
          })
      ))
      .then(() => self.clients.claim())
  );
});

// ─── Fetch: estratégia híbrida ────────────────────────────────────────────────
self.addEventListener("fetch", event => {
  const { request } = event;

  // Ignora requisições não-GET e extensões do browser
  if (request.method !== "GET") return;
  if (request.url.includes("chrome-extension")) return;
  if (request.url.includes("dexie")) return; // Dexie usa IndexedDB, não precisa cache de rede

  const isCDN = CDN_ASSETS.some(url => request.url.startsWith(url));

  if (isCDN) {
    // CDNs: Cache First — usa cache, atualiza em background
    event.respondWith(
      caches.match(request).then(cached => {
        if (cached) return cached;
        return fetch(request).then(response => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  // Arquivos locais: Network First — tenta rede, cai no cache se offline
  event.respondWith(
    fetch(request)
      .then(response => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
        }
        return response;
      })
      .catch(() => {
        return caches.match(request).then(cached => {
          if (cached) return cached;
          // Fallback final: retorna o index.html para navegação
          if (request.headers.get("accept")?.includes("text/html")) {
            return caches.match("./index.html");
          }
          return new Response("Conteúdo indisponível offline", { status: 503 });
        });
      })
  );
});
