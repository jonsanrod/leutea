// Leutea: sin cobertura, abre la última versión guardada. Con cobertura, siempre la de la web.
// Las previsiones (.json) no se guardan: un dato viejo del mar no debe parecer actual.
const CAJA = "leutea-1";
self.addEventListener("install", e => e.waitUntil(caches.open(CAJA).then(c => c.add(new Request("./", { cache: "reload" }))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  const u = new URL(e.request.url), raiz = new URL("./", self.location).pathname;
  if (u.pathname !== raiz && u.pathname !== raiz + "index.html") return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CAJA).then(c => c.put("./", copia))); } return r; }).catch(() => caches.match("./").then(r => r || Response.error())));
});
