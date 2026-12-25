/* The whole room, 640 by 360 real pixels. Nothing here is a smooth shape: every pixel is chosen from a short ramp of colours,
   then one set of lamps is laid over all of it, in steps. Day, evening and power-cut are the same room under different lamps. */
const ROOM=(()=>{
const W=640,H=360,rects={
 owe:[79,13,118,50],door:[208,38,44,110],cash:[13,203,92,36],market:[545,198,82,50],speech:[168,196,304,46],choices:[156,248,328,108]};
/* what you can see the landing through: the door, and three panes of glass */
const HOLES=[[208,38,44,110],[262,44,50,56],[316,44,50,56],[370,44,50,56]];
/* ---------- pixels ---------- */
let B=new Uint32Array(W*H),E=new Uint8Array(W*H),em=0;                       /* colour, and how much each pixel shines by itself */
const C=s=>{const n=parseInt(s,16);return(0xff000000|(n&255)<<16|n&0xff00|n>>16)>>>0},rp=s=>s.split(' ').map(C);
const K=C('120c16'),INKY=C('1c121d');
const GRN=rp('16232a 1d3135 274240 34544c 456a5b 5d836d 82a086'),PLA=rp('2f2730 4a3d3e 66564e 85735f a18d72 bba888'),DMP=rp('1a1c22 26272a 353430 484338 5f5644'),
WD=rp('1a0f18 2d1920 45262a 613833 7f4e3c a06a49 c18b5c dcb07a'),DWD=rp('140c15 20131c 301b22 43262a 593432 70463b 8c5f48'),RED=rp('1d0f1a 351824 502330 6c3239 8a4644 aa6456 c98a6e'),
BR=rp('22141a 432a20 6b4726 94692f bb8f3f dcb75c f3de94 fff7d0'),BK=rp('0d0a11 17121b 241c28 352a38 4d3f4f 71606f a08e98 d6c8c8'),BRN=rp('160c13 28151a 3f2121 5b322a 7c4a36 a16a48 c79465'),
ST=rp('15161e 23272f 363e43 4f5958 6c7670 8f968a b7b9a4 dcdac0'),PAP=rp('4a3a3a 75624f a08b69 c4b086 dfcfa5 efe4c2 faf4dc'),CRM=rp('2c2229 4b3f3e 736453 9a886a bfae88 dccda6 f1e7c6'),
RST=rp('2b161c 482523 6b3a2c 8e5538 b0774c'),DIM=rp('0d0c15 14131e 1e1c29 2a2834 3a363f 4f484a 6a5d52 8b7759'),RUG=rp('1a0f1a 2c1622 43202a 5d2f30');
/* everything is painted where it was first drawn, and then moved to where it stands */
let OX=0,OY=0;const mv=(a,b,f)=>{OX+=a;OY+=b;f();OX-=a;OY-=b};
const put=(x,y,c)=>{x=(x|0)+OX;y=(y|0)+OY;if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x;B[i]=c;E[i]=em};
const get=(x,y)=>{x+=OX;y+=OY;return x<0||y<0||x>=W||y>=H?0:B[y*W+x]};
const h2=(x,y,s=0)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,1103515245)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const nz=(x,y,s=0)=>{const a=Math.floor(x),b=Math.floor(y);let u=x-a,v=y-b;u*=u*(3-2*u);v*=v*(3-2*v);const p=h2(a,b,s),q=h2(a+1,b,s),m=h2(a,b+1,s),n=h2(a+1,b+1,s);return p+(q-p)*u+(m-p+(p-q-m+n)*u)*v};
const fb=(x,y,s=0)=>nz(x,y,s)*.55+nz(x*2.1,y*2.1,s+1)*.29+nz(x*4.3,y*4.3,s+2)*.16;
const BA=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v/16-.47),by=(x,y)=>BA[(y&3)*4+(x&3)];
const cl=(v,a,b)=>v<a?a:v>b?b:v,pick=(R,t,x,y,d=.3)=>R[cl(Math.floor(t+by(x,y)*d*.55),0,R.length-1)];
const rc=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)put(i,j,typeof c=='function'?c(i,j):c)};
const line=(x,y,u,v,c)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y))));for(let k=0;k<=n;k++)put(Math.round(x+(u-x)*k/n),Math.round(y+(v-y)*k/n),c)};
const scan=(P,f)=>{let a=1e9,b=-1e9;for(const p of P){a=Math.min(a,p[1]);b=Math.max(b,p[1])}for(let y=Math.floor(a);y<=b;y++){const q=[],v=y+.5;for(let i=0;i<P.length;i++){const[m,n]=P[i],[r,s]=P[(i+1)%P.length];if(n<=v!=s<=v)q.push(m+(v-n)/(s-n)*(r-m))}q.sort((m,n)=>m-n);for(let i=0;i+1<q.length;i+=2)for(let x=Math.ceil(q[i]-.5);x<=q[i+1]-.5;x++)f(x,y)}};
/* a filled outline: dark edge one pixel wide, inside chosen by f */
const pol=(P,f,edge=K)=>{const m=new Set();scan(P,(x,y)=>m.add(y*W+x));for(const i of m){const x=i%W,y=i/W|0,o=edge&&!(m.has(i-1)&&m.has(i+1)&&m.has(i-W)&&m.has(i+W));put(x,y,o?edge:typeof f=='function'?f(x,y):f)}};
const ring=(x,y,a,b=a,n=40)=>{const o=[];for(let i=0;i<n;i++){const k=i/n*6.2832;o.push([x+Math.cos(k)*a,y+Math.sin(k)*b])}return o};
const ell=(x,y,a,b,f,e=K)=>pol(ring(x,y,a,b),f,e);
/* shadow: darkens what is there, or leaves a translucent mark if nothing is */
const sh=(x,y,k)=>{x=(x|0)+OX;y=(y|0)+OY;if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x,c=B[i];if(!(c>>>24)){B[i]=(Math.round(k*210)<<24|0x140a0e)>>>0;return}const q=1-k,m=(v,t)=>v*q+t*k|0;B[i]=(c&0xff000000|m(c>>16&255,22)<<16|m(c>>8&255,9)<<8|m(c&255,15))>>>0};
const shr=(x,y,w,h,k,soft=2)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){const d=Math.min(i-x,x+w-1-i,y+h-1-j);if(d>=soft||(i+j&1))sh(i,j,d>=soft?k:k*.8)}};
const she=(x,y,a,b,k)=>{const m=new Set();scan(ring(x,y,a,b),(i,j)=>{const d=((i-x)/a)**2+((j-y)/b)**2;if(d<.62||(i+j&1))sh(i,j,k)})};
/* ---------- materials ---------- */
const wt=(x,y,s=0,v=0)=>{const a=v?y:x,b=v?x:y,w=nz(a*.045,b*.13,s+9)*3,n=nz(a*.022+s*7,b*.62+w,s),f=nz(a*.05,b*1.7,s+4);return 1.1+n*2.5+(f>.74?-.9:f<.2?.55:0)};
const wood=(R,s,v,o=0)=>(x,y)=>pick(R,wt(x,y,s,v)+o,x,y,.25);
const mottle=(R,t,s,a=1.2,z=.11)=>(x,y)=>pick(R,t+(fb(x*z,y*z,s)-.5)*a*2,x,y,.35);
/* chips, rust and grime where the noise says so, inside a box */
const KEEP=['cash','owe','market','choices'].map(k=>rects[k]),held=(x,y)=>KEEP.some(r=>x>=r[0]&&y>=r[1]&&x<r[0]+r[2]&&y<r[1]+r[3]);
const wear=(x,y,w,h,R,s,k=.66,z=.16)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){if(held(i+OX,j+OY))continue;const n=fb(i*z,j*z,s);if(n>k&&get(i,j)>>>24&&get(i,j)!=K)put(i,j,pick(R,1+(n-k)*22,i,j,.5))}};
const grime=(x,y,w,h,s,k=.56,a=.3,z=.07)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){const n=fb(i*z,j*z,s);if(n>k)sh(i,j,n>k+.1?a*1.35:a)}};
const drip=(x,y,n,a=.28)=>{for(let j=0;j<n;j++){sh(x,y+j,a*(1-j/n*.6));if(j<n*.4)sh(x+1,y+j,a*.6)}};
/* a picture-frame border round a content box, mitred, lit from the top left. t = left, top, right, bottom thickness */
function frame(x,y,w,h,t,R,s=1,o={}){const[L,T,Q,Z]=t,cut=o.cut||0;for(let j=y-T;j<y+h+Z;j++)for(let i=x-L;i<x+w+Q;i++){if(i>=x&&i<x+w&&j>=y&&j<y+h)continue;
  const a=[(x-i)/L,(y-j)/T,(i-x-w+1)/Q,(j-y-h+1)/Z],m=Math.max(...a),g=a.indexOf(m),th=t[g],k=Math.round(m*th),u=Math.min(i-x+L,x+w+Q-1-i),v=Math.min(j-y+T,y+h+Z-1-j);if(u+v<cut)continue;
  if(k==th||u+v==cut&&cut){put(i,j,K);continue}if(k==1&&th>2){put(i,j,g==0||g==1?K:R[1]);continue}
  let q=[3.4,4.3,2.2,2.6][g]+(o.t||0);if(k==th-1)q+=[1.3,1.6,-.6,-.9][g];else if(k==2)q+=[-1,-1.2,1,1.2][g];q+=(o.wood?(wt(i,j,s,g%2==0)-2.3)*.7:(fb(i*.2,j*.2,s)-.5)*1.7);put(i,j,pick(R,q,i,j,.3))}}
