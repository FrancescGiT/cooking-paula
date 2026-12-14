const prefix='cooking-paula-', cacheName=prefix+'2358e717682562';
const index=new URL('./index.html',self.location.href).href;
const urls=[index,'./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'].map(x=>new URL(x,self.location.href).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(cacheName);
 await c.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const u=new URL(req.url);u.search='';u.hash='';
 const key=u.href===self.registration.scope?index:u.href;
 if(urls.includes(key))event.respondWith(caches.open(cacheName).then(c=>c.match(key)).then(hit=>hit||fetch(req)));
});
