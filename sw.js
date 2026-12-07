const C='malta-v' + 11602428;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const net=()=>fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res});
 if(u.origin===location.origin||/open-meteo|wikipedia/.test(u.host)){e.respondWith(net().catch(()=>caches.match(r,{ignoreSearch:u.origin===location.origin})));return}
 e.respondWith(caches.match(r).then(m=>m||net()));});
