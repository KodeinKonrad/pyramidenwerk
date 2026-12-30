// Raketenwerk, Teil 3: Zeichnen auf der Grafikkarte. Alles in wenigen großen Aufträgen, damit es nie ruckelt
const GL={};
{
const A=2048,F=16;let g,cv,prog,gprog,atlas,tb,tl,vaoD,bufD,vaoS,bufS,vaoL,nS=0,u={},ug={},x2,ac,regal=[],oben=2;
const T=GL.T={};GL.err=()=>g.getError();let D=new Float32Array(F*4096),n=0;GL.n=()=>n;
const VS=`#version 300 es
precision highp float;layout(location=0)in vec4 p;layout(location=1)in vec4 q;layout(location=2)in vec4 c;layout(location=3)in vec4 e;uniform vec4 cam;uniform float ph;out vec2 uv;out vec4 col;out float em;
void main(){vec2 k=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));vec2 h=(k-.5)*p.zw;float s=sin(e.x),o=cos(e.x);vec2 w=p.xy+e.zw*ph+vec2(h.x*o-h.y*s,h.x*s+h.y*o);gl_Position=vec4((w-cam.xy)*cam.zw,0.,1.);uv=mix(q.xy,q.zw,k);col=c;em=e.y;}`;
const FS=`#version 300 es
precision mediump float;in vec2 uv;in vec4 col;in float em;uniform sampler2D t;uniform vec3 amb;out vec4 f;void main(){vec4 a=texture(t,uv)*col;f=vec4(a.rgb*mix(amb,vec3(1.),em),a.a);}`;
const GV=`#version 300 es
precision highp float;uniform vec4 cam;out vec2 w;void main(){vec2 k=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;gl_Position=vec4(k,0.,1.);w=cam.xy+k/cam.zw;}`;
const GF=`#version 300 es
precision highp float;in vec2 w;uniform sampler2D t;uniform sampler2D l;uniform vec3 amb;uniform float zeit;uniform float px;out vec4 f;
void main(){vec3 a=texture(t,w/7.).rgb,b=texture(t,w.yx/23.+.3).rgb;vec3 c=a*.62+b*.42;bool drin=w.x>0.&&w.y>0.&&w.x<150.&&w.y<150.;float o=drin?texelFetch(l,ivec2(w/30.),0).r:0.;
 vec2 z=floor(w);float sch=mod(z.x+z.y,2.);vec2 r=abs(fract(w-.5)-.5);float li=1.-smoothstep(0.,px*1.3,min(r.x,r.y));
 if(o>.6){c=mix(c,vec3(.20,.29,.48),.55);c*=1.+(sch-.5)*.05;c*=1.-li*.10;}else{c*=o>.3?vec3(.46,.48,.56):vec3(.28,.30,.38);float d=fract((w.x+w.y)*.5);c*=1.-.10*step(.5,d);}
 if(!drin)c=vec3(.05,.09,.20)*(.8+a.g*.4);else{vec2 q=abs(fract(w/30.-.5)-.5)*30.;float e=1.-smoothstep(.05,.05+px*1.5,min(q.x,q.y));c=mix(c,vec3(.91,.36,.12),e*(o>.6?.34:.6));}
 float s=texture(t,w/90.+vec2(zeit*.0016,zeit*.0007)).g+texture(t,w/57.-vec2(zeit*.0009,0.)).g;c*=1.-.16*smoothstep(1.27,1.36,s);f=vec4(c*amb,1.);}`;
const bauP=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS)&&!g.isContextLost())console.error(g.getShaderInfoLog(o));g.attachShader(p,o)}g.linkProgram(p);return p};
const uni=(p,l)=>{const r={};for(const k of l)r[k]=g.getUniformLocation(p,k);return r};
// Ein Bild in die große Bildtafel malen: w,h in Pixeln, mal in Einheiten von 100 je Feld
const add=(name,w,h,ein,f)=>{const q=regal.find(r=>r.h>=h&&r.h<h*1.4&&r.x+w+4<=A);let r=q;if(!r){r={y:oben,h,x:2};oben+=h+4;regal.push(r);if(oben>A)console.error('Bildtafel voll')}const a=r.x,b=r.y;r.x+=w+4;T[name]={x:a,y:b,w,h,u:[a/A,b/A,(a+w)/A,(b+h)/A],e:ein,f};maleT(T[name])};
const maleT=t=>{x2.save();x2.beginPath();x2.rect(t.x-1,t.y-1,t.w+2,t.h+2);x2.clip();x2.clearRect(t.x-1,t.y-1,t.w+2,t.h+2);x2.translate(t.x+t.w/2,t.y+t.h/2);x2.scale(t.w/t.e,t.w/t.e);t.f(x2);x2.restore()};
const tafel=()=>{ac=document.createElement('canvas');ac.width=ac.height=A;x2=ac.getContext('2d');regal=[];oben=2;const M=MAL,{R,O,C,V}=M;
 add('rakete',300,420,150,x=>{x.translate(0,95);M.rakete(x,...(GL.rak||[0,0,4]))});add('lager',420,420,230,M.lager);
 for(const t in M.haus)add(t,230,230,124,M.haus[t]);for(const w of RW.W)add('w'+w,120,120,110,x=>M.ware(x,w));
 add('kopf',160,160,80,M.kopf);add('arm',200,200,90,M.arm);add('drohne',180,180,104,M.drohne);add('baum',160,160,100,M.baum);add('fels',150,150,96,M.fels);
 add('erz',160,160,100,x=>{O(x,C(x,0,0,50,'rgba(0,0,0,.55)','rgba(0,0,0,.4)','rgba(0,0,0,0)'),0,0,50)});
 add('weiss',12,12,12,x=>{x.fillStyle='#fff';x.fillRect(-9,-9,18,18)});add('punkt',96,96,100,x=>O(x,'#fff',0,0,47));add('schein',160,160,100,x=>{x.fillStyle=C(x,0,0,50,'rgba(255,255,255,1)','rgba(255,255,255,.42)','rgba(255,255,255,.12)','rgba(255,255,255,0)');x.fillRect(-50,-50,100,100)});
 add('rauch',120,120,100,x=>{for(const[a,b,r]of[[-14,4,30],[14,8,28],[2,-14,30]])O(x,C(x,a,b,r,'rgba(255,255,255,.7)','rgba(255,255,255,.35)','rgba(255,255,255,0)'),a,b,r)});
 add('bandA',72,100,72,x=>{x.fillStyle='#091226';x.fillRect(-40,-41,80,82)});add('kapA',110,110,110,x=>O(x,'#091226',0,0,41));
 for(const[n,f,r]of[['R','#8fa3c4',33],['B','#36425f',28.5]]){add('band'+n,72,90,72,x=>{x.fillStyle=f;x.fillRect(-40,-r,80,r*2)});add('kap'+n,100,100,100,x=>O(x,f,0,0,r))}
 add('pfeil',60,60,60,x=>{x.strokeStyle='#b4c4e2';x.lineWidth=7;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(-8,-14);x.lineTo(7,0);x.lineTo(-8,14);x.stroke()});
 add('bruecke',180,180,100,x=>{x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=10;R(x,'#2b353d',-50,-34,100,68,4);x.restore();R(x,'#5f6d78',-50,-31,100,62,3);x.fillStyle='#ffc93c';x.fillRect(-50,-37,100,7);x.fillRect(-50,30,100,7);x.fillStyle='#22282d';for(let i=-46;i<50;i+=16){x.fillRect(i,-37,7,7);x.fillRect(i,30,7,7)}});
 add('rahmen',160,160,100,x=>{x.strokeStyle='#fff';x.lineWidth=6;K.rr(x,-45,-45,90,90,18);x.stroke()});add('feld',120,120,100,x=>R(x,'#fff',-46,-46,92,92,16));
 add('achtung',90,90,60,x=>{O(x,'#fff',0,0,28);O(x,'#e5412d',0,0,23);x.fillStyle='#fff';x.font='800 34px system-ui';x.textAlign='center';x.fillText('!',0,12)});
 for(const[n,f,t]of[['land','rgba(10,16,30,.85)','#fff'],['landG','#e8501a','#14060a']])add(n,300,90,150,x=>{R(x,f,-52,-16,104,32,16);x.fillStyle=t;x.font='800 16px ui-rounded,system-ui';x.textAlign='center';x.fillText('+ Land',0,5.5)});
 add('flamme',90,200,60,x=>{x.fillStyle=V(x,0,-60,0,62,'#fff','#ffe98a','#ff9b2e','rgba(255,80,20,0)');x.beginPath();x.moveTo(-16,-62);x.quadraticCurveTo(-24,0,0,62);x.quadraticCurveTo(24,0,16,-62);x.fill()});
 add('strahl',60,60,60,x=>{x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.moveTo(-26,0);x.lineTo(26,0);x.stroke()})};
