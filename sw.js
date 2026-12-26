/* Spiel auch ohne Internet: Startseite frisch aus dem Netz, sonst aus dem Speicher; alles andere trägt eine Versionsnummer */
const V='pyramidenwerk-efdc078069',F=['./','tex.js?v=567fdd9a','three.min.js?v=170c6789','lilita.woff2?v=250ffbe6','nunito600.woff2?v=1911f2fa','nunito800.woff2?v=c67319f4','icon-180.png?v=c70efe0b','icon-192.png?v=1bd54cf2','icon-512.png?v=1d438ac9','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pyramidenwerk-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!r.url.startsWith(self.registration.scope))return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const old=await caches.match('./',{cacheName:V});const net=fetch(r.url,{cache:'no-cache'}).then(x=>{if(!x.ok)throw 0;return x});net.catch(()=>{});
  if(!old)return net;return Promise.race([net,new Promise((_,n)=>setTimeout(n,3000))]).catch(()=>old)})());return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
