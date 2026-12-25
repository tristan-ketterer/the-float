/* The people, drawn pixel by pixel on a 150 by 178 grid. No smooth shapes: every pixel belongs to a material and has one of seven tones.
   [skin, hair style, hair colour, hat, beard, glasses, clothes, cloth colour, jaw, size, lipstick, hat colour] */
const FN=150,FM=178,CW=FN,CH=FM;
const SKIN=[['2b1620','5a2f33','8a5048','b37a64','cf9c7c','e3b998','f3d6b8'],['281520','4e2a2c','7a4a3a','a06b4c','bf8a62','d8a87e','ecc69e'],['21131c','422526','653a30','875340','a6714f','c08d68','d8ad88'],['1a1018','331e22','4c2e2c','66423a','80594a','9b7460','b8937c'],['2e1824','643840','97605a','c08c78','dcb296','eccdb2','f8e4cf']];
const HAIR=['a9aaa6','40363f','6b4632','a1552f','bd9a56','7a5468'],CLOTH=['3f4f74','7c363d','48635f','746f45','745039','3c3344','aba08a','9f8048','63506f','9a6470'];
const ramp=c=>[dk(c,.84),dk(c,.64),dk(c,.44),dk(c,.21),c,lt(c,.22),lt(c,.46)];
const FACE=document.createElement('canvas');FACE.width=FN;FACE.height=FM;const FX=FACE.getContext('2d',{willReadFrequently:true});
/* the grid: M is what it's made of, T is how light it is */
const M=new Uint8Array(FN*FM),T_=new Int8Array(FN*FM),MASK=new Uint8Array(FN*FM);
const SKN=1,HAR=2,CLT=3,HTM=4,SHR=5,GLD=6,RED=7,EYE=8,BRD=9,DRK=10,GLA=11,BLU=12;
let cx=75;
const put=(x,y,m,t)=>{x|=0;y|=0;if(x<0||y<0||x>=FN||y>=FM)return;const i=y*FN+x;M[i]=m;T_[i]=t};
/* a smooth closed curve through some points, as a polygon */
function curve(P,n=8){const o=[],L=P.length;for(let i=0;i<L;i++){const a=P[(i+L-1)%L],b=P[i],c=P[(i+1)%L],d=P[(i+2)%L];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3)))}}return o}
const both=P=>[...P,...P.filter(p=>Math.abs(p[0])>.01).reverse().map(p=>[-p[0],p[1]])];
function scan(P,f){let a=1e9,b=-1e9;for(const p of P){a=Math.min(a,p[1]);b=Math.max(b,p[1])}for(let y=Math.max(0,Math.floor(a));y<=Math.min(FM-1,Math.ceil(b));y++){const X_=[],v=y+.5;for(let i=0;i<P.length;i++){const[p,q]=P[i],[r,s]=P[(i+1)%P.length];if((q<=v&&s>v)||(s<=v&&q>v))X_.push(p+(v-q)/(s-q)*(r-p))}X_.sort((a,b)=>a-b);for(let i=0;i+1<X_.length;i+=2)for(let x=Math.max(0,Math.ceil(cx+X_[i]-.5));x<=Math.min(FN-1,Math.floor(cx+X_[i+1]-.5));x++)f(x,y)}}
const shape=(P,m,t=4)=>scan(P,(x,y)=>put(x,y,m,t)),blob=(P,m,t)=>shape(curve(P),m,t);
const oval9=(x,y,a,b)=>{const o=[];for(let i=0;i<28;i++){const k=i/28*Math.PI*2;o.push([x+Math.cos(k)*a,y+Math.sin(k)*b])}return o};
const ell=(x,y,a,b,m,t)=>shape(oval9(x,y,a,b),m,t);
/* push part of a material lighter or darker, with a chequered edge the way it was done by hand */
function tone(P,m,d,ox=0,oy=0){MASK.fill(0);scan(P,(x,y)=>{MASK[y*FN+x]=1});if(ox||oy)scan(P.map(p=>[p[0]+ox,p[1]+oy]),(x,y)=>{const i=y*FN+x;if(!MASK[i]&&(x+y&1))MASK[i]=1});for(let i=0;i<MASK.length;i++)if(MASK[i]&&(M[i]==m||m==0&&M[i]))T_[i]=Math.max(0,Math.min(6,T_[i]+d))}
const line9=(P,m,t,w=1)=>{for(let i=0;i+1<P.length;i++){const[a,b]=P[i],[c,d]=P[i+1],n=Math.max(1,Math.ceil(Math.max(Math.abs(c-a),Math.abs(d-b))));for(let k=0;k<=n;k++)for(let j=0;j<w;j++)put(Math.floor(cx+a+(c-a)*k/n+.01),Math.floor(b+(d-b)*k/n)+j,m,t)}};
/* darken along a line, but only on one material */
const crease=(P,m,d)=>{for(let i=0;i+1<P.length;i++){const[a,b]=P[i],[c,e]=P[i+1],n=Math.max(1,Math.ceil(Math.max(Math.abs(c-a),Math.abs(e-b))));for(let k=i?1:0;k<=n;k++){const x=Math.floor(cx+a+(c-a)*k/n+.01),y=Math.floor(b+(e-b)*k/n);if(x<0||y<0||x>=FN||y>=FM)continue;const j=y*FN+x;if(M[j]==m)T_[j]=Math.max(0,Math.min(6,T_[j]+d))}}};
const bez=(a,b,c,n=10)=>{const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;o.push([u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]])}return o};
const grit=(m,n,sd,d=-1)=>{for(let i=0;i<n;i++){const x=hsh(sd+i*1.7)*FN|0,y=hsh(sd*2+i*3.1)*FM|0,j=y*FN+x;if(M[j]==m)T_[j]=Math.max(1,Math.min(6,T_[j]+d))}};
let lastKey='';const FRAMES=new Map();
function person({f,mood=0,talk=0,blink=0,yaw=-.26,back=0}){const key=JSON.stringify([f,back,Math.round(mood*4),Math.round(talk*2),Math.round(blink*3),Math.abs(yaw)>.72?Math.sign(yaw):Math.round(-Math.sin(yaw)*7)/10]);if(key==lastKey)return;lastKey=key;const hit=FRAMES.get(key);if(hit){FX.putImageData(hit,0,0);return}
 M.fill(0);T_.fill(0);const side=Math.abs(yaw)>.72;cx=75;back?behind(f):side?profile(f,mood):front(f,mood,talk,blink,Math.round(-Math.sin(yaw)*7));
 const im=bake9(f);
 FX.putImageData(im,0,0);if(FRAMES.size>80)FRAMES.clear();FRAMES.set(key,im)}
/* colour the grid in */
function bake9(f,more){const R7=[null,SKIN[f[0]],ramp(HAIR[f[2]]),ramp(CLOTH[f[7]]),ramp(CLOTH[f[11]]),['3a3040','6d6068','938778','bdb19a','d9cfb6','ebe3cd','f8f3e4'],['3a2320','6b4428','94662f','bb8b3a','d9ae4e','ecd07c','fbeeb4'],['2c0f18','541c24','7a2a2e','9c3b38','b85248','d07a62','e6a888'],['241a26','5a4e58','8d8078','b8aa98','d6cab4','e9e0cc','ffffff'],ramp(f[2]==0?'b9b9b2':HAIR[f[2]]),['0e0a12','191320','251d2e','352b3e','4a3e52','6a5c70','94879a'],['10141c','1c2430','2c3846','40505e','5f7482','93a9b2','dcebec'],['141a2c','22304a','30486a','44668c','6488ac','90b0c8','c8dce4']].map(r=>r&&r.map(hx));
 if(more)for(const k in more)R7[k]=more[k].map(hx);
 /* one dark pixel round the outside, in the colour of whatever it goes round */
 for(let y=0;y<FM;y++)for(let x=0;x<FN;x++){const i=y*FN+x;if(!M[i])continue;const o=(a,b)=>a>=0&&b>=0&&a<FN&&b<FM&&!M[b*FN+a];if(o(x+1,y)||o(x-1,y)||o(x,y-1))MASK[i]=2;else MASK[i]=0}
 const im=FX.createImageData(FN,FM),d=im.data;for(let i=0,p=0;i<M.length;i++,p+=4){if(!M[i])continue;const v=T_[i]<0?0:T_[i]>6?6:T_[i],c=R7[M[i]][MASK[i]==2?Math.min(1,v):v];d[p]=c[0];d[p+1]=c[1];d[p+2]=c[2];d[p+3]=255}
 return im}

/* from behind, for when they leave: the same head, hat and shoulders, with hair where the face was */
function behind(f){const g=[...f];g[4]=0;g[5]=0;front(g,0,0,0,0);const t=traits(f),{W,ey,chin,nk,lady,S}=t,HS=f[1],HAT=f[3],cap=HAT==3?HTM:HAR,top=lady?133:130,HB=ey-19,hat=[1,2,4,5,6].includes(HAT),low=HS==4?113:HS==3||HS==5||HS==6&&lady?ey+34:ey+27;
 for(let y=0;y<FM;y++)for(let x=0;x<FN;x++){const i=y*FN+x,m=M[i];if(!m)continue;const u=x-75,a=Math.abs(u);
  if(y<top-10){if(hat&&y<HB+7){if(m==GLD||m==DRK||m==SKN)M[i]=HTM;if(m==SKN||m==DRK)T_[i]=2;continue}
   if(a>W+.5&&m==SKN)continue;if(m==cap&&(y<21||a>W+.5))continue;
   const n=u/W,edge=low-Math.abs(n)*5+(hsh(x*3.7)*5-2);
   if(y<edge&&!(HS==0&&HAT!=3)&&!(HS==1&&HAT!=3&&y<ey-10)){M[i]=cap;const g=Math.atan2(u,y-6)*26,st=hsh(Math.floor(g)*7.1);T_[i]=Math.max(1,Math.min(6,Math.round(3.8-n*1.3-(y>edge-5?.8:0)+(y<36?.5:0)+(cap==HAR?(st>.78?-.8:st<.16?.7:0):0)+((x+y&1)?.24:-.24))))}
   else if(y>=edge&&a>nk+5){M[i]=0}else{M[i]=SKN;T_[i]=Math.max(1,Math.round(3.6-n*1.6-(y>chin-6?1:0)))}continue}
  if(m==SKN&&y<top-3)continue;if(m==RED&&f[6]==5&&y<top+10)continue;M[i]=CLT;const q=4.2-u/S*1.3-(a>S*.86?.6:0)+((x+y&1)?.25:-.25);T_[i]=Math.min(6,Math.max(1,Math.round(q)-(f[6]<2&&f[7]%3==1&&(x%9==0||y%9==0)?1:0)+(f[6]<2&&f[7]%3==0&&x%8==0?1:0)))}
 crease(bez([-nk-6,top-6],[0,top-1],[nk+6,top-6]),CLT,-2);crease(bez([-nk-5,top-8],[0,top-3],[nk+5,top-8]),CLT,1);crease([[0,top+2],[0,FM]],CLT,-1);crease([[-S*.5,top+16],[-S*.42,FM]],CLT,-1);crease([[S*.5,top+16],[S*.42,FM]],CLT,-1)}

/* what makes somebody themselves */
function traits(f){const[SK,HS,HC,HAT,FAC,GLS,TOP,CLO,JW,FAT,LIP]=f,sd=f.reduce((a,v,i)=>a+v*(i*7.31+3.17),0),R=i=>hsh(sd+i*9.7),lady=LIP>0||TOP==3,old=HC==0,fat=Math.max(0,FAT);
 const W=29.5+(JW-.5)*26+fat*5+R(1)*1.5,chin=107+(1-fat)*4+R(2)*5-(lady?3:0);
 return{sd,R,lady,old,fat,W,chin,jw:W*(lady?.80:.90)+(JW-.56)*18+fat*3.5,ey:65+(R(3)*3|0),nt:R(4)*5|0,nl:81+(R(5)*5|0)+(old?1:0),gaunt:FAT<.12||R(6)>.72,S:(lady?47:55)+fat*9,nk:(lady?11:15)+fat*5}}

