// Fertige Lofi-Stücke (Open Lo-Fi, CC0). Immer nur ein Stück im Speicher, entpackt wird neben dem Spiel her
{
// Name, Datei, Lautstärke zum Angleichen
const L=[['Cassette Pastel Nights','cassette-pastel-nights',.79],['VHS Heartbeat','vhs-heartbeat',.8],['Antenna After Midnight','antenna-after-midnight',.97],['Electric Puddles','electric-puddles',1.06],['Rooftop Static Dreams','rooftop-static-dreams',.98],['High Rise Haze','high-rise-haze',1.05],['Streetlights in the Rearview','streetlights-in-the-rearview',1.11],['Satellite Lullaby','satellite-lullaby',1.01],['Glow on the Overpass','glow-on-the-overpass',1.04],['Soft Gold Sky','soft-gold-sky',1.08],['Skyline and Satin','skyline-and-satin',1.06],['Sunset Offbeat','sunset-offbeat',.99]];
const LAUT=.6;let an=false,jetzt=-1,q=null,buf=null,ab=0,pos=0,laedt=false,warte=0,folge=[],lauf=0,nie=[];
const mische=()=>{const l=L.map((_,i)=>i).filter(i=>!nie.includes(L[i][1])&&i!==jetzt);for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l.length?l:[jetzt<0?0:jetzt]};
const halt=(f=.5)=>{if(!q)return;const ac=K.ac(),{s,g}=q,t=ac.currentTime;pos=Math.min(buf.duration,pos+t-ab);s.onended=null;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,f/3);s.stop(t+f*1.5);s.onended=()=>g.disconnect();q=null};
const spiel=()=>{const ac=K.ac(),s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s.buffer=buf;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(LAUT*L[jetzt][2],t+(pos?.6:1.2));s.connect(g);g.connect(ac.destination);s.start(t,pos);ab=t;s.onended=()=>{g.disconnect();q=null;buf=null;pos=0;warte=2};q={s,g}};
const naechstes=async()=>{const n=++lauf;laedt=true;buf=null;pos=0;if(!folge.length)folge=mische();jetzt=folge.shift();try{const r=await fetch('musik/'+L[jetzt][1]+'.mp3');if(!r.ok)throw 0;const d=await r.arrayBuffer();if(n!==lauf)return;const b=await K.ac().decodeAudioData(d);if(n!==lauf)return;buf=b}catch(e){if(n===lauf)warte=15}if(n===lauf)laedt=false};
const takt=()=>{const ac=K.ac();if(!an||!ac||ac.state!=='running'||document.hidden||q||laedt)return;if(warte>0){warte-=.5;return}if(buf&&pos<buf.duration-.5)spiel();else naechstes().then(takt)};
setInterval(takt,500);
K.musik=on=>{an=on;if(!on)halt();else takt()};
K.stueck={name:()=>jetzt<0?'':L[jetzt][0],weiter(){halt();warte=0;naechstes().then(takt)},weg(){if(jetzt<0)return nie;if(nie.length<L.length-1)nie.push(L[jetzt][1]);folge=folge.filter(i=>!nie.includes(L[i][1]));this.weiter();return nie},alle(){nie=[];folge=[];return nie},nie:l=>nie=(l||[]).slice(0,L.length-1),zustand:()=>({jetzt,spielt:!!q,laedt,pos:q?pos+K.ac().currentTime-ab:pos,dauer:buf?.duration,nie})};
// Handy weggelegt: Ton ganz anhalten
document.addEventListener('visibilitychange',()=>{const ac=K.ac();if(ac)(document.hidden?ac.suspend():ac.resume()).catch(()=>{})});
}
