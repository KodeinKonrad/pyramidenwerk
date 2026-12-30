// Gemeinsames für alle drei Proben: Auswahl, Bildschleife, Speichern, Knöpfe, Töne
const K={spiele:{},rand:Math.random};
{
const $=s=>document.querySelector(s),cv=$('#cv'),c=cv.getContext('2d');
let g=null,W=0,H=0,D=1,last=0,uiT=0,saveT=0,druck=0,hk='',ht='',ac=null,lauf=0;
const key=n=>'fabrikproben-'+n;
K.fmt=n=>{n=Math.floor(n);const f=(v,e)=>v.toLocaleString('de-DE',{maximumFractionDigits:v<10?2:v<100?1:0})+e;
  return n<1e4?n.toLocaleString('de-DE'):n<1e6?f(n/1e3,' Tsd.'):n<1e9?f(n/1e6,' Mio.'):n<1e12?f(n/1e9,' Mrd.'):f(n/1e12,' Bio.')};
K.lesen=n=>{try{return JSON.parse(localStorage.getItem(key(n)))}catch(e){return null}};
K.ac=()=>ac;
K.sichern=()=>{if(!g)return;if(g.oeffnen){g.sichern();return}g.S.zeit=Date.now();try{localStorage.setItem(key(g.name),JSON.stringify(g.S))}catch(e){}};
// Töne
K.ton=(f,d=.08,typ='triangle',v=.12,zu=0)=>{if(K.tonAus||!ac||ac.state!=='running')return;const t=ac.currentTime;if(t-lauf<.03)return;lauf=t;
  const o=ac.createOscillator(),a=ac.createGain();o.type=typ;o.frequency.setValueAtTime(f,t);if(zu)o.frequency.exponentialRampToValueAtTime(zu,t+d);
  a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d)};
addEventListener('pointerup',()=>{try{if(navigator.audioSession)navigator.audioSession.type='playback';ac=ac||new(window.AudioContext||webkitAudioContext)();if(ac.state!=='running')ac.resume()}catch(e){}},true);
// Bilder für Knöpfe, einmal gezeichnet
const bilder={};
K.bild=(id,f)=>{if(!bilder[id]){const b=document.createElement('canvas');b.width=b.height=132;const x=b.getContext('2d');x.translate(66,66);x.scale(1.2,1.2);f(x);bilder[id]=b.toDataURL()}return `<img alt="" src="${bilder[id]}">`};
K.sprite=(px,f)=>{const b=document.createElement('canvas');b.width=b.height=Math.ceil(px);const x=b.getContext('2d');x.translate(px/2,px/2);x.scale(px/100,px/100);f(x);return b};
K.rr=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h)};
let tt=0;K.toast=s=>{const e=$('#toast');e.textContent=s;e.style.opacity=1;clearTimeout(tt);tt=setTimeout(()=>e.style.opacity=0,2600)};
// Blatt über dem Spiel; das Spiel hält solange an
K.offen=false;
K.blatt=h=>{$('#blatt').hidden=false;$('#blatt>div').innerHTML=h;K.offen=true;K.blattZeit=performance.now()};
K.zu=()=>{$('#blatt').hidden=true;K.offen=false};
let rollt=0;$('#spiel').addEventListener('scroll',()=>rollt=performance.now(),true);
K.ui=()=>{if(!g||druck||performance.now()-rollt<350)return;const a=g.kopf(),b=g.tafel();if(!g.gl&&a!==hk)$('#kinfo').innerHTML=hk=a;if(b!==ht){const t=$('#tafel'),s=t.scrollTop,q=t.querySelector('.werkz,.vorrat'),l=q?q.scrollLeft:0,kl=q?.className;t.innerHTML=ht=b;if(s)t.scrollTop=s;if(l){const n=t.querySelector('.werkz,.vorrat');if(n&&n.className===kl)n.scrollLeft=l;rollt=0}}};
const klick=e=>{const b=e.target.closest('[data-a]');if(!b||!g)return;
  if($('#blatt').contains(b)&&performance.now()-K.blattZeit<350)return; // kein versehentliches Wählen
  g.klick(b.dataset.a,b.dataset.v);druck=0;K.ui()};
