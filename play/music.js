/* The soundtrack is performed live by the page: one melody, rearranged for each setting,
   with layers that enter as things get tense. Notes are MIDI numbers; time is counted in sixteenths. */
const hz=m=>440*2**((m-69)/12);

function Band(ctx,out){
 const wet=ctx.createConvolver(),rate=ctx.sampleRate,ir=ctx.createBuffer(2,rate*2.4,rate);
 for(let c=0;c<2;c++){const d=ir.getChannelData(c);let lp=0;for(let i=0;i<d.length;i++){lp+=((Math.random()*2-1)-lp)*(.55-.4*i/d.length);d[i]=lp*(1-i/d.length)**3.2}}
 wet.buffer=ir;const wetG=ctx.createGain();wetG.gain.value=.5;wet.connect(wetG).connect(out);
 const noise=ctx.createBuffer(1,rate*2,rate),nd=noise.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 const env=(t,v,a,d,pan=0,send=.25)=>{const g=ctx.createGain(),p=ctx.createStereoPanner(),s=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);p.pan.value=pan;s.gain.value=send;g.connect(p);p.connect(out);p.connect(s).connect(wet);return g};
 const osc=(type,f,t,end,to)=>{const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.connect(to);o.start(t);o.stop(end);return o};
 const plucks=new Map();
 /* plucked string: a burst of noise circulating in a tuned delay */
 const string=(m,dur,soft)=>{const k=m+'|'+soft;if(plucks.has(k))return plucks.get(k);const f=hz(m),N=rate/f,L=Math.floor(N-.5),frac=N-.5-L,b=ctx.createBuffer(1,rate*dur|0,rate),d=b.getChannelData(0),line=new Float32Array(L+1);let lp=0;for(let i=0;i<=L;i++){lp+=((Math.random()*2-1)-lp)*soft;line[i]=lp}
  let i=0,prev=0;const damp=Math.pow(.001,1/(f*dur*1.1));for(let n=0;n<d.length;n++){const a=line[i],z=line[(i+1)%(L+1)],y=a*(1-frac)+z*frac;d[n]=y;line[i]=damp*(.5*y+.5*prev);prev=y;i=(i+1)%(L+1)}
  let pk=0;for(const v of d)pk=Math.max(pk,Math.abs(v));for(let n=0;n<d.length;n++)d[n]/=pk||1;plucks.set(k,b);return b};
 const I={
  bass(t,m,v=.5,len=.7){const g=env(t,v*.62,.006,len,0,.05),s=ctx.createBufferSource(),f=ctx.createBiquadFilter();s.buffer=string(m,1.6,.22);f.type='lowpass';f.frequency.value=720;s.connect(f).connect(g);s.start(t);s.stop(t+len+.1);osc('sine',hz(m),t,t+len+.1,env(t,v*.42,.012,len*.8,0,0))},
  keys(t,m,v=.2,len=1.6,pan=0){const g=env(t,v*.5,.004,len,pan,.3),f=hz(m),c=osc('sine',f,t,t+len+.05,g),mg=ctx.createGain();mg.gain.setValueAtTime(f*v*3.4,t);mg.gain.exponentialRampToValueAtTime(f*.04,t+len*.6);mg.connect(c.frequency);osc('sine',f*1.002,t,t+len+.05,mg);osc('sine',f*7.02,t,t+.2,env(t,v*.035,.002,.12,pan,.2))},
  vibes(t,m,v=.2,len=1.9,pan=.2){const g=env(t,v*.5,.003,len,pan,.5),tr=ctx.createGain(),l=ctx.createGain();l.gain.value=.22;tr.gain.value=.78;osc('sine',5.2,t,t+len+.1,l);l.connect(tr.gain);tr.connect(g);osc('sine',hz(m),t,t+len+.1,tr);osc('sine',hz(m)*3.98,t,t+.5,env(t,v*.07,.002,.32,pan,.4))},
  guitar(t,m,v=.3,len=1.4,pan=-.15){const s=ctx.createBufferSource();s.buffer=string(m,1.8,.45);s.connect(env(t,v*.62,.002,len,pan,.28));s.start(t);s.stop(t+len+.1)},
  reed(t,m,v=.15,len=.6,pan=.12){const g=env(t,v*.42,.05,len,pan,.45),f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=1150;f.Q.value=1.4;f.connect(g);const o=osc('square',hz(m)*.985,t,t+len+.15,f);o.frequency.linearRampToValueAtTime(hz(m),t+.07);const vb=ctx.createGain();vb.gain.setValueAtTime(0,t);vb.gain.linearRampToValueAtTime(hz(m)*.008,t+.35);osc('sine',5.4,t,t+len+.15,vb);vb.connect(o.frequency)},
  pad(t,ms,len,v=.08){for(const[i,m]of ms.entries()){const g=ctx.createGain(),f=ctx.createBiquadFilter(),s=ctx.createGain();f.type='lowpass';f.frequency.setValueAtTime(480,t);f.frequency.linearRampToValueAtTime(1000,t+len*.6);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*.32,t+len*.35);g.gain.linearRampToValueAtTime(.0001,t+len*1.15);s.gain.value=.5;f.connect(g);g.connect(out);g.connect(s).connect(wet);osc('sawtooth',hz(m)*1.003,t,t+len*1.16,f);osc('sawtooth',hz(m)*.997,t,t+len*1.16,f)}},
  bow(t,m,v=.12,len=.16){const g=env(t,v*.5,.012,len,-.2,.22),f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=1300;f.connect(g);osc('sawtooth',hz(m)*1.004,t,t+len+.05,f);osc('sawtooth',hz(m)*.996,t,t+len+.05,f)},
  hiss(t,type,freq,v,a,d,pan=0,q=.8){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter();s.buffer=noise;f.type=type;f.frequency.value=freq;f.Q.value=q;s.connect(f).connect(env(t,v,a,d,pan,.12));s.start(t,Math.random()*1.2,a+d+.05)},
  kick(t,v=.5){const o=osc('sine',105,t,t+.3,env(t,v,.003,.24,0,.03));o.frequency.exponentialRampToValueAtTime(42,t+.11)},
  tick(t,v=.1,f=2300){osc('triangle',f,t,t+.06,env(t,v,.001,.035,.3,.35))}};
 I.brush=(t,v)=>I.hiss(t,'bandpass',2600,v*.34,.012,.15,.15,.6);I.hat=(t,v)=>I.hiss(t,'highpass',7800,v*.2,.001,.045,.28);I.swish=(t,v,len)=>I.hiss(t,'bandpass',4300,v*.085,len*.5,len*.5,-.25,.5);
 return I}

