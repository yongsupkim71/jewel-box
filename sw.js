const CACHE='jewelbox-9b7dc64f2f';const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 /* 인터넷이 되면 항상 새 버전, 안 되면 저장해 둔 것 (수정이 바로 반영되게) */
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(res=>{if(res&&res.ok&&!e.request.url.includes('/r/')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return res})
  .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||caches.match('index.html'))))});
