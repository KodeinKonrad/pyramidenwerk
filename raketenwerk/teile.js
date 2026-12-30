// Bilder für Waren und Gebäude, gemeinsam für alle drei Spiele
function ware(x,k){const p=(f,...q)=>{x.fillStyle=f;x.beginPath();q.forEach((v,i)=>i%2||x[i?'lineTo':'moveTo'](v,q[i+1]));x.fill()},R=(f,a,b,w,h,r)=>{x.fillStyle=f;K.rr(x,a,b,w,h,r);x.fill()},O=(f,a,b,r)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
 if(k==='eisen'||k==='kupfer'){const f=k==='eisen'?['#59687a','#8fa1b5','#c3d0dd']:['#9c3f16','#e06a2c','#ffab78'];p(f[0],-38,8,-22,-28,12,-36,38,-8,30,28,-14,34);p(f[1],-38,8,-22,-28,12,-36,4,0,-14,16);p(f[2],-22,-28,12,-36,4,-12)}
 if(k==='sand'){p('#c9922a',-42,28,-8,-28,8,-28,42,28);p('#ffd66b',-42,28,-8,-28,2,-28,4,28)}
 if(k==='platte'){R('#6d7f92',-38,-24,76,54,9);R('#c9d6e2',-38,-30,76,50,9);O('#6d7f92',-26,-18,4);O('#6d7f92',26,-18,4);O('#6d7f92',-26,8,4);O('#6d7f92',26,8,4)}
 if(k==='draht'){for(const[f,w]of[['#9c3f16',26],['#ff8a45',18],['#9c3f16',3]]){x.strokeStyle=f;x.lineWidth=w;x.beginPath();x.arc(0,0,24,0,7);x.stroke()}}
 if(k==='glas'){p('#3fb6d6',0,-40,32,0,0,40,-32,0);p('#b6f0ff',0,-40,-32,0,0,6);p('#e9fcff',0,-40,12,-4,0,6)}
 if(k==='motor'){x.fillStyle='#4c5b6b';for(let i=0;i<8;i++){x.save();x.rotate(i*Math.PI/4);x.fillRect(-8,-40,16,20);x.restore()}O('#4c5b6b',0,0,31);O('#ff8a45',0,0,19);O('#fff',0,0,8)}
 if(k==='lampe'){O('#ffe14d',0,-10,29);O('#fff8c9',-9,-18,10);R('#6d7f92',-13,18,26,20,5)}
 if(k==='robo'){R('#3b4a59',-4,-46,8,16,3);O('#ff5a4d',0,-44,7);R('#e8eef3',-34,-32,68,46,14);R('#22303c',-25,-22,50,24,10);O('#5df2c4',-12,-10,7);O('#5df2c4',12,-10,7);R('#ff8a45',-23,18,46,24,8)}
 if(k==='kohle'){p('#14181c',-38,8,-22,-28,12,-36,38,-8,30,28,-14,34);p('#39424b',-38,8,-22,-28,12,-36,4,0,-14,16);p('#6b7884',-22,-28,12,-36,4,-12)}
 if(k==='chip'){x.fillStyle='#d9b23a';for(let i=-1;i<2;i++){x.fillRect(-42,i*18-4,84,8);x.fillRect(i*18-4,-42,8,84)}R('#146b4a',-30,-30,60,60,8);R('#5df2c4',-13,-13,26,26,4)}
 if(k==='stahl'){p('#2f4a78',-42,-20,42,-32,42,-14,8,-9,8,14,42,10,42,28,-42,36,-42,18,-10,15,-10,-7,-42,-2);p('#7fa2dc',-42,-20,42,-32,42,-22,-42,-10)}
 if(k==='trieb'){p('#ffb52e',-14,18,14,18,0,46);p('#8592a3',-14,-36,14,-36,28,20,-28,20);p('#d5dee8',-14,-36,0,-36,-4,20,-28,20);R('#c2352b',-20,-42,40,14,5)}
 if(k==='kuppel'){x.fillStyle='#7fe0ff';x.beginPath();x.arc(0,14,36,Math.PI,0);x.fill();x.fillStyle='#e0f8ff';x.beginPath();x.arc(-12,2,9,0,7);x.fill();R('#d5dee8',-42,12,84,18,7)}
 if(k==='granate'){O('#c2352b',0,8,28);O('#ff8068',-9,-2,9);R('#39424b',-9,-34,18,18,4);O('#ffe14d',8,-38,7)}
 if(k==='weizen'){x.strokeStyle='#a5741a';x.lineWidth=6;x.beginPath();x.moveTo(0,42);x.lineTo(0,-20);x.stroke();for(let i=0;i<3;i++)for(const s of[-1,1]){x.fillStyle='#ffc93c';x.beginPath();x.ellipse(s*13,-20+i*18,9,15,s*.6,0,7);x.fill()}x.fillStyle='#ffe07a';x.beginPath();x.ellipse(0,-36,8,14,0,0,7);x.fill()}
 if(k==='brot'){x.fillStyle='#a8611f';x.beginPath();x.ellipse(0,4,42,26,-.2,0,7);x.fill();x.fillStyle='#e39a45';x.beginPath();x.ellipse(0,-2,40,23,-.2,0,7);x.fill();x.strokeStyle='#ffd9a0';x.lineWidth=6;x.lineCap='round';for(let i=-1;i<2;i++){x.beginPath();x.moveTo(i*20-5,-12-i*4);x.lineTo(i*20+5,6-i*4);x.stroke()}}
 if(k==='maschine'){R('#2f7de1',-38,-18,76,46,9);R('#123f7d',-26,-8,30,22,5);R('#39424b',12,-42,14,26,3);O('#ffb52e',22,4,9);O('#39424b',-20,32,10);O('#39424b',20,32,10)}
}
function haus(x,t){const R=(f,a,b,w,h,r)=>{x.fillStyle=f;K.rr(x,a,b,w,h,r);x.fill()},O=(f,a,b,r)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
 R('rgba(0,0,0,.28)',-43,-36,88,84,16);
 if(t==='bohr'){R('#f2b705',-44,-44,88,84,16);O('#6b4e00',0,-2,30);x.save();x.rotate(.3);x.fillStyle='#fff3c4';for(let i=0;i<3;i++){x.rotate(Math.PI*2/3);x.beginPath();x.moveTo(-9,0);x.lineTo(9,0);x.lineTo(0,-29);x.fill()}x.restore()}
 if(t==='ofen'){R('#d8432b',-44,-44,88,84,16);R('#5b1409',-28,-24,56,48,24);x.fillStyle='#ffb52e';x.beginPath();x.moveTo(-18,22);x.quadraticCurveTo(-20,-6,0,-20);x.quadraticCurveTo(20,-4,18,22);x.fill();x.fillStyle='#fff0a8';x.beginPath();x.arc(0,14,8,0,7);x.fill()}
 if(t==='mont'){R('#2f7de1',-44,-44,88,84,16);R('#123f7d',-30,-30,60,56,12);x.strokeStyle='#e6f1ff';x.lineWidth=11;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(-16,16);x.lineTo(-6,-8);x.lineTo(14,-12);x.stroke();O('#ffb52e',14,-12,9);O('#e6f1ff',-16,16,8)}
 if(t==='mauer'){R('#7b8790',-46,-46,92,88,8);x.strokeStyle='#5b666e';x.lineWidth=5;x.beginPath();for(const[a,b,c,d]of[[-46,-16,46,-16],[-46,14,46,14],[-10,-46,-10,-16],[20,-16,20,14],[-20,14,-20,42]]){x.moveTo(a,b);x.lineTo(c,d)}x.stroke()}
 if(t==='kan'){R('#46545f',-44,-44,88,84,42);O('#2b353d',0,-2,30)}
 if(t==='flam'){R('#8a3a1c',-44,-44,88,84,42);O('#4a1a0a',0,-2,30)}
 if(t==='blitz'){R('#3d3f8f',-44,-44,88,84,42);O('#1f2055',0,-2,30);O('#8fd3ff',0,-2,15);O('#e9f8ff',-4,-7,6)}
}
const bildW=k=>K.bild('w'+k,x=>ware(x,k)),bildH=t=>K.bild('h'+t,x=>haus(x,t));
const WNAME={eisen:'Eisenerz',kupfer:'Kupfererz',sand:'Sand',kohle:'Kohle',platte:'Platten',draht:'Draht',glas:'Glas',motor:'Motoren',chip:'Chips',robo:'Roboter',stahl:'Stahl',trieb:'Triebwerke',kuppel:'Kuppeln',granate:'Granaten',weizen:'Weizen',brot:'Brot',maschine:'Maschinen'};