$('#tafel').addEventListener('click',klick);$('#blatt').addEventListener('click',klick);$('#kinfo').addEventListener('click',klick);$('#neben').addEventListener('click',klick);
$('#spiel').addEventListener('pointerdown',e=>{if(!e.target.closest('#cv'))druck=1});
for(const t of['pointerup','pointercancel'])addEventListener(t,()=>setTimeout(()=>druck=0,80));
const ort=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};let pid=null,p2=null,q1=null,q2=null;
cv.addEventListener('pointerdown',e=>{if(!g)return;if(pid===-1&&e.isPrimary)pid=null;if(pid!==null){if(p2===null&&g.kam&&pid!==-1){p2=e.pointerId;q2=ort(e);g.up(0,0,true)}return}pid=e.pointerId;try{cv.setPointerCapture(pid)}catch(x){}q1=ort(e);g.down(...q1)});
cv.addEventListener('pointermove',e=>{if(p2!==null){if(e.pointerId!==pid&&e.pointerId!==p2)return;const a=[...q1],b=[...q2];if(e.pointerId===pid)q1=ort(e);else q2=ort(e);const h=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1]);g.kam((q1[0]+q2[0]-a[0]-b[0])/2,(q1[1]+q2[1]-a[1]-b[1])/2,h(q1,q2)/Math.max(9,h(a,b)),(q1[0]+q2[0])/2,(q1[1]+q2[1])/2);return}
  if(e.pointerId===pid)for(const q of(e.getCoalescedEvents?.()||[]).concat(e))g.move(...ort(q))});
const hoch=e=>{if(p2!==null){if(e.pointerId===pid||e.pointerId===p2){p2=null;pid=-1}return}if(pid===-1){pid=null;return}if(e.pointerId!==pid)return;pid=null;g?.up(...ort(e),e.type==='pointercancel');K.ui()};
cv.addEventListener('pointerup',hoch);cv.addEventListener('pointercancel',hoch);
document.addEventListener('touchmove',e=>{if(!e.target.closest('#tafel,#blatt,#kinfo'))e.preventDefault()},{passive:false});
document.addEventListener('gesturestart',e=>e.preventDefault());
const mass=()=>{if(!g)return;const r=$('#feld').getBoundingClientRect(),d=Math.min(3,devicePixelRatio||1);if(r.width<10||(r.width===W&&r.height===H&&d===D))return;
  W=r.width;H=r.height;D=d;if(g.gl){cv.width=cv.height=1;g.groesse(W,H,D);return}cv.width=Math.round(W*D);cv.height=Math.round(H*D);g.groesse(W,H,D)};
const bild=t=>{requestAnimationFrame(bild);if(!g)return;mass();if(g.gl){const d=(t-last)/1000;last=t;if(!K.halt)g.bild(d);if((uiT+=d)>.2){uiT=0;K.ui()}return}const dt=Math.min(.05,(t-last)/1000||0);last=t;
  if(!K.halt){if(!K.offen)g.step(dt);if((uiT+=dt)>.2){uiT=0;K.ui()}if((saveT+=dt)>5){saveT=0;K.sichern()}}
  c.setTransform(D,0,0,D,0,0);g.draw(c,W,H,dt)};
requestAnimationFrame(bild);
K.start=(n,neu)=>{const s=K.spiele[n],alt=neu?null:K.lesen(n);s.name=n;K.tonAus=false;$('#gl').hidden=!s.gl;if(!s.oeffnen)s.S=Object.assign(s.neu(),alt||{});
  $('#menu').hidden=true;const sp=$('#spiel');sp.hidden=false;for(const k in s.farben){sp.style.setProperty('--'+k,s.farben[k]);$('#blatt').style.setProperty('--'+k,s.farben[k])}
  document.body.style.background=s.farben.p;W=0;hk=ht='';K.zu();g=s;pid=p2=null;if(s.oeffnen)s.oeffnen(neu,K.konto&&!s.lokal()?K.konto:null);else s.start(alt?Math.max(0,(Date.now()-alt.zeit)/1000):0);mass();K.ui();if(!s.oeffnen)K.sichern()};
K.menu=()=>{if(g){if(g.zuMachen)g.zuMachen();else K.sichern();g=null}K.zu();$('#spiel').hidden=true;$('#menu').hidden=true;const t=$('#titel'),r=K.spiele.rakete;t.hidden=false;document.body.style.background='#0a101e';let a=null;try{a=r.lokal()||(K.konto?JSON.parse(K.konto.s):null)}catch(e){}
  $('#tknopf').innerHTML=(a?`<button data-t="los">Weiterbauen</button><p>${r.zahlS(a)}</p><div><button class="leise" data-t="neu">Neu anfangen</button>`:'<button data-t="los">Rakete bauen</button><div>')+'<button class="leise" data-t="proben">Zugwerk und Festungswerk</button>'+(K.mitTitel?.(!!a)||'')+'</div>';titelBild()};
