/* What you see when something covers the room: you look down at the desk, or into the drawer, and the thing itself is lying there.
   Also the little things that stand in the awards cabinet. Painted with the same brushes as the town */
const OFF9=(()=>{const{develop,clear9,blank,cut,K,R,ramp,rgb,cl,by,h2,nz,fb,put,mul,pk,box,frame,line,poly,oval,light,WARM,AMB,COOL}=TOWN,{scene,spr,ring9,rivet,plaque}=TOYS;
const W=640,H=360,CR=R.cream,sh=(x,y,w,h,k=.55)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(i<w-3&&j<h-3||(i+j)&1)mul(x+i,y+j,k)};
const grain=(x,y,w,h,r,t,s=1,v=0)=>box(x,y,w,h,(a,b)=>{const p=v?b:a,q=v?a:b;return pk(r,t+(nz(p*.018+q*.004,q*.34,s)-.5)*2.2+(nz(p*.11,q*1.1,s+5)-.5)*1+(Math.abs(nz(p*.012,q*.09,s+9)-.5)<.018?-1.1:0),a,b,.6)});
const page=(x,y,w,h,lines=1,t=4)=>{sh(x+3,y+3,w,h);box(x-1,y-1,w+2,h+2,K);box(x,y,w,h,(a,b,i,j)=>pk(CR,t+(fb(a*.06,b*.06,3)-.5)*.9-(j>h-3||i>w-3?.7:0),a,b,.5));if(lines)for(let j=7;j<h-4;j+=5)for(let i=5;i<w-6;i++)if(h2(i>>2,j,x)>.24)put(x+i,y+j,[104,86,82])};
const disc=(x,y,r,q,t=3)=>oval(x,y,r,r,(a,b,i,j)=>pk(q,t-i*1.1-j*1.1,a,b,.5));
const coin9=(x,y)=>{for(let i=-5;i<7;i++)mul(x+i,y+5,.6);disc(x,y,5,R.gold,3);oval(x,y,3,3,(a,b,i,j)=>pk(R.gold,3.6+i+j,a,b,.4),0,null)};
/* the top of the desk, with a green leather blotter. Whatever's happening gets put on top */
const desk=night=>scene('desk9'+(night?1:0),W,H,()=>{
 for(let n=0;n<8;n++)grain(0,n*46-6,W,46,R.wood,2.7+(h2(n,3)-.5)*.7,n*7+1);for(let n=0;n<8;n++)box(0,n*46-6,W,1,K);
 /* the blotter */
 sh(80,28,490,316,.5);box(73,19,494,312,K);box(74,20,492,310,(x,y)=>pk(R.green,2.1+(fb(x*.05,y*.05,4)-.5)*1.5+(h2(x,y,3)-.5)*.6,x,y,.6));
 frame(80,26,480,298,R.gold[2]);frame(82,28,476,294,R.gold[3]);frame(83,29,474,292,R.gold[1]);
 for(const[x,y,a,b]of[[74,20,1,1],[565,20,-1,1],[74,329,1,-1],[565,329,-1,-1]]){poly([[x,y],[x+a*44,y],[x,y+b*44]],(u,v)=>pk(R.brn,2.7+(fb(u*.1,v*.1,6)-.5)*1.5,u,v,.6));for(let k=3;k<40;k+=3)put(x+a*k,y+b*(40-k),R.gold[3])}
 /* tea, from above */
 {ring9(38,104,19,19,.72);const x=34,y=62;for(let j=-26;j<34;j++)for(let i=-26;i<32;i++)if(Math.hypot(i-4,j-6)<25&&((i+j)&1||Math.hypot(i-4,j-6)<22))mul(x+i,y+j,.55);disc(x,y,24,CR,3.6);oval(x,y,18,18,(a,b,i,j)=>pk(CR,3+i+j,a,b,.5),0,null);box(x+13,y-3,11,6,K);box(x+13,y-2,10,4,CR[4]);disc(x,y,14,CR,4);oval(x,y,11,11,(a,b,i,j)=>pk(R.rust,1.4+(i+j)*.5+(fb(a*.2,b*.2)-.5),a,b,.5));put(x-4,y-5,CR[5]);put(x-3,y-5,CR[4]);put(x-5,y-4,CR[4])}
 page(2,164,62,84);page(-14,186,66,92);page(8,280,58,70);
 /* a pen, a key and some change on the other side */
 for(let i=0;i<92;i++){const x=594+Math.round(i*.16),y=70+i;for(let j=0;j<5;j++)mul(x+j+3,y+2,.6)}for(let i=0;i<92;i++){const x=594+Math.round(i*.16),y=70+i;box(x-1,y,7,1,K);if(i<12)box(x+Math.max(0,3-(i>>1)),y,Math.max(1,Math.min(5,i>>1)),1,R.gold[4]);else box(x,y,5,1,i>50&&i<54?R.gold[4]:[[54,46,66],[96,86,112],[40,34,50],[28,24,38],[20,17,28]][0]);if(i>12&&!(i>50&&i<54)){put(x+1,y,[110,100,130]);put(x+4,y,[22,18,30])}}
 coin9(604,196);coin9(616,204);coin9(606,212);{const x=604,y=252;sh(x-6,y+3,14,44,.6);disc(x,y,8,R.gold,3);oval(x,y,4,4,R.wood[2]);box(x-2,y+7,5,34,K);box(x-1,y+8,3,32,(a,b,i)=>R.gold[4-i]);for(const v of[30,36]){box(x+2,y+v,7,4,K);box(x+2,y+v+1,6,2,R.gold[3])}}
 page(584,312,70,60);
 if(night){light(320,120,420,WARM,1.05,.9);light(320,90,230,AMB,.5)}else{light(180,-20,520,AMB,.8);light(470,340,380,COOL,.25);light(320,160,330,AMB,.45)}},night?[.34,.29,.4]:[.62,.6,.66],.7);
/* the bottom drawer, pulled right out */
const drawer=()=>scene('drawer9',W,H,()=>{
 grain(0,0,W,H,R.wood,1.6,3);
 box(14,6,612,300,K);grain(16,8,608,296,R.wood,2.6,8);box(30,22,580,268,K);
 box(32,24,576,264,(x,y)=>{const u=(x+y)%16,v=(x-y+640)%16;return pk(R.red,1.4+(u<1||v<1?.8:0)+(fb(x*.04,y*.04,2)-.5)*1.5,x,y,.6)});
 for(let i=0;i<576;i++)for(let j=0;j<16;j++)if(j<9||(i+j)&1)mul(32+i,24+j,.4+j*.035);for(let j=0;j<264;j++)for(let i=0;i<12;i++)if(i<7||(i+j)&1){mul(32+i,24+j,.45+i*.04);mul(607-i,24+j,.55+i*.04)}
 /* what he kept in it */
 page(44,34,70,46);page(520,30,74,52);
 {const x=70,y=262;sh(x-18,y-6,44,24,.55);box(x-19,y-11,38,22,K);box(x-18,y-10,36,20,(a,b,i,j)=>pk(R.blue,3.4-Math.abs(j-7)*.22-(i>30?1:0),a,b,.5));box(x+18,y-6,8,12,K);box(x+18,y-5,7,10,(a,b)=>pk(R.dark,3,a,b));box(x-12,y-7,18,14,CR[4]);for(const j of[-4,-1,2])box(x-9,y+j,12,1,CR[1])}
 for(const[a,b]of[[126,270],[140,276],[134,262],[560,268],[548,276]])coin9(a,b);
 {const x=500,y=264;disc(x,y,8,R.grey,3);oval(x,y,4,4,R.red[1]);box(x+7,y-2,30,5,K);box(x+8,y-1,28,3,(a,b,i,j)=>R.grey[4-j]);for(const v of[24,30])box(x+v,y+2,4,7,R.grey[3])}
 for(let i=0;i<70;i++){const a=i/70*6.283;put(310+Math.cos(a)*15,266+Math.sin(a)*9,R.rust[4]);put(332+Math.cos(a)*11,270+Math.sin(a)*8,R.green[5])}
 /* the front of it, and the brass handle */
 box(0,304,W,56,K);grain(0,306,W,54,R.wood,3.4,21);box(0,306,W,2,R.wood[5]);frame(20,316,600,36,R.wood[1]);frame(21,317,600,36,R.wood[5]);
 {box(268,326,104,16,K);for(const x of[274,362])disc(x,334,6,R.gold,3.4);box(280,331,80,8,(a,b,i,j)=>pk(R.gold,4.6-j*.55,a,b,.4));sh(278,340,86,5,.5)}
 light(320,150,430,WARM,1.05);light(320,120,260,AMB,.4)},[.4,.34,.44],.8);
/* the sea, for a day off, or for good */
const beach=flag=>scene('beach9'+(flag?1:0),W,190,()=>{
 box(0,0,W,92,(x,y)=>pk(R.blue,2.6+y*.022+(fb(x*.012,y*.05,3)>.6?.9:0),x,y,.9));oval(500,52,16,16,(x,y)=>pk(R.gold,5,x,y,.3),1,null);light(500,52,150,AMB,.8);
 box(0,92,W,38,(x,y,i,j)=>pk(R.water,2.6+j*.03+(nz(x*.05+j*.7,y*.8,4)>.66?1.6:0)+(Math.abs(x-500)<30-j*.3&&h2(x>>2,y)>.5?2.2:0),x,y,.6));
 box(0,128,W,62,(x,y,i,j)=>{const e=132+Math.sin(x*.021)*5+Math.sin(x*.06)*2;return y<e?pk(R.water,4,x,y):y<e+3?CR[5]:pk(CR,3.2+(fb(x*.05,y*.12,7)-.5)*1.8-(y<e+10?.9:0),x,y,.8)});
 for(let i=0;i<34;i++)put(40+h2(i,1)*560,150+h2(i,2)*36,CR[1]);
 {const x=360,y=164;box(x,y-9,8,6,K);box(x+1,y-8,6,4,[240,240,232]);box(x+7,y-8,4,2,R.gold[3]);box(x+3,y-3,1,5,R.gold[2]);box(x+5,y-3,1,5,R.gold[2]);put(x+5,y-7,K);sh(x-2,y+1,14,2,.6)}
 if(flag){box(278,62,4,104,K);box(279,63,2,102,(a,b,i)=>R.wood[4-i]);for(let j=0;j<34;j++)for(let i=0;i<56;i++){const y=66+j+Math.round(Math.sin(i*.16)*2.4),c=j<11?R.red:j<23?CR:R.green;put(282+i,y,pk(c,3+Math.cos(i*.16)*1.2,i,j,.5))}}
 else{for(const x of[180,232]){box(x,146,4,24,K)}box(172,144,74,6,K);box(173,145,72,4,(a,b)=>pk(R.wood,3.6+(nz(a*.1,b)-.5)*2,a,b));box(172,128,74,4,K);box(173,129,72,2,R.wood[4]);for(const x of[176,238])box(x,128,3,18,K);poly([[104,170],[126,122],[150,170]],(x,y)=>pk(x%10<5?R.red:CR,3.4,x,y,.4))}},[.86,.82,.86],.5);
/* a picture printed in the paper: the same picture, in four inks */
const INK=ramp('2c2426 6b5d55 a89880 dccba4');
const print9=(src,w,h,sx=0,sy=0,sw=src.width,sh_=src.height)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.drawImage(src,sx,sy,sw,sh_,0,0,w,h);const I=x.getImageData(0,0,w,h),d=I.data;const V=[];for(let i=0;i<d.length;i+=16)V.push(d[i]*.35+d[i+1]*.5+d[i+2]*.15);V.sort((a,b)=>a-b);const lo=V[V.length*.04|0],hi=V[V.length*.9|0]+30;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const n=(j*w+i)*4,v=((d[n]*.35+d[n+1]*.5+d[n+2]*.15)-lo)/Math.max(1,(hi-lo)*.85),p=INK[cl(Math.floor(v*3.6+by(i,j)*.9),0,3)];d[n]=p[0];d[n+1]=p[1];d[n+2]=p[2];d[n+3]=255}x.putImageData(I,0,0);return c};

