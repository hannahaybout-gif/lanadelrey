/* network-first: always try the live file, fall back to the saved copy only when offline */
const CACHE='planner-v11';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})())});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return; /* google drive / fonts go straight to the network */
  e.respondWith((async()=>{
    try{
      const res=await fetch(r,{cache:'no-store'});
      if(res&&res.ok){const c=await caches.open(CACHE);c.put(r,res.clone())}
      return res;
    }catch(x){
      return (await caches.match(r,{ignoreSearch:true}))||(await caches.match('index.html'))||Response.error();
    }
  })());
});