/* ---------- clothes ---------- */
function clothes(f,t,q){const[,,,,,,TOP,CLO]=f,{S,nk,lady,R,sd,fat}=t,top=lady?133:130;
 const B=both([[0,top-8],[nk+3,top-5],[S*.62,top+3],[S*.90,top+10],[S+1,top+24],[S+7,FM+6]]);shape(curve(B,6).filter(p=>p[1]<FM+8),CLT,4);shape([[-S-6,170],[S+6,170],[S+8,FM+4],[-S-8,FM+4]],CLT,4);
 /* light falls from the left */
 tone([[S*.36,top-10],[S*.52,top+24],[S*.40,FM+9],[S+20,FM+9],[S+20,top-10]],CLT,-1,-2);tone([[S*.74,top],[S*.80,top+30],[S*.72,FM+9],[S+20,FM+9],[S+20,top]],CLT,-1,-2);
 tone([[-S*.98,top+18],[-S*.82,top+8],[-S*.5,top+3],[-S*.52,top+7],[-S*.8,top+14],[-S*.90,top+26]],CLT,1,0,2);
 tone([[-S*.70,top+22],[-S*.60,FM+9],[-S*.76,FM+9]],CLT,-2,-2);tone([[S*.64,top+22],[S*.60,FM+9],[S*.72,FM+9]],CLT,-1,2);
 for(let i=0;i<4;i++){const x=(-.5+i*.36)*S+R(i+60)*6,y=top+14+R(i+70)*10;tone([[x,y],[x+3,y+2],[x+8,y+16],[x+4,y+11]],CLT,-1)}
 const neck=(low)=>{shape([[-nk,98],[nk,98],[nk+1,top-2],[nk*.5,top+low],[0,top+low+3],[-nk*.5,top+low],[-nk-1,top-2]],SKN,3);tone([[-nk-2,98],[nk+2,98],[nk+2,top+20],[nk*.35,top+20],[nk*.2,116],[-nk*.6,113],[-nk-2,109]],SKN,-1,-2,1);crease([[-nk*.45,112],[-nk*.2,top+low]],SKN,-1);if(t.old||fat>.4)crease(bez([-nk+2,117],[0,121],[nk-2,117]),SKN,-1)};
 if(TOP==0||TOP==1||TOP==5){const pat=CLO%3;for(let y=top;y<FM;y++)for(let x=0;x<FN;x++){const i=y*FN+x;if(M[i]!=CLT||T_[i]<2)continue;if(pat==0&&(x+((y-top)/14|0))%8==0&&y%4!=0)T_[i]++;else if(pat==1&&(x%9==0||y%9==0)&&(x+y&1))T_[i]--;else if(pat==2&&hsh(x*3.1+y*7.7)>.9)T_[i]--}
  shape([[-nk-5,top-6],[nk+5,top-6],[q*.4,FM+4]],SHR,4);tone([[0,top-6],[nk+6,top-6],[q*.4,FM+4]],SHR,-1,-2);neck(5);
  if(TOP==1){const m=CLO%2?BLU:RED;shape([[q*.4-3,top+7],[q*.4+4,top+7],[q*.4+7,FM+2],[q*.4-6,FM+2]],m,4);tone([[q*.4+2,top+7],[q*.4+5,top+7],[q*.4+9,FM+2],[q*.4+3,FM+2]],m,-1);for(let i=0;i<7;i++)for(let k=-7;k<9;k++){const x=cx+q*.4+k|0,y=top+17+i*7-(k>>1),j=y*FN+x;if(y<FM&&M[j]==m){M[j]=GLD;T_[j]=k>2?3:4}}shape([[q*.4-5,top+3],[q*.4+6,top+3],[q*.4+4,top+10],[q*.4-3,top+10]],m,5);tone([[q*.4+1,top+2],[q*.4+7,top+2],[q*.4+4,top+10]],m,-2)}
  else for(let i=0;i<4;i++)put(cx+q*.4+1,top+18+i*9,SHR,1);
  for(const s of[-1,1]){shape([[s*nk,top-9],[s*(nk+6),top-3],[q*.4+s*12,top+14],[q*.4+s*1,top+5]],SHR,s<0?6:5);line9([[s*(nk+6),top-3],[q*.4+s*12,top+14],[q*.4+s*1,top+5]],SHR,2);
   const lp=[[s*(nk+5),top-5],[s*(nk+15),top+3],[s*(nk+17),top+17],[s*(nk+10),top+18],[s*(nk+13),top+22],[q*.4+s*3,FM+3],[q*.4+s*1,FM-6],[q*.4+s*11,top+14]];shape(lp,CLT,s<0?5:4);if(s>0)tone(lp.map(p=>[p[0]+4,p[1]]),CLT,-1);line9([[s*(nk+15),top+3],[s*(nk+17),top+17],[s*(nk+10),top+18],[s*(nk+13),top+22],[q*.4+s*3,FM+3]],CLT,1)}
  if(!lady&&R(3)>.4){shape([[-S*.62,top+25],[-S*.40,top+22],[-S*.40,top+17],[-S*.47,top+20],[-S*.51,top+15],[-S*.56,top+20],[-S*.62,top+18]],SHR,5);line9([[-S*.62,top+26],[-S*.40,top+23]],CLT,1)}
  if(lady){ell(-S*.46,top+17,3.5,3.5,GLD,4);put(cx-S*.46-1,top+15,GLD,6);ell(-S*.46,top+17,1.4,1.4,RED,4)}
  if(TOP==5){const sc=[[-nk-9,top-13],[-nk*.4,top-4],[nk*.4,top-4],[nk+9,top-13],[nk+12,top+2],[nk*.4,top+13],[-nk*.4,top+13],[-nk-12,top+2]];blob(sc,RED,4);tone([[2,top-20],[nk+20,top-20],[nk+20,top+30],[2,top+30]],RED,-1,-2);tone([[-nk-14,top+3],[0,top+8],[nk+14,top+3],[nk+14,top+20],[-nk-14,top+20]],RED,-1);shape([[4,top+6],[15,top+4],[19,FM],[7,FM]],RED,4);tone([[12,top+4],[16,top+4],[20,FM],[15,FM]],RED,-1);for(let y=top-12;y<FM;y++)for(let x=0;x<FN;x++){const j=y*FN+x;if(M[j]==RED&&(x+(y>>2))%9<2&&y%3)T_[j]=Math.min(6,T_[j]+1)}for(let i=0;i<4;i++)line9([[4+i*4,FM-4],[4+i*4,FM]],RED,2)}
 }else{
  if(TOP!=4)for(let y=top;y<FM;y++)for(let x=0;x<FN;x++){const i=y*FN+x;if(M[i]!=CLT||T_[i]<2)continue;const u=(x+((y>>2)&1)*3)%6,v=y%4;if((u==0&&v==0)||(u==1&&v==1)||(u==5&&v==1))T_[i]--}
  neck(0);const cl=[[-nk-3,top-13],[-nk*.4,top-6],[nk*.4,top-6],[nk+3,top-13],[nk+6,top-1],[nk*.4,top+7],[-nk*.4,top+7],[-nk-6,top-1]];blob(cl,CLT,TOP==4?3:5);
  tone([[nk*.2,top-20],[nk+3,top-14],[nk+6,top-1],[nk*.6,top+5],[nk*.2,top+7]],CLT,-1,-2);line9(bez([-nk-6,top],[0,top+14],[nk+6,top]),CLT,1);
  if(TOP!=4)for(let i=-6;i<7;i++)crease([[i*nk*.17,top-8],[i*nk*.185,top+7]],CLT,-1);else{shape([[q*.4-5,top-6],[q*.4+5,top-6],[q*.4+4,top+6],[q*.4-4,top+6]],SHR,5);tone([[q*.4+2,top-8],[q*.4+7,top-8],[q*.4+7,top+8],[q*.4+2,top+8]],SHR,-1);for(let i=0;i<4;i++){put(cx+1,top+16+i*8,CLT,1);put(cx,top+16+i*8,CLT,5)}}
  if(TOP==3)for(let i=-6;i<7;i++){const a=i/6,x=a*(nk+6),y=top+3+(1-a*a)*10;ell(x,y,2.4,2.4,SHR,i>2?4:5);put(cx+x-1,y-1,SHR,6);put(cx+x+1,y+1,SHR,2)}}
 grit(CLT,260,sd)}

