/* ================= Picking something up, and pointing it at somebody =================
   Click a thing and it's in your hand, instead of the arrow. Whoever you click next gets it. Click anywhere else, and it goes back */
const GRIP9={};
/* what your hand looks like, at the size of the room, and the spot in the picture that does the pointing */
function grip9(k){if(GRIP9[k])return GRIP9[k];const W=200,H=240,b=el9('canvas');b.width=W;b.height=H;const c=b.getContext('2d'),fist=paw('fist'),pinch=paw('pinch');let hot=[100,20];
 const put9=(im,x,y,ox,oy,a=0,sx=1,sy=Math.abs(sx))=>at9b(c,im,x,y,ox,oy,a,sx,sy);
 if(k=='zap'){put9(P9.zap(),84,72,50,46,.62,1.05);put9(fist,112,104,60,52,-.24,.92);
  /* and the rope's looped over your arm */c.save();c.translate(129,176);c.rotate(-.24);for(let j=0;j<4;j++)for(let i=-38;i<=38;i++){const y=j*11-20+Math.round((1-(i/38)**2)*7);for(let h=0;h<11;h++){const w=((i+h*2+j*5)%12+12)%12;c.fillStyle=ROPE9[h<1||h>9||Math.abs(i)>36?0:Math.max(1,Math.min(5,Math.round((w<2?1:w<6?4.2:3)-Math.abs(h-4)*.25-i/38*.9)))];c.fillRect(i,y+h,1,1)}}c.restore();hot=[42,18]}
 else if(k=='belt'){put9(paw('fist',MYSKIN(),'e4dcc6'),104,74,60,52,-.12,1.1);c.save();c.translate(116,158);c.rotate(-.12);for(const[y,h]of[[-9,10],[3,9]]){c.fillStyle='#0e0b12';c.fillRect(-40,y-1,82,h+2);c.fillStyle='#26222e';c.fillRect(-39,y,80,h);c.fillStyle='#4a4358';c.fillRect(-39,y+1,80,2)}c.fillStyle='#0e0b12';c.fillRect(-10,-13,22,27);c.fillStyle='#322d3c';c.fillRect(-8,-11,18,23);c.fillStyle='#544c64';c.fillRect(-8,-11,18,3);c.fillStyle='#0e0b12';c.fillRect(-2,12,10,32);c.fillStyle='#26222e';c.fillRect(0,12,6,30);c.fillStyle='#dcb75c';c.fillRect(0,35,6,4);c.restore();hot=[88,26]}
 else if(k=='collar'){put9(pray9(),100,100,80,90);hot=[100,14]}
 else if(k=='parrot'){put9(fist,112,150,60,52,-.1,.95);put9(P9.bird(1,0),104,62,62,60,0,-1.05);hot=[62,34]}
 else if(k=='drops'){put9(P9.cup(),92,64,50,32,-.05,1.15);put9(pinch,132,112,54,30,-.3,.95);hot=[84,26]}
 else if(k=='chq'){put9(P9.slip(),84,52,56,28,-.12,1.25);put9(pinch,136,92,46,26,-.36,.95);hot=[44,22]}
 else{put9(big(k),92,64,60,60,0,1);put9(fist,116,132,60,46,-.2,.85);hot=[84,18]}
 /* down to the size of everything else in the room, with hard edges */
 const o=el9('canvas');o.width=W/2;o.height=H/2-14;const x=o.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(b,0,0,W/2,H/2);const d=x.getImageData(0,0,o.width,o.height);for(let i=3;i<d.data.length;i+=4)d.data[i]=d.data[i]>118?255:0;x.putImageData(d,0,0);return GRIP9[k]={c:o,x:hot[0]/2,y:hot[1]/2}}
/* two hands, pressed together, with a priest's black sleeves and a string of beads */
function pray9(){return prop('pray',160,190,()=>{const sk=MYSKIN(),flip=f=>{X.save();X.translate(160,0);X.scale(-1,1);f();X.restore()},
 arm=()=>{ink('M2 190Q10 150 44 118L74 134Q56 160 52 190Z','1f1b26',{w:1.8,s:4,l:2,in(){pen('M14 172Q34 160 52 168M26 146Q42 140 58 148','3a3446',1.6,.9)}});ink('M42 116L54 104L80 122L74 138Z','f6f0e0',{w:1.4,s:2,l:1})},
 palm=()=>{ink('M80 8Q70 6 67 18L63 46Q52 62 50 84Q48 104 58 114L80 124Z',sk,{w:1.6,s:3,l:1.8,in(){pen('M75 16L71 56','8a5a3c',1.2,.75);pen('M66 40Q70 44 74 42M64 62Q70 58 78 60','8a5a3c',1,.6);dab('M70 12Q74 8 78 12L77 20L69 21Z',lt(sk,.42),.85)}});ink('M58 82Q58 60 70 52Q78 50 77 60Q72 70 74 84Q68 96 58 82Z',sk,{w:1.4,s:2,l:1.4,in(){dab('M68 55Q74 52 75 58L71 65L66 62Z',lt(sk,.42),.85)}})};
 arm();flip(arm);palm();flip(palm);pen('M80 9V122',dk(sk,.5),1.8);
 for(let i=0;i<13;i++){const t=i/12;ink(EL(54+t*52,92+Math.sin(t*3.14)*22,3,3),'6b3a2c',{w:1,s:.6,l:.6})}pen('M80 116V130','6b3a2c',1.5);ink('M77 130H83V136H89V142H83V156H77V142H71V136H77Z','dcb75c',{w:1.2,s:1.4,l:1})})}