/* a solid box with a bevel */
function box(x,y,w,h,R,o={}){const c=o.cut||0,t=o.t??3,f=o.f||mottle(R,t,o.s||x,o.a??.7);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=Math.min(i,w-1-i),v=Math.min(j,h-1-j);if(u+v<c)continue;if(!u||!v||u+v==c&&c){put(x+i,y+j,K);continue}put(x+i,y+j,j==1?pick(R,t+2.4,i,j,.6):i==1?pick(R,t+1.4,i,j,.6):j==h-2?R[Math.max(0,t-2|0)]:i==w-2?R[Math.max(0,t-1.4|0)]:f(x+i,y+j))}}
const screw=(x,y,R=BR)=>{put(x,y,R[5]);put(x+1,y,R[3]);put(x,y+1,R[3]);put(x+1,y+1,R[1]);sh(x+2,y+1,.4);sh(x+1,y+2,.4);sh(x+2,y+2,.4)};
const ball=(x,y,r,R,o={})=>{if(o.shadow!==0)she(x+1.5,y+r*.7+1,r+1,r*.8,.45);ell(x+.5,y+.5,r+.5,(o.ry||r)+.5,(i,j)=>{const a=(i-x)/r,b=(j-y)/(o.ry||r);return pick(R,(o.t??3)-(a*.8+b*1.2)*1.7-(a*a+b*b>.72?.6:0),i,j,.4)})};
const knob=(x,y,r,R,a=-.8)=>{ball(x,y,r,R);line(x,y,x+Math.cos(a)*(r-1),y+Math.sin(a)*(r-1),R[Math.min(6,R.length-1)])};
/* a hanging or stapled wire: dark underside, coloured core, a light along the top */
function cable(P,R=BK,w=2){const pts=[];for(let i=0;i+3<P.length+0;i+=3){const[a,b,c,d]=[P[i],P[i+1],P[i+2],P[i+3]];for(let k=0;k<=80;k++){const t=k/80,u=1-t,f=j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j];const x=Math.round(f(0)),y=Math.round(f(1)),l=pts[pts.length-1];if(!l||l[0]!=x||l[1]!=y)pts.push([x,y])}}
 for(const[x,y]of pts){sh(x+2,y+3,.3)}for(const[x,y]of pts)for(let i=-1;i<=w;i++)for(let j=-1;j<=w;j++)if((i<0||i==w)+(j<0||j==w)<2)put(x+i,y+j,K);for(const[x,y]of pts){for(let i=0;i<w;i++)for(let j=0;j<w;j++)put(x+i,y+j,R[3])}for(const[x,y]of pts)put(x,y,R[(x+y)%9<6?5:4])}
