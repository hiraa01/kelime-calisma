const C="kelime-v12";const F=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=="kelime-meta").map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("./index.html"))))});
const HWM=[["2026-12-08","History"],["2026-12-15","Culture"],["2026-12-22","Religion"],["2026-12-29","Space"],["2027-01-05","Psychology"],["2027-01-12","Politics"],["2027-01-19","Economics"],["2027-02-02","Health"],["2027-02-09","Technology"],["2027-02-16","Environment"],["2027-02-23","Education"],["2027-03-02","Sociology"],["2027-03-16","Media"]],HWC=[["2026-12-11","1–6"],["2026-12-18","7–16"],["2026-12-25","17–26"],["2027-01-01","27–31"],["2027-01-08","32–36"],["2027-01-15","37–42"],["2027-01-22","43–46"],["2027-02-05","47–54"],["2027-02-12","55–62"],["2027-02-19","63–67"],["2027-02-26","68–71"],["2027-03-05","72–75"],["2027-03-19","76–80"]];
async function odevKontrol(){const now=new Date();const L=[];
 HWM.forEach(([d,n])=>L.push({id:"m"+d,d,t:"Yeni ödev: "+n+" metinleri",b:"Makale okuma · Bir sonraki Salı dersine kadar"}));
 HWC.forEach(([d,r])=>L.push({id:"c"+d,d,t:"Yeni ödev: "+r+". sorular",b:"Çıkmış soru · 2025–2021 sınavları, bir sonraki Cuma dersine kadar"}));
 const c=await caches.open("kelime-meta");const m=await c.match("notified");const done=m?await m.json():[];
 const due=L.filter(x=>{const g=new Date(x.d+"T22:30:00");return g<=now&&now-g<3*864e5&&!done.includes(x.id)});
 for(const x of due)await self.registration.showNotification(x.t,{body:x.b,tag:x.id,icon:"icon-192.png",badge:"icon-192.png",data:{url:"./#odevler"}});
 if(due.length){await c.put("notified",new Response(JSON.stringify(done.concat(due.map(x=>x.id)))));try{await self.navigator.setAppBadge(due.length)}catch(e){}}}
self.addEventListener("periodicsync",e=>{if(e.tag==="odev")e.waitUntil(odevKontrol())});
self.addEventListener("notificationclick",e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||"./",self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(w=>{for(const c of w){if("focus"in c){c.navigate(u);return c.focus()}}return clients.openWindow(u)}))});