const held9=el9('canvas');held9.id='held9';held9.hidden=true;document.body.append(held9);
const aimL9=el9('span');aimL9.id='aimS';aimL9.hidden=true;document.body.append(aimL9);
const aim9=el9('button');aim9.id='aim9';aim9.hidden=true;aim9.innerHTML='<i></i><i></i><i></i><i></i>';MID.append(aim9);
const mouse9={x:0,y:0,on:0,over:''};let hold9='';
/* who could you use it on, right now? v is whoever's in front of you, and b is whoever's in the window */
function aims9(){const o={v:'',b:'',on:0,n:'',w:''};if(!S||S.ph!='day'||mode!='play'||busy||!(sel||selK)||!$('#over').hidden||document.querySelector('dialog[open]'))return o;o.on=1;
 if(S.v&&A.show)o.v=selK?(kitOn()&&!kitOff(S,selK)?KIT[selK].u(S.v.p.n):''):useful(S,sel)||'';
 if(brk&&['in','see'].includes(brk.step)&&['zap','belt'].includes(selK)&&own9(S,selK)&&!flat9(S,selK))o.b=brk.step=='in'?'Turn round':KIT[selK].u(brk.p.n);
 /* and if it's no use, say why */if(!o.v&&A.show&&S.v)o.n=selK?(kitOn()?kitOff(S,selK):'Not yet.'):S.v.step=='ask'?'They want an answer first.':'That won’t help with this.';if(!o.b&&brk&&['in','see'].includes(brk.step))o.w=!['zap','belt'].includes(selK)?'That won’t stop a burglar.':selK=='zap'?'It’s flat. It takes two nights to charge.':'Your back hurts.';return o}
function point9(){const k=selK||sel,o=aims9(),any=!!o.on&&!small9.matches;
 /* the papers would be in the way */if(any&&o.v&&!$('#docs').hidden&&S.v&&!S.v.hid&&(S.v.doc||S.v.id=='slope')){S.v.hid=1;sfx.paper();setTimeout(()=>{if(S?.v&&!busy)draw()});return}
 aim9.hidden=!any||!o.v;if(!aim9.hidden){aim9.setAttribute('aria-label',o.v);const t=$('#talk').offsetTop/(MID.clientWidth/640);aim9.style.height=`calc(var(--u)*${Math.max(60,Math.min(172,(t||190)-16))})`}
 const T=$('#tag9');let q=$('#aimT');if(!q){q=el9('p');q.id='aimT';T.append(q)}q.hidden=!any||!(o.v||o.b);if(any){$('#useB').hidden=true;const t=o.v&&o.b?'Point it at somebody, and click.':`Point it at ${o.b?brk.p.n:S.v?.p.n}, and click.`;if(!q.hidden&&q.textContent!=t)q.textContent=t}
 const on=any&&mouse9.on;document.documentElement.classList.toggle('hold9',!!on);held9.hidden=!on;if(!on){hold9='';aimL9.hidden=true;T.classList.remove('off9');return}
 const G=grip9(k),u=MID.clientWidth/640;if(hold9!=k||held9.dataset.u!=u){hold9=k;held9.dataset.u=u;held9.width=G.c.width;held9.height=G.c.height;held9.getContext('2d').drawImage(G.c,0,0);held9.style.width=G.c.width*u+'px';held9.style.height=G.c.height*u+'px'}
 held9.style.left=mouse9.x-G.x*u+'px';held9.style.top=mouse9.y-G.y*u+'px';
 const e=document.elementFromPoint(mouse9.x,mouse9.y),B=e?.closest?.('#brk')&&!e.closest('#brk section'),R=$('#scene').getBoundingClientRect(),V=!B&&e?.closest?.('#stage')&&!e.closest('#tag9,#brk,#kit9,#items')&&mouse9.x>R.left+254*u&&mouse9.x<R.left+388*u&&mouse9.y<R.top+186*u,l=e?.closest?.('#aim9')?o.v:B?o.b||o.w:V?o.n:'';held9.classList.toggle('on',!!l&&(B?!!o.b:!!o.v));
 /* the tag's in the way once you've walked off with the thing */const at=document.querySelector('#kit9 [aria-pressed=true],#items [aria-pressed=true]')?.getBoundingClientRect();T.classList.toggle('off9',!S.tut&&!!at&&mouse9.x-at.right>u*56);aimL9.hidden=!l;if(l){if(aimL9.textContent!=l)aimL9.textContent=l;const w=aimL9.offsetWidth;aimL9.style.left=Math.max(6,Math.min(innerWidth-w-6,mouse9.x-w/2))+'px';const F=(B?$('#brk'):aim9.hidden?null:aim9)?.getBoundingClientRect();aimL9.style.top=Math.max(4,(F?F.top-aimL9.offsetHeight-6:R.top+6))+'px'}}
for(const t of['pointermove','pointerdown'])addEventListener(t,e=>{mouse9.x=e.clientX;mouse9.y=e.clientY;mouse9.on=e.pointerType!='touch';if(hold9||sel||selK)point9()},true);
document.documentElement.addEventListener('pointerleave',()=>{mouse9.on=0;point9()});
addEventListener('keydown',e=>{if(e.key=='Escape'&&(sel||selK)&&S?.ph=='day'&&!busy){sel=selK=null;items()}});
aim9.onclick=()=>{if(!aims9().v)return;$('#useB').onclick();point9()};
{const k=kitRow;kitRow=function(){k();point9()}}setInterval(()=>{if(hold9||sel||selK||!aim9.hidden)point9()},120);
small9.addEventListener?.('change',()=>{if(S)items()});
