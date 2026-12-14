const C="pts-14122026-2148";const F=["./","index.html","manifest.json","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;const nav=e.request.mode==="navigate"||/index\.html$|\/$/.test(new URL(e.request.url).pathname);e.respondWith(fetch(e.request,nav?{cache:"no-store"}:{}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))))});
self.addEventListener("push",e=>{let m={title:"Révisions concours PTS",body:"C'est l'heure de réviser.",url:"./#jour"};try{m=Object.assign(m,e.data.json())}catch(x){}
 e.waitUntil(self.registration.showNotification(m.title,{body:m.body,icon:"icon-192.png",badge:"icon-192.png",tag:"rappel-pts",data:{url:m.url}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||"./#jour";
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{for(const c of l){if("focus" in c){c.navigate(u).catch(()=>{});return c.focus()}}return clients.openWindow(u)}))});
