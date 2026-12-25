/* How people cross a room. A small skeleton with hips, knees, elbows and ankles, worked out in three dimensions and then painted pixel by pixel,
   with the same light and the same seven tones as their faces. s is how big they look, phi is which way they're going:
   nought is towards you, a quarter turn is to the right, and a half turn is away */
const WALK=(()=>{
const LW=270,FEET=356,THIGH=60,SHIN=56,SOLE=8,LEG=THIGH+SHIN+SOLE,BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v/16-.47);
const abgr=c=>{const n=parseInt(c,16);return(0xff000000|(n&255)<<16|n&0xff00|n>>16)>>>0},R7=a=>a.map(abgr),seen=new Map();
const TROUS=['3b3444','2f3a4c','4b3b36','3a4038'];
/* what somebody wears below the shoulders, and how they carry themselves */
function kit(f){const k=f.join();if(seen.has(k))return seen.get(k);const t=traits(f),v={t,skin:R7(SKIN[f[0]]),cloth:R7(ramp(CLOTH[f[7]])),leg:R7(ramp(t.lady?'6b4a48':TROUS[(t.R(41)*4)|0])),shoe:R7(ramp(t.lady?'7a2f36':'4a2f28')),bag:R7(ramp('6b3a2c')),cuff:R7(ramp('d9cfb6')),pat:f[6]==0||f[6]==1||f[6]==5?f[7]%3:-1,
 bagged:t.lady&&(t.old||t.R(42)>.55),A:t.old?.36:t.fat>.5?.44:.52,arm:t.old?.42:.66,sway:2.4+t.fat*4,hunch:t.old?5:0};seen.set(k,v);return v}
const steps=f=>Math.max(4,Math.round(563/(2*(THIGH+SHIN)*Math.sin(kit(f).A)))),pace=f=>kit(f).t.old?285:315;
const cvs=document.createElement('canvas'),ctx=cvs.getContext('2d'),tmp=document.createElement('canvas'),tx=tmp.getContext('2d',{willReadFrequently:true});
let w=0,h=0,S=1,B=null;
const at=(R,t,x,y)=>{const i=Math.floor(t+BY[(y&3)*4+(x&3)]*.7);return R[i<1?1:i>6?6:i]};
/* one bone after another. The outline goes down first, so joints don't show a seam */
/* kind: 1 sleeve, 2 trouser leg, 3 shoe, 4 skin */
function limb(P,R,tone,kind=0,K){let run=0;const len=P.map((p,i)=>i?run+=Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]):0),all=run||1;for(const o of[1,0])for(let q=0;q+1<P.length;q++){const[ax,ay,ar]=P[q],[bx,by,br]=P[q+1],X0=ax*S,Y0=ay*S,X1=bx*S,Y1=by*S,r0=Math.max(1.1,ar*S),r1=Math.max(1,br*S),m=Math.max(r0,r1)+1.2,dx=X1-X0,dy=Y1-Y0,L=dx*dx+dy*dy||1;
  for(let y=Math.max(0,Math.floor(Math.min(Y0,Y1)-m));y<=Math.min(h-1,Math.ceil(Math.max(Y0,Y1)+m));y++)for(let x=Math.max(0,Math.floor(Math.min(X0,X1)-m));x<=Math.min(w-1,Math.ceil(Math.max(X0,X1)+m));x++){const u=x+.5,v=y+.5,k=Math.max(0,Math.min(1,((u-X0)*dx+(v-Y0)*dy)/L)),ex=u-X0-dx*k,ey=v-Y0-dy*k,r=r0+(r1-r0)*k,d=Math.hypot(ex,ey);
   if(o){if(d<=r+.9)B[y*w+x]=R[0]}else if(d<=r){let t=tone-(ex/r)*1.5-(ey/r)*.5;const L1=Math.sqrt(L)||1,c=(ex*dy-ey*dx)/L1/r,g=len[q]+k*L1/S,lx=Math.floor(c*r/S);
    if(kind==1||kind==2){/* the inside of a bend bunches up */if(q==0&&k>.72||q==1&&k<.2)t+=Math.sin(g*1.15+c*2.2)*.75*(1-Math.abs(c)*.4);t+=Math.sin(g*.16+c*1.6+K.t.sd)*.3;if(Math.abs(c)>.8)t-=.5;if(g>all-3)t-=1}
    if(kind==1){const e=Math.floor(g);if(K.pat==0&&((lx%8)+8)%8==0&&e%4)t+=.8;if(K.pat==1&&(((lx%9)+9)%9==0||e%9==0))t-=.8;if(K.pat==2&&hsh(lx*3.1+e*7.7)>.9)t-=1;if(K.pat<0&&f9(lx,e))t-=.8}
    if(kind==2&&Math.abs(c+.12)<.9/Math.max(1,r)&&q+k>.15)t+=1.1;
    if(kind==3){if(ey>r*.45)t=1;else if(ey<-r*.25&&k>.45&&k<.85)t+=1.7}
    B[y*w+x]=at(R,t,x,y)}}}}
