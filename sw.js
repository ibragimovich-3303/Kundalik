const C='rasxod-v4',X='tashqi-v1',F=['./','index.html','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rasxod-')&&x!==C||x.startsWith('tashqi-')&&x!==X).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Versiyasi qotirilgan tashqi fayllar (Firebase, yuz tanish, shrift): bir marta yuklanadi, keyin telefondan olinadi
const FIX=u=>u.href.startsWith('https://www.gstatic.com/firebasejs/10.12.2/')||u.href.startsWith('https://cdn.jsdelivr.net/gh/vladmandic/face-api@189226d63aabb48cb40776fd1c453ebc0fa722f1/')||u.hostname==='fonts.gstatic.com';
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  if(FIX(u)){e.respondWith(caches.open(X).then(c=>c.match(r).then(m=>m||fetch(r).then(z=>{if(z.ok||z.type==='opaque')c.put(r,z.clone()).catch(()=>{});return z}))));return}
  if(u.origin!==location.origin)return;
  // Ilovaning o'zi: internet 0,8 soniyada javob bermasa, telefondagi nusxa ochiladi, yangisi orqada yuklanadi
  const net=fetch(r.mode==='navigate'?new Request(r.url,{cache:'no-cache',credentials:'same-origin'}):r).then(z=>{if(z.ok){const k=z.clone();caches.open(C).then(c=>c.put(r,k)).catch(()=>{})}return z});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{const old=async()=>await caches.match(r)||(r.mode==='navigate'?await caches.match('./'):undefined);
    try{const a=await Promise.race([net,new Promise(k=>setTimeout(()=>k(null),800))]);if(a)return a;return await old()||await net}catch(x){return await old()||Response.error()}})());
});