const C9=[51,55,58,62],F9=[51,56,60,67],AB=[55,58,60,63],G7=[53,59,63,68],D5=[53,56,60,62],EB=[55,58,62,65],BB=[50,56,60,67],CM=[51,55,59,62],DB=[53,56,61,65],C6=[51,57,60,62],F6=[50,56,60,65];
const THEME=[[[0,67],[6,68],[8,67],[12,63]],[[0,62],[4,60],[10,58]],[[0,60],[6,63],[8,67],[12,70]],[[0,71],[6,68],[10,65]],[[0,67],[6,68],[8,67],[12,72]],[[0,72],[6,70],[8,68],[12,67]],[[0,65],[6,63],[8,62],[12,60]],[[0,59],[8,62],[12,65]]];
const WARM=THEME.map((b,i)=>b.map(([s,m])=>[s,m==71?70:m==59?58:m]));
const SONGS={
 title:{vol:1.15,bpm:72,sw:.12,ch:[C9,C9,AB,G7,C9,F9,D5,G7],ro:[36,34,32,31,36,41,38,31],mel:THEME,
  play(I,s,b,t,q){const c=this.ch[b],r=this.ro[b];if(s==0){I.bass(t,r,.42,1.6);c.forEach((m,i)=>I.keys(t+i*.035,m,.2,2.8,i*.2-.3))}if(s==10)I.keys(t,c[2],.1,1.2,.2);for(const[x,m]of this.mel[b])if(x==s)I.vibes(t,m+12,.17,2.2)}},
 office:{vol:1,bpm:86,sw:.2,ch:[C9,C9,AB,G7,C9,F9,D5,G7],ro:[36,34,32,31,36,41,38,31],mel:THEME,base:.1,
  play(I,s,b,t,q,n){const c=this.ch[b],r=this.ro[b],nx=this.ro[(b+1)%8];if(s==0)I.bass(t,r,.5,.8);if(s==6)I.bass(t,r+7,.34,.4);if(s==8)I.bass(t,r+12,.42,.6);if(s==14)I.bass(t,nx+(nx>r?-1:1),.34,.3);
   if(s==0||s==(b%2?10:7))c.forEach((m,i)=>I.keys(t+i*.012,m,s?.13:.19,s?.9:2,i*.2-.3));if(s%8==4)I.brush(t,.75);if(s%4==0)I.swish(t,.8,60/86*.9);if(s==0||s==10)I.kick(t,.26);if(s%4==2)I.hat(t,.5);
   if(n%16<8)for(const[x,m]of this.mel[b])if(x==s)I.vibes(t,m,.2,1.7);if(n%16>=8&&b%4==3&&s%4==0)I.vibes(t,c[3-s/4]+12,.11,1.2)}},
 kitchen:{vol:1.6,bpm:78,sw:.06,ch:[EB,C9,AB,BB,EB,AB,F9,BB],ro:[39,36,32,34,39,32,41,34],mel:WARM,base:0,
  play(I,s,b,t,q,n){const c=this.ch[b],r=this.ro[b];if(s==0)I.bass(t,r,.4,1.2);if(s==8)I.bass(t,r+7,.3,.8);const a=[0,1,2,3,2,1,2,3];if(s%2==0)I.guitar(t,c[a[s/2]],s%8?.2:.28,1.5);if(s==8)I.keys(t,c[1]-12,.09,2);
   for(const[x,m]of this.mel[b])if(x==s)I.vibes(t,m+12,.15,2.1,.1);if(n%16>=8&&s%8==4)I.brush(t,.35)}},
 backroom:{vol:1.2,bpm:94,sw:.16,ch:[C6,C6,F6,G7,C6,DB,D5,G7],ro:[36,36,41,31,36,37,38,31],mel:THEME,base:.3,
  play(I,s,b,t,q,n){const c=this.ch[b],r=this.ro[b];const L={0:0,3:0,6:7,8:12,11:10,14:7};if(s in L)I.bass(t,r+L[s],s?.38:.54,.42);if(s==4||s==10)c.forEach((m,i)=>I.keys(t+i*.006,m,.15,.28,i*.2-.3));if(s==4||s==12)I.tick(t,.13,1750);if(s==0||s==7)I.kick(t,.34);if(s%2==0)I.hat(t,s%4?.55:.3);
   if(n%16>=4&&n%16<12){const nt=this.mel[b];nt.forEach(([x,m],i)=>{if(x==s)I.reed(t,m-(m>70?12:0),.2,((nt[i+1]?.[0]??16)-x)*60/94/4*.92)})}}},
 interview:{vol:0.9,bpm:100,sw:0,ch:[CM,CM,DB,CM,CM,D5,DB,G7],ro:[36,36,37,36,36,38,37,31],mel:THEME,base:.5,
  play(I,s,b,t,q,n){const c=this.ch[b],r=this.ro[b];if(s%4==0)I.tick(t,.13,s%8?1900:2500);if(s%2==0)I.bass(t,r,s%8==0?.42:.22,.2);if(s==0){I.pad(t,c,60/100*4,.16);I.kick(t,.32)}if(b%2==0)for(const[x,m]of this.mel[b])if(x==s)I.keys(t,m+(b%4?12:0),.17,2.6,.25);if(s==14&&b%4==3)I.keys(t,83,.08,2.5,-.4)}},
 lisbon:{vol:1.45,bpm:112,sw:.03,ch:[C9,F9,BB,EB,AB,D5,G7,C9],ro:[36,41,34,39,32,38,31,36],base:.05,
  mel:[[[0,67],[6,68],[8,67],[12,63]],[[0,68],[6,67],[8,65],[12,63]],[[0,62],[6,63],[8,65],[12,68]],[[0,67],[10,63]],[[0,72],[6,70],[8,67],[12,63]],[[0,65],[6,63],[8,62],[12,60]],[[0,59],[6,62],[8,65],[12,68]],[[0,67],[8,63]]],
  play(I,s,b,t,q,n){const c=this.ch[b],r=this.ro[b];if(s==0||s==6)I.bass(t,r,s?.3:.46,.6);if(s==8||s==14)I.bass(t,r+7,.34,.5);if([0,3,6,10,13].includes(s))c.slice(0,3).forEach((m,i)=>I.guitar(t+i*.009,m,.2,.42,-.3));if(s%2==0)I.hat(t,s%4?.35:.55);if([0,6,12].includes(s))I.tick(t,.07,1500);
   if(n%16<8)for(const[x,m]of this.mel[b])if(x==s)I.guitar(t,m+12,.36,1.6,.2);if(n%16>=8)for(const[x,m]of this.mel[b])if(x==s)I.vibes(t,m,.18,1.6)}},
 travel:{vol:1,bpm:108,sw:.18,ch:[C9,F9,AB,G7],ro:[36,41,32,31],mel:THEME,base:.45,
  play(I,s,b,t){const c=this.ch[b%4],r=this.ro[b%4];if(s%4==0)I.bass(t,r+[0,3,7,10][s/4],.5,.4);if(s==4||s==12)I.brush(t,1);if(s==0||s==8||s==10)I.kick(t,.38);if(s%4==0||s%4==3)I.hat(t,.7);if(s==6||s==14)c.forEach((m,i)=>I.keys(t+i*.006,m,.16,.4,i*.2-.3))}}};
