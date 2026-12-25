/* The places, painted small and dithered to one palette. */
/* ================= Settings ================= */
const PAL='14121a 221d29 332b38 4a3d49 6a5457 8d7470 1b2529 243539 2f464a 46676a 6f918c a3bdb0 4a2a24 6b3a2c 8a5038 b06a4c d08a55 ebbd84 f7e2b5 3a1820 5c2229 8c2f35 b0443f d9654f 5d5a35 8f8545 c9a14a e8c35a 1b2140 2b3560 3d4c7e 5a70a6 86a7c9 b9d3dd 8a7f6a b5ab92 d6cfb8 efe9d6'.split(' ').map(h=>[0,2,4].map(i=>parseInt(h.substr(i,2),16)));
for(const[a,b]of[[0,1],[1,2],[2,3],[3,4],[4,5],[6,7],[7,8],[8,9],[9,10],[10,11],[12,13],[13,14],[14,15],[15,16],[16,17],[17,18],[19,20],[20,21],[21,22],[22,23],[24,25],[25,26],[26,27],[27,18],[28,29],[29,30],[30,31],[31,32],[32,33],[34,35],[35,36],[36,37],[2,8],[8,30],[12,20],[1,28],[0,12]])PAL.push(PAL[a].map((v,i)=>Math.round((v+PAL[b][i])/2)));
'173f30 1f6b4a 2f8a5c 49a878 8fdcab c9f5d6 7a3d2e c48060 d89a72 e6b48c f0c9a0 fbe3c6 a0705a 9c5f43 cb8f68 3a211d 5c3329 84503a a87150 e6ac8c f7dcbc c98a80 b86a62 fff6e0 8c92a8 c8ccda e6e6ec 7d5a8a a586b0 5a3f6a c87480 e6a8a4 9a4a5a b8562f dc8a4c f2dc92 d8b858'.split(' ').forEach(h=>PAL.push([0,2,4].map(i=>parseInt(h.substr(i,2),16))));
const BY=[0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
const exact=new Set(PAL.map(c=>c[0]<<16|c[1]<<8|c[2]));
function pixelate(x,w,h){const im=x.getImageData(0,0,w,h),d=im.data,memo=new Map();for(let i=0,p=0;i<d.length;i+=4,p++){if(exact.has(d[i]<<16|d[i+1]<<8|d[i+2]))continue;const b=(BY[(((p/w)|0)&7)*8+(p%w&7)]/64-.5)*(x.amp||13),r=d[i]+b,g=d[i+1]+b,l=d[i+2]+b,k=(r>>2)<<16|(g>>2)<<8|(l>>2);if(!d[i+3])continue;let c=memo.get(k);if(!c){let best=1e9;for(const q of PAL){const e=(q[0]-r)**2*.6+(q[1]-g)**2+(q[2]-l)**2*.5;if(e<best){best=e;c=q}}memo.set(k,c)}d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2]}x.putImageData(im,0,0)}
let X;const r=(x,y,w,h,c)=>{X.fillStyle='#'+c;X.fillRect(x,y,w,h)};
const poly=(c,...p)=>{X.fillStyle='#'+c;X.beginPath();for(let i=0;i<p.length;i+=2)X.lineTo(p[i],p[i+1]);X.fill()};
const oval=(x,y,a,b,c)=>{X.fillStyle='#'+c;X.beginPath();X.ellipse(x,y,a,b,0,0,7);X.fill()};
const glow=(x,y,R,c,a)=>{const g=X.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.fillRect(x-R,y-R,R*2,R*2)};
const fade=(x,y,w,h,c,a0,a1,vert=1)=>{const g=X.createLinearGradient(x,y,vert?x:x+w,vert?y+h:y);g.addColorStop(0,`rgba(${c},${a0})`);g.addColorStop(1,`rgba(${c},${a1})`);X.fillStyle=g;X.fillRect(x,y,w,h)};
const sheet=(x,y,w,h)=>{r(x+1,y+h,w,2,'332b38');r(x,y,w,h,'efe9d6');for(let i=3;i<h-1;i+=3)r(x+3,y+i,w-6-(i*7%9),1,'b5ab92')};
/* The office is painted in 320 by 190 units, at twice that many pixels, so half units are single pixels. */
const hsh=n=>{const v=Math.sin(n*127.1+11.7)*43758.5;return v-Math.floor(v)};
const strokeP=(c,w,...p)=>{X.strokeStyle='#'+c;X.lineWidth=w;X.beginPath();for(let i=0;i<p.length;i+=2)X.lineTo(p[i],p[i+1]);X.stroke()};
const soft=(x,y,a,b,al)=>{X.save();X.translate(x,y);X.scale(1,b/a);const g=X.createRadialGradient(0,0,0,0,0,a);g.addColorStop(0,`rgba(10,6,16,${al})`);g.addColorStop(1,'rgba(10,6,16,0)');X.fillStyle=g;X.fillRect(-a,-a,a*2,a*2);X.restore()};
function wood(x,y,w,h,base,dark,lite,seed=1,vert){X.save();X.beginPath();X.rect(x,y,w,h);X.clip();r(x,y,w,h,base);const L=vert?h:w,H=vert?w:h;for(let i=0;i<H*2.2;i++){const o=hsh(i+seed)*H,l=L*(.15+hsh(i*3+seed)*.6),s=hsh(i*7+seed)*L-l*.3;X.globalAlpha=.16+hsh(i*5)*.3;X.strokeStyle='#'+(i%3?dark:lite);X.lineWidth=.5;X.beginPath();for(let k=0;k<=6;k++){const u=s+l*k/6,v=o+Math.sin(u*.05+i+seed)*.9;vert?X.lineTo(x+v,y+u):X.lineTo(x+u,y+v)}X.stroke()}for(let i=0;i<L*H/2600;i++){const u=hsh(i*17+seed)*L,v=hsh(i*23+seed)*H;for(let k=3;k>0;k--){X.globalAlpha=.25;X.strokeStyle='#'+dark;X.beginPath();X.ellipse(vert?x+v:x+u,vert?y+u:y+v,vert?k*.7:k*2.2,vert?k*2.2:k*.7,0,0,7);X.stroke()}}X.globalAlpha=1;X.restore()}
function panel(x,y,w,h,c,lt,dk){r(x,y,w,h,c);r(x,y,w,.5,dk);r(x,y,.5,h,dk);r(x+.5,y+.5,w-1,.5,dk);r(x,y+h-.5,w,.5,lt);r(x+w-.5,y,.5,h,lt);r(x+2,y+2,w-4,h-4,c);r(x+2,y+2,w-4,.5,lt);r(x+2,y+2,.5,h-4,lt);r(x+2,y+h-2.5,w-4,.5,dk);r(x+w-2.5,y+2,.5,h-4,dk)}
function book(x,y,w,h,c,d){r(x,y-h,w,h,c);r(x,y-h,.5,h,d);r(x+w-.5,y-h,.5,h,'14121a');r(x+.5,y-h+2,w-1,.5,'c9a14a');r(x+.5,y-h+3.5,w-1,.5,'c9a14a');r(x+.5,y-3.5,w-1,.5,'c9a14a')}
function city(x,y,w,h,night){X.save();X.beginPath();X.rect(x,y,w,h);X.clip();if(night){fade(x,y,w,h,'0,0,0',0,0);const g=X.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#1b2140');g.addColorStop(.6,'#2b3560');g.addColorStop(1,'#5c3a5a');X.fillStyle=g;X.fillRect(x,y,w,h);for(let i=0;i<34;i++)r(x+hsh(i)*w,y+hsh(i*3)*h*.55,.5,.5,i%4?'86a7c9':'efe9d6');oval(x+w*.78,y+11,6,6,'f7e2b5');oval(x+w*.78-2,y+10,5,5,'e8d9a8');glow(x+w*.78,y+11,24,'247,226,181',.3)}
 else{const g=X.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#5a7fae');g.addColorStop(.45,'#a9bcd0');g.addColorStop(.8,'#f0cfa0');g.addColorStop(1,'#e8a878');X.fillStyle=g;X.fillRect(x,y,w,h);for(const[a,b,s]of[[.2,.22,1],[.62,.14,1.3],[.9,.32,.8]])for(let i=0;i<7;i++){X.globalAlpha=.5;oval(x+a*w+(i-3)*4*s,y+b*h+Math.abs(i-3)*.8-hsh(i)*2,4.5*s,2.4*s,i%2?'e6dccb':'d3d4d8')}X.globalAlpha=1}
 for(const[n,lo,hi,c,e]of night?[[13,14,30,'2a2c50','c9a14a'],[11,10,42,'1c1a30','e8c35a'],[8,6,24,'14121a','f0c860']]:[[13,16,32,'93a3b4','b9c3c8'],[11,12,42,'5f7088','8b98a4'],[8,6,24,'3b4256','6c6f7c']]){for(let i=0;i<n;i++){const bw=w/n+1.5,bh=lo+hsh(i*7+n)*(hi-lo),bx=x+i*w/n-1,by=y+h-bh;r(bx,by,bw,bh,c);X.globalAlpha=.35;r(bx,by,1,bh,e);X.globalAlpha=1;if(hsh(i+n)>.6){r(bx+bw/2,by-5,.5,5,c);r(bx+bw/2-1.5,by-2.5,3.5,.5,c)}if(hsh(i*3+n)>.7){r(bx+2,by-3,4,3,c);r(bx+1.5,by-3.5,5,.5,c)}for(let u=1.5;u<bw-1.5;u+=2)for(let v=2;v<bh-1;v+=3)if(hsh(u*13+v*7+i*31+n)<(night?.42:.55)){X.globalAlpha=night?.95:.45;r(bx+u,by+v,1,1.5,e);X.globalAlpha=1}}}
 X.restore()}
function windowAt(night){r(9,11,92,72,'14121a');wood(10,12,90,70,'6b3a2c','3a211d','a8683f',4);r(14,16,82,62,'14121a');city(17,19,76,58,night);
 if(!night){X.save();X.globalAlpha=.16;poly('ffffff',24,19,40,19,22,60,17,60,17,36);poly('ffffff',64,19,70,19,46,77,40,77);X.restore()}
 for(const[a,b,w,h]of[[54,19,2.5,58],[17,46,76,2.5]]){r(a-.5,b,w+1,h,'14121a');wood(a,b,w,h,'8a5038','4a2a24','c98a5a',7,h>w)}
 r(6,80,98,6,'14121a');wood(7,80.5,96,4.5,'8a5038','4a2a24','d08a55',9);r(7,80.5,96,.5,'d9a06a');soft(55,88,50,4,.6);
 for(const s of[0,1]){const x0=s?86:4;X.save();X.beginPath();s?(X.moveTo(107,8),X.lineTo(107,88),X.lineTo(92,88),X.quadraticCurveTo(94,56,82,8)):(X.moveTo(3,8),X.lineTo(3,88),X.lineTo(18,88),X.quadraticCurveTo(16,56,28,8));X.clip();for(let i=0;i<52;i++){const k=i/52,f=Math.sin(k*19+(s?1:0))*.5+.5,x=lerp3(s?80:2,s?108:30,k);r(x,6,1,84,f>.75?'b0443f':f>.45?'8c2f35':f>.2?'6e2430':'4a1a26');}fade(x0-2,6,32,84,'10,6,18',0,.45);X.restore()}
 r(0,5,111,3.5,'14121a');r(.5,5.5,110,2,'c9a14a');r(.5,5.5,110,.5,'f7e2b5');oval(110.5,6.5,2.6,2.6,'c9a14a')}
const lerp3=(a,b,k)=>a+(b-a)*k;
const SETS={office:{place:'Your office',who:0,side:-1,back(){
  /* wallpaper */
  const g=X.createLinearGradient(0,0,320,0);g.addColorStop(0,'#28434a');g.addColorStop(.55,'#35575c');g.addColorStop(1,'#223a42');X.fillStyle=g;X.fillRect(0,0,320,104);
  for(let y=-6,k=0;y<104;y+=14,k++)for(let x=(k%2)*9-6;x<326;x+=18){X.globalAlpha=.34;oval(x,y+4,2.2,3.6,'6f918c');oval(x,y+4,1.1,2.4,'2f464a');strokeP('6f918c',.5,x-5,y+9,x-2,y+6.5,x,y+10,x+2,y+6.5,x+5,y+9);oval(x-4.6,y+4.2,1.1,1.6,'46676a');oval(x+4.6,y+4.2,1.1,1.6,'46676a');r(x-.25,y-4,.5,4,'6f918c')}X.globalAlpha=1;
  for(let x=0;x<320;x+=18){X.globalAlpha=.10;r(x+8.5,0,1,104,'a3bdb0')}X.globalAlpha=1;
  r(0,0,320,3.5,'14121a');wood(0,0,320,3,'4a2a24','2a1a1a','8a5038',2);
  /* wood panels below */
  wood(0,99,320,58,'4d2c26','2a1719','7d4833',3);r(0,97,320,4,'14121a');wood(0,97.5,320,3,'7d4833','4a2a24','c98a5a',5);r(0,97.5,320,.5,'d9a06a');for(let i=0;i<9;i++){const x=4+i*37;X.globalAlpha=.55;panel(x,105,31,44,'43261f','8a5038','1d1216');X.globalAlpha=1}
  windowAt(0);
  /* radiator */
  soft(56,152,48,6,.7);for(let i=0;i<13;i++){r(20+i*5.5,112,5,40,'14121a');r(20.5+i*5.5,112.5,4,39,'8a7f6a');r(21+i*5.5,113,1,38,'cfc7b0');r(23.5+i*5.5,113,1,38,'5b5148')}
  /* Desmond, framed */
  soft(125,40,20,18,.45);r(109,19,31,37,'14121a');r(110,20,29,35,'a8782e');r(110,20,29,1,'f7e2b5');r(110,20,1,35,'e8c35a');r(138,20,1,35,'6b4a1e');r(112.5,22.5,24,30,'6b4a1e');r(113.5,23.5,22,28,'33403a');glow(122,32,15,'150,140,100',.35);{person({f:[2,1,0,0,1,0,1,5,.60,.5,0,0],mood:.2,yaw:-.4});X.save();X.beginPath();X.rect(113.5,23.5,22,28);X.clip();X.imageSmoothingEnabled=true;X.drawImage(FACE,10,12,130,165,113.5,23.5,22,28);X.restore()}r(118,53,13,2.4,'e8c35a');
  /* wall clock */
  oval(158,24,9.5,9.5,'14121a');oval(158,24,8.8,8.8,'8a5038');oval(157.6,23.6,8,8,'c98a5a');oval(158,24,6.8,6.8,'efe9d6');for(let i=0;i<12;i++){const a=i*Math.PI/6;r(158+Math.sin(a)*5.6-.25,24-Math.cos(a)*5.6-.25,i%3?.5:1,i%3?.5:1,'14121a')}
  /* filing cabinet and hat stand */
  soft(205,152,20,5,.6);r(186,66,34,88,'14121a');for(let i=0;i<4;i++){r(187,67+i*21.5,32,21,'5b665a');r(187,67+i*21.5,32,.5,'a3bdb0');r(187,87+i*21.5,32,.5,'2f3a34');panel(190,70+i*21.5,26,15,'4f5a50','8d9a88','2a332e');r(197,73+i*21.5,12,4.5,'14121a');r(197.5,73.5+i*21.5,11,3.5,'efe9d6');r(199,75+i*21.5,7,.5,'6a5457');r(198,81+i*21.5,10,2,'14121a');r(198.5,81+i*21.5,9,1,'c9a14a')}
  for(let i=0;i<5;i++)r(190+i*.7,62-i*2.2,24-i*1.5,2,i%2?'d6cfb8':'b5ab92');book(188,51,20,2.5,'8c2f35','d9654f');
  /* the door */
  soft(268,154,44,6,.7);r(226,28,86,128,'14121a');wood(227,29,84,127,'3a2430','1d1216','6a4550',6,1);wood(231,33,76,123,'5a3a48','33202c','8a5d68',8,1);r(231,33,.5,123,'9a6d78');r(306.5,33,.5,123,'1d1216');
  r(237,40,63,55,'14121a');r(238.5,41.5,60,52,'8a7f6a');const f=X.createLinearGradient(240,43,297,93);f.addColorStop(0,'#c5d8cc');f.addColorStop(.5,'#8fb0a8');f.addColorStop(1,'#6f918c');X.fillStyle=f;X.fillRect(240,43,57,49);for(let i=0;i<260;i++){X.globalAlpha=.18;r(240+hsh(i)*56,43+hsh(i*3)*48,1+hsh(i*7)*2,.5,i%2?'efe9d6':'46676a')}X.globalAlpha=1;
  for(const x of[238,271])panel(x,102,29,44,'523441','8a5d68','24151c');oval(301,104,3.6,3.6,'14121a');oval(301,104,3,3,'a8782e');oval(300.3,103.2,1.7,1.7,'f7e2b5');r(300,109,2,4,'c9a14a');r(300.7,110.4,.7,1.6,'14121a');
  /* light: lamp above, sun through the window, dark corners */
  r(188.5,0,1,12,'14121a');poly('14121a',173,21,181,10,197,10,205,21);poly('2f5a50',174.5,20.3,182,10.8,196,10.8,203.5,20.3);poly('6f9a88',176.5,20,183,11.2,186,11.2,181,20);r(174,20,30,1,'c9a14a');oval(189,21.5,6,1.8,'fff4d0');
  X.save();X.globalCompositeOperation='screen';poly2(X.createLinearGradient(0,22,0,150),['rgba(255,214,140,.22)','rgba(255,190,110,0)'],176,22,202,22,290,156,92,156);glow(189,24,70,'255,214,150',.34);const w=X.createLinearGradient(50,40,190,160);poly2(w,['rgba(255,214,160,.17)','rgba(255,200,140,0)'],20,22,92,22,240,156,110,156);X.restore();
  fade(0,0,34,156,'8,6,18',.42,0,0);fade(282,0,38,156,'8,6,18',0,.5,0);fade(0,120,320,37,'8,6,18',0,.45)},
 front(){
  /* the desk */
  r(0,151,320,39,'14121a');wood(0,152,320,38,'6e3d29','3d211a','b06a4c',11);r(0,152,320,.5,'f0b078');r(0,152.5,320,1.5,'c07a50');r(0,154,320,1,'8a5038');for(const y of[167,179]){r(0,y,320,.5,'2a1719');r(0,y+.5,320,.5,'a8683f')}
  X.save();X.globalCompositeOperation='screen';glow(190,156,120,'255,196,120',.36);glow(96,170,50,'160,220,170',.22);X.restore();fade(0,152,320,38,'10,5,14',0,.42);
  /* leather blotter */
  soft(166,176,72,12,.5);poly('14121a',108,159,226,159,240,190,94,190);poly('274238',109,160,225,160,238.5,190,95.5,190);poly('35574a',113,162,221,162,232,190,102,190);for(let i=0;i<120;i++){X.globalAlpha=.22;r(104+hsh(i)*128,162+hsh(i*3)*28,1,.5,i%2?'6f9a88':'1b2f29')}X.globalAlpha=1;strokeP('c9a14a',.5,111,161.3,223,161.3,235.5,190);strokeP('c9a14a',.5,111,161.3,98.5,190);
  X.save();X.beginPath();X.rect(0,0,320,190);X.clip();
  /* telephone: a round-shouldered old one */
  soft(40,181,36,7,.7);pen('M13 163C4 168 15 172 8 176S16 183 7 191',INK,2.6);pen('M13 163C4 168 15 172 8 176S16 183 7 191','6a5a78',1.1);
  ink('M17 181C18 172 24 168 27 161H53C56 168 62 172 63 181Q40 186 17 181Z','4a3f58',{w:1.3,s:3,l:1.3});ink(EL(40,173,10.5,7.6),'cfc2a4',{w:1.2,s:1.6,l:.8});for(let i=0;i<9;i++){const a=i*.62+.6;dab(EL(40+Math.cos(a)*7.2,173+Math.sin(a)*5,1.4,1.1),INK)}ink(EL(40,173,3.6,2.6),'b8393f',{w:.9,s:.8,l:.5});
  ink('M30 161v-5h4v4h12v-4h4v5Z','4a3f58',{w:1.1,s:.8,l:.5});ink('M11 158C9 147 24 146 31 149Q40 152 49 149C56 146 71 147 69 158C68 165 56 165 55 157Q40 160 25 157C24 165 12 165 11 158Z','4a3f58',{w:1.4,s:2.4,l:1.3});pen('M18 151q6 -2 12 0','b9a9c8',1.1);
  /* banker's lamp */
  soft(84,183,18,4,.7);ink('M72 180C73 175 95 175 96 180Q84 185 72 180Z','c9963a',{w:1.2,s:1.6,l:1});ink('M82 152h4l1 24h-6Z','c9963a',{w:1.1,s:1,l:.8});ink(EL(84,166,3,2.2),'c9963a',{w:1,s:.8,l:.6});
  X.save();X.globalCompositeOperation='screen';glow(84,156,34,'190,255,190',.34);X.restore();dab(EL(84,152.5,16,2.2),'fff4c8');ink('M65 152C66 143 72 139 78 139H90C96 139 102 143 103 152Q84 156 65 152Z','2f8a5c',{w:1.4,s:3,l:1.2});pen('M71 149q2 -6 8 -7','c9f5d6',1.5);ink('M65 151.500Q84 155.500 103 151.500v2Q84 158 65 153.500Z','e0b850',{w:.9,s:0,l:0});pen('M87 154v7',INK,1);dab(EL(87,162,1.3),'e0b850');
  /* letters, ink and the stamp */
  soft(252,180,24,8,.5);ink('M229 169L262 162L270 182L235 188Z','cbbf9c',{w:1.2,s:0,l:0});ink('M232 165Q250 160 266 163L271 184Q252 183 238 188Z','f6efdb',{w:1.3,s:2,l:0});pen('M238 168.500q9 -2.500 14 -2.500',INK,1.6);for(let i=0;i<4;i++)pen(`M${239+i} ${172.500+i*3}q11 -2.500 ${20-i*3} -2`,'8d7470',.8);ink('M259 176l2 -2l2 1.500l2.500 -1l.5 2.500l2 1.500l-2 1.500l0 2.500l-2.500 -.5l-2 1.500l-1 -2.500l-2.500 -1l1.500 -2Z','b8393f',{w:.8,s:.8,l:.4});
  soft(290,171,14,4,.6);ink('M280 163Q290 160 300 163L301 169Q290 173 279 169Z','a83e3c',{w:1.2,s:1.6,l:1});ink('M288 163C289 158 285 156 286 151H294C295 156 291 158 292 163Z','8a5236',{w:1.1,s:1.2,l:.8});ink(EL(290,149,5.6,4.600),'a8683f',{w:1.2,s:1.6,l:1});pen('M287 147q1 -1.500 3 -1.500','ffe0b0',1.1);
  soft(308,186,11,3,.6);pen('M306 172C308 164 313 158 318 151',INK,1.8);ink('M307 171C305 160 312 151 319 149C319 158 314 166 307 171Z','efe6d0',{w:1,s:1.2,l:0,in(){pen('M307 171C309 163 314 156 319 149',INK,.7)}});ink('M300 185C298 177 302 175 303 173H313C314 175 318 177 316 185Q308 188 300 185Z','35607c',{w:1.2,s:2,l:1});ink('M303 171.500h10v3h-10Z','c9963a',{w:1,s:.6,l:.5});X.restore()},
 live(t){for(let i=0;i<9;i++){const x=22+(i*29%68),y=22+((t*1.2+i*17)%50);X.globalAlpha=.55;r(x,y,.5,.5,'fff4d0')}for(let i=0;i<14;i++){const a=t*.02+i*2.3;X.globalAlpha=.35+.3*Math.sin(a*2);r(190+Math.sin(a)*46+i*3-20,40+((i*37+t*.35)%104),.5,.5,'fff4d0')}X.globalAlpha=1}}};
function poly2(g,cs,...p){g.addColorStop(0,cs[0]);g.addColorStop(1,cs[1]);X.fillStyle=g;X.beginPath();for(let i=0;i<p.length;i+=2)X.lineTo(p[i],p[i+1]);X.fill()}
const cache={};
/* painted large, then averaged down to the 320 by 190 grid everything shares */
function grid(f,w,h,cut,amp=9){const big=document.createElement('canvas');big.width=w*4;big.height=h*4;const x=big.getContext('2d',{willReadFrequently:true}),k=X;X=x;x.scale(4,4);f();X=k;const s=x.getImageData(0,0,w*4,h*4).data,c=document.createElement('canvas');c.width=w;c.height=h;const y=c.getContext('2d',{willReadFrequently:true}),o=y.createImageData(w,h),d=o.data;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){let R=0,G=0,B=0,A=0,lo=1e9,q=0;for(let v=0;v<4;v++)for(let u=0;u<4;u++){const p=((j*4+v)*w*4+i*4+u)*4,al=s[p+3];R+=s[p]*al;G+=s[p+1]*al;B+=s[p+2]*al;A+=al;const l=s[p]+s[p+1]+s[p+2];if(al>90&&l<lo){lo=l;q=p}}const p=(j*w+i)*4;if(!A)continue;
  /* lean a little towards the darkest speck, so thin dark lines survive */
  const m=.26;d[p]=R/A*(1-m)+s[q]*m;d[p+1]=G/A*(1-m)+s[q+1]*m;d[p+2]=B/A*(1-m)+s[q+2]*m;d[p+3]=cut?(A/16>cut?255:0):255}
 y.putImageData(o,0,0);y.amp=amp;pixelate(y,w,h);return c}
function layers(k){return cache[k]||={b:grid(SETS[k].back,320,190),f:grid(()=>{X.beginPath();X.rect(0,132,320,58);X.clip();SETS[k].front()},320,190,150),n:grid(()=>{X.fillStyle='#14121a';windowAt(1)},108,89)}}
