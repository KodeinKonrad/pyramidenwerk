// Raketenwerk, Teil 2: alle Bilder. Werden einmal beim Start gemalt und liegen danach in einem einzigen Bild auf der Grafikkarte
const MAL={};
{
const P=(x,f,...q)=>{x.fillStyle=f;x.beginPath();q.forEach((v,i)=>i%2||x[i?'lineTo':'moveTo'](v,q[i+1]));x.closePath();x.fill()},R=(x,f,a,b,w,h,r)=>{x.fillStyle=f;K.rr(x,a,b,w,h,r);x.fill()},O=(x,f,a,b,r,q=r)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,r,q,0,0,7);x.fill()};
const V=(x,a,b,c,d,...f)=>{const g=x.createLinearGradient(a,b,c,d);f.forEach((v,i)=>g.addColorStop(i/(f.length-1),v));return g},C=(x,a,b,r,...f)=>{const g=x.createRadialGradient(a,b,0,a,b,r);f.forEach((v,i)=>g.addColorStop(i/(f.length-1),v));return g};
const tropf=(x,f,g,s=1)=>{for(const[c,q,a]of[[f,1,0],[g,.72,-3]]){x.fillStyle=c;x.beginPath();x.moveTo(a,-42*q*s);x.bezierCurveTo(6*q,-22*q,30*q,-6*q,30*q,12*q);x.arc(a,12*q,30*q-Math.abs(a),0,Math.PI);x.bezierCurveTo(-30*q,-6*q,-6*q,-22*q,a,-42*q*s);x.fill()}};
const NEU={
 titan:x=>{P(x,'#4b3f78',-38,8,-22,-28,12,-36,38,-8,30,28,-14,34);P(x,'#8d7cc9',-38,8,-22,-28,12,-36,4,0,-14,16);P(x,'#d3c8ff',-22,-28,12,-36,4,-12);P(x,'#b3a4ea',4,0,12,-36,38,-8,18,6)},
 oel:x=>{tropf(x,'#15121c','#3a3350');O(x,'rgba(255,255,255,.55)',-13,10,5,10)},
 titanp:x=>{R(x,'#4b3f78',-38,-24,76,54,9);R(x,'#b9acf0',-38,-30,76,50,9);R(x,'#d8d0ff',-30,-23,60,12,5);for(const a of[-27,27])O(x,'#4b3f78',a,10,4)},
 plast:x=>{P(x,'#b8366f',-34,-10,0,6,0,42,-34,24);P(x,'#8d2452',34,-10,0,6,0,42,34,24);P(x,'#ff86b8',-34,-10,0,-28,34,-10,0,6);O(x,'#ffc0da',0,-13,13,6)},
 sprit:x=>{R(x,'#1c7a4d',-28,-28,56,66,9);R(x,'#35c77f',-28,-28,40,66,9);R(x,'#12503a',-14,-42,28,14,5);x.save();x.translate(-2,8);x.scale(.5,.5);tropf(x,'#fff','#eafff3');x.restore()},
 kabel:x=>{x.lineCap='round';for(const[f,w]of[['#7a2413',24],['#ff6a3d',15]]){x.strokeStyle=f;x.lineWidth=w;x.beginPath();x.moveTo(-28,22);x.bezierCurveTo(-30,-40,30,40,28,-20);x.stroke()}for(const[a,b]of[[-28,26],[28,-26]]){R(x,'#c9d6e2',a-9,b-9,18,18,4);R(x,'#6d7f92',a-4,b-4,8,8,2)}},
 rechner:x=>{R(x,'#22303c',-38,-32,76,52,8);R(x,'#0c4f86',-31,-25,62,38,4);x.strokeStyle='#7fe0ff';x.lineWidth=5;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(-22,2);x.lineTo(-8,-12);x.lineTo(4,0);x.lineTo(20,-16);x.stroke();P(x,'#22303c',-12,20,12,20,20,36,-20,36)},
 huelle:x=>{R(x,V(x,-34,0,34,0,'#8592a3','#fff','#aebccb'),-34,-36,68,74,10);x.fillStyle='#ff7a2f';x.fillRect(-34,-10,68,13);O(x,'#22303c',0,20,8);x.strokeStyle='#6d7f92';x.lineWidth=3;x.beginPath();x.moveTo(-34,-22);x.lineTo(34,-22);x.stroke()},
 solar:x=>{P(x,'#c9d6e2',-30,-34,42,-34,30,34,-42,34);P(x,'#16418c',-26,-29,35,-29,25,29,-35,29);x.strokeStyle='#7fb2ff';x.lineWidth=3.5;x.beginPath();for(const t of[.33,.66]){x.moveTo(-26+61*t,-29);x.lineTo(-35+60*t,29)}x.moveTo(-29,-9);x.lineTo(31,-9);x.moveTo(-32,11);x.lineTo(28,11);x.stroke()},
 antrieb:x=>{O(x,'#4b3f78',0,0,40);O(x,'#d8d0ff',0,0,33);O(x,'#22163f',0,0,26);O(x,C(x,0,0,24,'#fff','#7ff0ff','#2f7de1','rgba(47,125,225,0)'),0,0,25);x.fillStyle='#8d7cc9';for(let i=0;i<4;i++){x.save();x.rotate(i*Math.PI/2+.78);x.fillRect(-6,-44,12,12);x.restore()}}};
