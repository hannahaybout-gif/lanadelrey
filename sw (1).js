const C='cq-v8',F=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const h=new URL(r.url).hostname;if(['www.googleapis.com','accounts.google.com','apis.google.com','docs.google.com'].includes(h))return;const nav=r.mode==='navigate',key=nav?'index.html':r;
 const upd=caches.open(C).then(c=>fetch(nav?new Request('index.html',{cache:'reload'}):r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(key,res.clone());return res}));
 e.waitUntil(upd.catch(()=>0));
 e.respondWith(caches.open(C).then(c=>c.match(key,{ignoreSearch:true})).then(hit=>hit||upd).catch(()=>caches.match(key,{ignoreSearch:true})))});