/* tension layers: ride, bowed ostinato, then a pulse underneath */
function tension(I,song,s,b,t,q){const r=song.ro[b%song.ro.length];if(q>.35&&s%2==1)I.hat(t,.35*q);if(q>.5&&s%2==0)I.bow(t,r+12+[0,7,3,7,0,8,3,7][s/2],.1+.16*(q-.5),.13);if(q>.72&&s%4==0)I.kick(t,.3+.3*(q-.7));if(q>.85&&s==0)I.pad(t,[r+24,r+25,r+31],60/song.bpm*4,.14)}

const Music=(()=>{
 let ctx,I,fx,filt,mg,sg,song=null,next=null,st=0,bar=0,t0=0,heat=.2,hush=false,timer,musicOn=true,soundOn=true;
 const boot=()=>{if(ctx){if(ctx.state=='suspended'&&!document.hidden)ctx.resume();return true}try{ctx=new(window.AudioContext||window.webkitAudioContext)()}catch{return false}
  const comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=3;comp.connect(limit(ctx)).connect(ctx.destination);filt=ctx.createBiquadFilter();filt.type='lowpass';filt.frequency.value=16000;mg=ctx.createGain();mg.gain.value=musicOn?1.5:0;filt.connect(mg).connect(comp);sg=ctx.createGain();sg.gain.value=soundOn?.8:0;sg.connect(comp);I=Band(ctx,filt);fx=Band(ctx,sg);t0=ctx.currentTime+.1;timer=setInterval(pump,60);return true};
 function pump(){if(ctx.state!='running')return;if(t0<ctx.currentTime)t0=ctx.currentTime+.05;while(t0<ctx.currentTime+.28){if(next&&(st%4==0||!song)){song=SONGS[next];next=null;st=0;bar=0;if(musicOn)mg.gain.setTargetAtTime(1.5*song.vol,ctx.currentTime,.3)}if(!song)return;const d=60/song.bpm/4,t=t0+(st%2?song.sw*d:0),b=bar%song.ch.length,q=Math.min(1,Math.max(song.base||0,heat));if(!hush){song.play(I,st,b,t,q,bar);if(song!=SONGS.title)tension(I,song,st,b,t,q)}else if(st%8==0){I.kick(t,.5);I.kick(t+.16,.28)}else if(st%2==0)I.bow(t,36+(bar%4),.05,.1);t0+=d;if(++st==16){st=0;bar++}}}
 document.addEventListener('visibilitychange',()=>ctx&&(document.hidden?ctx.suspend():ctx.resume()));
 const play=f=>{if(ctx&&soundOn&&ctx.state=='running')f(fx,ctx.currentTime+.01)};
 return{boot,scene(n){next=n},heat(v){heat=v},
  tense(on){hush=on;if(ctx)filt.frequency.setTargetAtTime(on?420:16000,ctx.currentTime,on?.25:.5)},
  music(on){musicOn=on;if(ctx)mg.gain.setTargetAtTime(on?1.5*(song?.vol||1):0,ctx.currentTime,.1)},sound(on){soundOn=on;if(ctx)sg.gain.setTargetAtTime(on?.8:0,ctx.currentTime,.02)},
  sfx:{pipe:m=>play((f,t)=>{f.vibes(t,m-12,.5,.9);f.tick(t,.2,900)}),gong:()=>play((f,t)=>{[36,43,47,54].forEach((m,i)=>f.vibes(t+i*.01,m,.4,3))}),note:(real)=>play((f,t)=>f.hiss(t,'bandpass',real?3400:2300,.16,.001,.03,0,1.5)),step:()=>play((f,t)=>{f.kick(t,.16);f.hiss(t,'lowpass',700,.12,.002,.06)}),door:()=>play((f,t)=>{f.hiss(t,'lowpass',380,.4,.01,.22);f.kick(t+.03,.4)}),thud:()=>play((f,t)=>{f.kick(t,.8);f.hiss(t,'lowpass',900,.5,.001,.09)}),paper:()=>play((f,t)=>f.hiss(t,'highpass',3000,.16,.03,.14)),pen:()=>play((f,t)=>f.hiss(t,'bandpass',5200,.05,.004,.04)),pick:()=>play((f,t)=>{f.vibes(t,79,.2,.4);f.vibes(t+.07,84,.2,.5)}),sniff:()=>play((f,t)=>{f.hiss(t,'bandpass',2600,.3,.2,.07);f.hiss(t+.42,'bandpass',3000,.34,.24,.07)}),pour:()=>play((f,t)=>f.hiss(t,'bandpass',900+Math.random()*500,.09,.02,.1,0,3)),key:()=>play((f,t)=>f.tick(t,.075,1750+Math.random()*350)),click:()=>play((f,t)=>f.tick(t,.2,1400)),flash:()=>play((f,t)=>{f.tick(t,.3,3200);f.hiss(t+.02,'highpass',5000,.3,.002,.12)}),ring:()=>play((f,t)=>{for(let j=0;j<2;j++)for(let i=0;i<9;i++)f.vibes(t+j*.42+i*.036,i%2?91:88,.16,.12)}),beat:()=>play((f,t)=>{f.kick(t,.8);f.kick(t+.17,.45)}),engine:()=>play((f,t)=>f.hiss(t,'lowpass',240,.5,.7,1.5)),coin:()=>play((f,t)=>{for(let i=0;i<9;i++)f.tick(t+i*.09,.1,3000+i%2*500)}),
   win:(big)=>play((f,t)=>{(big?[60,63,67,70,72,75,79,84,87]:[67,72,75]).forEach((m,i)=>{f.vibes(t+i*(big?.07:.08),m,.32,1.6);if(big)f.guitar(t+i*.07,m-12,.3,1.4)});if(big)f.pad(t,[48,55,60,63,67],2.4,.4)}),
   lose:(big)=>play((f,t)=>{(big?[63,62,61,60,54,48,42]:[58,54,51]).forEach((m,i)=>f.keys(t+i*.13,m-(big?12:0),.4,1.4));if(big){f.kick(t,1);f.pad(t,[36,37,42,43],3,.5)}})},
  /* for testing: performs a setting off-line and reports loudness */
  async measure(name,q,sec=16){const o=new OfflineAudioContext(2,44100*sec,44100),g=o.createGain(),c=o.createDynamicsCompressor();g.gain.value=1.5*SONGS[name].vol;c.threshold.value=-16;c.ratio.value=3;g.connect(c).connect(limit(o)).connect(o.destination);const B=Band(o,g),s=SONGS[name];let t=.05,x=0,b=0;while(t<sec-.5){const d=60/s.bpm/4,tt=t+(x%2?s.sw*d:0),qq=Math.max(s.base||0,q);s.play(B,x,b%s.ch.length,tt,qq,b);if(name!='title')tension(B,s,x,b%s.ch.length,tt,qq);t+=d;if(++x==16){x=0;b++}}const r=await o.startRendering(),L=r.getChannelData(0);let p=0,e=0,bad=0;for(const v of L){p=Math.max(p,Math.abs(v));e+=v*v;if(!isFinite(v))bad++}return{name,q,peak:+p.toFixed(2),rms:+(20*Math.log10(Math.sqrt(e/L.length))).toFixed(1),bad,buffer:r}}}})();

/* soft ceiling: untouched below .7, then rounds off so nothing can clip */
function limit(c){const w=c.createWaveShaper(),n=4097,a=new Float32Array(n);for(let i=0;i<n;i++){const v=(i/(n-1)*2-1)*2,m=Math.abs(v);a[i]=Math.sign(v)*(m<.7?m:.7+.25*Math.tanh((m-.7)/.25))}const g=c.createGain();g.gain.value=.5;w.curve=a;const o=c.createGain();g.connect(w).connect(o);g.connect=t=>o.connect(t);return g}
