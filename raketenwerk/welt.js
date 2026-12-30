// Raketenwerk, Teil 1: Spieldaten und die Fabrik selbst (ohne Bild)
const RW={};
{
const N=150,P=30,MI=75,DX=[1,0,-1,0],DY=[0,1,0,-1];
// ---- Waren ---- Reihenfolge nicht ändern: Nummern stehen im Spielstand
const W=['eisen','kupfer','sand','kohle','platte','draht','glas','motor','chip','stahl','robo','trieb','kuppel','titan','oel','titanp','plast','sprit','kabel','rechner','huelle','solar','antrieb'],
 NAME=['Eisenerz','Kupfererz','Sand','Kohle','Platten','Draht','Glas','Motoren','Chips','Stahl','Roboter','Triebwerke','Kuppeln','Titanerz','Öl','Titanplatten','Kunststoff','Treibstoff','Kabel','Rechner','Hüllen','Solarzellen','Ionenantriebe'],
 STUFE=[0,0,0,0,1,1,1,2,2,2,3,3,3,0,0,2,2,2,3,4,4,3,5],KN=W.length,ID={};W.forEach((w,i)=>ID[w]=i);
const k=(...a)=>a.map(w=>ID[w]);
const REZ={ofen:[[k('eisen'),ID.platte],[k('kupfer'),ID.draht],[k('sand'),ID.glas],[k('titan'),ID.titanp]],
 raff:[[k('oel','kohle'),ID.plast],[k('oel'),ID.sprit]],
 mont:[[k('rechner','trieb'),ID.antrieb],[k('chip','kabel'),ID.rechner],[k('titanp','plast'),ID.huelle],[k('glas','chip'),ID.solar],[k('motor','chip'),ID.robo],[k('stahl','motor'),ID.trieb],[k('stahl','glas'),ID.kuppel],[k('draht','plast'),ID.kabel],[k('platte','draht'),ID.motor],[k('draht','glas'),ID.chip],[k('platte','kohle'),ID.stahl]]};
const BAU={bohr:{n:'Bohrer',k:{platte:4},z:2},ofen:{n:'Ofen',k:{platte:8},z:1.5},mont:{n:'Monteur',k:{platte:10,draht:10},z:2.4},raff:{n:'Raffinerie',k:{stahl:15,motor:8},z:2},port:{n:'Drohnenport',k:{platte:20,motor:6,chip:10},z:0}};
const NUTZT={};for(const t in REZ){const u=NUTZT[t]=new Uint8Array(KN);for(const[a]of REZ[t])for(const w of a)u[w]=1}
// ---- Karte ---- 5 mal 5 Grundstücke zu 30 mal 30 Feldern, das Lager in der Mitte
// Die Karte ist zweimal gewachsen: 50 Felder breit bis Fassung 3 (ver 2), 100 bis Fassung 5 (ver 3), jetzt 150 (ver 4). weit1() und weit2() sagen, wo eine alte Spalte oder Zeile danach liegt; dazwischen ist neuer Platz. Nie ändern, sonst passen alte Spielstände nicht mehr
const M=100,weit1=x=>{const q=x/10|0,r=x%10;return q!==2?q*20+5+r:r<4?42+r:r<6?45+r:48+r},weit2=x=>{const q=x/20|0;return q!==2?q*30+5+x%20:x<47?x+23:x<49?x+24:x<51?x+25:x<53?x+26:x+27},weit=x=>weit2(weit1(x));
const erz=new Int8Array(N*N).fill(-1),e1=new Int8Array(M*M).fill(-1),voll=(w,x,y,b,h)=>{for(let j=0;j<h;j++)for(let i=0;i<b;i++)e1[(y+j)*M+x+i]=ID[w]},blk=(w,x,y,b,h)=>voll(w,weit1(x),weit1(y),weit1(x+b-1)-weit1(x)+1,weit1(y+h-1)-weit1(y)+1);
for(const q of[['eisen',21,21,2,2],['eisen',23,21,1,1],['kupfer',27,27,2,2],['kupfer',27,26,1,1],['sand',34,23,3,3],['kohle',13,23,3,3],['eisen',23,12,4,3],['kupfer',23,35,4,3],['sand',12,12,3,2],['kupfer',16,15,2,3],['kohle',35,12,3,2],['eisen',31,15,2,3],['eisen',12,36,3,2],['sand',16,31,2,3],['kohle',35,36,3,2],['kupfer',31,32,2,3],
 ['titan',3,3,4,3],['oel',13,3,3,3],['eisen',22,2,5,4],['titan',33,4,3,3],['oel',43,3,4,3],['kupfer',3,13,3,4],['kohle',43,13,4,4],['oel',3,24,3,3],['titan',44,23,3,4],['sand',3,33,4,4],['eisen',43,34,4,3],['oel',3,43,4,3],['titan',13,44,4,3],['kupfer',23,44,4,4],['oel',34,44,3,3],['titan',43,43,4,4]])blk(...q);voll('eisen',43,43,4,4);voll('kupfer',53,53,4,4);for(let y=0;y<M;y++)for(let x=0;x<M;x++)erz[weit2(y)*N+weit2(x)]=e1[y*M+x];
for(const[a,b]of[[1,N],[N,1]])for(let j=0;j<N;j++)for(let q=0;q<M-1;q++){const u=weit2(q),v=weit2(q+1),w=erz[u*a+j*b];if(v-u>1&&v-u<4&&w>=0&&w===erz[v*a+j*b])for(let g=u+1;g<v;g++)erz[g*a+j*b]=w} // Lücken mitten in einem Feld füllen
const LAGER=new Uint8Array(N*N);for(const[x,y]of[[74,74],[75,74],[74,75],[75,75]])LAGER[y*N+x]=1;
const par=i=>((i/N|0)/P|0)*5+(i%N/P|0),ring=p=>Math.max(Math.abs(p%5-2),Math.abs((p/5|0)-2));
const nach=(i,d)=>{const x=i%N+DX[d],y=(i/N|0)+DY[d];return x<0||y<0||x>=N||y>=N?-1:y*N+x};
// ---- Missionen ----
const MISSION=[{n:'Testflug',st:[['Startrampe',{stahl:40,platte:100}],['Rumpf',{stahl:60,trieb:15}],['Kapsel',{kuppel:20,chip:50}],['Mannschaft',{robo:25,trieb:15}]],lohn:'Neues Land ganz außen mit Titan und Öl, dazu Drohnen und die Raffinerie'},
 {n:'Satellit',st:[['Booster',{stahl:180,trieb:60}],['Tank',{sprit:120,platte:450}],['Satellit',{solar:60,huelle:45,chip:120}]],lohn:'Erzradar: Alle Bohrer arbeiten 25 % schneller'},
 {n:'Raumstation',st:[['Schwere Booster',{stahl:900,trieb:270}],['Großer Tank',{sprit:600,huelle:180}],['Wohnmodul',{kuppel:180,robo:180}],['Technikmodul',{rechner:120,solar:240}]],lohn:'Labor im All: Forschen kostet 25 % weniger'},
 {n:'Mondbasis',st:[['Schwere Booster',{trieb:800,stahl:2000}],['Großer Tank',{sprit:1750,kabel:800}],['Mondlander',{huelle:900,rechner:350}],['Mondbasis',{kuppel:600,solar:800,robo:600}]],lohn:'Mondlegierung: Alle Maschinen arbeiten 25 % schneller'},
 {n:'Flug zum Mars',st:[['Ionenstufe',{antrieb:480,stahl:4800}],['Riesentank',{sprit:5600,huelle:1600}],['Marslander',{huelle:2000,rechner:1440}],['Siedler',{kuppel:2000,solar:2400,robo:2000}]],lohn:'Frachtflüge zum Mars: Jeder macht dein ganzes Werk 5 % schneller, ohne Ende'}];
const mission=m=>m<5?MISSION[m]:{n:'Frachtflug '+(m-4),st:[['Ionenstufe',{antrieb:200+100*(m-4),stahl:1500+700*(m-4)}],['Tank',{sprit:1500+600*(m-4)}],['Fracht',{[['robo','solar','rechner','kuppel'][m%4]]:600+300*(m-4),huelle:600+250*(m-4)}]],lohn:'Dein ganzes Werk arbeitet 5 % schneller'};
const F=(n,d,m,a,ko)=>({n,d,m,a,ko}),h=(b,f,l)=>Math.round(b*f**l);
const FORSCH={mont:F('Monteur','Baut aus zwei Waren eine neue',1,0,()=>({platte:20,draht:20})),kopie:F('Bauplan kopieren','Roboter bauen Teile deiner Fabrik noch einmal',1,0,()=>({robo:5})),
 raff:F('Raffinerie','Macht aus Öl Treibstoff, mit Kohle Kunststoff',1,1,()=>({stahl:60,chip:30})),
 band:F('Schnellere Bänder','+30 % Tempo',6,0,l=>({motor:h(6,1.9,l)})),bohr:F('Bessere Bohrer','+35 % für alle',8,0,l=>({platte:h(30,1.9,l),draht:h(20,1.9,l)})),
 ofen:F('Heißere Öfen','+35 % für alle',8,0,l=>({platte:h(40,1.9,l),motor:h(4,1.9,l)})),montl:F('Flinke Monteure','+35 % für alle',8,0,l=>({motor:h(8,1.8,l),chip:h(5,1.8,l)})),
 raffl:F('Größere Raffinerien','+35 % für alle',6,1,l=>({stahl:h(40,1.8,l),plast:h(20,1.8,l)})),drohne:F('Bessere Drohnen','Mehr Ladung, mehr Tempo',8,1,l=>({robo:h(8,1.7,l),chip:h(20,1.7,l)}))};
const PERK={band:['Rollenlager','Bänder +8 %',5],dreh:['Feinschliff','Alle Maschinen +8 %',10],spar:['Leichtbau','Gebäude 10 % billiger',4],offl:['Nachtschicht','Auszeit bringt mehr und länger',5],lad:['Frachtnetz','Drohnen tragen 2 mehr',5],gluck:['Glücksgriff','5 % der Waren zählen doppelt',5]};
// ---- Zustand ----
const E=Object.assign(RW,{N,P,MI,weit,DX,DY,W,NAME,STUFE,KN,ID,REZ,BAU,erz,LAGER,par,ring,nach,MISSION,mission,FORSCH,PERK,Z:[],order:[],masch:[],ports:[],v:new Float64Array(KN),topo:0,puff:[],zeit:0});
let S,binT=0;const bins=[];
E.neuC=(i,t,o,r)=>({i,x:i%N+.5,y:(i/N|0)+.5,t,o:o||[],n:0,r:r??-1,k:-1,tt:0,d:0,q:0,w:0,k2:-1,t2:0,d2:0,p:0,j:-1,b:t==='band'||t==='kreuz'||t==='port'?null:new Int16Array(KN),aus:[],ein:[],wz:[-9,-9,-9,-9],ld:-1,dr:[],z:0,koh:0,a:0,rauch:0});
E.neu=()=>{const Z=E.Z,o=[],ges=new Uint8Array(N*N);E.masch=[];E.ports=[];
 const st=[];for(let s=0;s<Z.length;s++){if(!Z[s]||ges[s])continue;st.push([s,0]);ges[s]=1;while(st.length){const e=st.at(-1),c=Z[e[0]],aus=c.t==='kreuz'?[0,1,2,3]:c.o;if(e[1]<aus.length){const n=nach(e[0],aus[e[1]++]);if(n>=0&&Z[n]&&!ges[n]){ges[n]=1;st.push([n,0])}}else{o.push(c);st.pop()}}}
 for(const c of o)if(c.t!=='band'&&c.t!=='kreuz'){E.masch.push(c);if(c.t==='port')E.ports.push(c)}E.masch.sort((a,b)=>a.i-b.i);E.order=o;E.topo++};
E.tempoB=()=>2.3*1.3**(S.f.band||0)*(1+.08*(S.pk.band||0))*(1+.05*Math.max(0,S.mi-5));
E.tempo=t=>1.35**(S.f[t==='mont'?'montl':t==='raff'?'raffl':t]||0)*(1+.08*(S.pk.dreh||0))*(1+.05*Math.max(0,S.mi-5))*(S.mi>=4?1.25:1)*(t==='bohr'&&S.mi>=2?1.25:1);
E.ladung=()=>4+2*(S.f.drohne||0)+2*(S.pk.lad||0);E.kosten=t=>{const f=1-.1*(S.pk.spar||0),r={};for(const w in BAU[t].k)r[w]=Math.max(1,Math.round(BAU[t].k[w]*f));return r};
const liefern=(k,n=1)=>{if(S.pk.gluck&&Math.random()<.05*S.pk.gluck)n*=2;E.v[k]+=n;S.ges[W[k]]=(S.ges[W[k]]||0)+n;bins[bins.length-1][k]+=n;return true};
E.nutzt=(c,k)=>{if(c.t==='port')return true;if(c.r>=0)return REZ[c.t]&&REZ[c.t][c.r][0].includes(k);return NUTZT[c.t]?NUTZT[c.t][k]===1:false};
// Nimmt das Feld i diese Ware gerade an? Ein Band ist erst zu, wenn die Ware darauf steht
const offenF=(i,k,d)=>{if(i<0)return false;if(LAGER[i])return true;const c=E.Z[i];if(!c)return false;if(c.t==='band')return!(c.k>=0&&c.tt>=1)&&!c.o.includes((d+2)%4);if(c.t==='kreuz')return d%2?!(c.k2>=0&&c.t2>=1):!(c.k>=0&&c.tt>=1);if(c.t==='port')return c.ein.length<24;return E.nutzt(c,k)&&c.b[k]<6};
// Abzweigung: reihum, volle Wege werden übersprungen
const weiche=(c,k,nicht=-1)=>{const n=c.o.length;for(let j=0;j<n;j++){const d=c.o[(c.n+j)%n];if(d!==nicht&&offenF(nach(c.i,d),k,d)){c.n+=j+1;return d}}return -1};
function rein(i,k,d,rest){if(i<0)return false;if(LAGER[i])return liefern(k);const c=E.Z[i];if(!c)return false;
 if(c.t==='band'){for(let j=0;j<c.o.length;j++)if(c.o[j]===(d+2)%4)return false;c.wz[d]=E.zeit;if(c.k>=0)return false;
  // Einmündung: wer zuletzt durfte, lässt jetzt die Wartenden von der anderen Seite vor
  if(c.ld===d)for(let j=0;j<4;j++)if(j!==d&&E.zeit-c.wz[j]<.12){c.ld=-1;return false}c.ld=d;c.wz[d]=-9;c.k=k;c.tt=rest;c.d=d;c.w=0;const z=c.o.length>1?weiche(c,k):-1;c.q=z>=0?z:c.o[c.n%c.o.length];return true}
 if(c.t==='kreuz'){if(d%2){if(c.k2>=0)return false;c.k2=k;c.t2=rest;c.d2=d}else{if(c.k>=0)return false;c.k=k;c.tt=rest;c.d=d}return true}
 if(c.t==='port'){if(c.ein.length>=24)return false;c.ein.push(k);return true}
 if(!E.nutzt(c,k)||c.b[k]>=6)return false;c.b[k]++;if(k===3)c.koh=1;return true}
// Wartet dahinter eine andere Ware? Nur dann muss ein überzähliges Teil weichen
const mischt=c=>{const l=[c],da=new Set([c.i]);for(let s=0;s<l.length&&s<60;s++)for(let d=0;d<4;d++){const j=nach(l[s].i,(d+2)%4),z=j>=0&&E.Z[j];if(!z||da.has(j))continue;if(z.t==='kreuz'){const k=d%2?z.k2:z.k;if(k>=0)return true;continue}if(!z.o.includes(d))continue;da.add(j);if(z.t==='band'){if(z.k<0)continue;if(z.k!==c.k)return true;l.push(z)}else if(z.aus.length&&z.aus.some(k=>k!==c.k))return true}return false};
function stau(c,dt){c.w+=dt;if(c.w<1.5)return;let lang=0;for(const d of c.o){const m=E.Z[nach(c.i,d)];if(!m||m.t==='band'||m.t==='kreuz'||m.t==='port')return;if(E.nutzt(m,c.k)){if(m.j>=0||m.aus.length)return;lang=1}}if(lang&&!mischt(c)){c.w=1.5;return}if(c.w<(lang?5:1.5))return;c.k=-1;if(E.puff.length<20)E.puff.push(c.x,c.y)}
const wahl=c=>{const R=REZ[c.t],b=c.b;for(let r=0;r<R.length;r++){if(c.r>=0&&c.r!==r)continue;if(c.t==='raff'&&r===1&&c.r<0&&c.koh)continue;const a=R[r][0];if(b[a[0]]>0&&(a.length<2||b[a[1]]>0)){b[a[0]]--;if(a.length>1)b[a[1]]--;return R[r][1]}}return -1};
E.step=dt=>{E.zeit+=dt;if((binT-=dt)<=0){binT=5;bins.push(new Float64Array(KN));if(bins.length>13)bins.shift()}
 const vb=E.tempoB()*dt,sB=E.tempo('bohr')*dt/BAU.bohr.z,sO=E.tempo('ofen')*dt/BAU.ofen.z,sM=E.tempo('mont')*dt/BAU.mont.z,sR=E.tempo('raff')*dt/BAU.raff.z,O=E.order;
 for(let q=0;q<O.length;q++){const c=O[q];
  if(c.t==='band'){if(c.k<0)continue;const mehr=c.o.length>1,vor=c.tt<.5;c.tt+=vb;if(c.tt<1){if(mehr&&vor&&c.tt>=.5&&!offenF(nach(c.i,c.q),c.k,c.q)){const z=weiche(c,c.k);if(z>=0)c.q=z}continue}
   if(rein(nach(c.i,c.q),c.k,c.q,c.tt-1)){c.k=-1;continue}c.tt=1;
   // Weg inzwischen voll, ein anderer frei: umdrehen und dort weiterfahren
   if(mehr&&!offenF(nach(c.i,c.q),c.k,c.q)){const z=weiche(c,c.k,c.q);if(z>=0){c.d=(c.q+2)%4;c.q=z;c.tt=0;continue}}stau(c,dt)}
  else if(c.t==='kreuz'){if(c.k>=0&&(c.tt+=vb)>=1){if(rein(nach(c.i,c.d),c.k,c.d,c.tt-1))c.k=-1;else c.tt=1}if(c.k2>=0&&(c.t2+=vb)>=1){if(rein(nach(c.i,c.d2),c.k2,c.d2,c.t2-1))c.k2=-1;else c.t2=1}}
  else{if(c.t==='port')port(c,dt);else{if(c.j<0&&c.aus.length<3)c.j=c.t==='bohr'?erz[c.i]:wahl(c);
    if(c.j>=0){c.z=1;c.p+=c.t==='bohr'?sB:c.t==='ofen'?sO:c.t==='mont'?sM:sR;while(c.p>=1&&c.j>=0){c.p-=1;c.aus.push(c.j);c.j=c.aus.length<3?(c.t==='bohr'?erz[c.i]:wahl(c)):-1}if(c.j<0)c.p=0}else c.z=c.aus.length>=3?2:0}
   if(c.aus.length&&c.o.length){const n=c.o.length;for(let j=0;j<n;j++){const d=c.o[(c.n+j)%n];if(rein(nach(c.i,d),c.aus[0],d,0)){c.aus.shift();c.n+=j+1;break}}}}}};
// Baumaterial: Drohnen lassen immer etwas im Lager, damit man weiterbauen kann
const GR={4:120,5:120,7:50,8:50,9:50};let rl=-1,rm=-1,rt={};E.rest=k=>{if(rl!==S.land.length||rm!==S.mi){rl=S.land.length;rm=S.mi;rt={...GR};for(const p of[7,0]){if(S.land.length>=25||(p===0&&!E.landOk(0))||(p===7&&S.land.length>=9))continue;const ko=E.landK(p);for(const w in ko)rt[ID[w]]=Math.max(rt[ID[w]]||0,ko[w])}}return rt[k]||0};
// Drohnen: bringen die gewünschte Ware aus dem Lager und nehmen mit, was am Port ankommt
function port(c,dt){const L=E.ladung(),anz=2+((S.f.drohne||0)>>1),dist=Math.max(1,Math.hypot(c.x-MI,c.y-MI)),v=14*(1+.15*(S.f.drohne||0))/dist*dt;while(c.dr.length<anz)c.dr.push({p:0,s:0,w:c.dr.length*.5,k:-1,n:0,l:[]});
 let unt=0,hol=0;for(const d of c.dr)if(d.s===1){unt+=d.n;hol++}c.z=0;
 for(const d of c.dr){if(d.s===0){if((d.w-=dt)>0)continue;const re=E.rest(c.r),kann=c.r>=0&&E.v[c.r]>=1+re&&c.aus.length+unt<L+6;if(kann||(c.ein.length>hol*L)){d.s=1;d.p=0;d.k=c.r;d.n=0;if(kann){d.n=Math.min(L,Math.floor(E.v[c.r]-re));E.v[c.r]-=d.n;bins[bins.length-1][c.r]-=d.n;unt+=d.n}hol++}else d.w=.4}
  else if(d.s===1){c.z=1;if((d.p+=v)>=1){d.p=1;for(let i=0;i<d.n;i++)c.aus.push(d.k);d.n=0;d.l=c.ein.splice(0,L);d.k=d.l.length?d.l[0]:-1;d.s=2}}
  else{c.z=1;if((d.p-=v)<=0){d.p=0;for(const k of d.l)liefern(k);d.l=[];d.k=-1;d.s=0;d.w=.25}}}}
E.rate=()=>{const n=Math.max(1,bins.length-1),r=new Float64Array(KN);for(let b=0;b<bins.length-1;b++)for(let k=0;k<KN;k++)r[k]+=bins[b][k];if(bins.length>1)for(let k=0;k<KN;k++)r[k]*=12/n;return r};
// ---- Material ----
E.hat=ko=>{for(const w in ko)if(E.v[ID[w]]<ko[w])return false;return true};E.nimm=(ko,f=1)=>{for(const w in ko)E.v[ID[w]]-=ko[w]*f};
E.fehlt=ko=>'Es fehlt noch: '+Object.keys(ko).filter(w=>E.v[ID[w]]<ko[w]).map(w=>`${Math.ceil(ko[w]-E.v[ID[w]])} ${NAME[ID[w]]}`).join(', ');
E.landK=p=>{const n=S.land.length-1;return ring(p)<2?(n<2?{platte:40+30*n,motor:8+4*n}:{platte:60*n,motor:12*n,chip:5*n}):{stahl:15*n,robo:2*n,chip:8*n}};
E.landOk=p=>ring(p)<2||S.mi>=1;
// ---- Bauen ----
const dein=i=>i>=0&&!LAGER[i]&&S.land.includes(par(i));E.dein=dein;E.frei=i=>dein(i)&&!E.Z[i];
E.setzen=(t,i)=>{const a=E.Z[i],band=a&&a.t==='band';if(!dein(i)||(a&&!band)){return i>=0&&!LAGER[i]&&!dein(i)?'Dieses Land gehört dir noch nicht':'Hier ist kein Platz'}if(t==='bohr'&&erz[i]<0)return'Bohrer gehören auf ein Erzfeld';const ko=E.kosten(t);if(!E.hat(ko))return E.fehlt(ko);E.nimm(ko);E.Z[i]=E.neuC(i,t,band?a.o:[]);E.neu();return''};
E.weg=i=>{const c=E.Z[i];if(!c)return false;if(BAU[c.t]){E.nimm(E.kosten(c.t),-1);if(c.t==='port'){for(const d of c.dr){if(d.n)E.v[d.k]+=d.n;for(const k of d.l)E.v[k]++}for(const k of c.ein)E.v[k]++}}E.Z[i]=null;return true};
E.ziehen=w=>{const Z=E.Z;if(w.length<2)return;const R=[];for(let i=0;i+1<w.length;i++)R.push([0,1,2,3].find(d=>nach(w[i],d)===w[i+1]));
 const an=(c,f,d)=>{if(!c.o.includes(d)){c.o=c.o.filter(q=>{const z=nach(f,q);return z>=0&&(Z[z]||LAGER[z])});c.o.push(d)}};
 for(let i=0;i<w.length;i++){const f=w[i],c=Z[f],d=i<R.length?R[i]:R[i-1],ende=i===w.length-1;if(LAGER[f]){if(i)break;continue}if(!dein(f))break;
  if(!c){Z[f]=E.neuC(f,'band',[d]);continue}if(ende){if(c.t==='band'&&c.o.includes((d+2)%4))c.o=[d];break}if(c.t==='kreuz')continue;
  if(c.t!=='band'){if(i)break;an(c,f,d);continue}if(!i){an(c,f,d);continue}
  if(R[i-1]===d&&c.o.length===1&&c.o[0]%2!==d%2){const n=Z[f]=E.neuC(f,'kreuz',[]);if(c.k>=0&&c.d===c.o[0]){if(c.d%2){n.k2=c.k;n.t2=c.tt;n.d2=c.d}else{n.k=c.k;n.tt=c.tt;n.d=c.d}}continue}c.o=[d]}
 for(const c of Z)if(c&&c.k>=0&&c.t==='band'&&!c.o.includes(c.q))c.q=c.o[0];E.neu()};
// ---- Speichern, klein und schnell ----
const T={band:'b',kreuz:'x',bohr:'d',ofen:'o',mont:'m',raff:'r',port:'p'},TT={};for(const t in T)TT[T[t]]=t;
E.packen=()=>{let s='';for(const c of E.Z)if(c)s+=c.i.toString(36)+'.'+T[c.t]+c.o.join('')+(c.r>=0?'_'+c.r:'')+';';return s};
E.laden=(s,um)=>{const alt=um?E.Z:[],Z=E.Z=new Array(N*N).fill(null);for(const q of s.split(';')){if(!q)continue;const[a,b]=q.split('.'),i=parseInt(a,36),[m,r]=b.slice(1).split('_'),t=TT[b[0]],o=[...m].map(Number),v=alt[i];if(!t||i>=N*N)continue;if(v&&v.t===t){v.o=o;v.r=r===undefined?-1:+r;if(v.t==='band'&&v.k>=0&&!o.includes(v.q))v.q=o[0];Z[i]=v}else Z[i]=E.neuC(i,t,o,r===undefined?-1:+r)}E.neu()};
E.stand=()=>{const v={};for(let k=0;k<KN;k++)if(E.v[k]>=1)v[W[k]]=Math.floor(E.v[k]);return{...S,v,z:E.packen()}};
E.frisch=()=>({ver:4,v:{platte:40},ges:{},z:'',land:[12],f:{},pk:{},mi:0,rak:0,ziel:0,rat:{},au:[],st:0,zeit:Date.now(),spiel:0});
// Spielstand aus der Probe übernehmen: Die Karte ist rundherum um 10 Felder gewachsen
E.alt=a=>{const s=E.frisch();s.v=a.v||{};s.ges=a.ges||{};s.f=a.f||{};s.rat=a.rat||{};s.ziel=Math.min(9,a.ziel||0);s.zeit=a.zeit;s.rak=Math.min(4,a.rak||0);if(a.rak>=5){s.mi=1;s.rak=0}s.ver=2;s.land=(a.land||[4]).map(p=>((p/3|0)+1)*5+p%3+1);
 for(const i in a.z){const c=a.z[i],n=((i/30|0)+10)*50+i%30+10;if(T[c.t])s.z+=n.toString(36)+'.'+T[c.t]+(c.o||[]).join('')+';'}return s};
// Fabrik von der alten Karte auf die weite Karte bringen. Neue Lücken in Bändern werden mit Band geschlossen
E.weiten=(z,A,B,weit)=>{const lm=A/2,Z=new Array(A*A).fill(null),L=i=>{const x=i%A,y=i/A|0;return x>=lm-1&&x<=lm&&y>=lm-1&&y<=lm},na=(i,d)=>{const x=i%A+DX[d],y=(i/A|0)+DY[d];return x<0||y<0||x>=A||y>=A?-1:y*A+x};for(const q of z.split(';')){if(!q)continue;const[a,b]=q.split('.'),i=parseInt(a,36),[m,r]=b.slice(1).split('_');if(i<A*A)Z[i]={t:b[0],o:[...m].map(Number),r}}
 const fliesst=(i,d)=>{for(let n=0;n<A;n++){const c=i>=0&&Z[i];if(!c)return false;if(c.t!=='x')return c.o.includes(d);i=na(i,(d+2)%4)}return false};let s='';const neu=(x,y,t,o,r)=>s+=(y*B+x).toString(36)+'.'+t+o+(r===undefined?'':'_'+r)+';';
 for(let i=0;i<A*A;i++){const c=Z[i],x=i%A,y=i/A|0;if(c)neu(weit(x),weit(y),c.t,c.o.join(''),c.r);
  for(const d of[0,1]){const j=na(i,d);if(j<0||!(c||L(i))||!(Z[j]||L(j)))continue;const k=d?weit(y+1)-weit(y)-1:weit(x+1)-weit(x)-1;if(!k||(L(i)&&L(j)))continue;const e=fliesst(i,d)?d:fliesst(j,d+2)?d+2:-1;if(e>=0)for(let n=1;n<=k;n++)neu(weit(x)+DX[d]*n,weit(y)+DY[d]*n,'b',e)}}return s};
E.beginn=s=>{if((s.ver||2)<3){s.z=E.weiten(s.z||'',50,M,weit1);s.ver=3}if(s.ver<4){s.z=E.weiten(s.z||'',M,N,weit2);s.ver=4}S=E.S=s;for(const k of['pk','f','ges','rat'])S[k]=S[k]||{};S.au=S.au||[];E.v.fill(0);for(const w in s.v)if(w in ID)E.v[ID[w]]=s.v[w];E.laden(s.z||'');bins.length=0;binT=0;E.puff.length=0;E.zeit=0};
}
