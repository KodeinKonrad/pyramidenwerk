// Spielstand mitnehmen und einsetzen, dazu alles für die App am Homescreen
{
const $=s=>document.querySelector(s),APP=!!window.__app,G=K.spiele.rakete,KEY='raketenwerk',GER='raketenwerk-geraet',NEBEN=['fabrikproben-zug','fabrikproben-festung'];
const HOME=APP&&(navigator.standalone===true||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches);
const hol=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
// ---- Code ----
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},un64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const rohr=async(u,t)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(t)).arrayBuffer());
const code=async o=>{const u=new TextEncoder().encode(JSON.stringify(o));try{return'RW1.'+b64(await rohr(u,new CompressionStream('deflate-raw')))}catch(e){return'RW0.'+b64(u)}};
const lies=async t=>{const m=String(t||'').replace(/\s+/g,'').match(/RW([01])\.([\w-]+)/);if(!m)return null;try{let u=un64(m[2]);if(m[1]==='1')u=await rohr(u,new DecompressionStream('deflate-raw'));const d=JSON.parse(new TextDecoder().decode(u),(k,v)=>typeof v==='string'&&k!=='z'?v.replace(/[<>&"'`]/g,''):v);
  return d&&d.r&&typeof d.r==='object'&&typeof d.r.zeit==='number'&&d.r.v&&Array.isArray(d.r.land)?d:null}catch(e){return null}};
const packe=()=>{K.sichern();let r=G.lokal();const kt=K.konto;if(!$('#titel').hidden&&kt&&(!r||kt.zeit>r.zeit+90000))r=JSON.parse(kt.s);if(!r)return null;const o={r,g:JSON.parse(hol(GER)||'{}')};for(const k of NEBEN){const v=hol(k);if(v)o[k]=JSON.parse(v)}return o};
// ---- Blätter, auch auf der Titelseite ----
let vomTitel=false;
const auf=h=>{vomTitel=!$('#titel').hidden;if(vomTitel){$('#spiel').classList.add('rw');for(const k in G.farben)$('#blatt').style.setProperty('--'+k,G.farben[k])}K.blatt(h)};
const zu=()=>{K.zu();if(vomTitel)$('#spiel').classList.remove('rw')};
const sag=t=>{const e=$('#msag');if(e)e.textContent=t};
const kopier=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){}try{const f=$('#mcode');f.focus();f.select();f.setSelectionRange(0,t.length);return document.execCommand('copy')}catch(e){return false}};
let jetzt='',fund=null;
const mit=async()=>{const o=packe();if(!o)return;jetzt=await code(o);auf(`<h3>Spielstand mitnehmen</h3><p id="msag">${APP?'Kopier den Code und setz ihn im anderen Spiel ein.':'Kopier den Code. In der App am Homescreen tippst du auf „Spielstand einsetzen“. Spiel danach nur noch dort weiter.'}</p><textarea id="mcode" readonly rows="2" aria-label="Code"></textarea><div class="reihe"><button class="kn mitte" data-m="zu">Zurück</button><button class="kn gut mitte" data-m="kopier"><b>Code kopieren</b></button></div>`);$('#mcode').value=jetzt};
const ein=()=>{fund=null;auf(`<h3>Spielstand einsetzen</h3><p id="msag">Hol dir den Code im Spiel in der Claude-App: „Spielstand mitnehmen“, dann „Code kopieren“.</p><textarea id="mcode" rows="2" placeholder="Oder den Code hier einfügen" aria-label="Code einfügen" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea><div class="reihe"><button class="kn mitte" data-m="zu">Zurück</button><button class="kn gut mitte" data-m="setz"><b id="msetz">Kopierten Code einsetzen</b></button></div>`)};
const setz=async()=>{if(fund)return nimm(fund);let t=$('#mcode').value;if(!t)try{t=await navigator.clipboard.readText()}catch(e){sag('Tipp ins Feld und füge den Code dort ein. Danach noch einmal auf den Knopf tippen.');return}
  const d=await lies(t);if(!$('#mcode'))return;if(!d){sag('Darin steckt kein Spielstand. Bitte den ganzen Code kopieren.');return}
  if(G.lokal()){fund=d;sag(`Gefunden: ${G.zahlS(d.r)}. Dein jetziger Stand hier wird ersetzt.`);$('#msetz').textContent='Ja, ersetzen'}else nimm(d)};
const nimm=d=>{K.menu();fund=null;try{RW.beginn(JSON.parse(JSON.stringify(d.r)))}catch(e){auf('<h3>Das hat nicht geklappt</h3><p>Der Code passt nicht. Dein bisheriger Stand ist unverändert.</p><button class="kn gut mitte" data-m="zu"><b>Zurück</b></button>');return}
  const alt=hol(KEY);try{if(alt)localStorage.setItem(KEY+'-vorher',alt);localStorage.setItem(KEY,JSON.stringify(d.r));for(const k of NEBEN)if(d[k]&&!hol(k))localStorage.setItem(k,JSON.stringify(d[k]))}catch(e){auf('<h3>Kein Platz am Handy</h3><p>Der Spielstand konnte nicht gespeichert werden.</p><button class="kn gut mitte" data-m="zu"><b>Zurück</b></button>');return}
  if(d.g)G.test.ger(d.g);K.konto=null;K.menu();auf(`<h3>Alles da!</h3><p>${G.zahlS(d.r)}. Ab jetzt wird hier am Handy gespeichert.</p><button class="kn gut mitte" data-m="los"><b>Weiterbauen</b></button>`)};
// ---- Einrichten am Homescreen ----
const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`,IC={striche:SV('<path d="M4 7h16M4 12h16M4 17h10"/>'),punkte:SV('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="4"/>'),teilen:SV('<path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/>'),mehr:SV('<circle cx="12" cy="12" r="9"/><path d="M8 10.500l4 4 4-4"/>'),plus:SV('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>'),haken:SV('<path d="M4 12l6 6L20 6" stroke-width="3.4"/>'),drei:SV('<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="4"/>')};
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,V=+((navigator.userAgent.match(/Version\/(\d+)/)||[])[1]||0);
let frag=null;if(APP)addEventListener('beforeinstallprompt',e=>{e.preventDefault();frag=e});
const anleitung=()=>{const l=IOS?[...(V>=27?[['striche','Links neben der Adresse auf die Striche tippen']]:V>=26?[['punkte','Neben der Adresse auf die Punkte tippen']]:[]),['teilen','„Teilen“'],...(V>=26?[['mehr','Pfeil nach unten, falls er da ist']]:[]),['plus','„Zum Home-Bildschirm“'],['haken','„Hinzufügen“']]:[['drei','Oben rechts auf die Punkte tippen'],['plus','„App installieren“']];
  auf(`<div class="mkopf"><img src="${window.__icon||''}" alt=""><h3>Raketenwerk auf den Homescreen</h3></div><ol class="mschritt">${l.map(([i,t])=>`<li>${IC[i]}<span>${t}</span></li>`).join('')}</ol><div class="reihe"><button class="kn mitte" data-m="zu">Ohne Installieren spielen</button>${IOS?'':'<button class="kn gut mitte" data-m="inst"><b>Installieren</b></button>'}</div>`)};
$('#blatt').addEventListener('click',async e=>{const b=e.target.closest('[data-m]');if(!b||performance.now()-K.blattZeit<350)return;const m=b.dataset.m;
  if(m==='zu')zu();if(m==='kopier'){const g=await kopier(jetzt);sag(g?(APP?'Kopiert. Setz den Code jetzt im anderen Spiel ein.':'Kopiert! Öffne jetzt die App am Homescreen und tipp dort auf „Spielstand einsetzen“.'):'Halt den Finger auf den Code, wähl alles aus und kopier ihn.')}
  if(m==='setz')setz();if(m==='mit')mit();if(m==='ein')ein();if(m==='los'){zu();$('#titel').hidden=true;K.start('rakete')}
  if(m==='inst'&&frag){const f=frag;frag=null;f.prompt();if((await f.userChoice.catch(()=>0))?.outcome==='accepted')zu()}});
$('#titel').addEventListener('click',e=>{const m=e.target.closest('[data-m]')?.dataset.m;if(m==='mit')mit();if(m==='ein')ein();if(m==='app')anleitung()});
K.mitTitel=da=>`${da?'<button class="leise" data-m="mit">Spielstand mitnehmen</button>':''}${APP||!da?'<button class="leise" data-m="ein">Spielstand einsetzen</button>':''}${APP&&!HOME?'<button class="leise" data-m="app">Auf den Homescreen</button>':''}`;
K.mitMenue=()=>`<div class="reihe" style="margin-bottom:8px"><button class="kn mitte" data-m="mit">Spielstand mitnehmen</button><button class="kn mitte" data-m="ein">Spielstand einsetzen</button></div>`;
if(APP){document.documentElement.classList.add('app');
  // Kamera-Aussparung nur auf der Seite freihalten, auf der sie wirklich ist
  const lage=()=>document.documentElement.classList.toggle('links',window.orientation===90);addEventListener('orientationchange',lage);addEventListener('resize',lage);lage();
  K.appStart=()=>{if(!HOME&&matchMedia('(pointer:coarse)').matches)anleitung()};
  // Eine ältere Fassung im Speicher darf nicht mehr starten, sonst öffnet sie den neuen Spielstand auf der kleinen Karte
  (async()=>{try{for(const k of await caches.keys()){if(!/^raketenwerk-[0-9a-f]+$/.test(k))continue;const c=await caches.open(k),x=await c.match('./');if(x&&+((await x.text()).match(/__n=(\d+)/)?.[1]||0)<window.__n)await c.delete('./')}}catch(e){}})();
  if('serviceWorker'in navigator){const w=navigator.serviceWorker;w.register('sw.js').then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{});
    w.addEventListener('controllerchange',async()=>{try{for(const k of await caches.keys()){if(!/^raketenwerk-[0-9a-f]+$/.test(k))continue;const x=await caches.match('./',{cacheName:k});if(!x)continue;const v=((await x.text()).match(/__v="(\w+)"/)||[])[1];if(v&&v!==window.__v&&!sessionStorage.getItem('neu'+v)){sessionStorage.setItem('neu'+v,1);K.sichern();location.reload();return}}}catch(e){}})}
  navigator.storage?.persist?.().catch?.(()=>{})}
K.mitTest={packe,code,lies};
}