/* ---------- the things in the cabinet, 32 by 32 ---------- */
const g=(x,y,w,h,r,t=3)=>{box(x-1,y-1,w+2,h+2,K);box(x,y,w,h,(a,b,i,j)=>pk(r,t+(j==0||i==0?1:0)-(j==h-1||i==w-1?1:0),a,b,.5))};
const DRAW={

 kzap(){const TN=[[42,24,16],[107,68,38],[148,104,58],[187,139,80],[220,180,118],[242,217,164]],Y=[[74,46,20],[122,78,30],[168,116,42],[208,158,58],[232,190,84],[250,224,140]],tn=q=>TN[q<0?0:q>5?5:Math.round(q)];
  /* the taser, behind */box(16,4,14,9,K);box(17,5,12,7,(a,b,i,j)=>pk(Y,4.6-j*.45-i*.08,a,b,.4));box(19,7,6,3,R.dark[1]);box(29,4,3,3,K);box(29,5,2,1,CR[5]);box(29,10,3,3,K);box(29,11,2,1,CR[5]);box(19,12,7,11,K);box(20,12,5,10,(a,b,i)=>pk(R.dark,3.4-i*.5,a,b,.5));box(25,14,2,3,R.red[4]);for(const[x,y]of[[31,8],[30,7],[31,9]])put(x,y,[190,226,255]);
  /* a coil of rope, hung on the hook: three turns, tied round the middle, with one end hanging down */
  for(let y=5;y<32;y++)for(let x=0;x<21;x++){const u=(x-9.5)/9.5,v=(y-17)/12,d=Math.hypot(u,v);if(d>1.04||d<.4)continue;const e=(d-.42)/.58*3,g=e-Math.floor(e),a=Math.atan2(v,u),w=((Math.floor(a*9+Math.floor(e)*1.5+g*1.6)%3)+3)%3;put(x,y,d>.97||d<.45||g<.16?tn(0):tn((w==0?1.6:w==1?4.6:3.4)-u*.9-v*.5))}
  box(4,14,12,7,K);for(let y=15;y<20;y++)for(let x=5;x<15;x++)put(x,y,y==17?tn(1):tn(((x+y)%3==0?2:4.4)-(x-5)*.12));
  for(let k=0;k<9;k++){const x=17+Math.round(Math.sin(k*.5)*1.2),y=23+k;box(x-1,y,5,1,K);for(let i=0;i<3;i++)put(x+i,y,tn((k+i)%3==0?1.6:4.4-i*.7))}},
 kbelt(){for(let k=0;k<3;k++){box(3+k,7+k*5,26-k*2,6,K);box(4+k,8+k*5,24-k*2,4,(a,b,i,j)=>pk(R.dark,3.4-j*.7+(a%3==0?.5:0),a,b,.4))}box(12,9,8,12,K);box(13,10,6,10,(a,b,i,j)=>pk(R.dark,4-i*.4,a,b,.4));poly([[12,20],[17,20],[10,31],[5,30]],(a,b)=>pk(R.dark,3+(a%2)*.4,a,b,.4));poly([[16,20],[20,20],[26,30],[21,31]],(a,b)=>pk(R.dark,2.4,a,b,.4));box(22,27,4,2,R.gold[4]);box(6,27,4,2,R.gold[4])},
 kcollar(){oval(16,15,13,9,(a,b,i,j)=>Math.hypot(i*1.35,j*1.6)<.95?null:pk(R.dark,3.4-j*1.4-i*.6,a,b,.5));oval(16,12,9,4.500,(a,b)=>pk(R.dark,.8,a,b,.4));box(12,19,9,7,K);box(13,20,7,5,(a,b,i,j)=>pk(CR,5.6-j*.4,a,b,.4));poly([[4,20],[12,25],[9,30],[2,27]],(a,b)=>pk(R.dark,2.6,a,b,.5));poly([[28,20],[21,25],[23,30],[30,27]],(a,b)=>pk(R.dark,2,a,b,.5))},
 kparrot(){box(5,28,22,2,K);box(6,28,20,1,R.gold[4]);for(let i=0;i<6;i++)box(14+(i>>1),20+i,5,3,R.blue[3-(i>>2)]);oval(16,16,6,8,(a,b,i,j)=>pk(i>.2?R.grass:R.red,3.6-i*1.2-j*.8+(fb(a*.4,b*.4)-.5),a,b,.5));oval(15,8,5,5,(a,b,i,j)=>pk(R.red,3.8-i-j,a,b,.5));poly([[9,7],[12,6],[12,12],[9,11]],(a,b)=>pk(CR,4.2,a,b,.3));oval(14,7,1.6,1.6,()=>CR[6],0,null);put(14,7,K);poly([[20,12],[24,15],[21,25],[18,22]],(a,b,i)=>pk((a+b)%5<2?R.gold:R.blue,3.4,a,b,.5));box(13,24,2,4,R.gold[3]);box(17,24,2,4,R.gold[2])},
 kdrops(){box(13,3,7,5,K);box(14,4,5,3,R.dark[4]);box(14,7,5,4,K);box(15,7,3,4,R.rust[4]);box(9,11,15,18,K);box(10,12,13,16,(a,b,i,j)=>pk(R.rust,3.8-Math.abs(i-4)*.28+(j<2?.8:0),a,b,.5));box(11,16,11,8,K);box(11,17,11,6,(a,b)=>pk(CR,4.6,a,b,.3));for(const[x,y]of[[13,18],[14,18],[15,18],[14,19],[13,20],[14,20],[15,20],[18,20],[19,20],[18,21],[19,21]])put(x,y,R.blue[2]);box(11,13,1,14,R.rust[6]||R.rust[5]);oval(27,25,2,3,(a,b,i,j)=>pk(R.water,4-i-j,a,b,.4))},
 kchq(){for(let k=3;k>=0;k--){box(1+k,8+k*2,28,15,K);box(2+k,9+k*2,26,13,(a,b,i,j)=>pk(k?CR:R.stone,(k?3.6:5)+(((a+b)%7)<1?-.6:0),a,b,.3))}box(4,11,11,1,[80,70,90]);box(4,14,18,1,[120,110,120]);for(let i=0;i<11;i++)put(15+i,18+Math.round(Math.sin(i*1.3)*1.4),R.blue[2]);box(1,8,4,15,K);box(2,9,3,13,R.brn[3])},
 kpram(){oval(13,14,11,9,(a,b,i,j)=>j>.25||i>.1&&j<-.1?null:pk(R.blue,3.8-i-j*.6,a,b,.5));box(3,15,23,8,K);box(4,16,21,6,(a,b,i,j)=>pk(R.blue,3-j*.3,a,b,.5));for(const x of[8,22]){disc(x,26,4,R.grey,3);oval(x,26,2,2,()=>K,0,null)}line(25,15,30,8,K);line(26,15,31,8,R.gold[4])},
 kcat(){oval(15,22,9,6,(a,b,i,j)=>pk(R.rust,((a%5<2)?2.4:3.8)-j,a,b,.5));oval(24,15,5,5,(a,b,i,j)=>pk(R.rust,3.8-i-j*.7,a,b,.5));poly([[20,11],[21,6],[24,10]],()=>R.rust[3]);poly([[25,10],[28,6],[29,11]],()=>R.rust[3]);put(23,15,R.grass[5]);put(26,15,R.grass[5]);put(25,17,K);for(const x of[10,14,18,21]){box(x,26,3,4,K);box(x,26,2,3,R.rust[4])}for(let i=0;i<9;i++){box(6-Math.round(Math.sin(i*.35)*3),19-i,3,2,K);box(6-Math.round(Math.sin(i*.35)*3),19-i,2,2,R.rust[i%3?3:2])}},
 kbucket(){poly([[7,13],[25,13],[22,30],[10,30]],(a,b)=>pk(R.grey,4.6-(a-7)*.16+(b%6==0?.8:0),a,b,.5));oval(16,13,9,3,(a,b,i,j)=>pk(R.water,3.4-i,a,b,.4));for(let i=0;i<19;i++)put(7+i,13-Math.round(Math.sin(i/18*3.14)*9),R.grey[4]);line(20,14,29,1,K);line(21,14,30,1,R.wood[4]);box(17,9,7,5,K);box(18,9,5,4,(a,b)=>pk(CR,a%2?3:4.4,a,b,.3))},
 kmilk(){for(const x of[5,13,21]){box(x+2,6,5,4,K);box(x+3,7,3,2,R.red[4]);box(x,10,8,19,K);box(x+1,11,6,17,(a,b,i,j)=>pk(CR,5.4-i*.4-(j<2?1:0),a,b,.3));box(x+1,11,1,16,CR[6])}box(2,24,28,7,K);box(3,25,26,5,(a,b,i,j)=>pk(R.wood,i%7<1?2:3.8-j*.3,a,b,.5))},
 cards(){const c=(a,b,u,v)=>{for(let k=-1;k<3;k++)line(a+k,b,u+k,v,k<0||k>1?K:CR[k?4:5])};for(const x of[3,13,23]){c(x,30,x+3,21);c(x+7,30,x+4,21)}box(3,19,27,2,K);box(4,19,25,1,CR[5]);for(const x of[8,18]){c(x,18,x+3,10);c(x+7,18,x+4,10)}box(8,8,17,2,K);box(9,8,15,1,CR[5]);c(13,7,16,0);c(20,7,17,0)},
 tower(){for(let y=1;y<30;y++){const w=y<5?1:Math.round(1+((y-4)/25)**2.1*11);for(const s of[-1,1]){put(16+s*w,y,K);put(16+s*(w-1),y,R.gold[s<0?4:2]);if(y>9)put(16+s*(w-2),y,R.gold[s<0?3:1])}if(y<12)put(16,y,R.gold[3]);else if(y%3==0)for(let i=-w+2;i<w-1;i++)put(16+i,y,R.gold[2])}for(const y of[11,19]){const w=y<12?3:6;box(16-w-1,y,w*2+3,3,K);box(16-w,y+1,w*2+1,1,R.gold[4])}for(let i=-6;i<=6;i++)put(16+i,24+Math.round(i*i/9),R.gold[3]);box(3,30,8,1,K);box(21,30,8,1,K)},
 flag(){g(7,2,2,28,R.wood,4);for(let i=0;i<20;i++)for(let j=0;j<15;j++){const y=3+j+Math.round(Math.sin(i*.4)*1.3);put(10+i,y,j==0||j==14||i==19?K:pk(j<5?R.green:j<10?CR:R.gold,3.4+Math.cos(i*.4),i,j,.4))}disc(20,10,3,R.red,3);g(3,29,10,2,R.stone,3)},
 bridge(){for(const x of[8,22]){g(x,3,3,26,R.stone,3.6);box(x-1,2,5,2,K)}for(let i=0;i<32;i++){const u=i<9?(9-i)/9:i<23?Math.abs(i-15.5)/7:(i-22)/9,y=i<9?4+(1-(1-u)**2)*14:i<23?5+(1-u*u)*11:4+(1-(1-u)**2)*14;put(i,y,K);put(i,y+1,R.gold[4]);if(i%3==0)for(let b=y+2;b<20;b++)put(i,b,R.grey[4])}box(0,20,32,4,K);box(0,21,32,2,(a,b,i,j)=>R.rust[4-j]);for(let i=0;i<32;i+=3)put(i,28+(i%2),R.water[5])},
 match(){g(3,14,26,15,R.blue,3);box(3,25,26,4,R.brn[2]);box(8,17,16,6,CR[4]);box(10,19,12,1,R.red[3]);for(const[x,y]of[[7,3],[13,1],[19,4],[24,2]]){box(x-1,y,4,14,K);box(x,y+3,2,10,CR[4]);box(x-1,y,4,4,K);box(x,y+1,2,2,R.red[5])}},
 chart(){g(2,2,28,24,R.dark,2);for(let j=6;j<26;j+=5)for(let i=4;i<29;i+=2)put(i,j,R.dark[4]);const P=[[4,8],[9,6],[13,9],[17,8],[20,17],[23,16],[27,24]];for(let i=0;i<6;i++)for(const k of[0,1])line(P[i][0],P[i][1]+k,P[i+1][0],P[i+1][1]+k,[226,84,70]);box(8,27,2,4,R.wood[4]);box(22,27,2,4,R.wood[4])},
 gong(){g(3,2,26,2,R.wood,4);g(3,2,2,28,R.wood,3.6);g(27,2,2,28,R.wood,3);box(10,5,1,4,R.red[4]);box(21,5,1,4,R.red[4]);disc(16,17,10,R.gold,3);oval(16,17,4,4,(a,b,i,j)=>pk(R.gold,4.4+i*.6-j,a,b,.4),0,R.gold[1]);box(0,30,9,1,K);box(23,30,9,1,K)},
 case(){for(let i=0;i<4;i++)for(let k=0;k<2;k++)g(5+i*6,9-k*2+(i&1),5,7,R.grass,4.4);g(2,14,28,15,R.brn,3.2);box(2,20,28,1,R.brn[1]);g(7,18,4,5,R.gold,4);g(21,18,4,5,R.gold,4);box(12,13,8,2,K);box(13,13,6,1,R.brn[5])},
 paper(){box(4,2,25,28,K);box(5,3,23,26,(a,b,i,j)=>pk(CR,4.2-(i>20?.6:0),a,b,.4));box(7,5,19,3,[44,36,40]);box(7,10,19,1,[90,76,72]);box(7,13,9,8,(a,b,i,j)=>INK[(i+j)%3]);for(let j=13;j<28;j+=2)for(let i=j<22?18:7;i<26;i++)if(h2(i,j)>.2)put(i,j,[104,88,82])},
 cup(){for(let j=0;j<24;j++){const w=7+j*.2;for(let i=-13;i<=13;i++){const u=i/w;if(Math.abs(u)<=1)put(16+i,4+j,Math.abs(u)>1-1.2/w||j==23||!j?K:pk(R.gold,3-u*1.8+(j==18||j==3?-1.4:0),i,j,.5))}}disc(27,27,3,R.grass,5)},
 fedora(){oval(16,23,15,5,(a,b,i,j)=>pk(CR,3.4-i*.7-j*.6,a,b,.5));poly([[7,22],[9,8],[14,6],[17,9],[21,6],[24,9],[25,22]],(a,b)=>pk(CR,4.2-(a-8)*.09,a,b,.5));box(7,18,19,4,(a,b)=>pk(R.dark,2.4,a,b))},
 bag(){oval(16,21,12,10,(a,b,i,j)=>pk(R.stone,3.6-i*1.2-j*.7+(fb(a*.2,b*.2)-.5),a,b,.5));poly([[11,3],[22,3],[19,10],[13,10]],(a,b)=>pk(R.stone,3.6,a,b,.5));box(12,10,9,2,R.rust[3]);const c=R.grass[2];box(13,16,7,1,c);box(12,17,2,3,c);box(13,20,6,1,c);box(18,21,2,3,c);box(12,24,7,1,c);box(16,14,1,13,c)},
 key(){disc(10,10,8,R.gold,3.2);oval(10,10,3.6,3.6,()=>null,0,null);for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(i*i+j*j<11)put(10+i,10+j,[24,18,26]);for(let k=0;k<17;k++){const x=15+k*.85,y=15+k*.85;box(x-1,y-1,5,4,K)}for(let k=0;k<16;k++){const x=15+k*.85,y=15+k*.85;box(x,y,2,2,R.gold[k%5?4:3])}for(const k of[9,13]){const x=14+k*.85,y=16+k*.85;box(x-4,y+1,5,4,K);box(x-3,y+2,3,2,R.gold[3])}},
 cheque(){box(1,8,30,17,K);box(2,9,28,15,(a,b,i,j)=>pk(R.stone,5+(((a+b)%7)<1?-.7:0),a,b,.3));box(4,11,11,1,[80,70,90]);box(4,14,16,1,[120,110,120]);box(22,12,6,4,CR[5]);frame(22,12,6,4,[90,80,90]);let y=20;for(let i=0;i<13;i++)line(15+i,20+Math.sin(i*1.5)*2,16+i,20+Math.sin((i+1)*1.5)*2,[40,48,110])},
 lens(){disc(13,13,11,R.gold,3.2);oval(13,13,8,8,(a,b,i,j)=>pk(R.blue,4.6-i-j*1.2,a,b,.5),0,R.gold[1]);box(8,8,3,2,[245,250,255]);for(let k=0;k<11;k++)box(20+k,20+k,4,3,K);for(let k=0;k<10;k++)box(21+k,20+k,2,2,R.wood[4])}};
