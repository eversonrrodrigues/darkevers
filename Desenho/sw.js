// Com internet pega a versão nova; sem internet usa a cópia salva
const C='prancheta';
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html'])));
});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(
    fetch(e.request,{cache:'no-cache'}).then(r=>{
      if(r.ok){const copia=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,copia)))}
      return r;
    }).catch(()=>caches.match(e.request,{ignoreSearch:true}))
  );
});
