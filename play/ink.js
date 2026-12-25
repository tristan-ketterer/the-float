/* The brush. People and objects are both painted with this, then dropped onto the pixel grid. */
const INK='2a1822';
const hx=c=>[0,2,4].map(i=>parseInt(c.substr(i,2),16)),mixC=(a,b,k)=>{const p=hx(a),q=hx(b);return p.map((v,i)=>Math.round(v+(q[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const dk=(c,k=.34)=>mixC(c,'1a1220',k),lt=(c,k=.36)=>mixC(c,'f4e2bc',k);
const P2=d=>typeof d=='string'?new Path2D(d):d;
const mv=(p,dx,dy)=>{const q=new Path2D();q.rect(-900,-900,1800,1800);q.addPath(p,new DOMMatrix([1,0,0,1,dx,dy]));return q};
/* o: w edge width, s shadow size, l light size, in(): details that stay inside. Everything is built from flat steps, so it reads as pixels */
function ink(d,c,o={}){const p=P2(d),w=o.w??1.7,s=o.s??2.6,l=o.l??1.1;X.save();X.lineJoin=X.lineCap='round';if(c){X.fillStyle='#'+c;X.fill(p);X.save();X.clip(p);if(o.under)o.under();
 if(s){X.fillStyle='#'+(o.sc||dk(c,.62));X.globalAlpha=.30;for(const k of[2.1,1.35,.75,.3])X.fill(mv(p,-s*k,-s*k*.7),'evenodd')}
 if(l){X.fillStyle='#'+(o.lc||lt(c,.5));X.globalAlpha=.30;for(const k of[2.4,1.2])X.fill(mv(p,w/2+l*k,w/2+l*k),'evenodd')}
 X.globalAlpha=1;if(o.in)o.in();X.restore()}if(w){X.strokeStyle='#'+(o.k||(c?dk(c,.74):INK));X.lineWidth=w*.8;X.stroke(p)}X.restore()}
const pen=(d,c=INK,w=1.2,a=1)=>{X.save();X.globalAlpha*=a;X.lineJoin=X.lineCap='round';X.strokeStyle='#'+c;X.lineWidth=w;X.stroke(P2(d));X.restore()};
const dab=(d,c,a=1)=>{X.save();X.globalAlpha*=a;X.fillStyle='#'+c;X.fill(P2(d));X.restore()};
const EL=(x,y,a,b=a,t=0)=>{const p=new Path2D();p.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),t,0,7);return p};
const RR=(x,y,w,h,k=2)=>{const p=new Path2D();p.roundRect(x,y,w,h,k);return p};
const join=(...a)=>{const p=new Path2D();a.forEach(q=>p.addPath(P2(q)));return p};
/* short parallel pen strokes, the way a comic artist does shade */
const hatch=(x,y,w,h,c,gap=4,a=.5,lw=1)=>{let d='';for(let i=-h;i<w;i+=gap)d+=`M${x+i+h} ${y}L${x+i} ${y+h}`;pen(d,c,lw,a)};
