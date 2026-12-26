const C="forceit-0.11.0",F="forceit_0_11_0.html";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.add(F))));
self.addEventListener("fetch",e=>{if(e.request.mode==="navigate")e.respondWith(fetch(e.request).catch(()=>caches.match(F)))});