// Ware mit Licht von links oben und dunkler Kante
MAL.ware=(x,k)=>{const b=document.createElement('canvas');b.width=b.height=220;const y=b.getContext('2d');y.translate(110,110);y.scale(2,2);(NEU[k]||(z=>ware(z,k)))(y);y.globalCompositeOperation='source-atop';y.fillStyle=V(y,-34,-40,30,40,'rgba(255,255,255,.38)','rgba(255,255,255,0)','rgba(10,14,40,.34)');y.fillRect(-55,-55,110,110);
 x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=5;x.shadowOffsetY=5;x.drawImage(b,-55,-55,110,110);x.restore()};
// Gebäude: ein Block mit Vorderkante, Licht und Schrauben
const block=(x,hell,mitte,dunkel,r=16)=>{x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=14;x.shadowOffsetY=9;x.shadowOffsetX=4;R(x,dunkel,-45,-36,90,82,r);x.restore();R(x,V(x,-40,-46,40,34,hell,mitte),-45,-46,90,80,r);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=2.5;K.rr(x,-42.5,-43.5,85,75,r-2);x.stroke();for(const a of[-35,35])for(const b of[-36,24]){O(x,dunkel,a,b,3.4);O(x,'rgba(255,255,255,.6)',a-.8,b-.8,1.4)}};
const grube=(x,f,a,b,w,h,r)=>{R(x,f,a,b,w,h,r);x.save();K.rr(x,a,b,w,h,r);x.clip();x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=9;K.rr(x,a-3,b-2,w+8,h+10,r);x.stroke();x.restore()};
MAL.haus={
 bohr:x=>{block(x,'#ffd54a','#f0a800','#a86a00');x.fillStyle='rgba(60,35,0,.85)';for(let i=0;i<5;i++)P(x,'rgba(60,35,0,.8)',-40+i*18,34,-32+i*18,34,-26+i*18,26,-34+i*18,26);O(x,'#5a3a00',0,-6,34);O(x,C(x,0,-6,32,'#1b1206','#3d2908'),0,-4,30)},
 ofen:x=>{block(x,'#f0694a','#c93b22','#7a1a0d');x.strokeStyle='rgba(90,15,5,.45)';x.lineWidth=2.5;for(let r=0;r<4;r++){x.beginPath();x.moveTo(-42,-30+r*16);x.lineTo(42,-30+r*16);for(let c=0;c<4;c++){const a=-30+c*22+(r%2)*10;x.moveTo(a,-30+r*16);x.lineTo(a,-14+r*16)}x.stroke()}R(x,'#8f97a0',-32,-31,64,60,28);grube(x,'#2b0a04',-27,-26,54,52,24);O(x,'#5c646c',30,-34,11);O(x,'#1b1e22',30,-34,7)},
 mont:x=>{block(x,'#58a6ff','#2470d8','#123f86');grube(x,'#0e2c57',-32,-34,64,58,11);x.strokeStyle='rgba(120,190,255,.22)';x.lineWidth=2;x.beginPath();for(let i=-24;i<32;i+=12){x.moveTo(i,-32);x.lineTo(i,22);x.moveTo(-30,i-4);x.lineTo(30,i-4)}x.stroke()},
 raff:x=>{block(x,'#eef3ea','#b9c8bd','#5f7168');for(const[a,b,r]of[[-19,-16,20],[19,-4,20]]){O(x,'#2c6e57',a,b+5,r);O(x,C(x,a-6,b-7,r*1.6,'#a8f5d0','#37b98a','#1e7a5e'),a,b,r);O(x,'#d8fff0',a-7,b-8,4)}x.strokeStyle='#e0912c';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(-19,4);x.lineTo(-19,22);x.lineTo(8,22);x.stroke();grube(x,'#23352d',-6,-41,16,18,5)},
 port:x=>{block(x,'#56626e','#333e49','#171d23',22);O(x,'#ffc93c',0,-6,34);O(x,'#2b353f',0,-6,29);x.strokeStyle='#fff';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(-10,-19);x.lineTo(-10,7);x.moveTo(10,-19);x.lineTo(10,7);x.moveTo(-10,-6);x.lineTo(10,-6);x.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;O(x,'#5df2c4',Math.cos(a)*38,Math.sin(a)*34-6,2.8)}}};