const pipe=(x,y,h,w,R)=>{shr(x+w,y,3,h,.35,1);for(let j=y;j<y+h;j++)for(let i=0;i<w;i++)put(x+i,j,!i||i==w-1?K:pick(R,[0,5,4,3,2,1.4,1][Math.round(i*6/w)]+(fb(i*.4,j*.13,x)-.5)*1.6,x+i,j,.4))};
/* capital letters three wide and five high */
const FT={A:'25755',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',G:'34553',H:'55755',I:'72227',K:'55655',L:'44447',M:'57755',N:'65555',O:'25552',P:'65644',Q:'25563',R:'65655',S:'34216',T:'72222',U:'55557',V:'55552',W:'55775',X:'55255',Y:'55222',Z:'71247',0:'75557',1:'26227',2:'61247',3:'61216',5:'74616',7:'71222',9:'35311','&':'25363','.':'00002','-':'00700',"'":'22000','/':'11244'};
const WIDE={N:[4,9,13,11,9,9],M:[5,17,27,21,17,17],W:[5,17,17,21,21,10]},adv=l=>WIDE[l]?WIDE[l][0]+1:l=='.'||l=="'"?3:4;
const txt=(s,x,y,c)=>{for(const l of s){const g=WIDE[l],f=FT[l],w=g?g[0]:3;if(g||f)for(let j=0;j<5;j++)for(let i=0;i<w;i++)if((g?g[j+1]:+f[j])>>w-1-i&1)put(x+i,y+j,c);x+=adv(l)}};
/* an engraved brass plate, nine pixels high */
const plate=(s,x,y,w,ink=K,R=BR)=>{const n=[...s].reduce((a,l)=>a+adv(l),-1);w=w||n+6;shr(x+1,y+2,w,9,.4,1);rc(x,y,w,9,(i,j)=>i==x||i==x+w-1||j==y||j==y+8?K:j==y+1?R[6]:j==y+7?R[3]:R[5]);txt(s,x+(w-n>>1),y+2,ink)};
/* a dead or glowing tube: rounded corners and a slow curve of light round the edge */
const tube=(x,y,w,h,R,cut=3,O=WD)=>{em=150;rc(x,y,w,h,(i,j)=>{const u=Math.min(i-x,x+w-1-i),v=Math.min(j-y,y+h-1-j);if(u<cut&&v<cut){const q=Math.hypot(cut-u-.5,cut-v-.5)-cut;if(q>1.1)return q>2.6&&i-x<cut&&j-y<cut?O[3]:O[1];if(q>-.2)return K}const d=Math.min(u,v)/7;const e=Math.hypot((i-x-w*.42)/w,(j-y-h*.4)/h);return R[d<.35&&(d<.2||i+j&1)?0:d<1.1||e>.52+by(i,j)*.05?1:2]});em=0};
/* ---------- the wall ---------- */
const peelAt=[[470,20,26,16],[66,30,9,30],[40,92,20,18],[585,4,62,10],[530,96,14,18],[0,0,30,12],[440,92,10,16]];
const bare=(x,y)=>{let m=-1;for(const[a,b,c,d]of peelAt)m=Math.max(m,1.1-Math.hypot((x-a)/c,(y-b)/d));return m+(fb(x*.11,y*.09,31)-.5)*1.5>.42};
function paper(x,y,fresh){if(!fresh&&bare(x,y)){if(!bare(x-1,y)||!bare(x,y-1))return PLA[0];if(!bare(x,y+1)||!bare(x+1,y)&&y%3)return GRN[6];const n=fb(x*.08,y*.08,5);if(Math.abs(nz(x*.09,y*.05,77)-.5)<.012)return PLA[1];return pick(PLA,1.7+n*2.6,x,y,.5)}
 const a=x%16,b=(y+(x>>4&1)*11)%22,p=Math.abs(a-8),q=Math.abs(b-11);let t=2.5+(fb(x*.05,y*.05,3)-.5)*2+(fresh?1.1:0);if(a==0)t-=.9;if(a==1)t+=.6;
 if(p+q*.6<5.2&&p+q*.6>3.6||p+q<2||q<9&&q>6&&p<2||p==4&&q==7||p==5&&q==6)t+=.75;const w=fb(x*.035,y*.05,60);if(!fresh&&w>.60)return pick(DMP,1.4+(w-.6)*4+(w<.615?-1:0)+(p+q<2?.7:0)+nz(x*.3,y*.3,8),x,y,.5);return pick(GRN,t,x,y,.4)}
function wall(){rc(0,0,W,150,(x,y)=>paper(x,y));
 for(let x=0;x<W;x++)for(let y=109;y<148;y++){const n=x/19|0,a=x%19;put(x,y,a==0?K:a==1?DWD[5]:pick(DWD,wt(x,y,n*3+2,1)+.7+(a>15?-.7:0),x,y,.3))}
 rc(0,104,W,6,(x,y)=>y==104||y==109?K:y==105?WD[6]:pick(WD,wt(x,y,44)+(y>107?0:1.5),x,y));shr(0,110,W,4,.4,1);
 rc(0,142,W,7,(x,y)=>y==142||y==148?K:y==143?WD[5]:pick(DWD,3.4+(wt(x,y,45)-2.3)*.7,x,y,.3));
 rc(0,0,W,5,(x,y)=>y==4?K:pick(CRM,[1.6,2.4,1.4,.8][y]+(fb(x*.07,y*.4,12)-.5)*1.4,x,y,.4));shr(0,5,W,4,.42,1);
 for(let i=0;i<30;i++)drip(h2(i,3)*W|0,5,6+h2(i,4)*26|0,.22);grime(0,0,W,30,71,.5,.22);grime(0,110,W,38,72,.45,.3);
 floor()}
/* bare boards that run towards you, a carpet somebody's walked down the middle of, and light from the door */
function floor(){const vx=320,vy=-8;rc(0,149,W,40,(x,y)=>{const d=(y-vy)/(188-vy),u=(x-vx)/d,n=Math.floor(u/26),a=(u/26-n)*26*d;if(a<1)return WD[0];const cut=Math.floor((d*190+h2(n,7)*90)/34);const e=Math.abs((d*190+h2(n,7)*90)/34-cut);return pick(WD,1.5+(wt(u*1.2+n*40,y*3+cut*50,300+(n&7),1)-2.3)*.7+(y-149)*.028+(a<2.2?.8:0)-(e<.05?1.3:0)+(h2(n,cut)-.5)*.8,x,y,.4)});
 shr(0,149,W,5,.5,1);
 /* the carpet */
 const L=y=>{const k=(y-151)/37;return[214+k*10,262+k*166]};for(let y=151;y<189;y++){const[a,b]=L(y),w=b-a;for(let x=Math.ceil(a);x<=b;x++){const q=(x-a)/w,m=Math.min(q,1-q),v=(y-151)/37;if(m<.006||y==151){put(x,y,K);continue}const p=Math.floor(q*9)+Math.floor(Math.sqrt(v+.02)*8)&1;let s=m<.05?4.6:m<.085?1.2:2.5+(p?.7:0)-(Math.abs(q-.5)<.16?-.55:0);put(x,y,m<.05?pick(BR,2.6+(x+y&1)*.6,x,y,.5):pick(RED,s+(fb(x*.12,y*.3,310)-.5)*1.7,x,y,.45))}}
 }
/* the wall between you and the stairs: wood to the waist, glass above it, and a door */
function partition(){
 shr(424,34,5,114,.4);rc(200,30,226,118,(x,y)=>{if(x==200||x==425||y==30)return K;return pick(RED,3.1+(wt(x,y,51,y>104||x<262)-2.3)*.75+(y==31?1.8:x==201?1.2:x==424?-1:0),x,y,.3)});
 for(const[a,b,w,h]of HOLES)frame(a,b,w,h,a==208?[4,4,4,0]:[2,3,2,3],WD,64,{wood:1});
 for(let k=0;k<3;k++){const x=262+k*54;box(x,109,50,33,RED,{t:3.2,a:.6});box(x+5,114,40,23,RED,{t:2.4,a:.6,s:9+k})}
 rc(256,104,168,3,(x,y)=>y==104?WD[6]:y==106?K:WD[4]);wear(200,96,226,50,RST,53,.63,.2);
 plate('MIND YOUR HEAD',205,21,66)}
const doorLeaf=()=>{const x=208,y=38;box(x,y,44,110,RED,{t:3.3,f:(a,b)=>pick(RED,3.2+(wt(a,b,52,1)-2.3)*.8,a,b,.3)});
 rc(x+6,y+6,32,46,(a,b)=>a==x+6||b==y+6?K:a==x+37||b==y+51?RED[5]:pick(rp('4a4a4c 6b6a62 8f8a74 b5ab86 d8cc9c'),2.6-Math.hypot((a-x-26)/22,(b-y-20)/30)*1.6+(fb(a*.5,b*.12,320)-.5)*1.1,a,b,.6));
 const M=(s,u,v)=>{let o=u;for(const l of s){const f=FT[l];if(!f)continue;for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(+f[j]>>2-i&1)put(o-i,v+j,RED[1]);o-=4}};M('PYM',x+27,y+16);M('TRUST',x+31,y+24);
 box(x+7,y+58,30,18,RED,{t:2.5,a:.5});box(x+7,y+81,30,22,RED,{t:2.5,a:.5,s:4});ball(x+38,y+62,2.2,BR)};
/* ---------- things on the left ---------- */
function left(){
 pipe(0,5,144,5,RST.concat(BR.slice(4,6)));for(const y of[40,96])box(0,y,7,5,ST,{t:3});
 /* a small blackboard */
 shr(77,14,124,54,.45);frame(79,13,118,50,[3,3,3,3],WD,17,{wood:1});rc(79,13,118,50,(x,y)=>pick(rp('10161a 172024 1d282b 263334'),1.35+(fb(x*.03,y*.12,18)-.42)*2.4,x,y,.5));
 rc(77,65,122,2,WD[6]);rc(77,67,122,1,K);rc(92,63,8,2,PAP[6]);rc(103,63,4,2,RED[6]);
 /* something green that nobody waters */
 she(38,186,22,5,.5);for(const[a,b,c,d]of[[38,150,16,104],[38,150,28,92],[38,150,44,96],[38,150,58,110],[38,150,60,132],[38,150,14,132]]){for(let k=0;k<=26;k++){const q=k/26,x=a+(c-a)*q,y=b+(d-b)*q-Math.sin(q*3.1)*7+q*q*(b-d)*.16;put(x,y,K);put(x+1,y,q>.7?DMP[4]:GRN[3]);if(k>7){const w=Math.sin((k-7)/19*3.1)*5;for(let s=-w;s<=w;s++)put(x+s*.4,y+s,Math.abs(s)>w-1?GRN[1]:pick(q>.8?RST:GRN,3.2+(s<0?1:-.5),x,y,.6))}}}
 pol([[25,150],[53,150],[49,187],[29,187]],(x,y)=>pick(RST,3.4-(x-28)*.09,x,y,.5));rc(23,147,32,6,(x,y)=>y==147||y==152||x==23||x==54?K:RST[y==148?4:3])}
/* ---------- things on the right ---------- */
function right(){
 cable([[262,0],[258,3],[254,1],[248,4]],BK,1);
 /* the lamp that lights the room */
 rc(240,0,7,3,K);for(let y=3;y<14;y++){const w=Math.round(4+Math.sqrt((y-2)/12)*13);for(let x=-w;x<=w;x++)put(243+x,y,Math.abs(x)==w||y==3?K:pick(rp('0f2220 173a32 235643 2f6b52 4f8f6c 8fc096 d8ecc0'),3.3-x*.14+(y<6?1:0)-(y-9)*.14,243+x,y,.5))}em=255;rc(227,14,33,1,BR[6]);rc(232,15,23,1,C('fff2c0'));em=0;
 /* Desmond. Nobody has taken him down */
 shr(447,20,44,54,.45);frame(446,20,36,44,[4,4,4,4],BR,75);rc(446,20,36,44,(x,y)=>pick(RUG,1.6+(fb(x*.1,y*.1,76)-.5)*1.6+(1-Math.hypot((x-464)/20,(y-36)/22))*1.6,x,y,.5));
 pol([[448,64],[452,53],[460,50],[469,50],[477,53],[480,64]],(x,y)=>pick(BK,2.6+(x<462?1:0),x,y,.4));pol([[460,50],[464,58],[468,50]],PAP[5],0);line(464,52,464,58,RED[4]);ell(464,39,7,9,(x,y)=>pick(rp('6b3a2c 9a6248 c98f68 e8bd90'),2.4-(x-464)*.16-(y-39)*.03,x,y,.4));rc(457,29,15,5,(x,y)=>x==457||x==471||y==29?K:BRN[y==30?4:2]);rc(456,33,2,7,BRN[2]);rc(471,33,2,7,BRN[2]);rc(461,38,2,1,K);rc(466,38,2,1,K);rc(460,43,9,1,BRN[1]);rc(462,42,5,1,BRN[2]);rc(462,46,5,1,RED[3]);put(467,45,PAP[6]);plate('D.PYM',452,67);
 mv(12,0,()=>{ /* a coat stand, with a coat that isn't yours */
 she(505,172,15,4,.5);rc(503,56,4,114,(x,y)=>x==503||x==506?K:WD[y%30<2?6:4]);ball(504.5,54,3,WD,{shadow:0});for(const s of[-1,1]){line(504,64,504+s*10,58,WD[5]);line(504,65,504+s*10,59,K);line(504,170,504+s*11,174,WD[4]);line(504,171,504+s*11,175,K)}
 pol([[505,66],[515,62],[522,72],[525,132],[507,134],[505,100]],(x,y)=>pick(BRN,2.8-(x-514)*.07+Math.sin(x*.7+y*.03)*.7,x,y,.4));line(515,68,516,130,BRN[1]);rc(517,96,5,1,BRN[1]);for(const y of[78,90,102])put(513,y,BR[5]);
 ell(494,57,11,3,(x,y)=>pick(BK,3.4-(y-56)*.5,x,y,.4));pol([[486,56],[488,47],[494,49],[500,47],[502,56]],(x,y)=>pick(BK,3.6-(x-490)*.1,x,y,.4));rc(486,53,16,2,RED[3]);});
 /* the clock */
 she(607,36,20,18,.45);for(const[r,R]of[[19,WD],[16,BR]])ell(604.5,32.5,r+.4,r+.4,(x,y)=>pick(R,3.6-((x-604)+(y-32))*.07*(r>17?1:-1),x,y,.4));ell(604.5,32.5,14.4,14.4,(x,y)=>pick(PAP,5.6-Math.max(0,((604-x)+(32-y))*.1-1),x,y,.4));
 for(let i=0;i<12;i++){const a=i*Math.PI/6;for(let k=0;k<(i%3?1:3);k++)put(Math.round(604+Math.sin(a)*(12-k)),Math.round(32-Math.cos(a)*(12-k)),K)}
 {
 /* the window. It doesn't lock */
 shr(550,76,76,54,.5);box(549,74,76,56,WD,{t:3.6,cut:0,f:wood(WD,72,0,1.2)});rc(552,77,70,50,K);
 for(let y=78;y<126;y++)for(let x=553;x<621;x++)put(x,y,pick(rp('3a4a5e 54677a 7a8890 a89c8a cfae86 e8cc98'),1+(y-78)*.055+(fb(x*.05,y*.09,41)-.5)*1.6,x,y,.6));
 for(const[x,y,n]of[[558,86,16],[586,82,20],[566,97,12]])for(let i=0;i<n;i++)for(let j=0;j<3;j++)if(h2(x+i,j)>.3+Math.abs(i-n/2)/n)put(x+i,y+j,CRM[j?4:6]);
 for(const[x,h,w]of[[553,19,14],[567,27,10],[577,15,17],[594,24,12],[606,17,15]]){rc(x,126-h,w,h,(a,b)=>a==x||b==126-h?rp('8a6a58 5a4448')[0]:rp('4a3a42 54424a')[(a+b)%2]);for(let a=x+3;a<x+w-2;a+=4)for(let b=126-h+4;b<123;b+=5)if(h2(a,b)>.55)rc(a,b,2,2,C(h2(b,a)>.8?'e8b84a':'2a2430'))}
 rc(552,101,70,4,(x,y)=>y==101||y==104?K:WD[y==102?6:3]);for(const x of[575,598]){rc(x,78,3,23,(a,b)=>a==x+2?K:WD[a==x?5:3]);rc(x,105,3,21,(a,b)=>a==x+2?K:WD[a==x?5:3])}rc(546,127,82,5,(x,y)=>y==127||y==131?K:y==128?WD[7]:WD[4])}
 /* the safe, standing on the floor under it */
 she(590,184,38,5,.6);box(559,134,56,50,ST,{t:3,cut:2});rc(564,139,46,40,(x,y)=>x==564||y==139?K:x==609||y==178?ST[5]:pick(ST,2.6+(fb(x*.06,y*.06,57)-.5)*1.6-(y-139)*.012,x,y,.5));
 ell(578,158,8,8,(x,y)=>pick(BR,4.2-((x-578)+(y-158))*.17,x,y,.4));ell(578,158,4.4,4.4,(x,y)=>pick(BK,2.6-((x-578)+(y-158))*.2,x,y,.4));for(let a=0;a<12;a++)put(Math.round(578+Math.cos(a*.524)*6.4),Math.round(158+Math.sin(a*.524)*6.4),K);
 rc(593,151,4,16,K);rc(594,152,2,14,BR[5]);rc(589,157,12,4,K);rc(590,158,10,2,BR[6]);wear(562,137,50,44,RST,58,.68);txt('PYM',570,143,BR[6]);for(const y of[146,170]){rc(611,y,4,7,K);rc(612,y+1,2,5,BR[4])}
 /* the skills machine, screwed to the wall */
 shr(434,82,52,26,.5);box(431,78,52,28,RED,{t:3,cut:3,a:.4});rc(433,80,48,1,BR[5]);rc(435,83,18,18,K);tube(436,84,16,16,rp('1a0f08 2b190c 3a2210'),2,BR);rc(456,83,16,18,K);for(let a=0;a<2;a++)for(let b=0;b<2;b++)rc(457+a*7,84+b*8,6,7,(x,y)=>ST[(y-b*8)%2?4:2]);ell(477,87,2.6,2.6,BR[2]);rc(475,93,5,7,K);rc(477,94,1,5,BR[4])}
/* ---------- counter and what is under it ---------- */
function counter(){
 /* your desk. The planks get wider as they come towards you */
 const PL=[188,196,210,230,258,296,352,360],lean=x=>(x-320)*.0011;rc(0,188,W,172,(x,y)=>{if(y==188)return K;let r=0;while(y>=PL[r+1])r++;const g=(y-188)/172;if(y==PL[r+1]-1&&r<6)return WD[1];if(y==PL[r]&&r)return r==6?WD[7]:WD[6];if(r==6)return pick(WD,3.2-(y-352)*.4+(wt(x,y,97)-2.3)*.8,x,y,.35);
  const w=fb(x*.018,y*.05,91),c=Math.max(0,1-Math.hypot((x-326)/360,(y-236)/110));return pick(WD,wt(x*(1-g*.35)+r*90,y*(1-g*.5),91+r*3)+.55+(w-.5)*2+c*.8,x,y,.35)});
 for(const[x,r]of[[208,2],[596,1],[92,3],[470,3],[300,1],[250,4],[560,4],[120,5],[420,5]]){rc(x,PL[r],1,PL[r+1]-PL[r]-1,WD[1]);rc(x+1,PL[r],1,PL[r+1]-PL[r]-1,WD[6])}
 shr(0,189,W,5,.45,1);
 const rg=(x,y,a,b)=>{for(let k=0;k<60;k++){const t=k/60*6.28;if(h2(k,x)>.2)sh(Math.round(x+Math.cos(t)*a),Math.round(y+Math.sin(t)*b),.42)}};rg(500,268,9,5);rg(507,272,9,5);rg(162,226,7,3.5);for(let i=0;i<34;i++){const x=6+h2(i,21)*626,y=196+h2(i,22)*150,n=4+h2(i,23)*12;line(x,y,x+n,y+h2(i,24)*3-1,h2(i,25)>.5?WD[6]:WD[2])}
 /* the blotter: green leather, brass corners. The choices are cards you lay on it */
 shr(152,244,340,114,.5,3);rc(150,243,340,114,(x,y)=>{const u=Math.min(x-150,489-x),v=Math.min(y-243,356-y),m=Math.min(u,v);if(!m)return K;if(m==1)return GRN[4];if(m==4)return BR[(x+y)%7<5?3:4];return pick(GRN,1.7+(fb(x*.05,y*.05,113)-.5)*1.5-(m<4?.6:0),x,y,.4)});
 for(const[x,y,a,b]of[[150,243,1,1],[489,243,-1,1],[150,356,1,-1],[489,356,-1,-1]])for(let i=0;i<17;i++)for(let j=0;j<17-i;j++)put(x+i*a,y+j*b,!i||!j||i+j==16?K:pick(BR,3.6-(i+j)*.09+(i==1||j==1?1.4:0),x+i,y+j,.5));
}
/* hooks and shelves. They start empty. Whatever you're given ends up on them */
function shelves(){
 shr(208,150,4,38,.45);for(let y=88;y<188;y++)for(let x=74;x<206;x++)sh(x,y,.13);for(const x of[68,203])rc(x,78,5,111,(a,b)=>a==x||a==x+4||b==78?K:WD[a==x+1?6:a==x+2?4:3]);
 shr(71,88,140,5,.4,1);rc(70,82,138,6,(x,y)=>y==82||y==87||x==70||x==207?K:y==83?WD[7]:wood(WD,61,0,.8)(x,y));
 for(const x of[88,122]){rc(x-1,84,4,3,K);rc(x,84,2,2,BR[6]);line(x,87,x,92,BR[4]);line(x+1,87,x+1,92,BR[2]);line(x,93,x+3,93,BR[5]);put(x+4,92,BR[6]);sh(x+3,95,.4);sh(x+4,95,.4)}
 /* an empty cage */
 rc(190,87,2,4,K);rc(180,118,24,4,(x,y)=>y==118||y==121||x==180||x==203?K:BR[y==119?5:2]);shr(183,122,24,3,.4,1);for(let x=181;x<204;x+=4)for(let y=0;y<27;y++){const u=(x-192)/12,q=91+Math.round(u*u*9);if(91+y>=q&&91+y<118)put(x,91+y,BR[y<9?5:3])}for(let x=181;x<203;x++){const u=(x-192)/12;put(x,90+Math.round(u*u*9),BR[5]);put(x,104,BR[3])}
 for(const y of[150,182]){shr(71,y+5,140,5,.45,1);rc(70,y,138,5,(x,j)=>j==y||j==y+4||x==70||x==207?K:j==y+1?WD[7]:wood(WD,y,0,.8)(x,j));for(const x of[80,198]){pol([[x,y+5],[x+5,y+5],[x+1,y+10],[x,y+10]],BR[3])}}}
function deskThings(){
 /* the till */
 shr(9,206,106,58,.5);she(60,257,60,8,.5);for(let y=192;y<258;y++)for(let x=6;x<113;x++){const d=Math.abs(x-59),q=d<18?192:d<24?192+(d-18)*.7:196+(d>48?(d-48)*.6:0);if(y<q)continue;const e=y<q+1||x==6||x==112||y==257;let s=3.1+(fb(x*.1,y*.12,14)-.5)*1.6-(x-59)*.008;if(y<q+3)s=5.4;if(y>240)s-=.7;if(y==256)s=1;put(x,y,e?K:pick(BR,s,x,y,.5))}
 plate('GRABBITT',38,192,43,BR[6],[0,0,0,BK[1],0,BK[2],BK[5]]);rc(11,201,96,40,K);tube(13,203,92,36,rp('060c0b 0a1713 0c1c16'),5,BR);
 for(let i=0;i<12;i++){const x=13+i*8,red=i%6==5;rc(x-1,243,7,6,K);for(let b=0;b<5;b++)for(let a=0;a<5;a++){if((a==0||a==4)&&(b==0||b==4))continue;put(x+a,243+b,red?RED[b==0?6:b==4?3:5]:CRM[b==0?6:b==4?3:5])}put(x+2,245,K)}rc(9,251,101,1,BR[1]);rc(54,253,11,2,K);
 /* a calendar you flip */
 she(138,235,17,4,.55);pol([[122,206],[150,206],[154,235],[118,235]],DWD[3]);rc(122,206,28,26,K);em=91;rc(123,207,26,24,(x,y)=>pick(PAP,5.2+(fb(x*.05,y*.05,4)-.5)*.7,x,y,.3));rc(123,207,26,7,(x,y)=>RED[y==207?6:4]);em=0;for(let x=126;x<148;x+=5){rc(x,203,2,6,ST[6]);put(x+1,204,ST[3])}for(let k=1;k<3;k++)rc(123,231+k,26,1,PAP[k+1]);
 /* the house of cards stands on a tray */
 she(60,330,46,6,.55);box(17,318,86,14,WD,{t:3.4,cut:2,f:wood(WD,123,0,.8)});rc(20,320,80,10,(x,y)=>x==20||y==320?K:pick(BK,1.4,x,y,.4));
 /* the police scanner: something you shouldn't have */
 mv(102,-1,()=>{she(29,300,26,5,.55);line(46,277,52,256,K);line(45,277,51,256,ST[6]);put(51,255,RED[6]);box(6,273,46,27,ST,{t:3,cut:2,s:9,f:mottle(GRN,2.6,9)});rc(9,276,40,10,K);rc(10,277,38,8,BK[1]);for(let i=0;i<4;i++)rc(10,289+i*2,16,1,K);knob(34,292.5,3,BK);knob(43,292.5,3,BK,.6)});
 /* the book of people, shut */
 she(134,344,22,5,.5);pol([[112,316],[148,314],[151,342],[114,345]],(x,y)=>pick(RED,2.8+(fb(x*.1,y*.1,330)-.5)-(x-130)*.012,x,y,.35));rc(115,343,36,2,PAP[4]);line(117,316,119,343,RED[1]);line(116,316,118,343,RED[5]);line(113,317,147,315,RED[5]);pol([[124,322],[142,321],[143,331],[125,332]],PAP[5],PAP[2]);txt('WHO',128,324,RED[3]);line(140,342,141,349,RED[6]);
 /* your name, for anybody who's forgotten */
 she(57,352,48,3,.5);frame(17,340,80,10,[3,2,3,3],BR,19);rc(17,340,80,10,(x,y)=>pick(BK,1.3,x,y,.2));
 /* the intercom */
 she(512,291,27,5,.55);box(486,250,52,40,BRN,{t:2.8,cut:4,a:.4});rc(489,252,46,1,BRN[5]);rc(490,254,44,11,K);rc(491,255,42,9,BK[1]);rc(490,267,44,19,K);
 /* the set. It does the market, and one channel of wrestling */
 she(588,266,48,7,.6);shr(541,196,96,68,.4);box(538,190,96,72,WD,{t:3.6,cut:4,f:wood(WD,71,0,1.2)});rc(542,195,88,56,K);tube(545,198,82,50,rp('080d14 0d171e 101c24'),8);plate('GAWPER',570,252);for(const x of[546,556,620]){ball(x,256.500,2,BR,{t:3.6,shadow:0})}line(585,190,570,176,ST[6]);line(588,190,606,174,ST[6]);ball(570,175,1,BR,{shadow:0});ball(606,173,1,BR,{shadow:0});
 /* the wireless */
 she(612,344,24,4,.55);box(590,318,44,26,WD,{t:3.2,cut:4,f:wood(WD,133,0,.7)});em=190;rc(594,322,36,3,(x,y)=>x%6==0?C('5a3418'):C('d8a850'));em=0;rc(608,322,1,3,C('8c2f35'));rc(594,328,22,12,(x,y)=>pick(BRN,1.4+((x+y)%3==0?1.2:0),x,y,.2));knob(623,334,4,BR)}
function counterThings(){deskThings();shelves()}
function phone(){mv(364,110,phone0)}
function phone0(){
 she(149,229,27,6,.6);cable([[126,223],[112,228],[128,238],[120,236]],BK,1);
 pol([[137,199],[158,199],[161,207],[168,221],[171,231],[124,231],[127,221],[134,207]],(x,y)=>pick(BK,2.8+(x<137?1.8:0)-(x>160?1:0)+(y<203?1.4:0)-(y>228?1.4:0)+(y==227?2:0),x,y,.5));line(134,208,128,221,BK[6]);line(135,208,129,221,BK[5]);
 ell(147.5,215.5,12,11,(x,y)=>pick(BR,3.4-(x-147+y-215)*.16,x,y,.3));ell(147.5,215.5,10.5,9.5,(x,y)=>x+y<356?BK[3]:BK[2]);for(const[x,y]of[[146,207],[150,208],[153,211],[142,208],[139,211],[138,215],[139,219],[143,222],[147,223]]){rc(x,y,2,2,PAP[5]);put(x+1,y+1,PAP[3])}rc(153,216,3,1,BR[6]);put(154,217,BR[4]);ell(147.5,215.5,4.4,4,PAP[5]);rc(145,214,5,1,RED[4]);rc(146,216,3,1,PAP[2]);
 for(const x of[137,153]){rc(x,196,6,5,(i,j)=>i==x||i==x+5?K:BK[4])}
 /* handset */
 pol([[122,196],[124,191],[130,190],[136,192],[158,192],[164,190],[170,191],[173,196],[172,202],[161,202],[158,198],[137,198],[134,202],[123,202]],(x,y)=>pick(BK,5-(y-191)*.42-(x>165?.6:0),x,y,.4));line(126,192,132,192,BK[7]);line(140,193,154,193,BK[6]);line(162,192,166,192,BK[6]);rc(124,200,10,1,BK[1]);rc(162,200,10,1,BK[1])}
/* ---------- the landing outside ---------- */
function landing(){const L=(x,y)=>{const a=Math.hypot((x-266)/92,(y-58)/84);return Math.max(0,1.15-a)*2.3};
 rc(206,0,230,200,(x,y)=>{const f=138;if(y<f){let t=1.4+L(x,y)+(fb(x*.06,y*.06,201)-.5)*1.4;if(y>92&&y<95)t+=y==93?1:-1;if(y>94){t-=.35;if((x%13)==0)t-=.8}return pick(DIM,t,x,y,.6)}
  const d=(y-f+6)/6,X_=(x-330)/d;let t=1+Math.max(0,1.3-Math.hypot((x-300)/130,(y-166)/28))*2+(fb(x*.05,y*.14,203)-.5)*1.2;if((Math.floor(X_/7)+Math.floor(38/d))&1)t+=.7;return pick(DIM,t,x,y,.4)});
 /* window over the stairs, dirty sky */
 pol([[372,20],[412,20],[412,62],[372,62]],(x,y)=>pick(rp('1c2430 27323e 35444e 465a60'),1+(62-y)/18+(fb(x*.1,y*.1,205)-.5)*1.6,x,y,.7),DIM[0]);rc(391,20,2,42,DIM[0]);rc(372,40,40,2,DIM[0]);rc(370,62,45,3,(x,y)=>DIM[y==62?5:3]);
 /* the dentist across the way */
 pol([[222,30],[246,38],[246,146],[222,162]],(x,y)=>pick(RUG,1.4+L(x,y)*.5+(wt(x,y,207,1)-2.3)*.6,x,y,.4));pol([[226,42],[243,47],[243,88],[226,90]],(x,y)=>pick(rp('3a352f 5a4e3c 7e6a48 a18a5a'),1.7+(fb(x*.3,y*.2,208)-.5)*2-(y>74?.7:0),x,y,.6));pol([[227,100],[243,99],[243,134],[227,143]],0||RUG[1]);ball(242,96,1.5,BR,{shadow:0});rc(246,36,3,111,DIM[1]);
 /* stairs climb away to the right */
 const n=11,sx=294,sy=138,dx=11.4,dy=8.200;scan([[sx,sy],[sx+n*dx,sy-n*dy],[430,48],[430,138]],(x,y)=>{put(x,y,pick(DIM,1+L(x,y)*.5+(fb(x*.1,y*.1,209)-.5)*.8+(x%15==0?-.7:0),x,y,.4))});
 pol([[345,138],[345,112],[372,92],[372,138]],DIM[1],DIM[0]);put(368,118,BR[3]);
 for(let i=0;i<n;i++){const x=Math.round(sx+i*dx),y=Math.round(sy-i*dy);rc(x,y-9,13,3,(a,b)=>b==y-9?DIM[a<x+7?6:5]:DIM[b==y-8?4:0]);rc(x,y-6,1,7,DIM[0]);rc(x+1,y-6,12,7,(a,b)=>pick(DIM,2.6-(i*.1),a,b,.5));rc(x+4,y-11,8,2,(a,b)=>pick(RUG,2.6-i*.08,a,b,.5));for(const k of[2,8]){const u=x+k,v=Math.round(y-9-k*.7);rc(u,v-25,2,24,(a,b)=>a==u?DIM[i<7?5:4]:DIM[1]);put(u-1,v-14,DIM[4]);put(u+2,v-14,DIM[1]);put(u-1,v-9,DIM[3])}}
 for(let k=0;k<=126;k++){const x=292+k,y=Math.round(103-k*dy/dx);put(x,y-3,K);put(x,y-2,WD[5]);put(x,y-1,WD[4]);put(x,y,WD[2]);put(x,y+1,K)}
 rc(287,96,8,44,(x,y)=>x==287||x==294?K:pick(WD,4.4-(x-288)*.6,x,y,.4));ball(291,93,4,WD,{shadow:0,t:3.4});rc(286,103,10,2,WD[1]);rc(286,132,10,8,(x,y)=>x==286||x==295||y==132?K:WD[3]);
 /* the bulb */
 rc(264,6,1,44,K);rc(263,46,3,5,BR[2]);em=255;ell(264.5,54,3.5,4.5,(x,y)=>C(y<57?'fff3c4':'f2c869'),C('c98a3f'));em=0;
 for(let y=20;y<100;y++)for(let x=222;x<340;x++){const d=Math.hypot(x-264.5,y-54);if(d>5&&d<34){const k=(1-d/34)**2+by(x,y)*.12;if(k>.12){const i=y*W+x,c=B[i],a=k>.5?.42:k>.28?.24:.12,m=(v,t)=>v+(t-v)*a|0;B[i]=(0xff000000|m(c>>16&255,110)<<16|m(c>>8&255,184)<<8|m(c&255,240))>>>0}}}
 /* shade gathered at the bottom and sides, so whoever stands here comes forward */
 for(let y=18;y<190;y++)for(let x=222;x<418;x++){if(y<24&&(y<21||x+y&1))sh(x,y,.5);const e=Math.max((x-396)/22,(y-168)/22)+by(x,y)*.3;if(e>.2)sh(x,y,e>.7?.5:.3)}}
/* ---------- things you may or may not own ---------- */
const GAD={
 index:[534,60,106,132,()=>{shr(538,66,102,126,.4);box(536,64,103,127,GRN,{t:3,cut:5,a:.5});wear(537,66,101,124,RST,301,.68,.17);rc(539,185,97,3,GRN[1]);
  rc(544,63,60,6,K);for(let i=0;i<19;i++){const x=545+i*3,k=h2(i,5);rc(x,62+(k*3|0),3,7-(k*3|0),(a,b)=>a==x+2?PAP[1]:b==62+(k*3|0)?(i%5==2?RED[5]:PAP[6]):PAP[4])}rc(544,68,60,1,GRN[6]);plate('NOSEY',606,62);
  frame(542,72,90,114,[3,2,3,2],BK,303);tube(542,72,90,114,rp('060c0a 0b1611 0d1b14'),7,GRN);for(const y of[96,120,144]){ball(636,y,1.500,BR)}screw(537,184);screw(636,184)}],
 scanner:[134,232,34,46,()=>{line(150,276,162,236,K);line(149,276,161,236,ST[6]);for(const k of[8,18,27])line(150+k*.4-5,268-k,156+k*.4,264-k,BR[5]);ball(161,235,1.5,RED,{shadow:0})}],
 lamp:[444,140,30,54,()=>mv(-36,-50,()=>{she(496,237,13,5,.55);ell(494,235,10,4.500,(x,y)=>pick(BK,4-(x-494)*.12-(y-234)*.6,x,y,.4));for(let i=0;i<24;i++){const x=Math.round(497+Math.sin(i/24*2.6)*5),y=232-i;rc(x-1,y,4,1,K);put(x,y,BR[i%2?6:3]);put(x+1,y,BR[i%2?3:1])}pol([[484,205],[488,198],[500,197],[506,203],[506,211],[484,213]],(x,y)=>pick(rp('140e1c 251a33 3b2b50 57417a 7d64a3 ab93c8'),3.6-(x-490)*.13-(y-200)*.12,x,y,.4));em=255;rc(486,212,19,2,C('c9a2ff'));rc(489,213,13,1,C('f1e2ff'));em=0;put(490,199,C('e3d4f0'));put(491,199,C('ab93c8'))})],
 mug:[446,160,26,34,()=>mv(-36,-46,()=>{she(497,232,12,5,.5);ell(503,220.5,4.5,5.5,(x,y)=>CRM[x>505?3:y<218?5:4]);ell(503,220.5,1.5,2.5,WD[2]);rc(487,213,16,19,(x,y)=>x==487||x==502||y==231?K:pick(CRM,5.4-(x-488)*.27-(y>227?.7:0),x,y,.4));ell(495,213,8,3.4,CRM[6]);ell(495.2,213.4,6.4,2.2,(x,y)=>y<213?DWD[2]:DWD[4],CRM[3]);rc(488,219,14,2,RED[4]);line(491,216,490,229,CRM[2])})],
 wire:[540,274,36,54,()=>mv(34,84,()=>{she(527,236,17,6,.55);box(509,228,31,11,WD,{t:3,f:wood(WD,311,0,.8)});rc(511,226,27,3,(x,y)=>pick(BR,y==226?6:3.5-(x-524)*.08,x,y,.4));
  for(let y=197;y<227;y++){const w=y<206?Math.sqrt(1-((206-y)/9.5)**2)*13:13;for(let x=Math.round(524-w);x<=524+w;x++)put(x,y,pick(rp('151820 1d262c 2a3a3e 3d5353'),2.4-(x-516)*.07-(y-200)*.02,x,y,.4))}/* works */ell(520,219,5.500,5.500,(x,y)=>pick(BR,4-(x-520+y-219)*.3,x,y,.4));ell(520,219,2.500,2.500,PAP[5]);rc(526,211,8,14,(x,y)=>x==526||y==211||x==533?K:BR[(y%3)+2]);ell(530,209,3,3,BR[5]);line(517,225,517,212,BR[6]);
  for(let y=197;y<227;y++){const w=y<206?Math.sqrt(1-((206-y)/9.500)**2)*13:13,a=Math.round(524-w),b=Math.round(524+w);put(a,y,ST[5]);put(b,y,ST[3]);if(y>200&&y<220&&y%7){put(a+2,y,ST[7]);if(y<208)put(a+3,y,ST[6])}}rc(521,196,7,1,ST[6]);ball(524,194,2,BR,{shadow:0})})],
 ash:[542,290,34,34,()=>mv(34,84,()=>{she(526,231,15,5,.5);ell(524,228,13,5.500,(x,y)=>pick(GRN,5-(x-524)*.1-(y-226)*.35,x,y,.5));ell(524,226.500,9,3.200,(x,y)=>pick(ST,2+nz(x*.7,y*.7,5)*3,x,y,.5));line(528,226,537,220,PAP[6]);line(528,227,537,221,PAP[3]);line(527,226,529,225,RST[4]);line(516,227,521,225,PAP[4]);line(516,228,519,227,RST[3]);line(521,228,525,229,PAP[4])})],
 candle:[196,170,24,34,()=>mv(0,12,()=>{ell(207,188.500,9,3.200,(x,y)=>pick(ST,5-(x-207)*.2,x,y,.4));rc(204,172,7,16,(x,y)=>x==204||x==210?K:pick(PAP,5.6-(x-205)*.6,x,y,.3));rc(205,171,5,1,PAP[6]);rc(203,176,2,5,PAP[5]);put(203,181,PAP[3]);rc(209,175,2,8,PAP[4]);rc(207,168,1,3,K)})]};
/* ---------- lamps ---------- */
/* each lamp: x, y, reach across, reach down, colour */
const LAMPS={day:{a:[.78,.76,.83],l:[[243,24,430,225,.66,.55,.36],[320,236,420,170,.44,.36,.22],[59,221,80,50,.02,.12,.08],[586,222,80,60,.03,.09,.12],[588,96,120,90,.16,.12,.06]]},
 night:{a:[.27,.25,.40],l:[[243,20,240,190,.62,.42,.20],[59,221,110,70,.05,.26,.15],[586,222,120,80,.09,.24,.32],[612,322,70,40,.5,.3,.1],[326,236,260,90,.26,.18,.18],[131,285,40,30,.14,.06,.06],[320,310,420,150,.14,.12,.16]]},
 dark:{a:[.17,.15,.27],l:[[207,166,300,190,.95,.56,.22],[207,166,90,70,.40,.26,.10]]}};
/* light laid on in steps, the joins between steps chequered */
function lit(B,E,mode,x0=0,y0=0,w=W,h=H){const q=LAMPS[mode],c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h),d=im.data;
 for(let j=0,p=0;j<h;j++)for(let i=0;i<w;i++,p+=4){const X=x0+i,Y=y0+j,n=Y*W+X,v=B[n],al=v>>>24;if(!al)continue;let r=v&255,g=v>>8&255,b=v>>16&255;if(al==255){let R=q.a[0],G=q.a[1],L=q.a[2],s=0;const z=by(X,Y)*.5;for(const m of q.l){const u=(X-m[0])/m[2],t=(Y-m[1])/m[3],e=u*u+t*t;if(e>=1)continue;const f=Math.round((1-e)*(1-e)*9+z)/9;R+=m[4]*f;G+=m[5]*f;L+=m[6]*f}
   const pg=E[n]==91,k=pg?0:E[n]/255*(mode=='dark'?.12:1);if(pg&&mode!='day'){const e=Math.hypot((X-136)/46,(Y-219)/56),v=(mode=='dark'?.58:.66)-Math.round(Math.min(1,e)*e*6+by(X,Y)*.8)*.035;R=Math.max(R,R+(1-R)*v);G+=(.94-G)*v;L+=(.80-L)*v}r=r*(R+(1-R)*k)+R*3;g=g*(G+(1-G)*k)+G*2;b=b*(L+(1-L)*k)+L*4}d[p]=r;d[p+1]=g;d[p+2]=b;d[p+3]=al}
 x.putImageData(im,0,0);return c}