const laden=()=>{g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,atlas);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,ac);g.generateMipmap(g.TEXTURE_2D)};
const lay=(v,b)=>{g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,b);for(let i=0;i<4;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,F*4,i*16);g.vertexAttribDivisor(i,1)}g.bindVertexArray(null)};
GL.start=c=>{cv=c;const auf=()=>{g=cv.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance',desynchronized:false});if(!g)return false;
  prog=bauP(VS,FS);gprog=bauP(GV,GF);u=uni(prog,['cam','ph','t','amb']);ug=uni(gprog,['cam','t','l','amb','zeit','px']);atlas=g.createTexture();if(!ac)tafel();laden();g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
  tb=g.createTexture();g.bindTexture(g.TEXTURE_2D,tb);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,MAL.boden());g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
  tl=g.createTexture();g.bindTexture(g.TEXTURE_2D,tl);for(const p of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,p,g.NEAREST);
  vaoL=g.createVertexArray();vaoD=g.createVertexArray();bufD=g.createBuffer();lay(vaoD,bufD);vaoS=g.createVertexArray();bufS=g.createBuffer();lay(vaoS,bufS);g.disable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);return true};
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();GL.weg=true});cv.addEventListener('webglcontextrestored',()=>{auf();GL.weg=false;GL.neu=true});return auf()};
GL.land=a=>{g.bindTexture(g.TEXTURE_2D,tl);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.R8,5,5,0,g.RED,g.UNSIGNED_BYTE,a)};
GL.rakete=(m,k,z)=>{const r=GL.rak;if(r&&r[0]===m&&r[1]===k&&r[2]===z)return;GL.rak=[m,k,z];maleT(T.rakete);laden()};
// s: Bild, x,y Mitte in Feldern, w Breite in Feldern, rot, Farbe (schon mal Deckkraft), a Deckkraft (0 = leuchtet dazu), em Eigenlicht
GL.s=(t,x,y,w,rot=0,r=1,gr=1,b=1,a=1,em=0,vx=0,vy=0,h=0)=>{if((n+1)*F>D.length){const d=new Float32Array(D.length*2);d.set(D);D=d}const o=n++*F,q=t.u;D[o]=x;D[o+1]=y;D[o+2]=w;D[o+3]=h||w*t.h/t.w;D[o+4]=q[0];D[o+5]=q[1];D[o+6]=q[2];D[o+7]=q[3];D[o+8]=r;D[o+9]=gr;D[o+10]=b;D[o+11]=a;D[o+12]=rot;D[o+13]=em;D[o+14]=vx;D[o+15]=vy};
GL.leer=()=>n=0;GL.fest=()=>{g.bindBuffer(g.ARRAY_BUFFER,bufS);g.bufferData(g.ARRAY_BUFFER,D.subarray(0,n*F),g.STATIC_DRAW);nS=n;n=0};
GL.bild=(cx,cy,B,w,h,ph,amb,zeit)=>{g.viewport(0,0,cv.width,cv.height);const sx=2*B/w,sy=-2*B/h;g.disable(g.BLEND);g.useProgram(gprog);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tl);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tb);g.uniform1i(ug.t,0);g.uniform1i(ug.l,1);g.uniform4f(ug.cam,cx,cy,sx,sy);g.uniform3f(ug.amb,amb[0],amb[1],amb[2]);g.uniform1f(ug.zeit,zeit);g.uniform1f(ug.px,w/cv.width/B);g.bindVertexArray(vaoL);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.bindVertexArray(vaoS);
 g.enable(g.BLEND);g.useProgram(prog);g.bindTexture(g.TEXTURE_2D,atlas);g.uniform1i(u.t,0);g.uniform4f(u.cam,cx,cy,sx,sy);g.uniform1f(u.ph,ph);g.uniform3f(u.amb,amb[0],amb[1],amb[2]);if(nS)g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,nS);
 if(n){g.bindVertexArray(vaoD);g.bindBuffer(g.ARRAY_BUFFER,bufD);g.bufferData(g.ARRAY_BUFFER,D.subarray(0,n*F),g.DYNAMIC_DRAW);g.uniform1f(u.ph,0);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,n)}g.bindVertexArray(null)};
}