MAL.kopf=x=>{for(let i=0;i<3;i++){x.save();x.rotate(i*2.0944);P(x,'#fff3c4',-8,0,2,-30,10,-4);P(x,'#c9a452',2,-30,10,-4,12,-14);x.restore()}O(x,'#8a6a1c',0,0,9);O(x,'#ffe69a',-1,-1,6)};
MAL.arm=x=>{x.lineCap=x.lineJoin='round';for(const[f,w]of[['#123f7d',15],['#eaf3ff',10]]){x.strokeStyle=f;x.lineWidth=w;x.beginPath();x.moveTo(0,0);x.lineTo(14,-13);x.lineTo(30,-4);x.stroke()}O(x,'#ffb52e',14,-13,6);O(x,'#2470d8',0,0,9);O(x,'#bcdcff',0,0,5);P(x,'#ffb52e',28,-10,38,-7,31,-2);P(x,'#ffb52e',28,2,38,-1,31,-5)};
MAL.drohne=x=>{x.save();x.strokeStyle='#22303c';x.lineWidth=7;x.beginPath();x.moveTo(-26,-26);x.lineTo(26,26);x.moveTo(26,-26);x.lineTo(-26,26);x.stroke();for(const a of[-27,27])for(const b of[-27,27]){O(x,'rgba(230,240,250,.55)',a,b,19);O(x,'#22303c',a,b,4)}x.restore();R(x,V(x,0,-16,0,16,'#fff','#b9c6d2'),-16,-16,32,32,10);O(x,'#ff5a2d',0,-5,6)};
MAL.lager=x=>{x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=18;x.shadowOffsetY=12;x.shadowOffsetX=5;R(x,'#7d8a96',-96,-86,192,182,30);x.restore();R(x,V(x,-90,-96,90,80,'#fff','#d3dce4'),-96,-96,192,180,30);x.strokeStyle='#fff';x.lineWidth=3;K.rr(x,-93,-93,186,174,28);x.stroke();
 for(const[a,b,w,h]of[[-60,-99,34,16],[26,-99,34,16],[-60,72,34,16],[26,72,34,16],[-99,-60,14,34],[-99,24,14,34],[85,-60,14,34],[85,24,14,34]])R(x,'#2b353f',a,b,w,h,4);
 O(x,'#ff7a2f',0,-8,72);O(x,'#39444f',0,-8,64);O(x,C(x,0,-8,60,'#5a6773','#434f5a'),0,-8,60);x.strokeStyle='#ffc93c';x.lineWidth=4;x.setLineDash([12,9]);x.beginPath();x.arc(0,-8,50,0,7);x.stroke();x.setLineDash([]);x.fillStyle='#dfe7ec';x.font='800 25px ui-rounded,system-ui';x.textAlign='center';x.fillText('LAGER',0,1)};