/* the same knit as the jumpers at the desk */
const f9=(x,y)=>{const u=(((x+((y>>2)&1)*3)%6)+6)%6,v=y&3;return u==0&&v==0||(u==1||u==5)&&v==1};
/* a coat or a skirt: a row at a time, wider or narrower */
function coat(top,hem,half,mid,R,K,face){const y0=Math.max(0,Math.round(top*S)),y1=Math.min(h-1,Math.round(hem*S));for(let y=y0;y<=y1;y++){const k=(y-y0)/Math.max(1,Math.round(hem*S)-y0),c=mid(k)*S,a=half(k)*S,in_=k>.96?(k-.96)*60*S:K.side&&k<.2?(.2-k)**2*340*S:0,x0=Math.round(c-a+in_),x1=Math.round(c+a-in_);for(let x=Math.max(0,x0-1);x<=Math.min(w-1,x1+1);x++){const i=y*w+x;if(x<x0||x>x1||y==Math.round(hem*S)){B[i]=R[0];continue}const n=(x-c)/Math.max(1,a),lx=Math.round((x-c)/S),ly=Math.round(y/S);let t=4.1-n*1.35-(Math.abs(n)>.86?.8:0)-(k>.9?.6:0)-(k<.12?.4:0);
   t+=Math.sin(lx*.22+ly*.02+K.t.sd)*.35;if(K.pat==0&&((lx%8)+8)%8==0&&ly%4)t+=.8;if(K.pat==1&&(((lx%9)+9)%9==0||ly%9==0))t-=.8;if(K.pat==2&&hsh(lx*3.1+ly*7.7)>.9)t-=1;if(K.pat<0&&f9(lx,ly))t-=.8;
   /* folds from the waist down, and flapped pockets */const v=ly-top;if(k>.5)t+=Math.sin(lx*.42+Math.sin(ly*.05)*1.5+K.t.sd)*.55*(k-.4);if(face>0&&!K.t.lady&&v>63&&v<71&&Math.abs(Math.abs(lx+1)-a/S*.58)<8)t+=v>69?-2:v<65?.9:.3;
   if(face>0&&Math.abs(x-c)<.6)t-=2;if(face<0&&Math.abs(x-c)<.6&&(k>.55||k<.4))t-=1.6;if(face>0&&Math.abs(lx-5)<1.6&&(Math.abs(ly-(top+35))<1.8||Math.abs(ly-(top+57))<1.8))t+=2.4;B[i]=at(R,t,x,y)}}}
