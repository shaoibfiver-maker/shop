const C='shop-v2',V='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
const FILES=['./','manifest.json','icon-192.png','icon-512.png',...['app','auth','firestore'].map(m=>V+m+'-compat.js')];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=e.request.url;
 if(e.request.method!='GET'||!(u.startsWith(self.location.origin)||u.startsWith(V)))return;
 e.respondWith(fetch(e.request).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(e.request,copy))}return res})
  .catch(()=>caches.match(e.request).then(m=>m||caches.match('./'))))});