/* people running, seen from the side. Four steps, and one jump */
for(const[id,coat,trs,hat]of[['kthief','blue','dark',''],['kyou','brn','dark','hat']])for(let f=0;f<5;f++)DRAW[id+f]=()=>{const a=f==4?.9:Math.sin(f*Math.PI/2+.4),leg=(s,q)=>{const kx=15+s*4.5,ky=22,fx=15+s*8-(s<0?2:0),fy=f==4?26:s>0?30:28;for(const w of[3,2]){const col=w==3?K:pk(R[trs],q,kx,ky,.4);for(let t=0;t<=8;t++){const m=t/8,x=m<.5?15+(kx-15)*m*2:kx+(fx-kx)*(m-.5)*2,y=m<.5?18+(ky-18)*m*2:ky+(fy-ky)*(m-.5)*2;box(Math.round(x-w/2),Math.round(y-w/2),w+1,w+1,col)}}box(Math.round(fx-1),fy-1,6,3,K);box(Math.round(fx),fy-1,4,1,R.brn[3])},arm=(s,q)=>{for(const w of[3,2])for(let t=0;t<=7;t++){const m=t/7,x=m<.5?15+s*6*m:15+s*3+(m-.5)*2*5,y=m<.5?11+m*9:15.5-(m-.5)*2*(s>0?4:0);box(Math.round(x-w/2),Math.round(y-w/2),w,w,w==3?K:pk(R[coat],q,x,y,.4))}};
 arm(-a,2);leg(-a,1.8);leg(a,3);poly([[11,8],[19,8],[20,20],[10,20]],(x,y)=>pk(R[coat],4-(x-11)*.22-(y-8)*.05,x,y,.5));arm(a,3.6);if(id=='kyou'){oval(17,4.500,4,4.500,(x,y,i,j)=>pk(R.skin||R.stone,4.4-i*.4-j*.5,x,y,.3));box(12,1,11,2,K);box(14,0,6,2,R.brn[3]);put(19,5,K)}else{box(20,11,9,8,K);box(21,12,7,6,(x,y,i,j)=>pk(R.gold,3.8-j*.4,x,y,.5))}};
