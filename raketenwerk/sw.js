/* Spiel auch ohne Internet: Startseite frisch aus dem Netz, sonst aus dem Speicher. Musik bleibt nach dem ersten Hören liegen */
const V='raketenwerk-5cd79cdab7',M='raketenwerk-musik',F=["./", "app.js?v=86589ccf", "band.js?v=9849cce6", "dmsans.woff2?v=1bb6b63b", "festung.js?v=0b72c1db", "gl.js?v=24dbb5f5", "kern.js?v=ebde90ce", "malen.js?v=750c9451", "musik.js?v=d79914f4", "plexmono.woff2?v=5b13e036", "rakete.js?v=77b09f43", "teile.js?v=944319be", "welt.js?v=dd489dd1", "zug.js?v=34259ad9", "icon-180.png?v=03a2fb1a", "icon-192.png?v=0ce32051", "icon-512.png?v=e83fcbaa", "manifest.webmanifest"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('raketenwerk-')&&n!==V&&n!==M).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!r.url.startsWith(self.registration.scope))return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const old=await caches.match('./',{cacheName:V});const net=fetch(r.url,{cache:'no-cache'}).then(x=>{if(!x.ok)throw 0;return x});net.catch(()=>{});
  if(!old)return net;return Promise.race([net,new Promise((_,n)=>setTimeout(n,3000))]).catch(()=>old)})());return}
 if(u.pathname.endsWith('.mp3')){e.respondWith((async()=>{const c=await caches.open(M),x=await c.match(r.url);if(x)return x;const y=await fetch(r.url);if(y.status===200)e.waitUntil(c.put(r.url,y.clone()).catch(()=>{}));return y})());return}
 e.respondWith(caches.match(r,{cacheName:V}).then(x=>x||fetch(r)))});