/* p is how far through a step they are; a whole turn of p is two steps. amp fades to nothing as they come to a stop */
function draw(F,f,{s,p,amp=1,phi=0,cross=0,rows=1e9}){const K=kit(f),t=K.t,sn=Math.sin(phi),cs=Math.cos(phi),sideOn=Math.abs(sn),A9=K.A*amp*(cross?1.12:1),wide=t.S;K.side=sideOn>.7;S=s;w=Math.ceil(LW*s);h=Math.min(Math.ceil((FEET+16)*s),Math.max(1,Math.ceil(rows)));if(cvs.width!=w||cvs.height!=h){cvs.width=tmp.width=w;cvs.height=tmp.height=h}const im=ctx.createImageData(w,h);B=new Uint32Array(im.data.buffer);
 /* the legs come first, because how far they're bent says how high everything else is */
 const legs=[-1,1].map(L=>{const q=p+(L>0?Math.PI:0),a=Math.sin(q)*A9,k=(.05+Math.max(0,Math.cos(q))*1.05)*amp,k1=[THIGH*Math.sin(a),-THIGH*Math.cos(a)],an=[k1[0]+SHIN*Math.sin(a-k),k1[1]-SHIN*Math.cos(a-k)],pt=a-k<-.05?(a-k)*.85:a*.55;return{L,a,k1,an,toe:[an[0]+19*Math.cos(pt),an[1]+19*Math.sin(pt)-2]}});
 const hip=Math.max(...legs.map(g=>-g.an[1]))+SOLE,drop=LEG-hip,roll=Math.sin(p)*K.sway*amp,CX=LW/2;
 const pr=(F_,U,L,r)=>{const Z=F_*cs-L*sn;return[CX+F_*sn+L*cs,FEET-U+Z*.17,r*(1+Z*.0016)]};
 const hx=roll*Math.abs(cs)*.6;
 const leg=g=>{const l=g.L*(t.lady?8:11),sh=x=>[x[0]+hx,x[1],x[2]],R=K.leg,far=sideOn>.7&&g.L*sn>0,q=far?2.4:4.1;limb([sh(pr(0,hip,l,13+t.fat*3)),sh(pr(g.k1[0],hip+g.k1[1],l,10)),sh(pr(g.an[0],hip+g.an[1],l,t.lady?5.5:7.5))],t.lady?K.skin:R,q,t.lady?4:2,K);limb([sh(pr(g.an[0]-3,hip+g.an[1]-2,l,6)),sh(pr(g.toe[0],hip+g.toe[1]-2,l,5.4))],K.shoe,q,3,K)};
 const lean=(3+K.hunch)*sn,U=206-drop;
 const arm=L=>{const ang=Math.sin(p+(L>0?0:Math.PI))*K.arm*amp*(cross?1.25:1),hold=K.bagged&&L<0,b=hold?ang*.3+.1:ang,e=hold?.5:(.22+Math.max(0,b)*.75)*(.35+.65*amp),l=L*(wide-9)*(1-.02*sideOn),tw=L*Math.sin(p)*5*amp,F0=tw-6*sideOn,el=[F0+44*Math.sin(b),U-6-44*Math.cos(b)],ha=[el[0]+38*Math.sin(b+e),el[1]-38*Math.cos(b+e)],m=x=>[x[0]+lean+roll*Math.abs(cs)*.8,x[1],x[2]],far=sideOn>.7&&L*sn>0,q=far?2.3:4;
  const H=m(pr(ha[0],ha[1],l,7.5));if(hold){const[bx,by]=H;limb([[bx-8,by+12,9],[bx+8,by+12,9]],K.bag,q);limb([[bx-8,by+20,9],[bx+8,by+20,9]],K.bag,q-.4)}
  limb([m(pr(F0,U-(sideOn>.7?0:6),l*(sideOn>.7?1:.95),10.5+t.fat*2)),m(pr(el[0],el[1],l,9.5+t.fat*1.5)),m(pr(ha[0],ha[1]+4,l,7.6))],K.cloth,q,1,K);if(K.pat>=0)limb([m(pr(ha[0]+Math.sin(b+e),ha[1]+2,l,6.6)),m(pr(ha[0]+2*Math.sin(b+e),ha[1],l,6.4))],K.cuff,q);limb([H,m(pr(ha[0]+3*Math.sin(b+e),ha[1]-6,l,6.4))],K.skin,q+.3)};
 const arms=[-1,1].map(L=>({L,Z:Math.sin(p+(L>0?0:Math.PI))*cs-L*sn*9})).sort((a,b)=>a.Z-b.Z);
 if(sideOn>.7)arm(arms[0].L);
 for(const g of[...legs].sort((a,b)=>(a.an[0]*cs-a.L*sn*40)-(b.an[0]*cs-b.L*sn*40)))leg(g);
 const hem=FEET-(t.lady?70:108)+drop,topY=FEET-(sideOn>.7?190:203)+drop,lat=wide*(t.lady?.74:.8),deep=wide*.56+t.fat*5,bw=Math.hypot(lat*cs,deep*sn),sw=-Math.sin(p)*4*amp;
 if(sideOn<=.7)for(const a of arms)if(a.Z<-.35)arm(a.L);
 coat(topY,hem,k=>bw*(1-.12*Math.sin(Math.min(1,k*1.5)*3.14)+(t.lady?k*.16:k*.05)),k=>CX+lean*(1-k)+hx+sw*k*k-6*sn*(1-k),K.cloth,K,sideOn>.7?0:Math.sign(cs));
 /* head and shoulders are the same picture you see at the desk, so it's plainly the same person */
 const bx=(CX-75+lean+roll*Math.abs(cs))*s,by=(FEET-350+drop-(amp?Math.abs(Math.sin(p))*1.2:0))*s;tx.setTransform(1,0,0,1,0,0);tx.clearRect(0,0,w,h);tx.imageSmoothingEnabled=s<.985;tx.imageSmoothingQuality='high';tx.translate(bx+75*s,by+177*s);tx.rotate(roll*.006*Math.abs(cs)+(K.hunch*.012+.02*amp)*sn);tx.drawImage(F,-75*s,-177*s,150*s,178*s);
 const d=tx.getImageData(0,0,w,h),e=new Uint32Array(d.data.buffer);const near=Math.max(0,(s-.91)/.09),big=near>0&&sideOn<=.7;if(big)for(const a of arms)if(!(a.Z<-.35))arm(a.L);const mx=CX+lean+hx,lim=sideOn>.7?bw+1:bw*.98,sy=FEET-350+drop+(t.lady?133:130);
 for(let y=0;y<h;y++){const Y=y/s-sy,cut=Y>2?(sideOn>.7?lim-1:lim+Math.max(0,12-Y*1.1)):1e9,wider=near*70,fade=near>.01?-1:(Y-(sideOn>.7?28:22))/(sideOn>.7?14:20);for(let x=0;x<w;x++){const i=y*w+x;if((e[i]>>>24)<=120)continue;if(Math.abs(x/s-mx)>cut+wider||fade>BY[(y&3)*4+(x&3)]+.5&&Y>2)continue;B[i]=(e[i]|0xff000000)>>>0}}
 if(sideOn<=.7&&!big)for(const a of arms)if(!(a.Z<-.35))arm(a.L);
 if(sideOn>.7)arm(arms[1].L);
 ctx.putImageData(im,0,0);return cvs}
