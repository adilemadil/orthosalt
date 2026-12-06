const C='orthosalt-v1';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./data/b01.json", "./data/b02.json", "./data/b03.json", "./data/b04.json", "./data/b05.json", "./data/b06.json", "./data/b07.json", "./data/b08.json", "./data/b09.json", "./data/b10.json", "./data/b11.json", "./data/b12.json", "./data/b13.json", "./data/b14.json", "./data/b15.json", "./data/b16.json", "./data/b17.json", "./data/b18.json"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res;
  }).catch(()=>caches.match('./index.html'))));
});
