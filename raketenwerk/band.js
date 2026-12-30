// Förderband-Bausatz: Karte, Bänder, Maschinen, Kamera. Raketenwerk und Festungswerk bauen darauf auf.
// Bedienung: vom Gebäude oder Band weg ziehen legt ein Band, auf freiem Boden ziehen schiebt die Karte, zwei Finger zoomen.
function Bandwerk(o){
const N=o.N,DX=[1,0,-1,0],DY=[0,1,0,-1],BAU=o.BAU;
const E={S:null,zeit:0,B:30,cx:N/2,cy:N/2,w:0,h:0,wahl:null,offen:-1,weg:null,puff:[],blink:0};let spr={},pan=null,maus=[0,0];
const nr=(x,y)=>x<0||y<0||x>=N||y>=N?-1:y*N+x,nach=(i,d)=>nr(i%N+DX[d],(i/N|0)+DY[d]),kern=i=>o.LAGER.includes(i);
E.nr=nr;E.nach=nach;E.X=x=>(x-E.cx)*E.B+E.w/2;E.Y=y=>(y-E.cy)*E.B+E.h/2;const mx=i=>E.X(i%N+.5),my=i=>E.Y((i/N|0)+.5);E.mx=mx;E.my=my;
const nutzt=(t,k)=>BAU[t].mun?BAU[t].mun[k]:BAU[t].rez?.some(r=>r[0].includes(k));
const MASCH=c=>c.t!=='band'&&c.t!=='kreuz';E.masch=MASCH;
// ---- Ablauf ----
function rein(i,k,d){if(i<0)return false;if(kern(i))return o.liefern(k);const c=E.S.z[i];if(!c)return false;
 if(c.t==='band'){if(c.it||c.o.includes((d+2)%4))return false;c.it={k,t:0,d,o:c.o[c.n%c.o.length]};c.n++;return true}
 if(c.t==='kreuz'){const s='s'+d%2;if(c[s])return false;c[s]={k,t:0,d,o:d};return true}
 if(!nutzt(c.t,k))return false;if(BAU[c.t].mun)return laden(c,k);if((c.b[k]||0)>=4)return false;c.b[k]=(c.b[k]||0)+1;return true}
const laden=(c,k)=>{const n=BAU[c.t].mun[k];if((c.m||0)+n>BAU[c.t].voll)return false;c.m=(c.m||0)+n;c.mk=k;return true};
function stau(i,c,dt){const t=c.it;t.w=(t.w||0)+dt;if(t.w<1.5)return;let lang=0;for(const d of c.o){const m=E.S.z[nach(i,d)];if(!m||!MASCH(m))return;if(nutzt(m.t,t.k)){if(m.j||m.aus.length||BAU[m.t].mun)return;lang=1}}
 if(t.w<(lang?5:1.5))return;c.it=null;E.puff.push({i,t:0})}
E.step=dt=>{E.zeit+=dt;const Z=E.S.z,v=o.v()*dt;
 for(const i in Z){const c=Z[i],ii=+i;
  if(c.t==='band'){const t=c.it;if(!t)continue;if(!c.o.includes(t.o))t.o=c.o[0];if((t.t+=v)>=1){for(const d of[t.o,...c.o.filter(q=>q!==t.o)]){if(rein(nach(ii,d),t.k,d)){c.it=null;break}}if(c.it){t.t=1;stau(ii,c,dt)}}}
  else if(c.t==='kreuz'){for(const s of['s0','s1']){const t=c[s];if(t&&(t.t+=v)>=1){if(rein(nach(ii,t.d),t.k,t.d))c[s]=null;else t.t=1}}}
  else if(BAU[c.t].mun){if((c.gr=(c.gr||0)-dt)<=0){c.gr=.15;for(let d=0;d<4;d++){const b=Z[nach(ii,d)];if(b?.t==='band'&&b.it&&b.it.t>.3&&nutzt(c.t,b.it.k)&&laden(c,b.it.k)){b.it=null;break}}}}
  else if(BAU[c.t].z){if(!c.j&&c.aus.length<3){if(c.t==='bohr')c.j=o.erz[i];else for(const[a,out]of BAU[c.t].rez)if(a.every(k=>c.b[k]>0)){a.forEach(k=>c.b[k]--);c.j=out;break}}
   if(c.j&&(c.p+=o.tempo(c)/BAU[c.t].z*dt)>=1){c.p=0;c.aus.push(c.j);c.j=null}
   if(c.aus.length)for(let j=0;j<c.o.length;j++){const d=c.o[(c.n+j)%c.o.length];if(rein(nach(ii,d),c.aus[0],d)){c.aus.shift();c.n+=j+1;break}}}}
 if(E.weg&&E.weg.w.length>1){const r=26,s=dt*7,dx=maus[0]<r?-1:maus[0]>E.w-r?1:0,dy=maus[1]<r?-1:maus[1]>E.h-r?1:0;if(dx||dy){E.cx+=dx*s;E.cy+=dy*s;rand();zug(...maus)}}};
// ---- Bauen ----
const offenF=i=>i>=0&&!kern(i)&&(!o.gesperrt||!o.gesperrt(i));E.frei=i=>offenF(i)&&!E.S.z[i];
E.neuC=(t,out=[])=>({t,l:1,o:out,n:0,p:0,j:null,b:{},aus:[]});
E.setzen=(t,i)=>{const a=E.S.z[i],band=a?.t==='band'&&!BAU[t].mun;if(!E.frei(i)&&!band){K.toast(i>=0&&!kern(i)&&!offenF(i)?'Dieses Land gehört dir noch nicht':'Hier ist kein Platz');return false}if(t==='bohr'&&!o.erz[i]){K.toast('Bohrer gehören auf ein Erzfeld');return false}
 if(!o.zahlen(t))return false;E.S.z[i]=E.neuC(t,band?a.o:[]);K.ton(220,.12,'square',.08,330);return true};
E.abriss=i=>{const c=E.S.z[i];if(!c)return;if(MASCH(c))o.zurueck(c);delete E.S.z[i];K.ton(180,.1,'square',.06,90)};
E.ziehen=w=>{const Z=E.S.z;if(w.length<2)return;const R=[];for(let i=0;i+1<w.length;i++)R.push([0,1,2,3].find(d=>nach(w[i],d)===w[i+1]));
 const an=(c,f,d)=>{if(!c.o.includes(d)){c.o=c.o.filter(q=>{const z=nach(f,q);return z>=0&&(Z[z]||kern(z))});c.o.push(d)}};
 for(let i=0;i<w.length;i++){const f=w[i],c=Z[f],d=i<R.length?R[i]:R[i-1],ende=i===w.length-1;if(kern(f)){if(i)break;continue}if(!offenF(f))break;
  if(!c){Z[f]={t:'band',o:[d],n:0,it:null};continue}
  if(ende){if(c.t==='band'&&c.o.includes((d+2)%4))c.o=[d];break}if(c.t==='kreuz')continue;
  if(MASCH(c)){if(i||!BAU[c.t].z)break;an(c,f,d);continue}if(!i){an(c,f,d);continue}
  if(R[i-1]===d&&c.o.length===1&&c.o[0]%2!==d%2){const t=c.it;Z[f]={t:'kreuz',s0:null,s1:null};if(t&&t.d===c.o[0])Z[f]['s'+t.d%2]={...t,o:t.d};continue}c.o=[d]}
 K.ton(300,.07,'triangle',.1,420)};
// ---- Kamera und Finger ----
const rand=()=>{const vx=E.w/2/E.B,vy=E.h/2/E.B,f=(c,v)=>v*2>=N?N/2:Math.max(v-1,Math.min(N-v+1,c));E.cx=f(E.cx,vx);E.cy=f(E.cy,vy)};
E.kam=(dx,dy,f,x,y)=>{E.cx-=dx/E.B;E.cy-=dy/E.B;const b=Math.max(Math.min(E.w,E.h)/N,16,Math.min(70,E.B*f));E.cx+=(x-E.w/2)*(1/E.B-1/b);E.cy+=(y-E.h/2)*(1/E.B-1/b);E.B=b;rand()};
E.treff=(x,y)=>nr(Math.floor((x-E.w/2)/E.B+E.cx),Math.floor((y-E.h/2)/E.B+E.cy));
E.groesse=(w,h,d)=>{const alt=E.w;E.w=w;E.h=h;if(!alt||!E.los)E.B=Math.min(w,h)/o.sicht;E.los=1;rand();E.B=Math.max(E.B,Math.min(w,h)/N);for(const k of o.WARE)spr[k]=K.sprite(84,x=>ware(x,k));for(const t in BAU)spr[t]=K.sprite(150,x=>haus(x,t))};
const zug=(x,y)=>{const i=E.treff(x,y),w=E.weg.w;if(i<0)return;let n=0;while(w.at(-1)!==i&&n++<60){const l=w.at(-1),dx=i%N-l%N,dy=(i/N|0)-(l/N|0),d=Math.abs(dx)>=Math.abs(dy)?(dx>0?0:2):(dy>0?1:3),q=nach(l,d);if(w.at(-2)===q){w.pop();continue}if(w.length>1&&(kern(l)||(E.S.z[l]&&MASCH(E.S.z[l]))))break;w.push(q)}};
E.down=(x,y)=>{maus=[x,y];const i=E.treff(x,y);E.weg=pan=null;if(E.wahl==='abriss'){if(i>=0)E.abriss(i);pan={ab:1};return}if(i>=0&&E.S.z[i]&&E.S.z[i].t!=='kreuz'&&(E.S.z[i].t==='band'||BAU[E.S.z[i].t].z))E.weg={w:[i]};else pan={x,y,x0:x,y0:y,i}};
E.move=(x,y)=>{maus=[x,y];if(E.weg){zug(x,y);return}if(!pan)return;if(pan.ab){const i=E.treff(x,y);if(i>=0)E.abriss(i);return}if(pan.an||Math.hypot(x-pan.x0,y-pan.y0)>9){pan.an=1;E.kam(x-pan.x,y-pan.y,1,x,y);pan.x=x;pan.y=y}};
E.up=(x,y,ab)=>{const w=E.weg?.w,p=pan;E.weg=pan=null;if(ab||p?.ab||p?.an)return;if(w&&w.length>1){E.offen=-1;E.ziehen(w);E.wahl=null;return}
 const i=w?w[0]:p?p.i:-1;if(i<0)return;const c=E.S.z[i];if(o.tipp?.(i))return;if(c&&c.t==='band'&&E.wahl)E.setzen(E.wahl,i);else if(c&&MASCH(c)){E.offen=E.offen===i?-1:i;E.wahl=null}else if(E.wahl)E.setzen(E.wahl,i);else{E.offen=-1;if(o.erz[i]&&!c)K.toast('Erst unten „Bohrer“ antippen')}};
// ---- Zeichnen ----
const sieht=i=>{const x=mx(i),y=my(i),b=E.B;return x>-b&&y>-b&&x<E.w+b&&y<E.h+b};
E.bild=(x,k,a,b,s)=>x.drawImage(spr[k],a-s/2,b-s/2,s,s);
E.boden=x=>{const B=E.B;x.fillStyle=o.farbe[0];x.fillRect(0,0,E.w,E.h);x.fillStyle=o.farbe[1];x.fillRect(E.X(0),E.Y(0),N*B,N*B);x.fillStyle=o.farbe[2];const a=Math.max(0,Math.floor(E.cx-E.w/2/B)),b=Math.max(0,Math.floor(E.cy-E.h/2/B)),c=Math.min(N,Math.ceil(E.cx+E.w/2/B)),d=Math.min(N,Math.ceil(E.cy+E.h/2/B));
 for(let j=b;j<d;j++)for(let i=a+(a+j)%2;i<c;i+=2)x.fillRect(E.X(i),E.Y(j),B+.5,B+.5);
 for(const i in o.erz){if(!sieht(+i))continue;const e=o.erz[i],p=mx(+i),q=my(+i);x.fillStyle={eisen:'#4d6072',kupfer:'#84462a',sand:'#a5813a',kohle:'#2a3138'}[e];K.rr(x,p-B*.47,q-B*.47,B*.94,B*.94,B*.2);x.fill();E.bild(x,e,p-.2*B,q-.18*B,B*.38);E.bild(x,e,p+.2*B,q-.02*B,B*.44);E.bild(x,e,p-.12*B,q+.23*B,B*.36)}};
E.draw=(x,dt)=>{const B=E.B,Z=E.S.z;E.blink+=dt*3;const bl=E.blink,L=[];for(const i in Z)if(sieht(+i))L.push([+i,Z[i]]);x.lineCap='round';
 const S=(i,d,g)=>{const a=mx(i),b=my(i);g.moveTo(a,b);g.lineTo(a+DX[d]*B/2,b+DY[d]*B/2)};x.beginPath();
 for(const[i,c]of L){if(c.t==='kreuz'){for(let d=0;d<4;d++)S(i,d,x);continue}for(const d of c.o)S(i,d,x);if(c.t==='band')for(let d=0;d<4;d++){const q=Z[nach(i,(d+2)%4)];if(q&&(q.t==='kreuz'||q.o.includes(d)))S(i,(d+2)%4,x)}}
 x.strokeStyle='#12181c';x.lineWidth=B*.74;x.stroke();x.strokeStyle='#56646b';x.lineWidth=B*.62;x.stroke();
 const ph=(E.zeit*o.v())%1;x.strokeStyle='#8fa0a6';x.lineWidth=Math.max(1.3,B*.06);x.beginPath();for(const[i,c]of L){if(c.t==='kreuz')continue;for(const d of c.o){const a=mx(i)+DX[d]*B*ph*.5,b=my(i)+DY[d]*B*ph*.5,s=B*.13;x.moveTo(a-DX[d]*s-DY[d]*s,b-DY[d]*s+DX[d]*s);x.lineTo(a,b);x.lineTo(a-DX[d]*s+DY[d]*s,b-DY[d]*s-DX[d]*s)}}x.stroke();
 const it=(i,t)=>{const a=t.t<.5?-DX[t.d]*(.5-t.t):DX[t.o]*(t.t-.5),b=t.t<.5?-DY[t.d]*(.5-t.t):DY[t.o]*(t.t-.5);E.bild(x,t.k,mx(i)+a*B,my(i)+b*B,B*.62)};
 for(const[i,c]of L){if(c.t==='band'&&c.it)it(i,c.it);if(c.t==='kreuz'){if(c.s1)it(i,c.s1);x.strokeStyle='#ffc93c';x.lineWidth=2;const a=mx(i),b=my(i),q=B*.33;x.beginPath();x.moveTo(a-q,b-q);x.lineTo(a+q,b-q);x.moveTo(a-q,b+q);x.lineTo(a+q,b+q);x.stroke();if(c.s0)it(i,c.s0)}}
 o.lagerBild(x);
 for(let q=E.puff.length;q--;){const e=E.puff[q];if((e.t+=dt*2)>1){E.puff.splice(q,1);continue}x.globalAlpha=1-e.t;x.fillStyle='#fff';x.beginPath();x.arc(mx(e.i),my(e.i),B*(.2+.25*e.t),0,7);x.fill();x.globalAlpha=1}
 for(const[i,c]of L){if(!MASCH(c))continue;const a=mx(i),b=my(i),D=BAU[c.t],g=B*(c.j?1+.03*Math.sin(bl*4):1);E.bild(x,c.t,a,b,g);
  if(c.t==='bohr'&&c.j){x.save();x.translate(a,b-B*.02);x.scale(B/100,B/100);x.fillStyle='#6b4e00';x.beginPath();x.arc(0,0,30,0,7);x.fill();x.rotate(bl*1.5);x.fillStyle='#fff3c4';x.beginPath();for(let q=0;q<3;q++){x.rotate(Math.PI*2/3);x.moveTo(-9,0);x.lineTo(9,0);x.lineTo(0,-29)}x.fill();x.restore()}
  if(D.z){const m=c.j||c.aus[0];if(m&&c.t!=='bohr')E.bild(x,m,a,b,B*.48);if(c.j){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(a-B*.36,b+B*.28,B*.72,B*.09);x.fillStyle='#fff';x.fillRect(a-B*.36,b+B*.28,B*.72*c.p,B*.09)}
   if(!c.o.length&&Math.sin(bl*2)>-.3){x.fillStyle='#fff';x.beginPath();x.arc(a+B*.36,b-B*.36,B*.2,0,7);x.fill();x.fillStyle='#d8432b';x.font=`800 ${B*.34}px system-ui`;x.textAlign='center';x.fillText('!',a+B*.36,b-B*.24)}}
  o.extra?.(x,i,c,a,b)
  if(c.l>1){x.fillStyle='#fff';for(let l=1;l<c.l;l++){x.beginPath();x.arc(a-B*.34+(l-1)*B*.17,b-B*.34,B*.06,0,7);x.fill()}}}
 if(E.wahl==='bohr'){x.strokeStyle='#fff';x.lineWidth=2.5;for(const i in o.erz)if(E.frei(+i)&&sieht(+i)){const q=B*(.42+.04*Math.sin(bl*2));K.rr(x,mx(+i)-q,my(+i)-q,q*2,q*2,B*.18);x.stroke()}}
 if(E.offen>=0&&Z[E.offen]){x.strokeStyle='#fff';x.lineWidth=3;K.rr(x,mx(E.offen)-B*.5,my(E.offen)-B*.5,B,B,B*.2);x.stroke()}
 if(E.weg&&E.weg.w.length>1){x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=B*.34;x.lineJoin='round';x.beginPath();E.weg.w.forEach((i,n)=>x[n?'lineTo':'moveTo'](mx(i),my(i)));x.stroke();const e=E.weg.w.at(-1);x.fillStyle='#ffc93c';x.beginPath();x.arc(mx(e),my(e),B*.26,0,7);x.fill()}};
E.start=S=>{E.S=S;E.zeit=0;E.wahl=null;E.offen=-1;E.weg=pan=null;E.puff=[];E.los=0;E.cx=E.cy=N/2};
E.weg2=l=>{const w=[];for(const[x,y]of l){const z=nr(x,y);if(!w.length){w.push(z);continue}while(w.at(-1)!==z){const q=w.at(-1),dx=x-q%N,dy=y-(q/N|0);w.push(nach(q,dx?dx>0?0:2:dy>0?1:3))}}return w};
return E}
