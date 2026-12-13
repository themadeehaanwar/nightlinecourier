// Change this number every time you update the game, so installed phones offer "Update".
const VERSION='nl-9';
self.addEventListener('message',e=>{if(e.data=='update')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// network first, so changes arrive; saved copy when offline
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;const own=new URL(e.request.url).origin==location.origin;e.respondWith(fetch(e.request,own?{cache:'no-cache'}:{}).then(r=>{if(r.status==200||r.type=='opaque'){const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