// Rakete: m = Mission, n = fertige Teile, z = Zahl der Teile
MAL.rakete=(x,m,n,z)=>{const D=[['#fff','#c2352b','#2f7de1'],['#fff','#2f7de1','#ffc93c'],['#eef3f7','#ff7a2f','#22303c'],['#f4efe2','#8d5cd0','#5df2c4'],['#fff','#e5412d','#ffc93c']][m%5],b=18+Math.min(m,4)*2.5,h=84+Math.min(m,4)*13;
 if(!n)return;R(x,'#6d7a86',-52,-3,104,11,5);x.strokeStyle='#8996a2';x.lineWidth=4;x.beginPath();for(let y=-4;y>-h*.8;y-=16){x.moveTo(-b-24,y);x.lineTo(-b-12,y-16);x.lineTo(-b-24,y-16)}x.moveTo(-b-24,0);x.lineTo(-b-24,-h*.85);x.moveTo(-b-12,0);x.lineTo(-b-12,-h*.85);x.stroke();
 const teil=(z>3?n-1:n);if(teil<1&&z>3)return;
 const g=(a,w,c)=>V(x,a-w,0,a+w,0,'#8794a3',c,c,'#9aa7b5');P(x,D[1],-b,-26,-b-20,0,-b,-5);P(x,D[1],b,-26,b+20,0,b,-5);
 if(m>0){for(const s of[-1,1]){R(x,g(s*(b+7),7,D[0]),s*(b+7)-7,-46,14,46,6);P(x,D[1],s*(b+7)-7,-44,s*(b+7),-60,s*(b+7)+7,-44)}}
 R(x,'#39424b',-b*.6,-6,b*1.2,8,3);R(x,g(0,b,D[0]),-b,-h*.52,b*2,h*.52-4,6);x.fillStyle=D[1];x.fillRect(-b,-h*.2,b*2,6);
 if(teil>=2){R(x,g(0,b*.94,D[0]),-b*.94,-h*.86,b*1.88,h*.36,5);x.fillStyle=D[2];x.fillRect(-b*.94,-h*.56,b*1.88,5);O(x,'#22303c',0,-h*.7,8);O(x,'#8fe3ff',0,-h*.7,5.5)}
 if(teil>=3||(z<=3&&n>=z)){const y=-h*.85;x.fillStyle=g(0,b,D[1]);x.beginPath();x.moveTo(-b*.94,y);x.quadraticCurveTo(-b*.8,y-h*.26,0,y-h*.42);x.quadraticCurveTo(b*.8,y-h*.26,b*.94,y);x.fill();x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.moveTo(-b*.55,y-3);x.quadraticCurveTo(-b*.5,y-h*.2,-2,y-h*.36);x.quadraticCurveTo(-b*.2,y-h*.2,-b*.3,y-3);x.fill()}};
MAL.baum=x=>{O(x,'rgba(2,8,26,.35)',8,14,38,26);for(const[a,b,r,f]of[[-14,6,24,'#17365f'],[16,4,24,'#1d4272'],[0,-14,28,'#2a5a92'],[-7,-20,15,'#4a80b8']])O(x,f,a,b,r)};
MAL.fels=x=>{O(x,'rgba(2,8,26,.35)',6,16,40,18);P(x,'#3a4a6b',-36,14,-26,-16,2,-28,30,-12,36,14,8,24);P(x,'#8195bb',-26,-16,2,-28,30,-12,2,-4);P(x,'#5a6d94',-36,14,-26,-16,2,-4,8,24)};
// Bodenbild, an den Rändern nahtlos
MAL.boden=()=>{const n=512,b=document.createElement('canvas');b.width=b.height=n;const x=b.getContext('2d');let s=5;const r=()=>(s=s*16807%2147483647)/2147483647;x.fillStyle='#304565';x.fillRect(0,0,n,n);
 const um=(a,c,q,f)=>{for(const i of[-n,0,n])for(const j of[-n,0,n])if(a+i>-q&&a+i<n+q&&c+j>-q&&c+j<n+q)f(a+i,c+j)};
 for(let i=0;i<70;i++){const q=30+r()*70,f=['42,62,94','56,78,112','50,72,106','38,56,88'][i%4];um(r()*n,r()*n,q,(a,c)=>{x.fillStyle=C(x,a,c,q,`rgba(${f},.5)`,`rgba(${f},0)`);x.fillRect(a-q,c-q,q*2,q*2)})}
 for(let i=0;i<1500;i++){const f=r()<.5?'rgba(34,54,98,.28)':'rgba(130,160,210,.16)',w=r()*3-1.5,l=3+r()*4;um(r()*n,r()*n,9,(a,c)=>{x.strokeStyle=f;x.lineWidth=1.4;x.beginPath();x.moveTo(a,c);x.lineTo(a+w,c-l);x.stroke()})}
 return b};
MAL.C=C;MAL.R=R;MAL.O=O;MAL.V=V;MAL.P=P;
}
