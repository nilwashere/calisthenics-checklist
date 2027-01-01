const CACHE='workout-v2',FILES=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('workout-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const q=e.request;
 if(q.method!=='GET'||q.cache==='no-store'||new URL(q.url).origin!==location.origin)return;
 const key=q.mode==='navigate'?'./':q;
 const fresh=fetch(q.mode==='navigate'?new Request(q.url,{cache:'no-cache'}):q).then(async r=>{if(r.ok&&!r.redirected){const copy=r.clone();await(await caches.open(CACHE)).put(key,copy)}return r});
 e.waitUntil(fresh.catch(()=>{}));
 e.respondWith(caches.match(key,{ignoreSearch:true}).then(hit=>hit||fresh));
});