/* ---------- from the front ---------- */
function front(f,mood,talk,blink,q){const[,HS,HC,HAT,FAC,GLS,,,JW,FAT,LIP]=f,t=traits(f),{sd,R,lady,old,fat,W,chin,jw,ey,nt,nl,gaunt}=t,hatOn=[1,2,4,5,6].includes(HAT);
 const top=21,my=nl+11+(R(7)*2|0),fx=q,nx=q*1.6;
 /* hair behind */
 if(HS==4){blob(both([[0,top-4],[W*.8,top+2],[W+7,46],[W+10,80],[W+8,108],[W*.5,114],[0,108]]),HAR,3);for(const s of[-1,1])for(let i=0;i<5;i++)crease(bez([s*(W+1+i*1.6),50+i*3],[s*(W+4+i*1.4),80],[s*(W-3+i*2.2),111]),HAR,i%2?1:-1);tone([[-40,84],[40,84],[40,118],[-40,118]],HAR,-1,0,-2)}
 const curls=L=>{for(const[x,y,r]of L)ell(x,y,r,r,HAR,3);for(const[x,y,r]of L){line9(bez([x-r*.7,y+r*.2],[x-r*.5,y-r*.9],[x+r*.5,y-r*.6],7),HAR,x<4?5:4);line9(bez([x-r*.1,y+r*.7],[x+r*.9,y+r*.6],[x+r*.7,y-r*.2],6),HAR,1);put(cx+x-1,y-1,HAR,x<4?6:5)}};
 if(HS==5){const L=[];for(let i=0;i<15;i++){const a=Math.PI*(.86+1.28*i/14),y=60+Math.sin(a)*42;if(hatOn&&y<46)continue;L.push([Math.cos(a)*(W+5),y,8+R(i+30)*3])}for(const s of[-1,1])for(let i=0;i<3;i++)L.push([s*(W+5-i),72+i*10,8.5-i]);curls(L)}
 if(HS==3&&!hatOn&&HAT!=3){blob([[-13,14],[-8,3],[4,1],[13,7],[14,17],[0,24]],HAR,4);tone([[3,0],[18,0],[18,26],[7,26]],HAR,-1,-2);for(let i=0;i<4;i++)crease(bez([-11+i*3,16],[-4+i*2,3+i*3],[11-i,13+i]),HAR,i%2?1:-1);line9(bez([-12,19],[0,24],[12,19]),RED,3,2)}
 clothes(f,t,q);
 /* ears */
 if(!(HS==4||HS==5&&lady||HAT==3))for(const s of[-1,1]){const e=5.5+R(8)*2.5,x=s*(W+1.5)-q*.4;blob([[x-s*4,ey-4],[x+s*(e-2),ey-7],[x+s*e,ey+1],[x+s*(e-3),ey+10],[x+s*0,ey+16],[x-s*4,ey+14]],SKN,s<0?4:3);crease(bez([x+s*0,ey-3],[x+s*(e-1),ey-3],[x+s*1,ey+9]),SKN,-2);crease([[x+s*1,ey+2],[x+s*1,ey+7]],SKN,-1);if(lady){ell(x+s*1,ey+18,1.7,1.9,R(9)>.5?GLD:SHR,5);put(cx+x+s*1,ey+18,R(9)>.5?GLD:SHR,3)}}
 /* the head */
 const hd=curve(both([[0,top],[W*.58,top+3],[W*.93,top+17],[W,ey-6],[W*.97,ey+12],[jw,ey+25],[jw*.76,chin-8],[jw*.36,chin],[0,chin+(lady?1:.4)]]),6);shape(hd,SKN,4);
 /* planes: the far side, the hollow of the cheek, the jaw, the forehead */
 tone([[W*.56,top],[W*.66,ey-14],[W*.58,ey-6],[W*.70,ey+4],[W*.62,ey+12],[W*.40,my+3],[W*.44,chin-8],[W*.22,chin+6],[W+9,chin+6],[W+9,top]],SKN,-1,-2);
 tone([[W*.86,top],[W*.88,ey-4],[W*.82,ey+14],[jw*.72,my+4],[jw*.5,chin+4],[W+9,chin+4],[W+9,top]],SKN,-1,-2);
 tone([[-W-4,ey+13],[-W*.74,ey+17],[-W*.60,my+1],[-jw*.52,chin+3],[-W-4,chin+3]],SKN,-1,2);
 if(gaunt)for(const s of[-1,1])tone([[s*W*.86,ey+14],[s*W*.46+q,ey+22],[s*W*.42+q,my+5],[s*W*.64,my+8]],SKN,-1,0,-1);
 tone(curve([[-W*.66,top+13],[-W*.2,top+9],[W*.24,top+14],[W*.12,top+22],[-W*.5,top+24]]),SKN,1,2,1);
 tone(curve([[-W*.80,ey+9],[-W*.42+q,ey+9],[-W*.36+q,ey+14],[-W*.7,ey+16]]),SKN,1,0,1);
 tone(curve([[W*.36+q,ey+10],[W*.60,ey+9],[W*.56,ey+13],[W*.38+q,ey+14]]),SKN,1);
 tone(oval9(q-1,chin-6,5+fat*3,3),SKN,1,1);crease(bez([-jw*.45,chin-1],[0,chin+1],[jw*.45,chin-1]),SKN,-1);
 if(fat>.4){line9(bez([-jw*.5,chin-1],[q,chin+8],[jw*.5,chin-1],16),SKN,2);tone(oval9(q,chin+2,jw*.5,5),SKN,0)}
 if(old||R(10)>.72){for(const y of[top+15,top+20,top+25])crease(bez([-13+q,y+1],[q,y-2],[13+q-(y&3),y+1],14),SKN,-1);for(const s of[-1,1]){crease([[s*(W*.80),ey-1],[s*(W*.93),ey-4]],SKN,-1);crease([[s*(W*.80),ey+2],[s*(W*.93),ey+3]],SKN,-1)}}
 if(HC==3)for(let i=0;i<14;i++)crease([[(hsh(sd+i)-.5)*W*1.4+q,ey+9+hsh(sd+i*3)*9]].concat([[(hsh(sd+i)-.5)*W*1.4+q,ey+9+hsh(sd+i*3)*9]]),SKN,-1);
 if(lady||R(11)>.6)for(const s of[-1,1]){MASK.fill(0);const cxk=s*W*.56+q,cy=ey+17;for(let y=-3;y<4;y++)for(let x=-6;x<7;x++)if((x/6.5)**2+(y/3.6)**2<1&&(x+y&1)){const j=(cy+y|0)*FN+(cx+cxk+x|0);if(M[j]==SKN&&T_[j]>2){M[j]=RED;T_[j]=f[0]==3?3:f[0]==2?4:5}}}
 /* stubble */
 if(!lady&&(FAC==2||FAC==0&&R(12)>.45))for(let y=ey+18;y<chin+2;y++)for(let x=-W|0;x<W;x++){const j=y*FN+(cx+x|0);if(M[j]!=SKN)continue;const e=Math.abs(x-q)/W,b=ey+22+(1-e)*(nl-ey-14);if(y>b&&(x+y&1)&&hsh(x*5.3+y*9.1)>.25)T_[j]=Math.max(1,T_[j]-1)}
 /* eyes */
 const ex=W*.43+(R(13)-.5)*2,ew=(lady?6.6:6)+R(14)*1.2,wide=blink<0?-blink:0,eh=(lady?2.6:1.8+R(15)*.8)+wide*2.2,droop=(R(16)-.4)*2,bags=old||R(17)>.5,iris=f[0]==3||f[0]==2?[DRK,2]:[[BLU,3],[HAR,2],[BLU,4],[GLA,3]][R(18)*4|0];
 for(const s of[-1,1]){const x=Math.round(s*ex+q),y=ey;tone(curve([[x-s*(ew-.5),y-7],[x+s*4,y-8],[x+s*(ew+2),y-3],[x+s*(ew+1),y+4],[x,y+5],[x-s*(ew+1),y+3]]),SKN,-1,0,1);tone([[x-s*(ew+3),y-7],[x-s*(ew-1),y-6],[x-s*(ew-1),y+1],[x-s*(ew+3),y+3]],SKN,-1);
  if(blink>=.9){line9(bez([x-ew,y],[x,y+4],[x+ew,y+(droop>0?1:0)]),SKN,0);line9(bez([x-ew+1,y-3],[x,y-4],[x+ew-1,y-2]),SKN,2)}
  else{for(let i=-Math.round(ew);i<=Math.round(ew);i++){const k=1-(i/(ew+.6))**2,sl=(i*s/ew)*droop*.5,a=Math.round(y-eh*k+sl-(mood<-.4?0:0)+(mood<-.4&&i*s<0?1:0)),b=Math.round(y+(eh*.75)*k+sl);for(let j=a;j<=b;j++)put(cx+x+i,j,EYE,j==a?2:i*1>ew*.4?3:4);
     put(cx+x+i,a-1,SKN,0);if(Math.abs(i)<ew*.7||lady)put(cx+x+i,a-2,SKN,Math.abs(i)<ew*.5||lady&&i*s>0?0:1);put(cx+x+i,b+1,SKN,Math.abs(i)<ew*.6?2:1)}
    const px=x+Math.round(q*.5),lo=y-Math.round(eh)+1;for(let i=-2;i<=2;i++)for(let j=-3;j<=2;j++){if(Math.abs(i)==2&&(j==-3||j==2))continue;const Y=y+j;if(Y<lo-1||Y>y+Math.round(eh*.75))continue;put(cx+px+i,Y,iris[0],j<-1?Math.max(0,iris[1]-1):iris[1])}
    for(let i=-1;i<=1;i++)for(let j=-1;j<=0;j++)put(cx+px+i,y+j,DRK,0);put(cx+px-1,y-1-(eh>2.6?1:0),EYE,6);
    if(lady){put(cx+x+s*(ew+1),y-3,SKN,0);put(cx+x+s*(ew+2),y-4,SKN,0)}
    crease(bez([x-ew*.8,y-eh-4],[x,y-eh-6],[x+ew*.8,y-eh-3]),SKN,-1)}
  if(bags){crease(bez([x-s*5,y+5],[x,y+8],[x+s*6,y+5]),SKN,-1);if(old)crease(bez([x-s*4,y+8],[x,y+10],[x+s*5,y+7]),SKN,-1)}
  /* brows do most of the acting */
  const by=y-11-wide*3-(mood>.3?1:0)-(R(19)*2|0),inn=mood<-.3?3.4:mood<0?1.4:mood>.5?-1:0,out=mood<-.3?-1:R(20)*2,th=lady?1:old?3:2+(R(21)*1.7|0),bm=HS==0&&HC!=0?DRK:HAR,bt=old?4:HC==1||HS==0&&HC!=0?1:2;
  line9([[x-s*(ew+0),by+inn+1],[x+s*1,by-1+(inn+out)*.2],[x+s*(ew+2),by+out+1]],bm,bt,th);if(th>1)line9([[x-s*(ew-1),by+inn+1],[x+s*1,by-1+(inn+out)*.2]],bm,Math.min(6,bt+1))}
 if(mood<-.3){crease([[nx*.7-2,ey-9],[nx*.7-2,ey-5]],SKN,-2);crease([[nx*.7+2,ey-9],[nx*.7+2,ey-6]],SKN,-1)}
 /* nose: five kinds */
 {const nw=[6,8,5.5,7,9][nt]-(lady?1.2:0)+fat*1.5,b=q+(nt==2?1:0),tip=nx;
  tone([[b+1,ey-7],[b+5,ey-1],[tip+nw*.7,nl-4],[tip+nw,nl+1],[tip+1,nl+1],[tip+2,nl-6],[b+2,ey]],SKN,-1,1);tone([[b-1.5,ey-5],[b+.6,ey-5],[tip+1,nl-3],[tip-1.5,nl-2]],SKN,1);if(nt==0||nt==3)tone(oval9(b,ey+5,2.6,3),SKN,1);
  tone([[b-5,ey-6],[b-2,ey-5],[b-3,ey+4],[b-6,ey+2]],SKN,-1);
  ell(tip,nl-2,nw*.56,nt==4?4.4:3.4,SKN,4);if(nt==4&&!lady)for(let i=-4;i<5;i++)for(let j=-3;j<3;j++)if((i+j&1)&&i*i+j*j<16){const k=(nl-2+j|0)*FN+(cx+tip+i|0);M[k]=RED;T_[k]=f[0]==3?4:5}
  for(const s of[-1,1]){ell(tip+s*nw*.78,nl-.5,2.5,2.6,SKN,s<0?4:3);line9(bez([tip+s*(nw+1.6),nl-3],[tip+s*(nw+3),nl+1],[tip+s*(nw*.7),nl+2],6),SKN,2);line9([[tip+s*nw*.66,nl+1],[tip+s*nw*.30,nl+1]],SKN,0)}
  line9([[tip-1,nl+2],[tip+1,nl+2]],SKN,2);put(cx+tip-2,nl-4,SKN,6);put(cx+tip-1,nl-4,SKN,6);put(cx+tip-2,nl-3,SKN,6);tone([[tip-nw,nl+2],[tip+nw+2,nl+2],[tip+5,my-3],[tip-3,my-3]],SKN,-1,0,1)}
 if(old||fat>.4||R(22)>.6)for(const s of[-1,1])crease(bez([nx+s*10,nl],[q+s*16,nl+6],[q+s*15,my+3]),SKN,s<0?-1:-2);
 /* mouth */
 const mw=(lady?7.5:8.5)+R(23)*2.5+fat,cu=mood>.2?-2:mood<-.3?2.4:(R(24)-.4)*1.6,lip=(k)=>lady?[RED,k]:[SKN,k];
 const mouth=()=>{if(talk>.15){const h=talk>.6?6:3;blob([[q-mw*.8,my-1],[q,my-2],[q+mw*.8,my-1],[q+mw*.5,my+h],[q-mw*.5,my+h]],DRK,0);line9([[q-mw*.5,my-1],[q+mw*.5,my-1]],SHR,4);if(h>4)line9([[q-3,my+h-1],[q+3,my+h-1]],RED,3);line9(bez([q-mw*.9,my-1],[q,my-5],[q+mw*.9,my-1]),...lip(lady?3:2));line9(bez([q-mw*.6,my+h],[q,my+h+2],[q+mw*.6,my+h]),...lip(lady?4:3),lady?2:1)}
  else{const L=bez([q-mw,my+cu],[q,my-cu*.7],[q+mw,my+cu],18);line9(L.slice(2,-2).map(p=>[p[0],p[1]-1]),...lip(lady?2:3));if(lady)line9(L.slice(5,-5).map(p=>[p[0],p[1]-2]),RED,2);line9(L,SKN,0);line9(L.slice(3,-3).map(p=>[p[0],p[1]+1]),...lip(lady?4:3));line9(L.slice(5,-5).map(p=>[p[0],p[1]+2]),...lip(lady?5:5));put(cx+q-mw-1,my+cu+(cu>0?1:0),SKN,2);put(cx+q+mw+1,my+cu+(cu>0?1:0),SKN,1);crease([[q-4,my+5],[q+4,my+5]],SKN,-1);crease([[q-3,my+6],[q+3,my+6]],SKN,-1)}};
 const hairs=(m,L,d=1)=>L.forEach((p,i)=>crease(p,m,i%2?-1:d));
 if(FAC==2){const bp=chin+13+R(25)*7;blob([[-W-.5,ey+6],[-W*.80,ey+18],[-W*.52+q,nl+2],[q,nl+5],[W*.52+q,nl+2],[W*.80,ey+18],[W+.5,ey+6],[W+.5,ey+24],[jw+1,chin-6],[jw*.55,bp],[0,bp+3],[-jw*.55,bp],[-jw-1,chin-6],[-W-.5,ey+24]],BRD,4);tone([[W*.25,ey],[W+9,ey],[W+9,bp+9],[W*.1,bp+9]],BRD,-1,-2);tone([[-W,chin-2],[W,chin-2],[W,bp+9],[-W,bp+9]],BRD,-1,0,-2);const L=[];for(let i=0;i<17;i++){const a=i/8-1,x=a*W*.92;L.push(bez([x,ey+18+(1-a*a)*16],[x*1.02,chin-8],[x*.62,bp-2+(i%3)]))}hairs(BRD,L);if(talk<=.15)shape(curve([[q-mw-1,my-1],[q,my-2],[q+mw+1,my-1],[q,my+5]]),SKN,3)}
 if(FAC==3){blob([[q-6,my+6],[q+6,my+6],[q+7,chin-1],[q+3,chin+8],[q-2,chin+9],[q-6,chin]],BRD,3);hairs(BRD,[-3,-1,1,3,5].map(x=>[[q+x,my+7],[q+x*.7,chin+7]]))}
 mouth();
 if(FAC==1||FAC==2||FAC==3){const z=FAC==1?1.25:FAC==3?.95:1.1,y=my-5,c=R(26)>.5?-3:3;for(const s of[-1,1]){blob([[q,y-2],[q+s*7*z,y-2.5],[q+s*14*z,y+2],[q+s*18*z,y+c],[q+s*15*z,y+5],[q+s*8*z,y+4],[q+s*1,y+3]],BRD,s<0?4:3);hairs(BRD,[0,1,2,3].map(i=>bez([q+s*(1+i*2),y-1+i*.6],[q+s*(6+i*2)*z,y-1+i],[q+s*(11+i*1.6)*z,y+3+i*.5])),s<0?1:1)}crease([[q,y-2],[q,y+2]],BRD,-2)}
 if(FAC==4){for(const s of[-1,1])line9([[q+s*1,my-5],[q+s*mw,my-3]],BRD,HC==0?3:1,2)}
 if(!lady&&FAC==0&&R(27)>.5)crease([[q,chin-7],[q,chin-3]],SKN,-1);if(lady&&R(28)>.7)put(cx+q+10,my-4,SKN,0);if(!lady&&R(29)>.86)line9([[-W*.55,ey+9],[-W*.42,ey+18]],SKN,5);
 /* hair in front */
 const st=L=>hairs(HAR,L),pt=q+(R(31)>.5?9:-9),hl=top+17+(R(32)*4|0);
 if(HS==0&&!hatOn)line9(bez([-14,top+5],[-8,top+2],[0,top+2]),SKN,6);
 if(HS==1){for(const s of[-1,1]){blob([[s*(W-1.5),ey-20],[s*(W+4),ey-17],[s*(W+6),ey-4],[s*(W+3),ey+7],[s*(W-2.5),ey+5],[s*(W-4),ey-8]],HAR,s<0?4:3);st([0,1,2].map(i=>bez([s*(W-1+i*2),ey-16+i],[s*(W+2+i),ey-6],[s*(W-1+i),ey+5])))}if(!hatOn){if(R(33)>.35)for(let i=0;i<5;i++)line9(bez([-W*.78+i*2,top+13-i*2],[i*2,top-7+i*2],[W*.66-i,top+10-i]),HAR,i%2?3:5);else line9(bez([-14,top+5],[-8,top+2],[0,top+2]),SKN,6)}}
 if(HS==2||HS==6&&!lady){const pomp=HS==6,h=pomp?11:4;blob([[-W-1.5,ey+3],[-W-3,ey-12],[-W-1,top+8],[-W*.62,top-h*.7],[0,top-h],[W*.62,top-h*.9],[W+1,top+7],[W+3,ey-12],[W+1.5,ey+3],[W-2,ey+2],[W-3,ey-10],[W*.76,hl+1],[pt+10,hl-2],[pt,hl-6],[pt-9,hl-1],[-W*.72,hl+3],[-W+3,ey-10],[-W+2,ey+2]],HAR,4);tone([[W*.34,0],[W+9,0],[W+9,ey+9],[W*.6,ey+9]],HAR,-1,-2);const L=[];for(let i=0;i<9;i++){L.push(bez([pt,hl-7-i*.8],[-W*.35-i*1.5,top+2-i*.6],[-W+1-i*.2,ey-20+i*3]));L.push(bez([pt+1,hl-7-i*.8],[W*.4+i*1.5,top+1-i*.6],[W-1+i*.2,ey-20+i*3]))}st(L);tone(curve([[-W*.7,top+7],[-W*.3,top+1],[-W*.1,top+3],[-W*.5,top+11]]),HAR,1,1,1);tone([[-W+2,hl+1],[pt,hl-5],[W*.8,hl],[W*.8,hl+4],[-W+2,hl+5]],SKN,-1,0,1)}
 if(HS==3||HS==4||HS==6&&lady){const lw=HS==4?chin-8:ey+3,h=HS==6?12:4,th=HS==4?7:3.5,p=HS==3?q:pt;blob([[-W-2,lw],[-W-4,ey-8],[-W-1.5,top+9],[-W*.6,top-h*.8],[0,top-h],[W*.6,top-h*.9],[W+1.5,top+9],[W+4,ey-8],[W+2,lw],[W-th,lw-2],[W-3,ey-6],[W*.70,hl+4],[p+4,hl-6],[p,hl-9],[p-4,hl-6],[-W*.70,hl+4],[-W+3,ey-6],[-W+th,lw-2]],HAR,4);tone([[W*.3,0],[W+9,0],[W+9,lw+9],[W*.62,lw+9]],HAR,-1,-2);const L=[];for(let i=0;i<9;i++)for(const s of[-1,1])L.push(bez([p+s*.6,hl-9-i*1.3],[s*W*.55,top+1+i*1.6],[s*(W+2-i*.55),ey-16+i*4+(HS==4?i*4:0)]));st(L);tone(curve([[-W*.75,top+12],[-W*.4,top+3],[-W*.15,top+3],[-W*.55,top+15]]),HAR,1,1,1);tone([[-W+2,hl+4],[p,hl-7],[W-2,hl+4],[W-2,hl+8],[p,hl-3],[-W+2,hl+8]],SKN,-1,0,1);if(HS==6)for(const s of[-1,1])line9(bez([s*8,top-6],[s*22,top-10],[s*17,top+4]),HAR,s<0?6:2)}
 if(HS==5&&!hatOn&&HAT!=3){const L=[];for(let i=0;i<8;i++)L.push([-W+5+i*(W*2-10)/7,top+9-Math.sin(i/7*3.14)*9+R(i+40)*3,7.5+R(i+50)*2]);curls(L)}
 /* hats */
 const HB=ey-19,shade=()=>tone([[-W-6,HB+3],[W+6,HB+3],[W+6,HB+9],[-W-6,HB+8]],SKN,-1,0,2);
 const hsd=(a=.3)=>{tone([[W*a,-9],[W+30,-9],[W+30,HB+9],[W*(a+.12),HB+9]],HTM,-1,-2);tone([[W*(a+.42),-9],[W+30,-9],[W+30,HB+9],[W*(a+.42),HB+9]],HTM,-1,-2)};
 if(HAT==1){shade();blob([[-W*.92,HB],[-W*.90,HB-20],[-W*.62,HB-37],[-W*.25,HB-37],[0,HB-32],[W*.25,HB-37],[W*.62,HB-37],[W*.90,HB-20],[W*.92,HB]],HTM,4);hsd();tone([[-3,HB-33],[3,HB-33],[1,HB-20]],HTM,-2,1);shape([[-W*.95,HB-8],[W*.95,HB-8],[W*.96,HB+1],[-W*.96,HB+1]],HTM,1);blob([[-W-16,HB+1],[-W*.6,HB-3],[0,HB-2],[W*.6,HB-3],[W+16,HB+1],[W+8,HB+6],[W*.5,HB+5],[0,HB+5],[-W*.5,HB+5],[-W-8,HB+6]],HTM,4);tone([[-W-18,HB+3],[W+18,HB+3],[W+18,HB+9],[-W-18,HB+9]],HTM,-2,0,-1);hsd(.5);tone(curve([[-W*.75,HB-15],[-W*.55,HB-31],[-W*.35,HB-32],[-W*.5,HB-14]]),HTM,1,1)}
 if(HAT==2){shade();blob([[-W-4,HB+1],[-W-7,HB-10],[-W*.7,HB-24],[0,HB-28],[W*.8,HB-24],[W+8,HB-10],[W+4,HB+1],[0,HB-2]],HTM,4);hsd();for(let y=0;y<HB+4;y++)for(let x=0;x<FN;x++){const j=y*FN+x;if(M[j]==HTM&&(x%8==0||y%8==0)&&(x+y&1))T_[j]=Math.max(1,T_[j]-1)}for(const k of[-.5,.5])crease(bez([0,HB-28],[k*W*1.1,HB-22],[k*W*1.4,HB-1]),HTM,-1);blob([[-W*.80+q,HB-1],[q,HB-5],[W*.80+q,HB-1],[W*.72+q,HB+5],[q,HB+4],[-W*.72+q,HB+5]],HTM,3);line9(bez([-W*.8+q,HB-2],[q,HB-7],[W*.8+q,HB-2]),HTM,1);line9(bez([-W*.6+q,HB],[q,HB-3],[W*.1+q,HB-1]),HTM,5);ell(0,HB-28,2.6,1.8,HTM,3)}
 if(HAT==3){const o=curve(both([[0,top-6],[W*.72,top-2],[W+5,ey-16],[W+5,ey+10],[jw+4,chin-10],[jw*.5,chin+3],[0,chin+7]]),6),i_=curve(both([[0,top+15],[W*.6,top+17],[W-3,ey-4],[W-5,ey+14],[jw*.62,chin-3],[0,chin+3]]),6);MASK.fill(0);scan(i_,(x,y)=>MASK[y*FN+x]=1);const K=MASK.slice();scan(o,(x,y)=>{const j=y*FN+x;if(!K[j])put(x,y,HTM,4)});tone([[W*.3,-9],[W+30,-9],[W+30,chin+20],[W*.5,chin+20]],HTM,-1,-2);tone([[-W-9,ey+12],[W+9,ey+12],[W+9,chin+20],[-W-9,chin+20]],HTM,-1,0,-2);for(let y=10;y<chin;y+=9)for(let x=2+(y/9%2|0)*5;x<FN;x+=10)for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]]){const j=(y+b)*FN+x+a;if(M[j]==HTM){M[j]=SHR;T_[j]=x>90?3:5}}for(let i=0;i<4;i++)crease(bez([-W*.5+i*4,top-1+i*2],[-W-2+i*2,ey-10],[-W*.8+i*2,chin-10]),HTM,i%2?1:-1);tone([[-W+3,top+18],[0,top+15],[W-3,top+18],[W-3,top+22],[-W+3,top+22]],SKN,-1);blob([[-2,chin+4],[-14,chin],[-15,chin+11],[-2,chin+9]],HTM,4);blob([[2,chin+4],[14,chin],[15,chin+11],[2,chin+9]],HTM,3);ell(0,chin+6,4,4,HTM,5);line9([[-11,chin+3],[-4,chin+6]],HTM,2);line9([[11,chin+3],[4,chin+6]],HTM,1)}
 if(HAT==4){shade();blob([[-W-9,HB-18],[-W*.8,HB-30],[0,HB-33],[W*.8,HB-30],[W+9,HB-18],[W*.95,HB-10],[-W*.95,HB-10]],HTM,4);shape([[-W-1,HB-13],[W+1,HB-13],[W+1,HB-1],[-W-1,HB-1]],HTM,2);hsd();line9([[-W-1,HB-13],[W+1,HB-13]],HTM,1);line9([[-W,HB-4],[W,HB-4]],GLD,4);line9([[W*.4,HB-4],[W,HB-4]],GLD,3);blob([[-W*.86+q,HB-2],[0,HB-3],[W*.86+q,HB-2],[W*.62+q,HB+6],[q,HB+8],[-W*.62+q,HB+6]],DRK,2);line9(bez([-W*.6+q,HB],[q-4,HB+3],[q+4,HB+3]),DRK,6);line9(bez([-W*.55+q,HB+1],[q-4,HB+4],[q,HB+4]),DRK,4);for(const[a,b,c]of[[0,-9,5],[0,-9,3]])ell(q*.6,HB-15,c,c,GLD,c>4?3:5);put(cx+q*.6-2,HB-17,GLD,6);tone(curve([[-W*.8,HB-20],[-W*.5,HB-28],[-W*.1,HB-29],[-W*.5,HB-19]]),HTM,1,1)}
 if(HAT==5){shade();blob([[-W-3,HB+1],[-W-3,HB-14],[-W*.6,HB-31],[0,HB-35],[W*.6,HB-31],[W+3,HB-14],[W+3,HB+1]],HTM,4);hsd();for(let i=-5;i<6;i++)crease(bez([i*2,HB-34],[i*W*.19,HB-24],[i*W*.2,HB-4]),HTM,-1);blob([[-W-5,HB-7],[0,HB-10],[W+5,HB-7],[W+5,HB+4],[0,HB+2],[-W-5,HB+4]],HTM,5);tone([[W*.2,HB-14],[W+9,HB-14],[W+9,HB+9],[W*.2,HB+9]],HTM,-1,-2);tone([[W*.7,HB-14],[W+9,HB-14],[W+9,HB+9],[W*.7,HB+9]],HTM,-1,-2);for(let i=-9;i<10;i++)crease([[i*W*.12,HB-9],[i*W*.12,HB+3]],HTM,-1);line9(bez([-W-5,HB-8],[0,HB-11],[W+5,HB-8]),HTM,1);if(R(35)>.4){ell(0,HB-37,6,5.5,HTM,4);tone([[1,0],[9,0],[9,30],[3,30]],HTM,-1,-2);grit(HTM,300,sd,1)}}
 if(HAT==6){shade();const h=Math.min(HB,34);shape([[-W*.80,HB],[-W*.86,HB-h],[W*.86,HB-h],[W*.80,HB]],HTM,3);blob([[-W*.87,HB-h+1],[0,HB-h-2],[W*.87,HB-h+1],[0,HB-h+4]],HTM,5);hsd();tone([[-W*.6,HB-h+3],[-W*.44,HB-h+3],[-W*.42,HB],[-W*.55,HB]],HTM,2,1);shape([[-W*.81,HB-9],[W*.81,HB-9],[W*.80,HB],[-W*.80,HB]],RED,3);tone([[W*.3,HB-10],[W,HB-10],[W,HB+1],[W*.3,HB+1]],RED,-1,-2);blob([[-W-11,HB-3],[-W*.6,HB-1],[W*.6,HB-1],[W+11,HB-3],[W+3,HB+4],[0,HB+5],[-W-3,HB+4]],HTM,4);tone([[-W-13,HB+2],[W+13,HB+2],[W+13,HB+9],[-W-13,HB+9]],HTM,-2,0,-1)}
 /* glasses */
 if(GLS==1){const m=R(36)>.5?DRK:GLD,k=m==DRK?1:3,r=8.4;for(const s of[-1,1]){const x=Math.round(s*ex+q),y=ey;for(let a=0;a<64;a++){const u=a/64*6.283;put(cx+x+Math.round(Math.cos(u)*r),y+Math.round(Math.sin(u)*(r-1)),m,Math.sin(u)<-.4&&s<0?k+1:k)}line9([[x-5,y-3],[x-3,y-5]],EYE,5);line9([[x+s*9,y-2],[s*(W+1),y-3]],m,k)}line9(bez([-ex+q+9,ey-1],[q,ey-4],[ex+q-9,ey-1]),m,k)}
 if(GLS==2){for(const s of[-1,1]){const x=Math.round(s*ex+q),y=ey,g=lady?[[x-s*9,y-4],[x+s*6,y-7],[x+s*13,y-9],[x+s*9,y+3],[x,y+6],[x-s*7,y+3]]:[[x-s*9,y-6],[x+s*9,y-6],[x+s*9,y+1],[x+s*4,y+7],[x-s*4,y+7],[x-s*9,y+1]];shape(g,GLA,1);line9([...g,g[0]],DRK,0);line9([[x-4,y+3],[x+2,y-4]],GLA,4);line9([[x-3,y+3],[x+3,y-4]],GLA,3);line9([[x+s*9,y-4],[s*(W+1),y-4]],DRK,1,2)}line9([[-ex+q+8,ey-4],[ex+q-8,ey-4]],DRK,1,2);if(blink<-.3)for(const s of[-1,1])line9([[s*ex+q-5,ey-14],[s*ex+q+5,ey-14]],HAR,2)}
 }

