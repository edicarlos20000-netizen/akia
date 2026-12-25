const C="aika-v1",F=["./","index.html","aika.png","manifest.webmanifest","icone-192.png","icone-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET"||!r.url.startsWith(self.location.origin))return;
e.respondWith(fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(k=>k.put(r,c))}return n}).catch(()=>caches.match(r)))});