const stairs9=()=>scene('stairs9',320,360,()=>{for(let y=0;y<360;y++)for(let x=0;x<320;x++){const h=y-(60+132+(x-96)*.42);put(x,y,h<-38?pk(R.green,2.2+((x>>3)%4==0?.7:0)+(fb(x*.05,y*.05,3)-.5)*1.4+((x%16==8&&(y+(x>>4)*11)%22<3)?1.4:0),x,y,.6):h<-34?K:pk(R.wood,2.3+(Math.floor(x/20)%2?.3:0)+(x%20<1?-1.4:0)+(fb(x*.05,y*.1,5)-.5)*1.3,x,y,.6))}
 for(const[x,y]of[[30,50],[190,118]]){box(x-2,y-2,48,62,K);frame(x-1,y-1,46,60,R.gold[4]);box(x,y,44,58,(a,b,i,j)=>pk(R.blue,1+j*.03+(i%22<2||j%28<2?-3:0),a,b,.6));light(x+22,y+30,48,COOL,1.1)}
 for(const[x,y]of[[122,104],[278,168]]){box(x,y,5,10,K);box(x+1,y,3,9,R.gold[4]);oval(x+2,y-5,6,7,(a,b,i,j)=>pk(CR,5.6-j,a,b,.4));light(x+2,y-4,64,WARM,1.4)}},[.62,.56,.6],0);
