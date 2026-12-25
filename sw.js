// Guarda el juego en el teléfono para que abra sin internet
const C='carrera-navidena-1',A=['./','manifest.webmanifest','icono-180.png','icono-192.png','icono-512.png','icono-android.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('carrera-navidena-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const nav=e.request.mode==='navigate',k=nav?'./':e.request;
  e.respondWith((async()=>{
    const c=await caches.open(C),g=await c.match(k,{ignoreSearch:true});
    const red=fetch(nav?'./':e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(k,r.clone());return r});
    if(!g)return red;
    red.catch(()=>{});
    // con internet trae la versión nueva; si tarda más de 3 segundos o no hay, usa la guardada
    return Promise.race([red.then(r=>r.ok?r:g).catch(()=>g),new Promise(s=>setTimeout(()=>s(g),nav?3000:0))]);
  })());
});