return{draw,steps,pace,LW,FEET}})();
/* the same person, a long way off: shrunk, given a hard edge, and then the eyes and mouth put back by hand.
   go: which way they're going (-1 left, 1 right, 0 towards you). p: how far through a step. foot: where the ground is */
const mini9=(()=>{const seen=new Map(),hx=c=>[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)];
return(f,{h=50,go=0,back=0,p=.3,amp=0,mood=.05,cross=0,look=0}={})=>{const key=[f,h,go,back,p,amp,mood,cross,look].join('|');if(seen.has(key))return seen.get(key);
 const k=h/345,phi=go?go*Math.PI/2:back?Math.PI:0;person(back?{f,back:1}:{f,mood,yaw:go?-go*1.3:look*.3});const s=WALK.draw(FACE,f,{s:k,p,amp,phi,cross}),w=s.width,H=s.height,d=s.getContext('2d').getImageData(0,0,w,H).data,o=document.createElement('canvas');o.width=w+2;o.height=H+2;
 const x=o.getContext('2d'),I=x.createImageData(w+2,H+2),D=I.data,on=(a,b)=>a>=0&&b>=0&&a<w&&b<H&&d[(b*w+a)*4+3]>127,hi=v=>Math.max(8,Math.min(250,(v-84)*1.32+96)),put=(a,b,c)=>{if(a<0||b<0||a>w+1||b>H+1)return;const n=(b*(w+2)+a)*4;D[n]=c[0];D[n+1]=c[1];D[n+2]=c[2];D[n+3]=255};
 for(let b=-1;b<=H;b++)for(let a=-1;a<=w;a++){if(on(a,b)){const n=(b*w+a)*4;put(a+1,b+1,[hi(d[n]),hi(d[n+1]),hi(d[n+2])])}else if(on(a-1,b)||on(a+1,b)||on(a,b-1)||on(a,b+1))put(a+1,b+1,[20,18,26])}
 if(!back&&h<96){const T=traits(f),q=k/.18,ey=1+Math.round((WALK.FEET-350+T.ey)*k),fx=1+Math.round(w/2)+(go?go*Math.round(4*q):look<0?-1:look>0?1:0),sk=hx(SKIN[f[0]][4]),dk=hx(SKIN[f[0]][2]),mul=(c,m)=>c.map(v=>Math.min(255,v*m)),W=[238,232,220],K=[20,18,26],g=Math.max(2,Math.round(3*q));
  for(const e of go?[0]:[-g,g]){for(let i=-1;i<2;i++)put(fx+e+i,ey-2,mul(dk,.62));if(go)put(fx+e-go,ey,sk);else{put(fx+e-1,ey,W);put(fx+e+1,ey,W)}if(go)put(fx+e+go,ey,W);put(fx+e,ey,K);put(fx+e-1,ey+1,dk);put(fx+e,ey+1,dk)}
  if(h>44){const n=go?fx+go*Math.round(3*q):fx;put(n,ey+2,mul(sk,1.16));put(n+1,ey+2,dk);put(n,ey+3,dk);if(f[4]!=3){const m=ey+Math.round(6*q);if(mood>.5){for(let i=-2;i<3;i++)put(n+i,m,[246,238,222]);put(n-3,m-1,dk);put(n+3,m-1,dk);for(let i=-1;i<2;i++)put(n+i,m+1,dk)}else for(let i=go?-1:-2;i<2;i++)put(n+i,m,[96,38,40])}}}
 x.putImageData(I,0,0);o.foot=Math.round(WALK.FEET*k)+1;o.cx=(w+2)/2;seen.set(key,o);return o}})();
/* you, a long way off. Hat, coat, no questions. And whoever's guarding the paintings */
const YOU9=[4,1,2,1,0,0,1,4,.56,.25,0,0],GUARD9=[0,1,0,4,2,0,1,0,.62,.45,0,2];
/* one of eight pictures of a step, so nothing has to be drawn twice */
const step9=(f,h,go,ph,o={})=>mini9(f,{h,go,p:o.still?.3:((Math.floor(ph)%8+8)%8)/8*Math.PI*2,amp:o.still?0:o.amp||1,cross:o.cross||0,mood:o.mood??.05,look:o.look||0});