/* ---------- from the side, for walking in and out ----------
   F is the plane of the forehead, b the back of the skull, so a head is nearly as deep as it is tall. Everything that is a height
   (crown, eyes, nose, mouth, chin, collar, brim) comes from the same sums as front(), so nothing jumps when they turn. */
function profile(f,mood){const[,HS,HC,HAT,FAC,GLS,TOP,CLO,JW,FAT]=f,t=traits(f),{sd,R,lady,old,fat,W,chin,ey,nt,nl,S,nk,gaunt}=t,hatOn=[1,2,4,5,6].includes(HAT),top=21,my=nl+11+(R(7)*2|0);
 const F=-36-(W-32)*.35,b=36+(W-32)*.45,HB=ey-19,hl=top+17+(R(32)*4|0),earOn=!(HS==4||HS==5&&lady||HAT==3);
 const strands=(m,L)=>L.forEach((p,i)=>crease(p,m,i%2?-1:1));
 const curls=L=>{for(const[x,y,r]of L)ell(x,y,r,r,HAR,3);for(const[x,y,r]of L){line9(bez([x-r*.7,y+r*.2],[x-r*.5,y-r*.9],[x+r*.5,y-r*.6],7),HAR,x<4?5:4);line9(bez([x-r*.1,y+r*.7],[x+r*.9,y+r*.6],[x+r*.7,y-r*.2],6),HAR,1);if(hsh(x*7+y)>.5)put(cx+x-1,y-1,HAR,x<4?6:5)}};
 const w=nk*1.9+(lady?2:3),nf=6-w*.42,nb=6+w*.62;
 /* a bun sits on the crown, where the front has it */
 if(HS==3&&!hatOn&&HAT!=3){blob([[4,17],[5,6],[14,1],[25,4],[29,14],[24,24],[12,26]],HAR,4);tone([[18,0],[34,0],[34,30],[21,30]],HAR,-1,-2);strands(HAR,[0,1,2,3].map(i=>bez([7+i*3,20],[7+i*4,4+i*2],[25-i,10+i*3])));}
 sideBody(f,t,{nf,nb,w,F});
 /* ---------- the head ---------- */
 const len=[8,9.5,10,7.5,9][nt]-(lady?1.6:0)+(R(41)-.5)*1.6,jut=lady?0:(JW-.56)*16,hook=nt==1?1.6:nt==2?2.2:nt==0?.6:.1,up=lady||nt==3?1.5:0,brow=lady?.4:1.6,bag=fat*8,gx=2+(JW-.56)*14;
 const H=[[2,top-.3],[F+18,top+2],[F+8,top+9],[F+2.4,top+19],[F+.6,ey-15],[F-brow,ey-9],[F+1,ey-5],[F+2.6,ey-2],[F+1-hook*.4,ey+2],[F-len*(lady?.42:.46)-hook,ey+(nl-ey)*.40],[F-len*.80-hook*.5,ey+(nl-ey)*.61],[F-len-.3,nl-3.6-up*.6],[F-len+.3,nl-1-up*.6],[F-len*.5,nl+1.4],[F+.4,nl+2.6],[F-.6,my-5],[F-2.6-(lady?.6:0),my-2],[F-1.6,my],[F-1.8-(lady?.5:0),my+2.6],[F+1.8,my+5.6],[F+.8-jut*.4,chin-6],[F+2-jut*.4,chin-2],[F+7,chin+.6],[F+14,chin+bag*.55],[F+23,chin+bag*.7-1],[gx-10,chin-4+bag*.5],[gx,my+6+fat*3],[gx+5,ey+20],[b-18,ey+22],[b-8,ey+13],[b-1,ey+1],[b,ey-14],[b-4,top+18],[b-15,top+5]];
 const neck=[],HD=curve(H,5);for(let i=0;i<M.length;i++)if(M[i]==SKN)neck.push(i,T_[i]);const under=new Uint8Array(M.length);scan(HD,(x,y)=>{under[y*FN+x]=1});shape(HD,SKN,4);
 /* planes: the side of the head turns away behind the cheekbone, the hollow under it, and the jaw */
 tone([...bez([10,top-3],[F+27,top+3],[F+22,ey-20],8),[F+25,ey-10],[F+31,ey+2],[F+30,ey+9],[F+22,ey+18],[F+16,my+1],[F+18,chin-9],[F+13,chin+12],[b+9,chin+12],[b+9,top-2]],SKN,-1,-2);
 tone([...bez([b-9,top+4],[17,top+18],[18,ey-6],8),[13,ey+12],[gx+3,ey+19],[gx-3,my+3],[gx-11,chin-7+bag*.5],[F+22,chin-2+bag*.6],[F+17,chin+14],[b+9,chin+14],[b+9,top-2]],SKN,-1,-2);
 if(gaunt){const m=(x,y)=>{const j=y*FN+x;if(M[j]==SKN&&T_[j]>1)T_[j]--};scan(curve([[F+37,ey+13],[F+33,ey+22],[F+25,my+2],[F+17,my+5],[F+17,my-3],[F+24,ey+17]]),(x,y)=>{if(x+y&1)m(x,y)});scan([[F+34,ey+15],[F+29,ey+20],[F+22,my],[F+18,my+2],[F+19,my-3],[F+26,ey+17]],(x,y)=>{if(!(x+y&1))m(x,y)})};
 tone(curve([[F+5,top+18],[F+10,top+11],[F+17,top+10],[F+15,top+19],[F+7,top+25]]),SKN,1,1,1);
 tone(curve([[F+12,ey+10],[F+20,ey+7],[F+28,ey+7],[F+25,ey+12],[F+15,ey+14]]),SKN,1,0,1);
 tone(oval9(F+6,chin-5,4+fat*2,3),SKN,1,1);
 tone([[F-hook-len*.2,ey+4],[F+2-len*.2,ey+4],[F-len*.62,nl-4],[F-len-1,nl-4]],SKN,1);
 if(old||R(10)>.72){for(const y of[top+15,top+20,top+25])crease(bez([F+4,y+1],[F+9,y-1],[F+19-(y&3),y],10),SKN,-1);crease([[F+20,ey-1],[F+25,ey-4]],SKN,-1);crease([[F+20,ey+2],[F+25,ey+3]],SKN,-1)}
 if(HC==3)for(let i=0;i<9;i++){const x=F+3+hsh(sd+i)*24,y=ey+9+hsh(sd+i*3)*9;crease([[x,y],[x,y]],SKN,-1)}
 if(lady||R(11)>.6)for(let y=-3;y<4;y++)for(let x=-6;x<7;x++)if((x/6.5)**2+(y/3.6)**2<1&&(x+y&1)){const j=(ey+17+y|0)*FN+(cx+F+21+x|0);if(M[j]==SKN&&T_[j]>2){M[j]=RED;T_[j]=f[0]==3?3:f[0]==2?4:5}}
 if(!lady&&(FAC==2||FAC==0&&R(12)>.45))for(let y=ey+18;y<chin+2;y++)for(let x=F-4|0;x<gx+4;x++){const j=y*FN+(cx+x|0);if(M[j]!=SKN)continue;const e=(x-F)/(gx-F);if(y>nl+3+(e>.3?-(e-.3)*(nl-ey-12):0)&&(x+y&1)&&hsh(x*5.3+y*9.1)>.25)T_[j]=Math.max(1,T_[j]-1)}
 tone([[14,ey+15],[b+4,ey-2],[b+4,ey+27],[7,ey+27]],SKN,-1,0,-2);
 for(let i=0;i<neck.length;i+=2)if(!under[neck[i]]){M[neck[i]]=SKN;T_[neck[i]]=neck[i+1]}/* the head's shading stops at the jaw */
 /* the eye is a wedge, open at the front and set back behind the bridge of the nose */
 const ex=Math.round(F+7),iris=f[0]==3||f[0]==2?[DRK,2]:[[BLU,3],[HAR,2],[BLU,4],[GLA,3]][R(18)*4|0],eh=lady?3:2.4+R(15)*.6;
 tone(curve([[F+4,ey-7],[F+12,ey-8],[F+18,ey-4],[F+17,ey+4],[F+9,ey+6],[F+4,ey+3]]),SKN,-1,0,1);tone([[F+2,ey-7],[F+6,ey-6],[F+6,ey+1],[F+3,ey+2]],SKN,-1);
 for(let i=0;i<9;i++){const k=1-(Math.max(0,i-1)/8.6)**1.5,a=Math.round(ey-eh*k),d=Math.round(ey+eh*.8*k);for(let j=a;j<=d;j++)put(cx+ex+i,j,EYE,j==a?2:i>5?3:4);put(cx+ex+i,a-1,SKN,0);if(i>0&&i<7)put(cx+ex+i,a-2,SKN,i<5||lady?0:1);put(cx+ex+i,d+1,SKN,i<6?2:1)}
 for(let j=-2;j<=1;j++)for(let i=0;i<3;i++)put(cx+ex+i,ey+j,iris[0],j<-1?Math.max(0,iris[1]-1):iris[1]);for(let j=-1;j<=0;j++)for(let i=0;i<2;i++)put(cx+ex+i,ey+j,DRK,0);put(cx+ex+2,ey-1,EYE,6);
 if(lady){put(cx+ex-1,ey-4,SKN,0);put(cx+ex+9,ey-2,SKN,0);put(cx+ex+10,ey-3,SKN,0)}
 crease(bez([F+7,ey-7],[F+12,ey-9],[F+17,ey-5]),SKN,-1);
 if(old||R(17)>.5){crease(bez([ex+1,ey+5],[ex+5,ey+7],[ex+10,ey+3]),SKN,-1);if(old)crease(bez([ex+2,ey+8],[ex+6,ey+9],[ex+10,ey+6]),SKN,-1)}
 {const inn=mood<-.3?3.4:mood<0?1.4:mood>.5?-1:0,out=mood<-.3?-1:R(20)*2,th=lady?1:old?3:2+(R(21)*1.7|0),bm=HS==0&&HC!=0?DRK:HAR,bt=old?4:HC==1||HS==0&&HC!=0?1:2,by=ey-11-(mood>.3?1:0)-(R(19)*2|0);
  line9([[F+2,by+inn+1],[F+10,by-1+(inn+out)*.2],[F+19,by+out+1]],bm,bt,th);if(th>1)line9([[F+3,by+inn+1],[F+10,by-1+(inn+out)*.2]],bm,Math.min(6,bt+1))}
 /* the wing of the nose, the fold beside it, and the mouth */
 if(nt==4&&!lady)for(let i=-5;i<4;i++)for(let j=-3;j<3;j++)if((i+j&1)&&i*i+j*j<17){const k=(nl-3+j|0)*FN+(cx+F-len+5+i|0);if(M[k]==SKN){M[k]=RED;T_[k]=f[0]==3?4:5}}
 {const nx=F-len*.28;tone(oval9(nx,nl-2,3.4,3.2),SKN,-1);tone(oval9(nx-1,nl-3,2,1.6),SKN,1);line9(bez([nx+2,nl-6],[nx+5.5,nl-2],[nx+2,nl+1],6),SKN,2);line9([[nx-2,nl],[nx,nl]],SKN,0);put(cx+F-len+3,nl-4-up,SKN,6);put(cx+F-len+4,nl-5-up,SKN,6)}
 if(old||fat>.4||R(22)>.6)crease(bez([F+5,nl],[F+13,nl+5],[F+12,my+4]),SKN,-1);
 const cu=mood>.2?-1.6:mood<-.3?2:(R(24)-.4)*1.4,mw=9+R(23)*2;
 const mouth=()=>{const L=bez([F,my],[F+4,my-.4],[F+mw,my+cu]);if(lady){line9([[F-2,my-2],[F+2,my-2]],RED,2);line9([[F-2.4,my-1],[F+mw-3,my-1+cu*.4]],RED,3);line9([[F-1.4,my+1],[F+mw-4,my+1+cu*.4]],RED,4);line9([[F-1.4,my+2],[F+4,my+2]],RED,5)}else{line9([[F-2,my+1],[F+6,my+1]],SKN,3);line9([[F-2,my+2],[F+4,my+2]],SKN,5)}line9(L,SKN,0);put(cx+F+mw+1,my+cu,SKN,2);crease([[F+2,my+5],[F+7,my+5]],SKN,-1)};
 if(lady&&R(28)>.7)put(cx+F+12,my-4,SKN,0);if(!lady&&R(29)>.86)line9([[F+15,ey+9],[F+20,ey+18]],SKN,5);
 /* ---------- beards, which follow the jaw ---------- */
 if(FAC==2){const bp=chin+13+R(25)*7;blob([[-2,ey+1],[-5,ey+12],[F+22,nl+1],[F+13,nl+4],[F+2,nl+3],[F-4,my-3],[F-5,my+4],[F-6,chin-3],[F-4,chin+7],[F+4,bp+1],[F+13,bp+2],[F+24,chin+8],[gx-4,my+13],[gx+4,ey+22],[4,ey+12],[4,ey+1]],BRD,4);tone([[F+24,ey],[40,ey],[40,bp+9],[F+15,bp+9]],BRD,-1,-2);tone([[F-9,chin+1],[40,chin-6],[40,bp+9],[F-9,bp+9]],BRD,-1,0,-2);strands(BRD,[0,1,2,3,4,5,6,7,8,9,10].map(i=>bez([1-i*3.4,ey+8+i*2.4+(i>6?(i-6)*1.5:0)],[-2-i*3.3,chin-9+i*.8],[F+20-i*2.1,chin+7+Math.min(i,6)*(bp-chin-7)/6])))}
 if(FAC==3){blob([[F-1,my+6],[F+8,my+6],[F+12,chin-1],[F+8,chin+7],[F+1,chin+9],[F-4,chin+2],[F-2,chin-4]],BRD,3);strands(BRD,[0,1,2,3].map(i=>[[F+1+i*2.4,my+7],[F+i*2,chin+6]]))}
 mouth();
 if(FAC==1||FAC==2||FAC==3){const z=FAC==1?1.25:FAC==3?.95:1.1,y=my-5,c=R(26)>.5?-3:3;blob([[F-3.5,y-1],[F+3,y-2],[F+9*z,y],[F+15*z,y+c],[F+13*z,y+5],[F+6*z,y+4.4],[F-4,y+4]],BRD,4);strands(BRD,[0,1,2].map(i=>bez([F-2+i*2,y+i*.7],[F+4+i*2,y+i],[F+(9+i*1.6)*z,y+3+i*.4])))}
 if(FAC==4)line9([[F-1,my-4],[F+9,my-3]],BRD,HC==0?3:1,2);
 /* ---------- hair ---------- */
 const shine=()=>tone(curve([[F+12,top+7],[F+22,top],[F+33,top+1],[F+22,top+10]]),HAR,1,1,1),back=(x=8)=>{tone([[x,-9],[x+8,ey-10],[x+4,ey+50],[70,ey+50],[70,-9]],HAR,-1,-2)};
 const over=[[12,ey+13],[17,ey+2],[15,ey-7],[8,ey-10],[2.5,ey-7],[1.5,ey+3],[-3.5,ey+4]];/* round the ear, and the sideburn */
 if(HS==0&&!hatOn)line9(bez([F+12,top+6],[F+20,top+2],[F+30,top+2]),SKN,6);
 if(HS==1){blob([...over,[-4,ey-8],[-1,ey-15],[7,ey-19],[18,ey-18],[b-6,ey-16],[b+1,ey-11],[b+1.4,ey-1],[b-4,ey+10],[b-12,ey+18],[17,ey+21],[13,ey+17]],HAR,4);back(17);
  strands(HAR,[0,1,2,3,4,5,6,7].map(i=>bez([2+i*4,ey-15-(i>1&&i<5?1:0)],[16+i*2.8,ey-13+i],[13+i*2.2,ey+16-i*1.4])));strands(HAR,[bez([-1,ey-12],[0,ey-6],[-1,ey+2])]);
  /* it thins out where it meets the scalp */
  for(let x=1;x<b;x++)for(let y=ey-21|0;y<ey-6;y++){const j=y*FN+(cx+x|0);if(M[j]==HAR){for(let k=0;k<3;k++){const n=j+k*FN;if(M[n]==HAR&&(k==0?x&1:hsh(x*3.7+k*5+sd)>.62)){M[n]=SKN;T_[n]=x>17?2:3}}break}}
  if(!hatOn){if(R(33)>.35)for(let i=0;i<5;i++)for(const[x,y]of bez([F+10+i*1.2,top+8+i*1.7],[4-i*1.5,top-10+i*6],[b-1-i*4,ey-14],90)){const j=(y|0)*FN+(cx+x|0);if(M[j]==SKN){M[j]=HAR;T_[j]=(i%2?3:5)-(x>16?1:0)}}else line9(bez([F+12,top+6],[F+20,top+2],[F+30,top+2]),SKN,6)}}
 if(HS==2||HS==6&&!lady){const h=HS==6?11:4;blob([...over,[-5,ey-9],[-8,ey-18],[-15,hl-3],[F+13,hl-4],[F+6,hl-1],[F+2,top+9-h*.4],[F+7,top+1-h*.8],[F+22,top-h],[2,top-h*.9],[22,top+1-h*.3],[b,top+15],[b+3,ey-14],[b+1,ey+1],[b-5,ey+11],[b-12,ey+19],[16,ey+22],[13,ey+17]],HAR,4);back();const L=[];for(let i=0;i<11;i++)L.push(bez([F+6+i*1.8,hl-4-i*1.5],[-4+i*3.2,top+1-h*.5+i*3.4],[b+1-i*2.2,ey-19+i*3.7]));strands(HAR,L);strands(HAR,[bez([-3,ey-14],[0,ey-6],[-1,ey+2])]);shine();tone([[b-20,ey+15],[b+2,ey+12],[b,ey+26],[b-20,ey+26]],HAR,-1,0,-2);tone([[F+5,hl-1],[F+13,hl-4],[-15,hl-3],[-15,hl],[F+13,hl-1],[F+5,hl+2]],SKN,-1,0,1)}
 if(HS==3||HS==6&&lady){const h=HS==6?12:4;blob([...over.slice(0,5),[0,ey-1],[-4,ey+3],[-6,ey-8],[-12,ey-19],[F+13,hl-1],[F+6,hl-3],[F+3,top+7-h*.4],[F+9,top-h*.7],[F+24,top-h],[8,top-h],[25,top-h*.5],[b+1+(HS==6?3:0),top+14],[b+4,ey-14],[b+2+(HS==6?2:0),ey+4],[b-6,ey+13],[b-13,ey+19],[15,ey+20]],HAR,4);back();
  const L=[],kx=HS==3?16:b-4,ky=HS==3?top+1:ey-4;for(let i=0;i<8;i++)L.push(bez([F+7+i*3.8,hl-5+i*2.8],[F+20+i*4,top-h*.4+i*3.2],[kx-6+i*1.5,ky+i*1.2]));if(HS==3)for(let i=0;i<7;i++)L.push(bez([14+i*3,ey+16-i],[b-14+i*2.4,ey-6-i],[kx+i*1.6,ky+4]));strands(HAR,L);shine();
  if(HS==6){blob([[b-12,top+18],[b+1,top+17],[b+6,ey-12],[b+5,ey+6],[b-4,ey+15],[b-13,ey+10],[b-9,ey-8]],HAR,3);line9(bez([b-12,top+18],[b-6,ey-8],[b-13,ey+10]),HAR,1);line9(bez([b-9,top+20],[b-1,ey-9],[b-8,ey+10]),HAR,5);line9(bez([b-3,top+21],[b+4,ey-8],[b-2,ey+11]),HAR,1)}
  tone([[F+5,hl-3],[F+13,hl-1],[-12,ey-19],[-12,ey-15],[F+13,hl+3],[F+5,hl]],SKN,-1,0,1)}
 if(HS==4){const lw=108;blob([[-13,chin-9],[-11,ey+16],[-9,ey+2],[-10,ey-9],[-14,ey-19],[F+14,hl],[F+6,hl-3],[F+3,top+8],[F+10,top-2],[F+25,top-4],[6,top-4.4],[25,top+2],[b+2,top+16],[b+5,ey-12],[b+6,ey+10],[b+3.5,lw-13],[b-2,lw-3],[b-13,lw+1],[8,lw+2],[-8,lw]],HAR,4);back(12);const L=[];for(let i=0;i<12;i++)L.push(bez([F+7+i*3,hl-5-i*1.2],[-8+i*4.6,top-2+i*3.4],[-9+i*4.0,lw-2-(i%3)*2-Math.max(0,i-8)*2.4]));strands(HAR,L);shine();tone([[-20,lw-9],[60,lw-9],[60,lw+9],[-20,lw+9]],HAR,-1,0,-2);line9(bez([-12,chin-9],[-9,ey+10],[-10,ey-8]),HAR,2);tone([[F+5,hl-3],[F+14,hl],[-14,ey-19],[-8,ey+4],[-11,chin-9],[-16,chin-8],[-13,ey+4],[-17,ey-16],[F+13,hl+4],[F+5,hl+1]],SKN,-1,0,1)}
 if(HS==5&&HAT!=3){const L=[],y0=hatOn?HB+4:top+4,yb=lady?92:84,x0=lady?-4:16;blob([[F+10,top+12],[F+16,top],[0,top-7],[24,top],[b+4,top+18],[b+6,ey],[b+2,yb],[x0+10,yb+3],[x0,yb-8],[x0-(lady?0:1),ey],[-8,ey-14],[F+18,hl-4]],HAR,2);
  for(let y=y0,r=0;y<=yb+1;y+=10.5,r++)for(let x=b+(y>ey+10?0:3)-(r%2)*5;x>-60;x-=12){const v=(y-top)/(ey-top),edge=y<hl-8?F+13:y<ey-14?-13+(hl-y)*.5:x0;if(x<edge)break;const dy=(y-58)/52,dx=(x-4)/(b+3);if(dx*dx+dy*dy>1.12)continue;L.push([x+(hsh(sd+x+y)-.5)*7,y+(hsh(sd+x*3+y)-.5)*7,7.6+R(x+y|0)*3.4])}curls(L);
  if(!hatOn){const T=[];for(let i=0;i<8;i++)T.push([b-7-i*(b-F-16)/7,top+11-Math.sin(i/7*3.14)*13+R(i+40)*3,7.5+R(i+50)*2]);T.push([F+10,hl-6,6.5]);curls(T)}back(14)}
 /* the ear, just behind the middle, with the hair cut round it */
 if(earOn){const e=R(8)*2;blob([[3,ey-3],[6,ey-8],[12,ey-9],[16+e*.5,ey-4],[14.5,ey+4],[10.5,ey+9],[8,ey+15],[4.5,ey+14],[4,ey+6]],SKN,4);tone([[11,ey-8],[15+e*.4,ey-4],[14,ey+4],[10,ey+9],[9,ey+9],[11,ey+2]],SKN,-1);line9(bez([6,ey-5],[13,ey-9],[12,ey+2]),SKN,2);line9(bez([12,ey+2],[10,ey+6],[7,ey+8],5),SKN,2);line9([[6,ey+1],[8,ey+2],[8,ey+5]],SKN,1);put(cx+7,ey+3,SKN,1);crease([[3,ey-3],[4,ey+6],[4,ey+13]],SKN,-1);if(lady){const m=R(9)>.5?GLD:SHR;ell(6,ey+18,1.7,1.9,m,5);put(cx+6,ey+18,m,3)}}
 if(HAT==3)for(let y=0;y<top+14;y++)for(let x=0;x<cx+F+(y<top+4?30:12);x++){const j=y*FN+x;if(M[j]==HAR){M[j]=under[j]?SKN:0;T_[j]=4}}
 sideHat(HAT,{F,b,HB,top,ey,chin,W,R,sd,HS});
 /* glasses: the lens nearly edge-on, and an arm that goes over the ear */
 if(GLS==1){const m=R(36)>.5?DRK:GLD,k=m==DRK?1:3,x=Math.round(F+6);for(let a=0;a<64;a++){const u=a/64*6.283;put(cx+x+Math.round(Math.cos(u)*5.2),ey+Math.round(Math.sin(u)*7.4),m,Math.sin(u)<-.4?k+1:k)}line9([[x-2,ey-3],[x-1,ey-5]],EYE,5);line9([[x+6,ey-3],[earOn?6:x+17,ey-5]],m,k);if(earOn)line9([[6,ey-5],[8,ey-3]],m,k);line9([[x-8,ey-1],[x-6,ey-2]],m,k)}
 if(GLS==2){const x=Math.round(F+6),g=lady?[[x-6,ey-5],[x+4,ey-7],[x+12,ey-9],[x+9,ey+2],[x+1,ey+6],[x-4,ey+3]]:[[x-6,ey-6],[x+9,ey-6],[x+9,ey+1],[x+4,ey+7],[x-2,ey+7],[x-6,ey+1]];shape(g,GLA,1);line9([...g,g[0]],DRK,0);line9([[x-2,ey+3],[x+3,ey-4]],GLA,4);line9([[x-1,ey+3],[x+4,ey-4]],GLA,3);line9([[x+7,ey-5],[earOn?6:x+17,ey-5]],DRK,1,2);line9([[x-8,ey-4],[x-6,ey-4]],DRK,1,2)}
}
/* neck, collar, chest, back and the near arm, from the side */
function sideBody(f,t,{nf,nb,w,F}){const[,,,,,,TOP,CLO]=f,{S,lady,R,sd,fat,old,chin,ey}=t,tp=lady?133:130,D=S*.60,ax=6;
 const chest=[[nf+4,tp-6],[nf-5,tp+2],[-D*.78-fat*3,tp+12],[-D*.94-fat*5,tp+23],[-D-(lady?4:.5)-fat*7,tp+36],[-D-(lady?3:2)-fat*8,FM+9],[D+8,FM+9],[D+8,tp+38],[D+6,tp+22],[D*.98,tp+9],[nb+5,tp],[nb+1,tp-7],[nb-1,tp-12]];
 shape(curve(chest,6).filter(p=>p[1]<FM+9),CLT,4);shape([[-D-2-fat*7,171],[D+7,171],[D+7,FM+4],[-D-2-fat*7,FM+4]],CLT,4);
 /* light on the chest, the back in shadow */
 if(TOP==0||TOP==1||TOP==5)tone([[-D*.55,tp+4],[-D*.30,tp+22],[-D*.42,FM+9],[ax-14,FM+9],[ax-13,tp+28],[ax-6,tp+12],[nf+10,tp]],CLT,-1,-2);
 tone([[D*.62,tp-12],[D*.70,tp+20],[D*.62,FM+9],[D+22,FM+9],[D+22,tp-12]],CLT,-1,-2);tone([[D*.92,tp],[D+1,tp+30],[D-1,FM+9],[D+22,FM+9],[D+22,tp]],CLT,-1,-2);
 /* the near arm hangs over it: a lit shoulder, a fold at the armhole, a shadow behind */
 const armF=bez([ax-5,tp+13],[ax-12,tp+22],[ax-10,tp+34],8).concat([[ax-6,FM+4]]),armB=bez([ax+16,tp+15],[ax+21,tp+24],[ax+23,tp+35],8).concat([[ax+28,FM+4]]);
 /* the arm swings back a little: chest behind its front edge in shade, light on the point of the shoulder */
 tone([...armF,[ax-11,FM+4],[ax-15,tp+36],[ax-13,tp+25]],CLT,-1,-2);
 tone(curve([[ax-7,tp+20],[ax-3,tp+13],[ax+6,tp+11],[ax+3,tp+16],[ax-2,tp+21],[ax-6,tp+31]]),CLT,1,1,2);
 tone([[ax+12,tp+15],[ax+16,tp+30],[ax+20,FM+4],[ax+28,FM+4],[ax+22,tp+32],[ax+19,tp+18]],CLT,-1,-2);
 crease(armF.slice(1),CLT,-1);crease(armF.slice(4),CLT,-1);crease(armB.slice(4),CLT,-1);crease(armB.slice(7),CLT,-1);
 crease(bez([ax-10,tp+37],[ax-3,tp+40],[ax+4,tp+37]),CLT,-1);crease(bez([ax+21,tp+36],[ax+15,tp+41],[ax+8,tp+42]),CLT,-1);crease(bez([-D*.7,tp+38],[-D*.4,tp+36],[ax-13,tp+30]),CLT,-1);
 const suit=TOP==0||TOP==1||TOP==5;
 if(suit){const pat=CLO%3;for(let y=tp-9;y<FM;y++)for(let x=0;x<FN;x++){const i=y*FN+x;if(M[i]!=CLT||T_[i]<2)continue;if(pat==0&&(x+((y-tp)/14|0))%8==0&&y%4!=0)T_[i]++;else if(pat==1&&(x%9==0||y%9==0)&&(x+y&1))T_[i]--;else if(pat==2&&hsh(x*3.1+y*7.7)>.9)T_[i]--}}
 else if(TOP!=4)for(let y=tp;y<FM;y++)for(let x=0;x<FN;x++){const i=y*FN+x;if(M[i]!=CLT||T_[i]<2)continue;const u=(x+((y>>2)&1)*3)%6,v=y%4;if((u==0&&v==0)||(u==1&&v==1)||(u==5&&v==1))T_[i]--}
 grit(CLT,220,sd);
 /* the neck leans forward from the shoulders and goes up behind the jaw */
 const nt9=6-w*.62,ntb=6+w*.46;shape(curve([[nt9+2,ey+30],[ntb+4,ey+12],[ntb+2.5,ey+24],[nb-1,tp-12],[nb-1,tp-7],[nf,tp+5],[nf-1,tp-6],[nt9+(lady?1:-1),(chin+tp)/2-3],[nt9-3,chin-4]],5),SKN,3);
 tone([[-40,ey],[60,ey],[60,chin-9],[15,chin-4],[nt9+9,chin+7],[-40,chin+4]],SKN,-1,0,2);tone([[17,ey],[60,ey],[60,tp+9],[nb-6,tp+9]],SKN,-1,-2);crease(bez([11,ey+24],[7,tp-14],[nf+4,tp]),SKN,-1);if(old||fat>.4){crease(bez([nt9,chin+9],[2,chin+11],[12,chin+5]),SKN,-1)}
 if(suit){
  /* shirt front and tie, a sliver past the lapel */
  shape([[nf-3,tp-2],[nf+7,tp],[nf+2,tp+8],[-D*.70-fat*4,tp+22],[-D*.86-fat*5,tp+34],[-D*.95-fat*7,FM+4],[-D*1.3-fat*9,FM+4],[-D*1.25-fat*6,tp+26],[-D*.80,tp+13]],SHR,4);
  for(let y=tp;y<FM;y++)for(let x=0;x<FN;x++){const j=y*FN+x;if(M[j]==SHR&&!insidePoly(curve(chest,6),x-cx+.5,y+.5))M[j]=0}
  if(TOP==1){const m=CLO%2?BLU:RED;for(let y=tp+5;y<FM;y++){let x=0;while(x<FN&&!M[y*FN+x])x++;for(let i=0;i<6;i++){const j=y*FN+x+i;if(M[j]==SHR){M[j]=m;T_[j]=i>3?3:4;if((y+i)%7==0){M[j]=GLD;T_[j]=i>2?3:4}}}}blob([[nf-5,tp+2],[nf+1,tp+1],[nf+1,tp+8],[nf-6,tp+9]],m,5);tone([[nf-1,tp],[nf+4,tp],[nf+4,tp+10],[nf-2,tp+10]],m,-2)}
  /* collar of the shirt, then the coat's collar and lapel */
  shape([[nf-3,tp-7],[nf+5,tp-9],[nb-1,tp-14],[nb+1,tp-3],[6,tp+4],[nf+4,tp+3]],SHR,4);tone([[6,tp-20],[50,tp-20],[50,tp+9],[8,tp+9]],SHR,-1,-2);line9([[nf-3,tp-7],[nf+5,tp-9],[nb-1,tp-14]],SHR,6);
  shape([[nf-4,tp-7],[nf+6,tp-7],[nf+7,tp+5],[nf-1,tp+10],[nf-5,tp+2]],SHR,5);line9([[nf+6,tp-6],[nf+7,tp+5],[nf-1,tp+10],[nf-5,tp+2]],SHR,2);
  const lp=[[nb-1,tp-9],[nb+1.5,tp-8],[nb+3,tp-5],[nb+4,tp+1],[14,tp+7],[nf+11,tp+11],[nf+7,tp+16],[nf+1,tp+15],[nf+1,tp+21],[-D*.76-fat*3,tp+37],[-D*.88-fat*6,FM+4],[-D-6-fat*8,FM+4],[-D*.99-fat*6,tp+33],[-D*.86-fat*4.5,tp+20],[-D*.64-fat*2,tp+11],[nf+6,tp+5],[10,tp+1]];shape(lp,CLT,5);tone([[8,tp+1.5],[nb-1,tp-10],[nb+5,tp-9],[nb+4,tp+1],[14,tp+7],[9,tp+9]],CLT,-1,-2);tone([[nb-4,tp-7],[nb-1,tp-10],[nb+5,tp-9],[nb+4,tp+1],[nb-3,tp+4]],CLT,-1,-2);
  line9([[nb+4,tp+1],[14,tp+7],[nf+11,tp+11],[nf+7,tp+16],[nf+1,tp+15],[nf+1,tp+21],[-D*.76-fat*3,tp+37],[-D*.88-fat*6,FM+4]],CLT,1);line9([[-D-1-fat*7,tp+36],[-D*.99-fat*6,tp+33],[-D*.86-fat*4.5,tp+20],[-D*.64-fat*2,tp+11],[nf+6,tp+5],[10,tp+1],[nb-1,tp-9]],CLT,2);line9([[nf+1,tp+15],[nf-3,tp+11]],CLT,1);
  if(!lady&&R(3)>.4){const x=ax-16,y=tp+31;shape([[x-7,y+2],[x-6,y-3],[x-4,y-1],[x-2,y-5],[x,y-2],[x+1,y-3],[x+1,y+1]],SHR,5);line9([[x-8,y+3],[x+1,y+1]],CLT,1)}
  if(lady){const x=nf-5,y=tp+19;ell(x,y,3.2,3.5,GLD,4);put(cx+x-1,y-2,GLD,6);ell(x,y,1.4,1.4,RED,4)}
  if(TOP==5){blob([[nf-6,tp-9],[4,tp-12],[nb,tp-15],[nb+3.5,tp-10],[nb+4.5,tp-2],[8,tp+8],[nf-3,tp+13],[nf-9,tp+4]],RED,4);tone([[6,tp-24],[60,tp-24],[60,tp+20],[10,tp+20]],RED,-1,-2);crease(bez([nf-8,tp],[4,tp+3],[nb+4,tp-9]),RED,-2);shape([[nf-6,tp+8],[nf+5,tp+7],[nf-1,FM+2],[nf-13,FM+2]],RED,4);tone([[nf+1,tp+8],[nf+6,tp+8],[nf+1,FM+2],[nf-5,FM+2]],RED,-1);for(let y=tp-18;y<FM;y++)for(let x=0;x<FN;x++){const j=y*FN+x;if(M[j]==RED&&(x+(y>>2))%9<2&&y%3)T_[j]=Math.min(6,T_[j]+1)}line9([[nf+5,tp+8],[nf-1,FM]],RED,1)}
 }else{
  const cl=[[nf-4,tp-9],[nf+6,tp-10],[nb-1,tp-14],[nb+2,tp-9],[nb+4,tp-2],[10,tp+7],[nf+1,tp+9],[nf-6,tp+3]];blob(cl,CLT,TOP==4?3:5);tone([[6,tp-20],[60,tp-20],[60,tp-5],[nb+5,tp-3],[9,tp+7]],CLT,-1,-2);tone([[nb-7,tp-20],[60,tp-20],[60,tp-5],[nb+5,tp-3],[nb-5,tp+2]],CLT,-1,-2);
  line9(bez([nf-6,tp+4],[6,tp+14],[nb+5,tp-4]),CLT,1);
  if(TOP!=4){const n=Math.round((nb-nf)/3.6);for(let i=0;i<=n;i++){const k=i/n;crease([[nf-3+k*(nb-nf+4),tp-8-k*7],[nf-4+k*(nb-nf+7),tp+6+Math.sin(k*3)*4-k*9]],CLT,-1)}}else{shape([[nf-5,tp-8],[nf+1,tp-9],[nf+1,tp+5],[nf-5,tp+4]],SHR,5);for(let i=0;i<4;i++)put(cx-D*.80-i*1.5,tp+20+i*8,CLT,5)}
  if(TOP==3)for(let i=0;i<8;i++){const a=i/7,x=nf-6+a*(nb-nf+9),y=tp+7+Math.sin(a*2.6)*6-a*7;ell(x,y,2.4,2.4,SHR,i>4?4:5);put(cx+x-1,y-1,SHR,6);put(cx+x+1,y+1,SHR,2)}}
}
function insidePoly(P,x,y){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[d,e]=P[j];if((b>y)!=(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c}
/* hats, at the same brim line and crown height as from the front */
function sideHat(HAT,{F,b,HB,top,ey,chin,W,R,sd,HS}){if(!HAT)return;const m=(F+b)/2,on=HAT!=3;
 if(on){for(let i=0;i<(HB-2|0)*FN;i++)M[i]=0;tone([[F-4,HB],[b+6,HB],[b+6,HB+6],[F-4,HB+7]],SKN,-1,0,2);tone([[F-4,HB],[b+9,HB],[b+9,HB+6],[F-4,HB+6]],HAR,-1,0,2)}
 const sh=(a=8)=>{tone([[a,-9],[60,-9],[60,HB+12],[a+5,HB+12]],HTM,-1,-2);tone([[a+16,-9],[60,-9],[60,HB+12],[a+19,HB+12]],HTM,-1,-2)};
 if(HAT==1){blob([[F+4,HB+1],[F+5,HB-16],[F+10,HB-32],[F+18,HB-37],[m,HB-33],[b-14,HB-36],[b-4,HB-26],[b,HB-8],[b+1,HB+1]],HTM,4);sh();tone([[F+15,HB-31],[F+21,HB-28],[F+27,HB-19],[F+29,HB-12],[F+24,HB-16],[F+18,HB-23]],HTM,-1,1,1);crease(bez([F+15,HB-32],[F+20,HB-26],[F+25,HB-15]),HTM,-1);tone(curve([[F+7,HB-14],[F+9,HB-28],[F+12,HB-30],[F+11,HB-13]]),HTM,1,1);crease(bez([F+16,HB-34],[m,HB-28],[b-12,HB-34]),HTM,-2);
  shape([[F+4,HB-9],[b-1,HB-9],[b+1,HB+1],[F+3,HB+1]],HTM,1);shape([[8,HB-10],[14,HB-9],[14,HB],[8,HB]],HTM,2);blob([[F-15,HB+5],[F-6,HB+1],[F+8,HB-3],[b-8,HB-3],[b+7,HB-3],[b+15,HB-5],[b+13,HB+1],[b,HB+4],[m,HB+5],[F,HB+6],[F-12,HB+8]],HTM,4);tone([[F-20,HB+6],[F-4,HB+2],[b+3,HB+1],[b+18,HB-2],[b+18,HB+12],[F-20,HB+12]],HTM,-2,0,-1);tone([[14,HB-5],[60,HB-5],[60,HB+9],[16,HB+9]],HTM,-1,-2);line9(bez([F-14,HB+4],[F-4,HB-1],[F+12,HB-3]),HTM,5)}
 if(HAT==2){blob([[F-1,HB+1],[F-2,HB-7],[F+8,HB-17],[F+24,HB-25],[10,HB-28],[b-6,HB-24],[b+5,HB-12],[b+5,HB-2],[b-1,HB+6],[14,HB+3],[m-4,HB+1]],HTM,4);sh();for(let y=0;y<HB+9;y++)for(let x=0;x<FN;x++){const j=y*FN+x;if(M[j]==HTM&&(x%8==0||y%8==0)&&(x+y&1))T_[j]=Math.max(1,T_[j]-1)}crease(bez([10,HB-28],[4,HB-16],[m,HB]),HTM,-1);crease(bez([10,HB-28],[26,HB-16],[b-4,HB+4]),HTM,-1);crease(bez([10,HB-28],[F+22,HB-20],[F+3,HB-6]),HTM,-1);tone(curve([[F+8,HB-13],[F+22,HB-22],[F+34,HB-23],[F+20,HB-14]]),HTM,1,1);
  blob([[F-13,HB+6],[F-7,HB-1],[F+3,HB-5],[F+18,HB-3],[F+15,HB+2],[F+2,HB+3],[F-8,HB+7]],HTM,3);line9(bez([F-12,HB+4],[F-4,HB-4],[F+17,HB-3]),HTM,1);line9(bez([F-9,HB+4],[F-3,HB],[F+8,HB-1]),HTM,5);ell(10,HB-28,2.6,1.8,HTM,3)}
 if(HAT==3){const o=[[F+9,top+15],[F+10,top+3],[F+22,top-5],[4,top-6.5],[24,top-3],[b+2,top+12],[b+6,ey-8],[b+5,ey+10],[b-2,ey+24],[b-10,chin-4],[6,chin+4],[-8,chin+9],[F+17,chin+9],[F+9,chin+5],[F+14,chin-1],[F+22,chin-7],[-10,ey+17],[-8,ey+2],[-12,ey-12],[F+17,top+18]];blob(o,HTM,4);tone([[10,-9],[17,ey],[2,chin+12],[60,chin+12],[60,-9]],HTM,-1,-2);tone([[24,-9],[30,ey],[14,chin+12],[60,chin+12],[60,-9]],HTM,-1,-2);
  for(let i=0;i<5;i++)crease(bez([F+16+i*5,top+1+i],[4+i*6,top+8+i*6],[b-3-i*3,ey-4+i*6]),HTM,i%2?1:-1);for(let i=0;i<4;i++)crease(bez([F+18+i*3,chin+2+i],[-4+i*5,chin-6],[6+i*5,ey+6+i*3]),HTM,i%2?1:-1);for(let y=10;y<chin+6;y+=9)for(let x=2+(y/9%2|0)*5;x<FN;x+=10)for(const[a,c]of[[0,0],[1,0],[0,1],[1,1]]){const j=(y+c)*FN+x+a;if(M[j]==HTM){M[j]=SHR;T_[j]=x>90?3:5}}
  line9(bez([F+9,top+15],[F+17,top+18],[-12,ey-12],8),HTM,2);line9(bez([-12,ey-12],[-6,ey+8],[-10,ey+17],8),HTM,2);tone([[F+9,top+16],[F+17,top+19],[-13,ey-12],[-9,ey+4],[-11,ey+17],[-14,ey+15],[-13,ey+3],[-17,ey-10],[F+16,top+23],[F+8,top+19]],SKN,-1,0,1);
  blob([[F+13,chin+5],[F+4,chin+3],[F+1,chin+11],[F+7,chin+17],[F+14,chin+10]],HTM,4);blob([[F+14,chin+6],[F+19,chin+12],[F+16,chin+20],[F+10,chin+17]],HTM,3);ell(F+14,chin+7,3.6,3.8,HTM,5);line9([[F+4,chin+7],[F+11,chin+8]],HTM,2)}
 if(HAT==4){blob([[F+2,HB-10],[F-7,HB-17],[F-3,HB-27],[F+14,HB-32],[m,HB-33],[b-8,HB-29],[b+7,HB-19],[b+3,HB-10]],HTM,4);shape([[F+2,HB-13],[b+1,HB-13],[b+1,HB+1],[F+1,HB-1]],HTM,2);sh();line9([[F+1,HB-13],[b+1,HB-13]],HTM,1);line9([[F+1,HB-4],[12,HB-4]],GLD,4);line9([[12,HB-4],[b,HB-4]],GLD,3);tone(curve([[F,HB-19],[F+6,HB-27],[F+20,HB-29],[F+12,HB-19]]),HTM,1,1);crease(bez([F-4,HB-17],[m,HB-14],[b+5,HB-18]),HTM,-1);
  blob([[F+1,HB-3],[F+15,HB-2],[F+13,HB+2],[F+2,HB+4],[F-9,HB+9],[F-13,HB+8],[F-7,HB+2]],DRK,2);line9(bez([F-11,HB+6],[F-5,HB+1],[F+5,HB-1]),DRK,6);line9(bez([F-10,HB+7],[F-3,HB+3],[F+6,HB+1]),DRK,4);ell(F+3,HB-14,3,5,GLD,3);ell(F+2.5,HB-14,2,3,GLD,5);put(cx+F+1,HB-16,GLD,6);ell(11,HB-4,1.6,1.6,GLD,5)}
 if(HAT==5){blob([[F-1,HB+1],[F,HB-13],[F+10,HB-28],[m-4,HB-35],[m+12,HB-34],[b-6,HB-24],[b+3,HB-9],[b+3,HB+4]],HTM,4);sh();for(let i=-5;i<6;i++)crease(bez([m+4+i*2,HB-34],[m+i*6,HB-24],[m+i*6.6,HB-4]),HTM,-1);blob([[F-3,HB-8],[m,HB-10],[b+5,HB-6],[b+5,HB+6],[m,HB+4],[F-3,HB+4]],HTM,5);tone([[12,HB-12],[60,HB-12],[60,HB+12],[12,HB+12]],HTM,-1,-2);tone([[28,HB-12],[60,HB-12],[60,HB+12],[28,HB+12]],HTM,-1,-2);for(let x=F;x<b+4;x+=4)crease([[x,HB-8],[x,HB+5]],HTM,-1);line9(bez([F-3,HB-9],[m,HB-12],[b+5,HB-7]),HTM,1);if(R(35)>.4){ell(m+4,HB-37,6,5.5,HTM,4);tone([[m+5,0],[m+13,0],[m+13,HB-32],[m+7,HB-32]],HTM,-1,-2);grit(HTM,300,sd,1)}}
 if(HAT==6){const h=Math.min(HB,34);shape([[F+7,HB],[F+4,HB-h],[b-2,HB-h],[b-4,HB]],HTM,3);blob([[F+3,HB-h+1],[m,HB-h-2],[b-1,HB-h+1],[m,HB-h+4]],HTM,5);sh();tone([[F+12,HB-h+3],[F+18,HB-h+3],[F+19,HB],[F+14,HB]],HTM,2,1);shape([[F+6,HB-9],[b-3,HB-9],[b-4,HB],[F+7,HB]],RED,3);tone([[10,HB-10],[60,HB-10],[60,HB+1],[12,HB+1]],RED,-1,-2);blob([[F-11,HB+1],[F-2,HB-1],[m,HB-3],[b,HB-1],[b+11,HB+1],[b+3,HB+4],[m,HB+3],[F,HB+5]],HTM,4);tone([[F-14,HB+3],[m,HB+1],[b+14,HB+3],[b+14,HB+9],[F-14,HB+9]],HTM,-2,0,-1);tone([[14,HB-5],[60,HB-5],[60,HB+9],[16,HB+9]],HTM,-1,-2)}
}
/* they walk in facing left, and out facing right */
{const p=person;let last=0;person=function(o){p(o);const flip=o.yaw<-.72;if(flip){const c=FX.getImageData(0,0,FN,FM),d=new Uint32Array(c.data.buffer),e=new Uint32Array(FN*FM);for(let y=0;y<FM;y++)for(let x=0;x<FN;x++)e[y*FN+x]=d[y*FN+FN-1-x];d.set(e);FX.putImageData(c,0,0);lastKey=''}}}