const stair9=()=>spr('stair9',17,120,()=>{box(0,0,17,120,K);box(0,1,17,4,(a,b,i,j)=>pk(R.red,3.8-j*.6,a,b,.5));box(0,1,2,4,R.gold[4]);box(0,6,17,8,(a,b,i,j)=>pk(R.wood,3-j*.2,a,b,.5));box(0,14,17,106,(a,b,i,j)=>pk(R.wood,1.6-j*.012,a,b,.6))});
const thing=k=>ITEMS[k]?sprite(k):spr('aw'+k,32,32,DRAW[k]);
/* one space in the cabinet: the back, the shelf, a little lamp, and whatever's standing there */
const cell=(a,n,got)=>{const w=64,h=62,back=scene('cab9'+(n%8)+(got?1:0),w,h,()=>{const ox=(n%8)*64;box(0,0,w,h,(x,y)=>pk(R.wood,1.5+(nz((x+ox)*.7,y*.05,3)-.5)*1.7+((x+ox)%16==0?-1:0),x,y,.6));for(let i=0;i<w;i++)for(let j=0;j<9;j++)if(j<5||(i+j)&1)mul(i,j,.35+j*.06);box(0,52,w,10,K);box(0,53,w,8,(x,y,i,j)=>pk(R.wood,4.2-j*.35+(nz((x+ox)*.06,y*.8,5)-.5)*1.6,x,y,.6));if(got)light(32,14,64,WARM,1.4)},got?[.55,.48,.5]:[.62,.55,.62],0),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(back,0,0);const q=thing(a.ic);TOYS.shad(x,33,53,17,3,.6);if(got)x.drawImage(q,16,21);else{const m=document.createElement('canvas');m.width=m.height=32;const y=m.getContext('2d');y.drawImage(q,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#0a060c';y.fillRect(0,0,32,32);x.globalAlpha=.85;x.drawImage(m,16,21)}return c};
/* ---------- the skills machine, with its front to you ---------- */
const machine=()=>scene('mach9',W,H,()=>{
 box(0,0,W,H,(x,y)=>pk(R.green,1+(fb(x*.03,y*.03,2)-.5)*1.5+(x%32<2?-.6:0),x,y,.6));
 for(let j=0;j<6;j++)for(let i=0;i<W;i++)mul(i,354+j,.5);
 box(6,4,628,352,K);box(8,6,624,348,(x,y,i,j)=>pk(R.red,2.7-(j/348)*.9+(i<3||j<3?1.4:i>620||j>344?-1.3:0)+(fb(x*.03,y*.03,5)-.5)*1.3+(fb(x*.2,y*.2,8)>.78?-.9:0),x,y,.6));
 for(const[x,y,w,h]of[[12,10,616,340]]){frame(x,y,w,h,R.gold[1]);frame(x+1,y+1,w,h,R.gold[4]);frame(x+2,y+2,w-2,h-2,R.gold[2])}
 for(const x of[17,618])for(const y of[16,120,230,340])rivet(x,y,R.gold);
 plaque(178,14,150,17,'');
 /* four columns of little doors, set back into the front */
 for(let c=0;c<4;c++){const x=26+c*112;box(x-3,63,110,227,K);box(x-2,64,108,225,(a,b,i,j)=>pk(R.gold,2.8+(i<1||j<1?1.6:i>105||j>222?-1.4:0)+(fb(a*.04,b*.2,c)-.5)*1.4,a,b,.6));box(x-3,38,110,24,K);box(x-2,39,108,22,(a,b)=>pk(R.dark,1.7+(fb(a*.05,b*.1,3)-.5),a,b))}
 /* the tray where the cards come out */
 box(23,297,446,48,K);box(24,298,444,46,(x,y,i,j)=>pk(R.dark,1.2+j*.03,x,y,.6));for(let i=0;i<444;i++)for(let j=0;j<8;j++)if(j<5||(i+j)&1)mul(24+i,298+j,.5);box(23,343,446,5,K);box(24,343,444,4,(x,y,i,j)=>R.gold[4-j]);
 /* the counter, and the paper that tells you things */
 box(481,17,142,46,K);box(482,18,140,44,(x,y,i,j)=>pk(R.gold,3-(j/22)+(j<1||i<1?1:0),x,y,.5));box(486,22,132,36,K);box(487,23,130,34,(x,y)=>pk(R.brn,.5+(y%2?.4:0),x,y,.4));
 box(481,70,142,226,K);box(482,71,140,224,(x,y)=>pk(CR,4.1+(fb(x*.05,y*.05,6)-.5)*.8,x,y,.5));
 box(481,302,142,43,K);box(482,303,140,41,(x,y,i,j)=>pk(R.gold,3.4-j*.05+(j<1?1:0)+(fb(x*.03,y*.4,3)-.5)*1.4,x,y,.6));box(602,307,5,31,K);box(603,308,3,29,[12,8,14]);for(let i=0;i<31;i++)put(607,307+i,R.gold[5]);
 light(320,20,520,AMB,.8);light(552,180,220,AMB,.35)},[.78,.74,.78],.45);
/* one little door. Shut, it's a steel shutter. Open, there's something on the shelf behind it */
const door9=(id,ic,st)=>{const w=50,h=46,back=scene('door'+st,w,h,()=>{box(0,0,w,h,K);if(!st)box(2,2,w-4,h-4,(x,y,i,j)=>pk(R.grey,2.4+[1.3,.6,-.2,-1.2][j%4]+(fb(x*.1,y*.1,3)-.5)*1.2-(j<3?1:0),x,y,.5));else{box(2,2,w-4,h-4,(x,y)=>pk(st>1?R.green:R.wood,1.8+(nz(x*.6,y*.05,3)-.5)*1.4,x,y,.6));for(let i=0;i<w-4;i++)for(let j=0;j<6;j++)if(j<3||(i+j)&1)mul(2+i,2+j,.5);box(2,38,w-4,7,(x,y,i,j)=>pk(R.wood,4.4-j*.5,x,y,.5));light(25,8,52,WARM,1.5)}if(!st){box(17,38,16,4,K);box(18,39,14,2,R.gold[4])}},st?[.6,.54,.56]:[.8,.78,.84],0),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(back,0,0);if(st){TOYS.shad(x,26,39,14,3,.6);x.drawImage(thing(ic),9,7)}return c};
return{desk,drawer,beach,print9,thing,cell,machine,door9,stairs9,stair9}})();

/* ================= Covering the room ================= */
const small8=matchMedia('(max-width:760px)');
function lay9(o,html,cls=''){const wide=cls.includes('wide9'),scene=cls.includes('scene9');o.className=scene?cls:cls+' desk9';o.innerHTML=scene||wide?html:`<div class="sheet9">${html}</div>`;o.hidden=false;o.scrollTop=0;
 if(!scene){const B=$('#back9');B.innerHTML='';B.append(cls.includes('drawer9')?OFF9.drawer():OFF9.desk(S&&(S.ph!='day'||mode=='over')||mode=='intro'))}
 for(const c of o.querySelectorAll('.pic9'))paint9(c)}
/* a picture on the page. In the paper, it's printed in ink */
function paint9(c){const k=c.dataset.p,ink='ink'in c.dataset,w=ink?208:320,h=ink?76:88;c.width=w;c.height=h;const x=c.getContext('2d');let q;
 if(k=='sea'||k=='flag')q=[OFF9.beach(k=='flag'),k=='flag'?180:160,20];else q=[ROOMS.at(k=='vane'?'office':k),160,24];
 x.drawImage(q[0],q[1],q[2],320,ink?117:88,0,0,w,h);
 if(k=='vane'){person({f:VANE,yaw:-.25,mood:.2});x.drawImage(FACE,0,0,FN,150,w/2-h*.6,-2,h*1.12,h*1.12*150/FN)}
 if(ink)x.drawImage(OFF9.print9(c,w,h),0,0)}
const picOf=t=>/Lisbon|ship|sea|harbour|sail|boat|tea\b/i.test(t)?'docks':/horse|race|dog/i.test(t)?'track':/police|arrest|prison|thief|stolen/i.test(t)?'police':/train|station/i.test(t)?'station':/bank|bond|fund|gold|mine|share/i.test(t)?'gilt':/hospital|doctor|flats|house|street/i.test(t)?'homes':'hall';
const post9=(h,p,pic,date,more='')=>`<div class="news"><div class="mast9">The Evening Post</div><small><span>${DAYS[S.day]} ${DATE(S.day)} ${date9(S.day).getFullYear()}</span><span>Two cents</span></small><h3>${h}</h3><canvas class="pic9" data-ink data-p="${pic}"></canvas>${p?`<p>${p}</p>`:''}${more}${date?'<div class="cols9" aria-hidden="true"><i></i><i></i><i></i></div>':''}</div>`;
/* a postage stamp, for an old envelope */
function stamp9(ic){const c=document.createElement('canvas');c.className='stamp9';c.width=44;c.height=44;const x=c.getContext('2d');x.fillStyle='#f3e8cc';x.fillRect(1,1,42,42);for(let i=0;i<11;i++)for(const[a,b]of[[i*4+1,0],[i*4+1,42],[0,i*4+1],[42,i*4+1]])x.clearRect(a,b,2,2);x.fillStyle='#46707c';x.fillRect(5,5,34,34);x.fillStyle='#6d98a0';x.fillRect(6,6,32,32);x.drawImage(OFF9.thing(ic),6,6);return c}

/* ================= Awards ================= */
const award9=a=>`The ${a.n} Award`,pts9=n=>n.toLocaleString('en-US');
/* a brass plate slides in when you've earned one */
let plq9=0;
function plaque9(){if(plq9||!S||!S.awN?.length||FAST)return;if(!$('#over').hidden&&$('#over').classList.contains('play9'))return;const a=AW9[S.awN.shift()];if(!a)return;plq9=1;const o=$('#aw9');o.innerHTML=`<div><small>You’ve earned</small><b>${award9(a)}</b><span>${a.how}</span></div><em>+${a.p}</em>`;o.prepend(copy(OFF9.thing(a.ic)));o.hidden=false;o.className='';void o.offsetWidth;o.className='in';sfx.win(true);setTimeout(()=>{o.className='out';setTimeout(()=>{o.hidden=true;plq9=0;plaque9()},400)},4600)}
/* the cabinet */
function cabinet(){if(typeof mode!='undefined'&&S?.tut)return;const d=$('#cab9'),now=S&&mode!='intro'?S.aw||[]:[],ever=rec.aw||{},has9=a=>now.includes(a.id)||ever[a.id],n=AWARD.filter(has9).length;
 d.innerHTML=`<header><h2>Awards</h2><p>${n} of ${AWARD.length} earned</p><button class="alt" id="cabX">Close</button></header><div class="cells9"></div><div class="told9" aria-live="polite"></div>`;const B=d.querySelector('.cells9'),T=d.querySelector('.told9');
 const show=(a,b)=>{for(const q of B.children)q.setAttribute('aria-pressed',q==b);const k=now.includes(a.id),e=ever[a.id];T.innerHTML=`<div><h3>${award9(a)}</h3><p><b>To earn it</b> ${a.how}</p><p><b>What they did</b> ${a.real}</p></div><div class="worth9"><em>+${a.p}</em><span class="${k||e?'yes':''}">${k?mode=='over'?'Earned this time':'Earned in this game':e?`Earned ${e==1?'once':e==2?'twice':e+' times'} before`:'Not earned yet'}</span></div>`};
 AWARD.forEach((a,i)=>{const b=el9('button','','');b.append(OFF9.cell(a,i,has9(a)));b.append(el9('span','',a.n));b.className=has9(a)?'got':'';if(now.includes(a.id))b.classList.add('now');b.setAttribute('aria-label',`${award9(a)}. ${has9(a)?'Earned':'Not earned yet'}`);b.onclick=()=>{sfx.click();show(a,b)};B.append(b)});
 show(AWARD.find(a=>now.includes(a.id))||AWARD[0],B.children[Math.max(0,AWARD.findIndex(a=>now.includes(a.id)))]);d.querySelector('#cabX').onclick=()=>d.close();sfx.paper();d.showModal()}
/* the score, added up in front of you */
async function tally9(P,best,old,fresh){const o=$('#over'),L=o.querySelector('.sums9'),T=o.querySelector('.total9 b'),tick=S,live=()=>S==tick&&mode=='over'&&L.isConnected;let sum=0;const rows=[[`${S.score} day${S.score>1?'s':''} at the desk`,P.days],...(P.won?[['Paid Mr Vane every penny',P.won]]:[]),...(P.hard?[[`Mr Vane’s terms, number ${S.hard}: ${TERMS[S.hard].n}`,P.hard]]:[]),...(S.aw||[]).map(id=>[award9(AW9[id]),AW9[id].p,AW9[id],fresh.includes(id)])];
 if(!(S.aw||[]).length)rows.push(['No awards this time',0]);
 for(const[t,n,a,nw]of rows){if(!live())return;const r=el9('div',a?'aw':'','');if(a)r.append(copy(OFF9.thing(a.ic)));const s=el9('span','',t);if(nw)s.append(el9('i','','New'));r.append(s,el9('b','',n?`+${pts9(n)}`:''));L.append(r);L.scrollTop=L.scrollHeight;const from=sum;sum+=n;if(n)sfx.coin();if(!FAST)for(let k=1;k<=6;k++){T.textContent=pts9(Math.round(from+(sum-from)*k/6));await wait(rows.length>8?28:50)}T.textContent=pts9(sum)}
 if(!live())return;o.querySelector('.best9').textContent=best?old?`That’s your best yet. It was ${pts9(old)}.`:'That’s the score to beat.':sum==old?'That’s the same as your best.':`Your best is ${pts9(old)}.`;if(best)sfx.win(true);
 const N=rows.length>7?[]:shuf(AWARD.filter(a=>!S.aw?.includes(a.id)&&!rec.aw?.[a.id]&&(a.id!='fastow'||S.won))).slice(0,2);if(N.length)o.querySelector('.next9').innerHTML=`<h4>To try next time</h4>${N.map(a=>`<p><b>${a.n}, +${a.p}.</b> ${a.how}</p>`).join('')}`}
