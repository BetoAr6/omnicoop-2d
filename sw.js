// Siempre intenta traer la última versión (el ?v= evita copias viejas de la caché del servidor); sin internet abre la guardada.
const C='omnitrix';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./index.html','./manifest.webmanifest','./icon-192.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||/version\.json|\.apk$|app(-dev)?\.html/.test(u.pathname))return;
  e.respondWith((async()=>{const c=await caches.open(C),k=r.mode==='navigate'?u.pathname:r;try{const n=await Promise.race([fetch(r.mode==='navigate'?new Request(u.pathname+'?v='+Date.now(),{cache:'no-store'}):r),new Promise((_,j)=>setTimeout(()=>j(0),8000))]);if(n.ok)c.put(k,n.clone());return n}catch(x){const m=await c.match(k);if(m)return m;throw x}})())});
