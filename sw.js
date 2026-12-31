const C='bible-v1';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','data/bibles.json','data/trivia.json','data/kjv.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL))));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r.status===200)c.put(e.request,r.clone());return r});
    if(hit){net.catch(()=>{});return hit}
    return net;
  }));
});
