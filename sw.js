const CACHE_NAME='clinic-shell-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const request=e.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 e.respondWith(fetch(request).then(response=>{
  if(response&&response.ok&&response.type==='basic'){
   const copy=response.clone();
   return caches.open(CACHE_NAME).then(cache=>cache.put(request,copy).then(()=>response).catch(()=>response)).catch(()=>response);
  }
  return response;
 }).catch(()=>caches.match(request).then(cached=>cached||Response.error())));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return self.clients.openWindow('./')}))});