const titelBild=()=>{const b=$('#titel canvas'),r=b.getBoundingClientRect(),d=Math.min(3,devicePixelRatio||1),w=r.width,h=r.height;if(!w)return;b.width=w*d;b.height=h*d;const x=b.getContext('2d');x.scale(d,d);x.fillStyle=MAL.V(x,0,0,0,h,'#0a101e','#14233f','#2c4470','#e8602a');x.fillRect(0,0,w,h);let s=3;const z=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<90;i++){x.globalAlpha=z()*.9;MAL.O(x,'#fff',z()*w,z()*h*.5,z()*1.3+.3)}x.globalAlpha=1;
  const quer=w>h,q=Math.min(w,h),bo=h*(quer?.86:.62);MAL.O(x,MAL.C(x,w*(quer?.93:.82),h*(quer?.17:.25),q*.09,'#fffbe8','#e9e2c4'),w*(quer?.93:.82),h*(quer?.17:.25),q*.075);
  const berg=(f,y,a)=>{x.fillStyle=f;x.beginPath();x.moveTo(0,h);for(let i=0;i<=12;i++)x.lineTo(w*i/12,y-(Math.sin(i*1.7+a)+Math.sin(i*.8+a*2))*q*.03);x.lineTo(w,h);x.fill()};berg('#1d2f52',bo-q*.06,1);berg('#142340',bo-q*.01,3);
  for(let i=0;i<9;i++){const a=w*(i+.2+z()*.4)/9,g=q*(.05+z()*.09),e=q*(.05+z()*.05);if(Math.abs(a-w*(quer?.76:.5))<q*.2)continue;x.fillStyle='#0c1528';x.fillRect(a,bo-g,e,g+9);x.fillRect(a+e*.7,bo-g*1.7,e*.18,g);x.fillStyle='#ff9a3d';for(let u=0;u<3;u++)if(z()<.8)x.fillRect(a+e*(.15+u*.27),bo-g*.65,e*.14,e*.14)}
  x.fillStyle=MAL.V(x,0,bo,0,h,'#0c1528','#0a101e');x.fillRect(0,bo,w,h);x.save();x.translate(w*(quer?.76:.5),bo+q*.02);const k=q/(quer?190:235);x.scale(k,k);x.fillStyle=MAL.C(x,0,-50,130,'rgba(232,110,50,.5)','rgba(232,80,26,0)');x.fillRect(-140,-190,280,280);MAL.rakete(x,1,3,3);x.restore()};
addEventListener('resize',()=>{if(!$('#titel').hidden&&K.spiele.rakete)titelBild()});
$('#titel').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;const a=b.dataset.t;if(a==='proben'){$('#titel').hidden=true;K.proben();return}if(a==='neu'&&!b.dataset.ja){b.dataset.ja=1;b.textContent='Wirklich alles neu? Noch einmal tippen';return}$('#titel').hidden=true;K.start('rakete',a==='neu')});
K.proben=()=>{K.zu();$('#spiel').hidden=true;const m=$('#menu');m.hidden=false;
  m.innerHTML=Object.entries(K.spiele).filter(q=>!q[1].gl).map(([n,s])=>`<section style="background:${s.farben.f}"><canvas data-n="${n}"></canvas><div><h2>${s.titel}</h2><p>${s.text}</p><button data-s="${n}">${K.lesen(n)?'Weiter':'Spielen'}</button>${K.lesen(n)?`<button class="neu" data-s="${n}" data-neu="1">Neu anfangen</button>`:''}</div></section>`).join('')+'<button class="heim" data-heim="1">‹ Raketenwerk</button>';
  malen()};
const malen=()=>{for(const b of document.querySelectorAll('#menu canvas')){const r=b.getBoundingClientRect(),d=Math.min(3,devicePixelRatio||1);b.width=r.width*d;b.height=r.height*d;const x=b.getContext('2d');x.scale(d,d);K.spiele[b.dataset.n].poster(x,r.width,r.height)}};
cv.addEventListener('wheel',e=>{if(g?.kam){e.preventDefault();g.kam(0,0,Math.exp(-e.deltaY/400),...ort(e))}},{passive:false});
addEventListener('resize',()=>{if(!g)malen()});
$('#menu').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.heim){K.menu();return}if(b.dataset.neu&&!b.dataset.ja){b.dataset.ja=1;b.textContent='Wirklich neu?';return}K.start(b.dataset.s,b.dataset.neu)});
$('#zur').addEventListener('click',()=>K.menu());
addEventListener('pagehide',()=>K.sichern());document.addEventListener('visibilitychange',()=>{if(document.hidden)K.sichern()});
}
