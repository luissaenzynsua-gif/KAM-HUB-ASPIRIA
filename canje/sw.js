/* Validador: permite instalarlo como app. No guarda nada en caché: cada canje se valida siempre contra el servidor. */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",()=>{});