const store={},clear=()=>{B.fill(0);E.fill(0);em=0},keep=f=>{clear();f();return[B.slice(),E.slice()]},one=(k,f)=>store[k]||(store[k]=f());
const base=()=>one('base',()=>keep(()=>{wall();partition();left();right();counter();counterThings();for(const[a,b,w,h]of HOLES)for(let y=b;y<b+h;y++)B.fill(0,y*W+a,y*W+a+w)}));
const leaf=m=>one('leaf'+m,()=>lit(...keep(doorLeaf),m,208,38,44,110));
const full=()=>one('full',()=>{const[b,e]=base();B.set(b);E.set(e);em=0;phone();return[B.slice(),E.slice()]});
const frontIn=m=>one('front '+m,()=>lit(...full(),m)),bench=m=>one('bench '+m,()=>lit(...base(),m,476,296,66,60));
const thing=(k,m)=>one(k+m,()=>{const g=GAD[k],a=keep(g[4]);return lit(...a,m,g[0],g[1],g[2],g[3])});
const ringer=m=>one('ringer'+m,()=>lit(...keep(phone),m,476,296,66,60));
const back=()=>one('back',()=>lit(...keep(landing),'land')),front=()=>frontIn('day');
LAMPS.land={a:[.92,.9,1],l:[]};
/* a stepped pool of light, kept as a picture */
const pool=(r,g,b,a,w,h=w)=>one([r,g,b,a,w,h].join(),()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h),d=im.data;for(let j=0,p=0;j<h;j++)for(let i=0;i<w;i++,p+=4){const u=(i+.5)/w*2-1,v=(j+.5)/h*2-1,e=1-u*u-v*v;if(e<=0)continue;const k=Math.round(e*e*8+by(i,j)*.7)/8;d[p]=r;d[p+1]=g;d[p+2]=b;d[p+3]=k*a*255}x.putImageData(im,0,0);return c});
const gloom=()=>one('gloom',()=>{const c=document.createElement('canvas');c.width=W;c.height=188;const x=c.getContext('2d'),im=x.createImageData(W,188),d=im.data;for(let j=0,p=0;j<188;j++)for(let i=0;i<W;i++,p+=4){const e=Math.min(1,Math.hypot((i-208)/300,(j-170)/190)),a=Math.round((.16+e*.52)*14+by(i,j)*.8)/14;d[p]=16;d[p+1]=8;d[p+2]=22;d[p+3]=a*255}x.putImageData(im,0,0);return c});
const lines=()=>one('lines',()=>{const c=document.createElement('canvas');c.width=140;c.height=120;const x=c.getContext('2d');x.fillStyle='rgba(150,230,200,.055)';for(let y=0;y<120;y+=2)x.fillRect(0,y,140,1);return c});
/* the other two lightings are painted in spare moments after the first frame, so evening does not arrive with a jolt */
let warmed=0;const warm=()=>{if(warmed)return;warmed=1;const own={index:1,lamp:1,wire:1,scanner:1},s=document.createElement('canvas').getContext('2d'),q=[{night:1},{dark:1},{night:1,own},{dark:1,own},{own}],go=()=>{const v=q.shift();if(v){live(s,0,v);later()}},later=()=>typeof requestIdleCallback=='function'?requestIdleCallback(go,{timeout:4000}):setTimeout(go,600);later()};
/* ---------- everything that moves, about eight times a second ---------- */
function live(c,T,st={}){warm();const own=st.own||{},m=st.dark?'dark':st.night?'night':'day',go=!st.still,t=go?T:0,k=t/125|0,on=!st.dark;c.save();c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;c.globalAlpha=1;c.globalCompositeOperation='source-over';
 const dot=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},put2=(n)=>c.drawImage(thing(n,m),GAD[n][0],GAD[n][1]);
 if(m!='day'){c.drawImage(frontIn(m),0,0);}
 /* the door. Shut, or folded back against the wall */{const q=st.door||0,w=Math.max(7,Math.round(44*(1-q*.84)));c.drawImage(leaf(m),208,38,w,110);if(q>.02){dot(208+w,38,1,110,'#120c16')}}
 if(own.scanner)put2('scanner');put2(own.lamp?'lamp':'mug');put2(own.wire?'wire':'ash');
 /* clock: nine o'clock and st.min minutes */
 const mn=st.min||0,hand=(a,n,b,col)=>{for(let i=-b;i<=n;i++)dot(Math.round(604+Math.sin(a)*i),Math.round(32-Math.cos(a)*i),1,1,col)},ha=(9+mn/60)/12*6.2832,ma=mn/60*6.2832;hand(ha,7,0,'#1c121d');c.translate(1,0);hand(ha,6,0,'#1c121d');c.translate(-1,0);hand(ma,11,2,'#1c121d');dot(603,31,3,3,'#1c121d');dot(604,31,1,1,'#bb8f3f');
 if(on){/* tubes: a slow rolling band, a small flicker */
  const S=[[13,203,92,36,90,240,160],[545,198,82,50,120,200,230]];S.forEach(([x,y,w,h,r,g,b],i)=>{c.drawImage(lines(),0,0,w,h,x,y,w,h);if(go){const q=(t/26+i*47)%(h+60)-14,a=Math.max(0,q),z=Math.min(h,q+12);if(z>a)dot(x,y+a|0,w,z-a|0,`rgba(${r},${g},${b},.045)`)}c.globalCompositeOperation='screen';c.globalAlpha=(st.night?.62:.42)*(go&&h2(k,i,5)>.86?.7:1);c.drawImage(pool(r,g,b,.30,w+48,h+44),x-24,y-22);c.globalAlpha=1;c.globalCompositeOperation='source-over'});
  
  if(own.wire){c.save();c.translate(34,84);const q=go&&k%26<14?k%2:0;for(let i=0;i<15;i++){const x=511-(i*i*.035|0),y=224+i;dot(x-1,y,5,1,'#120c16');dot(x,y,3,1,i%5==4?'#75624f':'#efe4c2')}for(let i=0;i<4;i++)if((i+q*2)%4!=1)dot(512-(i>1?3:0),226+i*3,1,1,'#4a3a3a');dot(501,239,6,3,'#120c16');dot(501,240,5,1,'#efe4c2');dot(517+q,212,1,2,'#fff7d0');c.restore()}
  if(own.lamp){c.globalCompositeOperation='screen';c.globalAlpha=st.night?1:.75;c.drawImage(pool(150,80,255,.5,74,46),422,155);c.drawImage(pool(190,130,255,.45,30,20),444,154);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
  if(!st.night){c.globalCompositeOperation='screen';c.drawImage(pool(255,214,140,.30,110,56),188,-10);c.globalCompositeOperation='source-over'}}
 else{put2('candle');const f=go?k%4:0,w=[0,1,0,-1][f];for(const[x,y,a,b,q]of[[206,173,3,7,'#e88a34'],[206+w,170,2,4,'#e88a34'],[206,175,3,4,'#ffd873'],[207,176,1,3,'#fff6d2'],[206,179,2,1,'#6a78b0']])dot(x,y,a,b,q);c.globalCompositeOperation='screen';c.globalAlpha=go?.85+h2(k,2)*.15:1;c.drawImage(pool(255,160,60,.5,120,110),147,121);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
 if(st.ring){const j=go?(k%10<7?(k%2?1:-1):0):1;c.drawImage(bench(m),476,296);c.drawImage(ringer(m),476+j,296-(j?1:0));if(k%10<7)for(const[s,x0]of[[-1,484],[1,538]])for(let i=0;i<2;i++)for(let y=-4-i*2;y<=4+i*2;y++){const x=x0+s*(i*4+2-Math.round(y*y/(10+i*8)));if((y+20)%5)dot(x,306+y,1,1,i==k%2?'#fff2c0':'#d9a24c')}}
 /* dust in the lamplight */
 if(m!='dark')for(let i=0;i<22;i++){const a=t*.00016+i*2.4,x=150+h2(i,1)*330+Math.sin(a*2+i)*14,y=22+(h2(i,2)*170+t*.0035*(1+i%3))%168;if(held(x|0,y|0))continue;c.globalAlpha=(st.night?.14:.3)+.2*Math.sin(a*5);dot(x|0,y|0,1,1,'#fff2c8')}
 c.restore()}
return{W,H,rects,HOLES,back,front,live,gloom}})();
