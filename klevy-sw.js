const cacheName='klevy-offline-v1';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{
 if(event.data?.type!=='CACHE_APP'||!Array.isArray(event.data.assets))return;
 event.waitUntil(caches.open(cacheName).then(cache=>Promise.allSettled(event.data.assets.map(async asset=>{
  const url=new URL(asset,self.location.href);
  if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
  await cache.add(url.href);
 }))));
});
self.addEventListener('fetch',event=>{
 const {request}=event;
 const url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 if(request.mode!=='navigate'&&!['script','style','image','font','audio','manifest'].includes(request.destination))return;
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName);
  try{
   const response=await fetch(request);
   if(response.ok)await cache.put(request,response.clone()).catch(()=>{});
   return response;
  }catch{
   const saved=await cache.match(request,{ignoreSearch:request.mode==='navigate'});
   if(saved)return saved;
   if(request.mode==='navigate'){
    for(const path of ['ingles','ingles.html']){
     const fallback=await cache.match(new URL(path,self.registration.scope).href,{ignoreSearch:true});
     if(fallback)return fallback;
    }
   }
   return Response.error();
  }
 })());
});
