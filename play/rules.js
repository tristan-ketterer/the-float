/* The rules. No drawing in here: the page and the test players both use the same functions. */
let rnd=Math.random;const pick=a=>a[rnd()*a.length|0],shuf=a=>{a=[...a];for(let i=a.length;i--;){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const $$$=n=>(n<0?'-':'')+'$'+Math.abs(Math.round(n)).toLocaleString('en-US'),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const low=i=>{const n=ITEMS[i].n;return /^(Napoleon|Desmond)/.test(n)?n:n[0].toLowerCase()+n.slice(1)};
const W5=['Monday','Tuesday','Wednesday','Thursday','Friday'],DAYS=Array.from({length:3000},(_,i)=>W5[i%5]),LAST=9,DAYLEN=480,DEBT=35000,RENT=Array.from({length:3000},(_,d)=>[200,400,700,1000,1400,1500,1700,1900,2100,2400][d]??2400+(d-9)*600);
/* the one thing to do: pay all of it by the second Friday. After that, you can stay on, and see how long you last */
const goal9=s=>s.paidV+s.debt,left9=s=>s.won?4-s.day%5:LAST-s.day,partner=d=>Math.round(20000*1.9**(Math.floor(d/5)-2)/1000)*1000,auditDue=s=>!!s.won&&s.day%10==4&&s.day>10;
/* some things only get harder during the first week */
const D4=s=>Math.min(4,s.day)+Math.max(0,s.day-9)*.15,date9=d=>new Date(1957,5,3+d+2*Math.floor(d/5)),MON=['January','February','March','April','May','June','July','August','September','October','November','December'],mon9=d=>MON[date9(d).getMonth()],dnum=d=>date9(d).getDate(),dfull=(d,n=0)=>{const t=date9(d);t.setDate(t.getDate()+n);return`${t.getDate()} ${MON[t.getMonth()]} ${t.getFullYear()}`};
/* Mr Vane's terms. Every time you beat him, the next game can be harder. Each one adds to all the ones before it */
const TERMS=[{n:'The usual terms',t:'$35,000 by the second Friday.'},
 {n:'Interest',t:'Mr Vane wants $40,000.'},
 {n:'An empty till',t:'You start with $300.'},
 {n:'A small town',t:'Many more people know each other.'},
 {n:'A new landlord',t:'The rent is half as much again.'},
 {n:'Two lamps lit',t:'The police already know about you.'},
 {n:'No time to think',t:'You get less time to answer.'},
 {n:'More interest',t:'Mr Vane wants $50,000.'},
 {n:'Loose talk',t:'If two people find out, you lose. Not three.'}];
const hard9=(s,n)=>(s.hard||0)>=n,debt0=h=>h>=7?50000:h>=1?40000:DEBT,limit9=s=>hard9(s,8)?2:3,rent9=s=>hard9(s,4)?Math.round(RENT[s.day]*.15)*10:RENT[s.day],THREE=s=>limit9(s)<3?'two':'three';
/* one race a night */
const DOGS=[{n:'Soup',o:2,p:.43},{n:'Mayor’s Boy',o:3,p:.29},{n:'Lady Luck',o:5,p:.17},{n:'Biscuit',o:8,p:.11}];
const DATE=d=>`${dnum(d)} ${mon9(d)}`;

function start(first,hard=0){const s={first:!!first,hard,day:-1,t:0,cash:hard>=2?300:800,debt:debt0(hard),ppl:{},rel:[],web:[],items:[],hot:[],heat:hard>=5?2:0,flat:[],lat:[],notes:[],dead:[],dud:[],used:[],next:[],lies:0,took:0,ph:'day',hist:[],rep:3,tonight:[],cuts:[],eveN:[],own:{},lv:{index:0,charm:0,bank:0,wire:0},one:{},memo:{},book:[],fix:null,tip9:null,...world()};
 for(const d of Object.values(PEOPLE))s.ppl[d.id]={id:d.id,n:d.n,home:pick(HOMES),spot:pick(SPOTS),told:{},line:{},doubt:0,owed:0,put:0,conned:0,covers:0,rolls:0,day:null,met:false,log:[]};
 s.ppl.doyle.spot=s.ppl.plum.spot=SPOTS[0];s.ppl.wife.home=s.ppl.hubby.home;
 s.under=pick(['ron','kev','nico','sal','gloria','bea']);openMarket(s);s.items=shuf(['gin','biscuits','umbrella','tea','jam','flowers','hat','cosh','trophy']).slice(0,2);
 const L=Object.values(s.ppl);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if((a.home==b.home||a.spot==b.spot)&&rnd()<(hard>=3?.9:.62))s.rel.push(a.id+'|'+b.id)}
 for(const k of['flat1|flat2','hubby|wife'])if(!s.rel.includes(k))s.rel.push(k);
 if(first){s.ppl.joan.home=s.ppl.bell.home;if(!s.rel.includes('bell|joan'))s.rel.push('bell|joan');const L=['bell','collect','joan','slope','chuck','mick'];s.used.push(...L);s.next=L.map(id=>({id,k:id=='bell'||id=='joan'?'new':'odd'}))}else s.next=line(s,0);morning(s);return s}
const D=p=>PEOPLE[p.id]||{},isP=q=>q.k!='post'&&q.k!='call',waiting=s=>s.queue.filter(isP).length,met=s=>Object.values(s.ppl).filter(p=>p.met),knows=(s,p)=>s.rel.filter(r=>r.split('|').includes(p.id)).map(r=>s.ppl[r.split('|').find(x=>x!=p.id)]);

/* ---------- small effects ---------- */
/* every pound in and out is written down, with the reason */
function book(s,n,why){n=Math.round(n);if(n)s.book.push({d:s.day,n,why})}
function pay(s,n){s.cash=Math.max(0,s.cash+Math.round(n));if(n>0)s.took+=Math.round(n)}
function gain(s,i,h,f){s.items.push(i);if(h)s.hot.push(i);if(f)s.dud.push(i)}
function lose(s,i){const k=s.items.indexOf(i);if(k>=0)s.items.splice(k,1);const h=s.hot.indexOf(i);if(h>=0&&!s.items.includes(i))s.hot.splice(h,1);const f=s.dud.indexOf(i);if(f>=0)s.dud.splice(f,1)}
const heat=(s,n)=>s.heat=Math.max(0,s.heat+(n>0&&s.reg&&s.reg.st=='crew'?n/2:n)),hot=s=>s.items.filter(i=>s.hot.includes(i)),doubt=(s,p,n,why,top=3)=>{const a=p.doubt;p.doubt=n>0?Math.max(a,Math.min(top,a+n)):cl(a+n,0,3);if(p.doubt>a)p.log.push({d:s.day,n:p.doubt,why:why||s.cause||'began to wonder about you'})};
const truth=s=>met(s).filter(p=>p.doubt==3&&!p.quiet);
const later=(s,d,f)=>s.lat.push({d:s.day+d,f}),proof=s=>s.items.filter(i=>ITEMS[i].k=='proof');
const best=(s,f,n)=>[...new Set(s.items)].filter(f).sort((a,b)=>ITEMS[b].v-ITEMS[a].v).slice(0,n);
function owe(s,p,amt,days){p.owed+=Math.round(amt/10)*10;p.due=s.day+days}
/* why somebody needs their money today. Nobody gives the same reason twice */
const NEEDIT=['I’ve told the man at the garage I’ll pay him this afternoon.','My daughter’s getting married on Saturday. To a drummer. I’d still like to pay for it.','I’ve seen a coat.','The roof man’s standing outside my house with his arms folded.','I’ve promised to buy the round tonight. All of them.','It’s my sister. She’s found out that I’ve got money.','I’ve put a deposit on a donkey.','They’re coming for the piano at four.','I’ve decided to see the sea.','The dentist won’t do the other half until I’ve paid for the first half.','I’d like to look at it for a bit. That’s all.','My landlord knows what day it is, too.','I’m buying my husband a boat. It’s so that he’ll go away in it.','There’s a horse. I can’t say any more than that.'];
function needit(s){s.needs||=shuf(NEEDIT);return s.needs.length?s.needs.pop():pick(NEEDIT)}
function sell(s,f,price,sub,n=4){return best(s,f,n).map(i=>({tag:'Sell',pic:i,t:ITEMS[i].n,x:cap(sub(i)),go:()=>{const r=price(i);if(r.v){if(i=='fakeart'&&r.v>=1000)did(s,'art');lose(s,i);pay(s,r.v);return{s:r.s,x:`+${$$$(r.v)}. ${r.x}`}}if(r.heat)heat(s,r.heat);return r}}))}
const cap=t=>t[0].toUpperCase()+t.slice(1);
function learn(s,n){const L=shuf(s.rel.filter(r=>!s.web.includes(r)&&r.split('|').every(i=>s.ppl[i].met||soon(s,i))&&r.split('|').some(i=>s.ppl[i].met))).slice(0,n);s.web.push(...L);return L.length?L.map(r=>{const[a,b]=r.split('|');return`${s.ppl[a].n} knows ${s.ppl[b].n}.`}).join(' '):'Nobody you’ve met knows anybody else. As far as anyone can tell.'}
const soon=(s,i)=>s.next.some(q=>q.id==i)||s.queue.some(q=>q.id==i);
function plan(s){if(s.nx===undefined){s.nx=null;if(rnd()<.9&&!(s.first&&s.day==0)){const c={};for(const p of met(s))for(const t in p.told)if(NEWS[p.told[t]]&&!s.dead.includes(p.told[t]))c[p.told[t]]=(c[p.told[t]]||0)+1;const L=Object.keys(c).sort((a,b)=>c[b]-c[a]);if(L.length)s.nx=rnd()<.75?L[0]:pick(L)}}return s.nx}
function press(s,p){const T={...p.told};later(s,1,()=>{let g=0,b=0;for(const q of met(s))if(q!=p)for(const t in T)if(q.told[t]&&q.told[t]!='seen'){if(q.told[t]==T[t]){doubt(s,q,-1);g++}else{doubt(s,q,1,'read your interview, and it wasn’t what you’d told them');b++}}return`Miss Ash printed your interview. ${b?`It isn’t what you told ${b==1?'one of your clients':b+' of your clients'}.`:g?'It matches what you told everyone.':'Nobody you know seems to have read it.'}`});return{s:'Lovely. It’ll be in tomorrow’s paper.',x:'By breakfast, everyone will have read it.'}}

/* ---------- who comes to the door ---------- */
const ONCE=['slope','lenny','hubby','wife','lady','gang','flat1','flat2','banker','finch','vera','celeste','fix','barnaby','bridge','bose','grey','ash'];
/* after two weeks you've met the whole town, so people start coming back. Clients remember what you told them */
function again9(s,day){const busy=id=>s.next.some(q=>q.id==id)||s.queue?.some(q=>q.id==id)||(s.refs||[]).some(q=>q.id==id)||s.visits.some(q=>q.id==id);s.used=s.used.filter(id=>{const p=s.ppl[id],d=PEOPLE[id];if(ONCE.includes(id)||onCrew(s,id)||busy(id)||(p.last??0)>day-(day>9?6:3))return true;if(INV.includes(d)&&(p.owed||p.doubt>2&&!p.quiet||p.quiet&&(p.last??0)>day-9))return true;return false})}
function line(s,day){if(day>9||day>3&&INV.filter(d=>!s.used.includes(d.id)).length<5)again9(s,day);const ok=d=>d.id!='slope'&&!onCrew(s,d.id)&&!s.used.includes(d.id)&&!(d.d&&(day<d.d[0]||day>d.d[1]+5&&(day<10||ONCE.includes(d.id))))&&(!d.need||d.need(s)),n=[2,2,3,2,2,2,2,2,2,2][day]??2,inv=shuf(INV.filter(ok)),odd=shuf(ODD.filter(ok));
 const a=day==0?[PEOPLE.bell,...inv.filter(d=>d.id!='bell').slice(0,2)]:inv.slice(0,n),b=odd.slice(0,2);const must=odd.find(d=>d.need);if(must&&!b.includes(must))b[0]=must;
 const L=shuf([...a.slice(1),...b]);const out=day==0?[a[0],...L]:shuf([...a,...b]);
 const riv=shuf(RIVAL.filter(d=>!s.used.includes(d.id))).slice(0,rnd()<.6?1:0);if(s.first&&day==1)riv[0]=PEOPLE.tapp;else if(s.first&&day==0)riv.length=0;for(const d of riv)out.splice(1+(rnd()*out.length|0),0,d);
 s.used.push(...out.map(d=>d.id));if(day==0)out.splice(3,0,PEOPLE.slope);return out.map(d=>({id:d.id,k:INV.includes(d)?'new':RIVAL.includes(d)?'papers':'odd'}))}

/* ---------- a new day ---------- */
function morning(s){s.day++;s.pt=(s.pt||0)+DAY9;s.t=0;s.ph='day';s.v=null;const N=s.notes=[];const nw=s.day?plan(s):null;s.nx=undefined;s.paper=nw?NEWS[nw]:s.day?pick(QUIET):'DESMOND PYM NOT SEEN SINCE FRIDAY. His fund “is fine”, says a note on his door.';
 const back=[];if(nw){s.dead.push(nw);if(s.dead.length>8)s.dead.shift();const L=met(s).filter(p=>p.told[VER[nw].topic]==nw);L.forEach(p=>doubt(s,p,1,`read the paper, and saw that Desmond’s story about ${TOPIC[VER[nw].topic].name=='The money'?'the money':ABOUT9[VER[nw].topic]} couldn’t be true`.replace('Desmond’s','your'),2));shuf(L).slice(0,2).forEach(p=>back.push({id:p.id,k:'caught',c:{topic:VER[nw].topic,a:nw,news:nw}}));}
 for(const l of s.lat.filter(l=>l.d==s.day)){const c=s.cash,x=l.f(),n=s.cash-c;book(s,n,x);N.push({x,n})}s.lat=s.lat.filter(l=>l.d>s.day);
 if(s.day){for(const g of gossip(s))back.push(g);
  if(s.rupert&&s.ppl.lady.doubt<3&&!away9(s,'lady')){pay(s,700);book(s,700,'Lady Ashworth, for Rupert');N.push({x:'Lady Ashworth sent $700 “for warm socks, Rupert”.',n:700})}
  s.cuts=s.cuts.filter(c=>{const n=s.ppl[c.id].n;if(rnd()<.2){if(rnd()<.6){heat(s,1);N.push(`${n} was arrested last night, and mentioned your name.`)}else N.push(`${n} was arrested last night, and didn’t say a word about you.`);return false}pay(s,c.w);book(s,c.w,`${n}’s share for you`);N.push({x:`${n} left ${$$$(c.w)} under your door, as agreed.`,n:c.w});return true});
  if(s.hobbs)N.push('Miss Hobbs says: '+learn(s,2));
  worldNight(s,N);
  if(s.pi===s.day){s.pi=null;const bad=met(s).filter(p=>p.doubt==2&&!p.quiet).map(p=>p.n),u=s.ppl[s.under];N.push(`The detective is back. ${learn(s,6)}${bad.length?` ${bad.join(' and ')} ${bad.length>1?'are':'is'} very close to working you out.`:''} ${u.met||soon(s,u.id)?`And ${u.n} is a police officer.`:'None of your clients is a police officer.'}`)}}
 const T=truth(s),kn=T.length,fresh=T.filter(p=>!p.said9);fresh.forEach(p=>p.said9=1);
 if(fresh.length&&kn<limit9(s))N.push(`${list(fresh.map(p=>p.n))} ${fresh.length>1?'know':'knows'} there’s no money. ${kn==1?`That’s one person. When ${THREE(s)} know, it’s over.`:'That’s two people. One more, and it’s over.'}`);
 {const h9=raidAt(s)-Math.floor(s.heat);if(h9==2)N.push('A grey car is parked across the street. It was there yesterday.');if(h9==1)N.push('There are two grey cars across the street now. Nobody has got out. One more thing goes wrong, and they’ll come for you in the morning.')}
 marketDay(s);s.slots=0;s.rings=s.day?shuf([60,130,200,270,340,400]).slice(0,3).sort((a,b)=>a-b):s.first?[]:[200];s.pok=0;
 if(kn>=limit9(s)){if(!slip9(s))return over(s,'mob');N.push(SLIP9);back.splice(0,back.length,...back.filter(b=>!s.ppl[b.id].quiet))}week9(s,N);s.raid=s.heat>=raidAt(s)?1:0;if(s.wash>1&&s.heat<1)did(s,'clean');judge9(s);
 const due=met(s).filter(p=>p.owed&&p.due<=s.day&&!back.some(b=>b.id==p.id)).map(p=>({id:p.id,k:'due'}));
 const seen=new Set();s.queue=[...shuf([...back,...due]).filter(q=>!seen.has(q.id)&&seen.add(q.id)),...s.next];
 /* angry and owed people don't wait their turn, but they do let a stranger or two in first */
 if(s.day)for(let i=0;i<2&&s.next.length;i++)s.queue.splice(1+i*2,0,s.queue.pop());
 for(const x of s.visits.filter(x=>x.d<=s.day))s.queue.splice(1,0,{id:x.id,k:'odd'});s.visits=s.visits.filter(x=>x.d>s.day);
 s.next=[];taleDay(s,N);if(s.day)s.queue.unshift({id:'post',k:'post'})}
/* two stories only clash if both were really told, and neither one explains the other */
const clash=(a,b)=>VER[a]&&VER[b]&&a!=b;
/* overnight, people who know each other talk */
function gossip(s){const back=[],hit=new Set();for(const r of shuf(s.rel)){const[a,b]=r.split('|').map(i=>s.ppl[i]);if(!a.met||!b.met||a.quiet||b.quiet)continue;
  const same=[],diff=[];for(const t in a.told)if(b.told[t]&&a.told[t]!='seen'&&b.told[t]!='seen'){if(clash(a.told[t],b.told[t]))diff.push(t);else if(a.told[t]==b.told[t])same.push(t)}
  const sure=s.first&&s.day==1&&r=='bell|joan';if(sure&&same.length&&!diff.length)s.notes.push('Mrs Bell and Joan Pike talked about you all evening. Their stories matched. They both trust you a little more.');
  if(diff.length&&(sure||rnd()<.85)&&!hit.has(a.id)&&!hit.has(b.id)){const t=pick(diff);if(!s.web.includes(r))s.web.push(r);for(const[p,o]of[[a,b],[b,a]])doubt(s,p,1,`compared notes with ${o.n} about ${ABOUT9[t]}. You’d said ${VER[p.told[t]]?.k||'one thing'} to one of them, and ${VER[o.told[t]]?.k||'something else'} to the other`,p.doubt==2?3:2);const[p,o]=rnd()<.5?[a,b]:[b,a];hit.add(a.id);hit.add(b.id);back.push({id:p.id,k:'caught',c:{topic:t,a:p.told[t],b:o.told[t],o:o.id}})}
  else if(same.length&&!diff.length){if(rnd()<.5)doubt(s,a,-1);if(rnd()<.5)doubt(s,b,-1)}}
 /* the longer someone waits for their money, the more they wonder */
 for(const p of met(s))if(p.put&&p.owed&&!p.paid&&!p.quiet&&p.doubt<3&&rnd()<.10+.05*D4(s)+.06*(3-s.rep))doubt(s,p,1,'was still waiting for their money',2);
 for(const p of met(s).filter(p=>p.doubt==3&&!p.quiet)){for(const q of knows(s,p))if(q.met&&q.doubt<3&&!q.quiet&&rnd()<.6)doubt(s,q,1,`was warned about you by ${p.n}`,2);if(!p.told9){p.told9=1;if(!back.some(b=>b.id==p.id))back.push({id:p.id,k:'angry'})}}
 return back.slice(0,4)}

/* ---------- one visit ---------- */
const BASE=[.185,.024];
/* the more lies people still believe, the better known the fund is, and the more they bring */
const fame9=s=>1+.03*Math.min(14,Math.max(0,cards(s)-1-met(s).reduce((a,p)=>a+(p.doubt>2?0:p.covers),0)));
function greet(s){const q=s.queue.shift();if(!isP(q)){const c=q.k=='call',v=s.v={id:q.id,k:q.k,p:{id:q.id,n:c?'The telephone':'This morning’s post',told:{},line:{}},step:c?'ring':'post',say:'',x:'',call:q.call,amt:0,looked:true};if(!c)v.mail=mail(s);return v}
 const p=s.ppl[q.id],d=D(p);p.met=true;p.day??=s.day;const twice=q.k=='new'&&p.last!==undefined&&p.last<s.day;p.last=s.day;if(twice){p.paid=p.rolls=p.parted=p.put=p.said9=p.told9=0;if(p.quiet||p.covers>1){p.quiet=false;p.covers=0;p.doubt=Math.min(p.doubt,1)}}const v=s.v={id:q.id,k:q.k,p,looked:false,step:q.k,say:d.say,x:'',c:q.c,amt:0};
 const T=s.first&&s.day==0&&TEACH[q.id];if(T){v.T=T;v.say=T.say;if(q.id=='collect')v.stock=[['telescope',90],['clock',85,1],['medal',60],['urn',55]].map(([i,c,f])=>({i,c,fake:!!f,mark:canFake(i)?markOf(i,!!f):null}))}
 if(q.k=='new'||(q.k=='odd'&&d.asks)){v.asks=[...(d.asks||[])];if(q.k=='new')while(v.asks.length<(s.day>1&&rnd()<.6?2:1))v.asks.push(pick(Object.keys(TOPIC).filter(t=>!v.asks.includes(t))));v.after=q.k=='new'?'money':'odd';
  const m=(BASE[0]+s.day*BASE[1])*(has(s,'talk2b')?1.2:1)*REP[s.rep][1]*fame9(s)*(s.ad==s.day?1.35:1)*(s.heard==s.day?.75:1)*(s.lv.charm>2?1.25:1)*(s.one.claque==s.day?1.25:1);if(q.k=='new'){v.max=Math.round(d.m[1]*m*(p.ref||1)/50)*50;v.amt=Math.round(d.m[0]*m*(p.ref||1)*(.8+rnd()*.5)/50)*50;v.a0=v.amt;v.nerve=3+(s.lv.charm>1?1:0)+(s.one.decoy==s.day?1:0)+(rnd()*2|0)-(s.rep<2?1:0)-(s.dark==s.day?1:0)-(s.heard==s.day?1:0);v.rate=1.3;if(s.heard==s.day)v.say='I heard shouting. Is everything all right in here? '+v.say;p.save=v.max}if(twice){v.twice=1;v.say=pick(['Me again. I’ve saved up a bit more since last time.','I came before, do you remember? My cousin says I ought to put in more.','I was going to buy a caravan. Then I thought of you.','I’ve sold the piano. Here I am again.'])}ask(s)}
 if(d.say9)v.say=d.say9(s);if(q.k=='due'){v.say=pick([`I’ve come for my ${$$$(p.owed)}.`,`It’s ${DAYS[s.day]}. You said ${DAYS[s.day]}. ${$$$(p.owed)}, please.`,`I’ll need the ${$$$(p.owed)} today, if that’s all right.`])+' '+needit(s);if(p.late)v.say=`You said yesterday. I’ll have my ${$$$(p.owed)} now, please.`;delete p.late;if(p.hard)v.say=`${$$$(p.owed)}. Now.`}
 if(q.k=='papers'){v.doc=forge(s,d);v.hid=v.out=1}if(q.id=='slope')v.say=s.cyr&&p.day!=s.day?'I shouldn’t be here, after what you did. But I’ve got rent to pay too. The prices have gone up. You know why.':p.day==s.day?'Cyril Slope. I did Desmond’s accounts, until they took my certificate away. Have a look in the suitcase. You can’t afford most of it. Not yet.':pick(['You rang. Everything’s new. New to you, I mean.','I’ve just come from an office that closes down tonight. They don’t know yet. So I’ve got stock.','Three flights of stairs. That’s what the fee is for. See anything you like?']);
 if(q.k=='caught')caught(s,q.c);
 if(q.k=='angry'){const a=pick(ANGRY);v.say=a.say;v.step='angry';v.ang=a}
 if(q.k=='tale'){v.tl=q.tl;const T=TALE[q.tk](s,p,v);v.say=T.say;v.x=T.x;v.tale={ask:T.ask,o:T.o,out:1};plT(v)}
 else if(s.day||!s.first){if(q.k=='new'&&s.day>1&&!v.twice&&rnd()<.1&&!cop9(s,p)){v.snatch=1;v.x=pick(SNATCH)}else v.x=v.x||tellT(s,p);if(q.k=='new'&&s.dummy==s.day)v.nerve++}
 return v}
/* somebody who's worked it out says what they found. One answer deals with it */
const ANGRY=[
 {say:'I’ve been to the address on your leaflet. It’s a fish shop.',ok:'“We’re upstairs from the fish shop. The bell’s round the side.”',bad:[['“We’ve never printed a leaflet.”','It’s got your name on it. I’m holding it.'],['“You must have gone on a Sunday.”','They sold me a haddock. They were open.']]},
 {say:'I rang the number on my certificate. It’s the speaking clock.',ok:'“That’s our old number. The new one’s being printed now.”',bad:[['“Nobody was in to answer it.”','Somebody answered. She told me it was ten past four.'],['“You haven’t got a certificate.”','I’m looking at it. There’s a gold edge.']]},
 {say:'I asked at the bank. The fund’s account is empty. They let me see.',ok:'“Of course it’s empty. We put the money to work the same day.”',bad:[['“The bank won’t tell you what’s in an account.”','They turned the book round, and I read it.'],['“You asked at the wrong bank.”','It’s the only bank with your name in the book.']]},
 {say:'Your leaflet says your staff are on the sixth floor. I went up. There isn’t a sixth floor.',ok:'“It’s what we call the filing room. It’s downstairs, at the back.”',bad:[['“They’re all at lunch up there.”','Up where? There’s a roof.'],['“You need to take the lift.”','There isn’t a lift either.']]}];
const seesThrough=(d,k)=>d.no==k||(d.also||[]).includes(k);
/* six answers in any order. One is always safe: if a friend of theirs has already been told something that holds up, it's that */
function offer(s,p,t){const d=D(p),K=Object.keys(TOPIC[t].v),good=k=>K.includes(k)&&!seesThrough(d,k)&&!s.dead.includes(k),said={};for(const q of knows(s,p))if(q.met&&q.told[t])said[q.told[t]]=(said[q.told[t]]||0)+1;
 const own=K.includes(p.told[t])?p.told[t]:null,best=(own&&s.v?.twice?own:own&&good(own)?own:0)||Object.keys(said).filter(good).sort((a,b)=>said[b]-said[a])[0]||pick(K.filter(good))||pick(K.filter(k=>!seesThrough(d,k)))||K[0],any=met(s).map(q=>q.told[t]).filter(k=>K.includes(k)&&k!=best),L=[best,...shuf([...new Set(any)]).slice(0,1)];
 return shuf([...L,...shuf(K.filter(k=>!L.includes(k)))].slice(0,4))}
/* the warning light: somebody they know has already been told something else */
function warn9(s,p,t,k){if(s.lv.index<3)return'';const L=knows(s,p).filter(q=>q.met&&!q.quiet&&q.told[t]&&q.told[t]!=k&&q.told[t]!='seen');return L.length?`<i class="warn">${L[0].n} heard something else.</i>`:''}
/* as the money goes down, they say what they really want */
const putDown9=(v,say)=>{const l=v.step=='money'&&D(v.p).put;return v.say=l?`${say} ${l}`:say};
function ask(s){const v=s.v,t=v.asks.shift();if(!t){v.step=v.after;v.q='';if(v.step=='money')v.x=`${v.p.n} puts ${$$$(v.amt)} on your desk.`;return}v.step='ask';v.topic=t;v.q=D(v.p).qs?.[t]||pick(TOPIC[t].q);v.six=offer(s,v.p,t)}
function caught(s,c){const v=s.v;v.step='caught';v.c=c;const a=ABOUT9[c.topic];v.say=c.say9||c.why||(c.news?EXCUSE.news[c.news].say:pick([`I had tea with ${s.ppl[c.o].n} last night. We got on to ${a}. We haven’t been told the same thing, have we?`,`I know ${s.ppl[c.o].n}. We talked about ${a} for an hour. One of us has been lied to.`,`${s.ppl[c.o].n} told me something funny about ${a}. It didn’t match what you told me. So which is it?`]));v.q=''}
/* four ways to explain it. Only one of them fits what you said. The others explain something else */
function covers(s){const v=s.v,c=v.c,key=c.topic+c.a+(c.b||'')+(v.ang?v.ang.say:'');if(v.cv?.key==key)return v.cv.L;const K=Object.keys(TOPIC[c.topic].v),two=VER[c.a]&&VER[c.b]&&c.a!=c.b;let ok,bad;
 if(two){ok=joinUp(c.a,c.b);const P=[];for(const a of K)for(const b of K)if(a<b&&!(a==[c.a,c.b].sort()[0]&&b==[c.a,c.b].sort()[1]))P.push([a,b]);const near=shuf(P.filter(q=>q.includes(c.a)||q.includes(c.b))).slice(0,2),far=shuf(P.filter(q=>!q.includes(c.a)&&!q.includes(c.b))).slice(0,1);bad=[...near,...far].map(q=>joinUp(...q))}
 else{const e=v.ang||(c.news?EXCUSE.news[c.news]:EXCUSE.expert[v.p.id]?.[c.a])||EXCUSE.news[c.a]||ANGRY[0];ok=e.ok;bad=e.bad;}
 const L=shuf([{t:ok,ok:1},...[...new Set(bad)].filter(b=>b!=ok).map(t=>Array.isArray(t)?{t:t[0],re:t[1]}:{t})]);v.cv={key,L};return L}
/* everything you ever tell somebody, in order, for the microphone */
const said9=(s,p,t,l)=>{(s.said9[p.id]||=[]).push({t,l:l.replace(/[“”]/g,''),d:s.day})};
/* an explanation is added to the story. It doesn't replace it */
function covered(s,l,k){const v=s.v,c=v.c,p=v.p,two=c.o&&VER[c.a]&&VER[c.b]&&c.a!=c.b;p.covers++;s.lies++;xp(s,'talk',2);p.doubt=1;const K=two?[c.a,c.b].sort().join('+'):VER[c.a]?c.a:k;p.told[c.topic]=K;p.line[c.topic]=l;said9(s,p,c.topic,l);if(c.o){const o=s.ppl[c.o];if(two){o.told[c.topic]=K;o.line[c.topic]=l;said9(s,o,c.topic,l)}doubt(s,o,-1)}}
/* an explanation buys time, not trust. They stay nervous, and they want their money sooner */
function sooner(s,p){if(!p.owed||p.hard||p.due<=s.day)return'They believe you, but they’ll be listening more carefully from now on.';p.due=s.day+1;return`They believe you. But they want their ${$$$(p.owed)} back ${s.day%5==4?'on Monday':'tomorrow'}, just to be safe.`}
/* the answer that fits always works. The big gamble gets harder each time */
const chance=p=>[1,.9,.7,.45][Math.min(3,p.covers)];

const fine9=s=>has(s,'num2b')?.85:1;
function options(s){const v=s.v,p=v.p,d=D(p),O=[];const end=r=>({...r,end:1});
 if(v.step=='done')return[];if(v.tale)return v.tale.o.map(o=>({min:5,...o,go(){const r=o.go();return v.tale?.out?{...r,end:1}:r}}));
 if(v.doc)return paperOptions(s);if(v.k=='post')return postOptions(s);if(v.k=='call')return callOptions(s);
 if(v.step=='ask'){const T=TOPIC[v.topic];for(const k of v.six)O.push({tag:'Lie',timed:1,t:T.v[k].t,x:warn9(s,p,v.topic,k),min:10,ver:k,go(){return tell(s,k)}})}
 if(v.step=='money'){
  O.push({tag:'Take it',t:`Take ${$$$(v.amt)}`,x:`They’ll want ${$$$(Math.round(v.amt*v.rate*fine9(s)/10)*10)} back on ${DAYS[s.day+due(d)+(has(s,'talk3a')?1:0)]}${Math.floor((s.day+due(d)+(has(s,'talk3a')?1:0))/5)>Math.floor(s.day/5)?', after the weekend':''}.`,main:1,min:10,go(){pay(s,v.amt);p.put+=v.amt;p.conned+=v.amt;owe(s,p,v.amt*v.rate*fine9(s),due(d)+(has(s,'talk3a')?1:0));xp(s,'talk');if(p.id==s.under)later(s,1,()=>{heat(s,3);return`${p.n} gave a statement at the police station last night. They called ${p.n} “Constable”.`});return end({s:pick(['Thank you. You don’t know what this means.','I feel better already.','I’ll tell everyone!']),x:`+${$$$(v.amt)}.${v.amt>=v.max?' That was everything they had.':''}`,take:1})}});
  if(v.amt<v.max)for(const k in PUSH)O.push({tag:PUSH[k][0],t:v.pk?.[k]?PUSH[k][2]:D(p)[k]||PUSH[k][1],push:k,min:15,...(v.snatch?{play:()=>chase9(v),go(w){return snatched(s,w)}}:{go(){return push(s,k)}})})}
 if(v.step=='caught'||v.step=='angry'){
  if(v.step=='angry'){v.c??={topic:Object.keys(p.told)[0]||'des',a:Object.values(p.told)[0]||'lis'}}
  const CV=covers(s),l=CV.find(q=>q.ok).t,k='x'+p.id+(p.covers+1),A=v.step=='angry',c=v.c,inside=!!c.why;
  for(const q of CV)if(!q.gone&&(inside||p.covers<2))O.push({tag:'Explain',timed:1,fit:q.ok,t:q.t,x:'',min:10,lie:1,go(){if(q.ok){covered(s,l,k);if(inside){v.nerve=Math.max(1,v.nerve-1);const say=pick(['…Oh. Oh, I see. That makes sense.','Well, now I feel silly.']);ask(s);return{s:putDown9(v,say),x:v.step=='money'?`They believe you, just about. ${p.n} puts ${$$$(v.amt)} on your desk, and keeps a hand on it.`:'They believe you.',card:1}}return end({s:pick(['So THAT’S why. I knew there was something.','I won’t breathe a word.','That’s exactly what I told my sister.']),x:sooner(s,p),card:1})}s.lies++;said9(s,p,c.topic,q.t);if(has(s,'talk1a')&&s.sec!=s.day){s.sec=s.day;q.gone=1;return{s:q.re||'No. That isn’t what you told us.',x:'They haven’t left yet. You get one more go.',bad:1}}doubt(s,p,2,`didn’t believe you when you said ${q.t}`);return end({s:q.re||'No. That isn’t what you told us. Not either of us.',x:'They don’t believe you.',bad:1})}});
  if(p.put>0&&!A){const m=Math.max(400,Math.round(p.put*.6/50)*50);O.push({tag:'All the way',t:'“You’ve found us out. So let me cut you in.”',x:`They could put in another ${$$$(m)}. Or go straight to the police.`,big:1,min:15,lie:1,go(){if(rnd()<chance(p)-.2){covered(s,'“You’ve found us out. Let me cut you in.”','in'+p.id);pay(s,m);p.put+=m;p.conned+=m;owe(s,p,m*1.5,2);return end({s:'I’m in on it? …I’ve never been in on anything.',x:`+${$$$(m)}. They think they’re part of the scam. They are.`,card:1,take:1})}doubt(s,p,3,'heard it from you, when you offered to cut them in');heat(s,1);fame(s,-1);return end({s:'You’re a CROOK!',x:'You can hear them shouting all the way down the stairs.',bad:1})}})}
  if(c.o){const o=s.ppl[c.o];O.push({tag:'Blame',t:`“${o.n}? Not well, I’m afraid. Gets confused.”`,x:'This works, until those two speak again.',min:10,go(){p.doubt=0;doubt(s,o,rnd()<.65?2:1,`heard that you’d told ${p.n} they were confused`,2);return end({s:'Oh, how sad. I did wonder.',x:`${p.n} feels sorry for ${o.n}. ${o.n} is going to hear about it.`})}})}
  if(!inside){const m=Math.max(200,Math.round((p.owed||p.put)*.35/50)*50);O.push({tag:'Bribe',t:`“Let me give you ${$$$(m)} back today. Just you. Nobody else can know.”`,cost:m,x:'They’d have to keep it to themselves.',min:10,go(){pay(s,-m);if(p.owed)p.owed=Math.max(0,p.owed-m);if(rnd()<(A?.6:.85)){p.quiet=true;p.doubt=Math.min(p.doubt,1);return end({s:'…Just me?',x:`${p.n} folds the money very small, and puts it away.`})}doubt(s,p,1,'took your money, and told people anyway');return end({s:'That was mine to start with.',x:`${p.n} takes it, and tells everybody anyway.`,bad:1})}})}
  if(A&&p.owed)O.push({tag:'Pay',t:`Give back the ${$$$(p.owed)}`,cost:p.owed,min:10,go(){return end(paid(s,p))}});
  for(const i of proof(s).filter(i=>({note:['des','emp'],photo:['des','pot'],will:['des','you']}[i]||[c.topic]).includes(c.topic)))O.push({tag:'Proof',pic:i,t:`Show them ${low(i)}`,x:'This can’t fail. You’ll use it up.',min:5,go(){lose(s,i);covered(s,l,k);if(inside){v.say='Well, if it’s in writing.';ask(s);return{s:v.say,x:'You can’t argue with a stamp.',card:1}}return end({s:'Well, if it’s in writing.',x:'You can’t argue with a stamp.',card:1})}});
  O.push({tag:'Say nothing',t:'Say nothing at all',x:'',min:5,go(){doubt(s,p,1,'asked you to explain, and you said nothing');return end({s:'I see.',x:'They wait for you to say something else. You don’t.',bad:1})}})}
 if(v.step=='due'){const no=()=>{const o=p.owed;p.owed=0;if(p.id=='lenny'){s.debt+=Math.round(o*1.5);return{s:'Mr Vane will be so disappointed.',x:`He adds it to what you owe, and more. You owe him ${$$$(s.debt)} now.`,bad:1}}if(p.id=='banker'){heat(s,2);return{s:'Then I’ll have to ring somebody.',x:'The bank has told the police.',bad:1}}doubt(s,p,3,'came for their money, and you said there wasn’t any');fame(s,-1);return{s:'My whole life’s in that.',x:'They stand there for a while. Then you hear them telling the people on the stairs.',bad:1}};
  O.push({tag:'Pay',t:`Pay ${$$$(p.owed)}`,cost:p.owed,main:1,x:p.hard?'':'Happy people bring their friends.',min:10,go(){return end(paid(s,p))}});
  if(!p.hard){const w=Math.round(p.owed*1.5/10)*10;O.push({tag:'Lie',t:`“It’s still growing. Leave it in, and it’s ${$$$(w)} by ${DAYS[s.day+2]}.”`,x:p.rolls?'They’ve already heard this one.':'You keep the money for now. You’ll owe a lot more.',lie:1,min:15,go(){const ok=rnd()<.80-.26*p.doubt-.24*p.rolls+(d.t=='greed'?.14:0);if(ok){p.rolls++;s.lies++;p.owed=w;p.due=s.day+2;return end({s:pick(['Well… if it’s still growing.','My husband says I’m mad. He’ll see.']),x:`They leave it with you. You now owe them ${$$$(w)}.`,card:1})}if(v.no){doubt(s,p,1,'asked for their money, and you kept talking')}v.no=1;v.nr=1;return{s:'No. I’d like it now, please.',x:'They put their hand out.',bad:1}}});if(v.nr)O.pop();
   if(!v.part){const m=Math.round(p.owed/20)*10;O.push({tag:'Part',t:`“Here’s ${$$$(m)} today, and the rest tomorrow.”`,cost:m,x:'They came for all of it.',min:10,go(){v.part=1;if(rnd()<.85-.2*p.doubt-.2*p.rolls-(p.parted?.4:0)){pay(s,-m);p.owed-=m;p.due=s.day+1;p.parted=1;return end({s:'Half. …All right. Half.',x:`They count it twice. You still owe ${$$$(p.owed)}, tomorrow.`})}doubt(s,p,1,'was offered half of their own money');return{s:'I didn’t give you half.',x:'They don’t pick it up.',bad:1}}})}
   if(!s.bounced&&!v.nochq)O.push({tag:'Cheque',t:`Write a cheque for ${$$$(p.owed)}`,x:'It takes two days to reach the bank. There’s nothing in the bank.',min:5,go(){if(p.doubt>1){v.nochq=1;return{s:'I’d sooner have cash, if it’s all the same.',x:'They put a hand out.',bad:1}}const o=p.owed;p.owed=0;s.lies++;later(s,2,()=>{s.bounced=1;p.owed=o;p.due=s.day;p.quiet=false;doubt(s,p,3,'took your cheque to the bank, and it bounced');heat(s,1);return`${p.n}’s cheque came back from the bank. So did ${p.n}.`});return end({s:'A cheque! Very smart.',x:'They fold it carefully, and put it away.'})}})}
  if(p.owed>s.cash||s.cash<p.owed*1.2)for(const i of best(s,i=>pawnV(i)>=60&&!['passport','safe','fakes'].includes(i)&&!['proof','drink'].includes(ITEMS[i].k),2))O.push({tag:'Pawn',pic:i,t:`“Give me half an hour.” Pawn ${low(i)}`,x:'They’ll be left sitting here while you run to the pawnbroker.',min:30,go(){const g=pawn(s,i);if(v.ran)doubt(s,p,1,'watched you run out to the pawnbroker, twice');const r={s:v.ran?'Where do you keep going?':pick(['Take your time. I’ll wait.','Is that clock right?','I’m not going anywhere.']),x:`+${$$$(g)}. ${p.n} hasn’t moved. Your things have.`};v.ran=1;return r}});
  if(s.items.includes('fakes'))O.push({tag:'Fraud',pic:'fakes',t:'Pay them in fake notes',x:p.owed>4000?'You’ve only got $4,000 of them, but they might not count it.':'They’ll notice. By then it’ll be morning.',min:10,go(){lose(s,'fakes');const o=p.owed;p.owed=0;if(p.id=='lenny'){later(s,1,()=>{s.debt+=o*2;return`Mr Vane found your fake notes. You’ve still got ${$$$(s.debt)} to pay him.`});return end({s:'Lovely doing business.',x:'Oh dear.'})}later(s,1,()=>{doubt(s,p,3,'tried to spend your fake notes');heat(s,1);return`${p.n} tried to spend your notes. The ink came off.`});return end({s:'It smells so new!',x:'It is.'})}});
  O.push({tag:'Refuse',t:'“There isn’t any money.”',x:'You can’t take that back.',min:5,go(){return end(no())}})}
 if(v.step=='odd'){for(const o of d.o(s,p))O.push({min:o.stay?10:20,...o,go(){const r=o.go();return o.stay?r:end(r)}})}
 return O}
const due=d=>d.t=='fear'?1:d.t=='flat'?2:2;
function paid(s,p){if(!p.hard){fame(s,1);did(s,'back')}pay(s,-p.owed);p.owed=0;p.paid=1;p.doubt=0;if(p.hard)return{s:p.id=='lenny'?'Mr Vane says you’re a good boy.':'Thank you. A pleasure.',x:'That’s one less.'};
 xp(s,'nerve');const f=shuf(knows(s,p).filter(q=>!s.used.includes(q.id)&&INV.includes(PEOPLE[q.id])))[0]||shuf(INV.filter(d=>!s.used.includes(d.id))).map(d=>s.ppl[d.id])[0];if(f){f.ref=1.5;s.used.push(f.id);(s.refs||=[]).push({id:f.id,k:'new'});if(has(s,'talk3b')){const g=shuf(INV.filter(d=>!s.used.includes(d.id)))[0];if(g){s.ppl[g.id].ref=1.5;s.used.push(g.id);s.refs.push({id:g.id,k:'new'})}}}
 return{s:pick(['It’s real! It’s really real!','I’ll be honest, I didn’t think you’d pay.','Wait until I tell everyone.']),x:f?`They’re so pleased that they’re sending ${f.n} tomorrow, with more money.`:'They’ve gone to tell everyone.'}}
function tell(s,k){const v=s.v,p=v.p,d=D(p),t=v.topic,was=p.told[t];s.lies++;if(v.twice&&VER[was]&&was!=k){said9(s,p,t,VER[k].t);caught(s,{topic:t,a:was,b:k,again:1,why:pick(['That isn’t what you told me last time.','Hold on. Last time, you said something else.','No, that’s wrong. I wrote it down, last time.'])});return{s:v.say,x:'',bad:1,card:1}}p.told[t]=k;p.line[t]=VER[k].t;said9(s,p,t,VER[k].t);talkUp(s,k);
 if(v.k=='new'&&!(v.twice&&was==k)&&(seesThrough(d,k)||s.dead.includes(k))){const ex=seesThrough(d,k);caught(s,{topic:t,a:k,why:ex?EXCUSE.expert[p.id]?.[k]?.say||d.why:EXCUSE.news[k].say,news:ex?0:k});return{s:v.say,x:'',bad:1,card:1}}
 let say=pick(['Oh, I see.','Right. Good.','Ah. That explains it.','Lovely.']);if(d.yes==k){v.amt=Math.min(v.max,Math.round(v.amt*1.4/50)*50);v.nerve++;say={bonds:'Oh, thank goodness. Something sensible.',race:'HORSES! I knew it!',mine:'Gold? Actual gold?',flats:'By the river? I’ve always wanted something by the river.',dead:'Dead! How marvellous. I mean, how sad. I shall sing.',lis:'Lisbon! Good. A man should be near the sea.',doc:'A doctor. I could tell. Clean hands.'}[k]||say}
 v.x='';ask(s);return{s:putDown9(v,say),x:v.x,card:1}}
function push(s,k){const v=s.v,p=v.p,d=D(p),ok=d.t==k;(v.pk||={})[k]=1;if(k=='greed')v.rate=Math.max(v.rate,2);v.nerve-=ok||has(s,'talk1b')?1:2;if(ok)xp(s,'talk');
 if(v.nerve<=0){doubt(s,p,1,'felt you were pushing too hard for their money');const x=v.amt;v.amt=0;p.owed=0;return{s:ok?pick(['I think I’ll keep it under the mattress.','I’m going to talk to somebody first.']):`${pick(NOPE[k])} I’m going.`,x:`${ok?'You pushed once too often.':`That was the wrong thing to say to ${p.n}, and you’d run out of chances.`} They snatch the ${$$$(x)} back and go.`,bad:1,snap:1,end:1}}
 const a=v.amt;if(ok)v.amt=Math.min(v.max,Math.round(v.amt*1.6/50)*50);const nm=p.n;v.say=ok?pick({flat:['Oh, stop it. …Do you really think so?','Nobody’s said that to me in years.'],fear:['All right. All right, take it.','I hadn’t even thought of that. Here. Take it.'],greed:['Now you’re talking.','I’ve got more at home. I’ve got more in my SHOE.']}[k]):`${pick(NOPE[k])} ${pick(AGAIN[d.t])}`;
 v.x=(ok?`That was exactly the right thing to say. ${nm} ${pick(LIKE[k])}`:`That was the wrong thing to say to ${nm}. No more money.`)+(v.amt>=v.max?' That’s everything they have.':'')+(s.slick||s.lv.charm>0||v.looked?` ${nm} ${NERVE[cl(v.nerve,1,4)-1+(v.nerve>4?1:0)]}`:'');
 return{s:v.say,x:v.x,more:v.amt-a,hit:ok?k:0}}

/* things you can always do */
function look(s){const v=s.v,p=v.p,d=D(p);v.looked=true;s.t+=10;market(s);v.x=p.id==s.under&&v.k=='new'?'There’s a whistle on a chain, tucked inside the coat.':[d.look,tellT(s,p)].filter(Boolean).join(' ');if(v.step=='money')v.x+=` ${p.n} ${NERVE[cl(v.nerve,1,5)-1]}`;return{s:v.say,x:v.x}}
function whoKnows(s){const v=s.v,p=v.p;s.t+=10;pay(s,-100);v.asked=1;const L=knows(s,p);if(rnd()<.15){doubt(s,p,1,'didn’t like you asking who their friends were');return{s:'I don’t think they’d like me giving out their names.',x:`${p.n} keeps the $100.`,bad:1}}for(const q of L){const r=s.rel.find(r=>r.includes(p.id)&&r.split('|').includes(q.id)&&r.split('|').includes(p.id));if(!s.web.includes(r))s.web.push(r)}v.x=L.length?`${p.n} knows ${list(L.map(q=>q.n))}.`:`${p.n} thinks for a long time, and gives you the $100 back.`;if(!L.length)pay(s,100);return{s:L.length?'For $100? I know everybody.':'…No. Nobody. Isn’t that awful?',x:v.x}}
const list=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' and '+L.at(-1);
const useful=(s,i)=>{const v=s.v,k=ITEMS[i].k;if(!v||v.step=='done'||v.step=='ask'||v.k=='post'||v.k=='call'||v.doc||D(v.p).cop&&k!='drink')return'';const m=v.step=='money',cl9=INV.includes(D(v.p));return k=='drink'?'Pour them one':k=='sweet'?(ITEMS[i].sh=='flower'?'Give them the flowers':'Offer it to them'):k=='pills'?(cl9?'Slip one in their tea':''):k=='scary'?(cl9||v.k!='odd'?'Put it on the desk':''):['shiny','art','antique'].includes(k)?(m&&!v.shown?'Leave it where they can see it':''):''};
function use(s,i){const v=s.v,p=v.p,k=ITEMS[i].k,m=v.step=='money';s.t+=5;market(s);
 if(k=='drink'){lose(s,i);if(m)v.nerve=Math.min(5,v.nerve+2);doubt(s,p,-1);return{s:pick(['It’s a bit early. …Just a small one.','Well, if you’re having one.']),x:`${p.n} settles into the chair.`}}
 if(k=='sweet'){lose(s,i);if(m)v.nerve=Math.min(5,v.nerve+1);doubt(s,p,-1);return{s:'Oh, you shouldn’t have.',x:`${p.n} looks at you differently now.`}}
 if(['shiny','art','antique'].includes(k)){v.shown=1;v.nerve=Math.min(5,v.nerve+1);if(s.hot.includes(i)&&rnd()<.17)later(s,1,()=>{heat(s,1);return'Somebody has described something in your office to the police.'});return{s:v.say,x:pick([`${p.n} looks at ${low(i)}, then at you, then sits back in the chair.`,`${p.n} doesn’t mention ${low(i)}, but keeps looking at it.`])}}
 if(k=='pills'){lose(s,i);const c=Math.round((p.save||p.put||600)*.3/50)*50;pay(s,c);p.conned+=c;if(rnd()<.5)doubt(s,p,2,'woke up in your chair with less money',2);if(v.k=='due'){p.due=s.day+1}return{s:'What a lovely cup of… of…',x:`${p.n} sleeps for twenty minutes. You find ${$$$(c)} in their coat.`,end:1,take:1}}
 if(k=='scary'&&m){const a=v.amt;v.amt=v.max;doubt(s,p,2,'was frightened into handing over their money');heat(s,2);return{s:'…Take it. Take it all.',x:`You put ${low(i)} on the desk. You don’t have to say anything.`,more:v.amt-a}}
 if(k=='scary'){p.quiet=true;p.doubt=1;heat(s,2);return{s:'I didn’t see anything. I was never here.',x:`You put ${low(i)} on the desk. ${p.n} won’t tell anyone, except perhaps the police.`,end:1}}
 return{s:v.say,x:''}}

/* ---------- things for sale, which may not be what they seem ---------- */
const NOTOLD=['fakes','passport','safe','deed','ledger','painting','crown','tea','biscuits','cake','ham','flowers','rose','jam','snake','moon','marked','badge','fakeart','note','photo','will','pills','glassgem','duck'];
function goods(s,i,c,pf,hot){const fake=canFake(i)&&rnd()<pf;return{i,c:Math.max(5,c),fake,hot,mark:canFake(i)?markOf(i,fake):null}}
function goodsOption(s,g,who){const buyIt=()=>{if(s.cash<g.c)return{s:'Come back when you’ve got it.',x:''};pay(s,-g.c);gain(s,g.i,g.hot,g.fake);s.v.stock=s.v.stock.filter(q=>q!=g);return{s:g.hot?'Pleasure. We never met.':'Sold.',x:`You have ${low(g.i)}.${g.hot?' It’s stolen.':''}`,got:g.i}},o={pic:g.i,t:`${ITEMS[g.i].n}, ${$$$(g.c)}`,x:g.hot?'It’s stolen. Don’t let the police see it.':ITEMS[g.i].d,stay:1,price:g.c};
 if(!g.mark||g.known)return{tag:'Buy',cost:g.c,...o,go:buyIt};
 return{tag:'Look',exam:g,min:5,...o,go(how='buy'){if(how=='buy')return buyIt();if(how!='fake')return{s:'Take your time.',x:''};if(g.fake){g.known=1;g.c=Math.max(5,Math.round(ITEMS[g.i].v*.05/5)*5);return who=='Fingers'?{s:`Keep your voice down. All right, ${$$$(g.c)}, and we say no more about it.`,x:'He looks at the door while he says it.'}:{s:`Is it? Well, I didn’t pay much for it either. ${$$$(g.c)}?`,x:'Mr Oakes crosses out the price, and writes a smaller one.'}}s.v.stock=s.v.stock.filter(q=>q!=g);return who=='Fingers'?{s:'Is it? Then it’s for somebody else.',x:`${cap(low(g.i))} goes back inside his coat. It was real.`,bad:1}:{s:'It’s been in that family since before I was born. I’ll hang on to it, thanks.',x:`He wraps ${low(g.i)} up again. It was real.`,bad:1}}}}

/* one line above the choices: what is being decided, and why */
const STORY4={des:'He’s run off with it all, and you can’t say that. Be quick.',pot:'It goes in your drawer, and you can’t say that. Be quick.',you:'You’re his new CFO, and you can’t say that. Be quick.',emp:'They all left when the money did, and you can’t say that. Be quick.'},WANT={des:'where Desmond is',pot:'what happens to the money',you:'who you are',emp:'where everybody is'},ABOUT9={des:'Desmond',pot:'where the money goes',you:'who you are',emp:'this empty office'},ABOUT={des:'Desmond',pot:'the money',you:'yourself',emp:'the empty office'};
function prompt4(s){const v=s.v,p=v.p;if(v.tale)return v.tale.ask;const n=p.n,pl=n.includes(' and ')||n=='The Newtons',is=(a,b)=>pl?b:a;
 if(v.step=='ask')return v.k=='new'?`${n} ${is('has','have')} brought savings to put in the fund, but ${is('wants','want')} to know ${WANT[v.topic]} first. ${STORY4[v.topic]}`:`${n} ${is('wants','want')} to know ${WANT[v.topic]}. ${STORY4[v.topic]}`;
 if(v.step=='money')return v.amt>=v.max?`${n} ${is('has','have')} put ${$$$(v.amt)} on your desk. That’s everything they have.`:`${n} ${is('has','have')} put ${$$$(v.amt)} on your desk. Take it now, or talk them into more. If you push too hard, they’ll leave with all of it.`;
 if((v.step=='caught'&&!v.c.why||v.step=='angry')&&p.covers>1)return`${n} ${is('has','have')} heard two explanations from you already, and ${is('doesn’t','don’t')} want a third. Find another way to stop them telling people.`;
 if(v.step=='caught')return v.c.q9||(v.c.again?`You’ve told ${n} two different things about ${ABOUT[v.c.topic]}, on two different days. Only one of these fits both.`:v.c.why?`${n} ${is('doesn’t','don’t')} believe that. Only one of these answers fits what ${is('they','they')} just said.`:v.c.o?`You told ${n} and ${s.ppl[v.c.o].n} two different things about ${ABOUT[v.c.topic]}. Only one of these fits what you told them both.`:v.c.news?`${n} ${is('has','have')} read the paper. Only one of these answers fits what it said.`:`${n} ${is('has','have')} caught you in a lie about ${ABOUT[v.c.topic]}. Explain it, or find another way to stop them telling people.`);
 if(v.step=='due')return p.hard?`You owe ${n} ${$$$(p.owed)}, and it’s due today. You have ${$$$(s.cash)}.`:`You took money from ${n}, and promised to pay back ${$$$(p.owed)} today. You have ${$$$(s.cash)}.`;
 if(v.step=='angry')return`${n} ${is('knows','know')} there’s no money. When ${THREE(s)} people know, you lose. Only one of these answers fits what they found. Or keep them quiet.`;
 if(v.step=='papers'&&v.out)return`${n} is holding out some papers.`;
 if(v.step=='papers')return`Pay this ${$$$(v.doc.cost)} bill now, and ${n} says you’ll get ${$$$(v.doc.cost*2)} back tonight.`;
 if(v.step=='cornered')return`You’ve got one chance to deal with ${n}. Look at how they’re behaving. Be quick.`;
 if(v.step=='wronged')return`${n}’s papers were real. ${waiting(s)?'Everybody on the stairs is listening.':'The whole street is listening.'} Be quick.`;
 if(v.step=='post')return'Desmond still gets a lot of post.';if(v.step=='sign')return'Desmond isn’t here to sign it.';if(v.step=='bill')return'The electricity board would like some money.';if(v.step=='ring')return'The phone’s ringing. It could be money, or news, or trouble.';
 if(v.step=='call')return v.call.k=='client'?`${v.who} is testing you. Say exactly what you said last time.`:v.call.k=='vane'?`You owe Mr Vane ${$$$(s.debt)}. You have ${$$$(s.cash)}.`:v.call.k=='bose'?'Sergeant Bose is offering to look the other way.':v.call.k=='mark'?'A stranger wants to buy shares by telephone. Talk them up, but don’t frighten them off.':v.call.k=='weil'?'He was the best con man there ever was. He’s 82, and he’s bored.':'Somebody wants to sell you some news about the market.';
 if(v.step=='blackmail')return`You’ve caught ${n} with false papers. What do you want for keeping quiet?`;
 return v.step=='odd'?WHY[p.id]:''}
/* do option n. Returns what happened */
function act(s,o){s.t+=o.min??10;const c0=s.cash,n0=s.v.who||s.v.p.n;const r=thank9(s,o,o.go());heard9(s,o,r);if(o.tag=='Bribe'&&o.cost){xp(s,'nerve');if(has(s,'nerve1b'))pay(s,o.cost*.25)}if(o.tag=='Lie'||o.tag=='Fraud'||o.tag=='Swindle')xp(s,o.tag=='Lie'?'talk':'nerve',.5);book(s,s.cash-c0,`${n0}. ${o.t}`);market(s);judge9(s);const v=s.v;v.say=r.s;if(r.x!==undefined)v.x=r.x;if(v.T){const T=v.T;if(o.tag=='Buy'||o.tag=='Sell'||o.tag=='Bribe'||r.take)v.did=1;if(r.end){const t=o.push?'':v.did?(T.more&&v.amt>v.a0?T.more+' '+T.took:T.took):T.none;if(t)v.x=r.x=[v.x,t].filter(Boolean).join(' ')}}if(r.end){v.step='done';v.q=''}return r}
/* you decide who comes up next. The secretary only ever knows what they look like, and what they do */
function letIn(s,i){const q=s.queue[i];if(!q||!isP(q))return;s.queue.splice(i,1);s.queue.unshift(q)}
function away(s){const v=s.v;s.t+=5;market(s);if(!['odd','new','papers','tale'].includes(v.k))doubt(s,v.p,1,'came to see you, and you sent them away');if(v.tale&&!v.tale.out)fate(s,v.p,'spared');v.step='done';v.q='';v.say=v.k=='new'?'Oh. All right, then.':v.k=='odd'||v.k=='papers'?'Your loss.':'You can’t hide from me forever.';v.x='';return{s:v.say,x:''}}
/* you can shut the door whenever you like. Whatever's left of the day, you can spend in town */
function goOut(s){s.v=null;s.early=Math.floor(Math.max(0,DAYLEN-s.t)/110);return shut(s)}
function leave(s){s.v=null;while(s.queue.length&&!isP(s.queue[0])&&s.t>=DAYLEN)s.queue.shift();if(s.t>=DAYLEN||!s.queue.length)return shut(s);
 if(s.rings.length&&s.t>=s.rings[0]&&isP(s.queue[0])){s.rings.shift();const c=s.dead9==s.day?null:ringer(s);if(c)s.queue.unshift({id:'phone',k:'call',call:c})}}
function shut(s){s.t=Math.max(s.t,DAYLEN);market(s);const L=s.queue.filter(isP);s.left=L.map(q=>s.ppl[q.id].n);for(const q of L){const p=s.ppl[q.id];if(q.k=='tale')tale(s,1,q.id,q.tk,{...q.tl,d:s.day+1});else if(q.k!='new'&&q.k!='odd'&&q.k!='papers')doubt(s,p,1,'waited all day, and you never let them in',q.k=='angry'?3:2);if(q.k=='due'){p.due=s.day+1;p.late=1}}s.queue=[];evening(s)}
function evening(s){s.ph='evening';s.slots=Math.max(1,3+(s.early||0)+(has(s,'nerve3a')?1:0)-(s.heavy||0));s.heavy=0;const B9=s.brk&&s.brk.on?burgle(s,'miss'):null;s.brk=null;const T9=s.tied9&&s.ppl[s.tied9];if(T9)CATCH9.free[2](s,T9);s.tied9=null;s.early=0;s.lostB=0;s.eveN=s.tonight.map(f=>{const c=s.cash,x=f(),n=s.cash-c;book(s,n,x);return{x,n}});if(B9)s.eveN.push({x:B9.x,n:0});if(T9)s.eveN.push({x:`${T9.n} was still tied up by the window. You had to let them go.`,n:0});s.tonight=[];s.bet=false;s.bills=[];const R=rent9(s);s.bills.push(['Rent',R]);const G=[0,.04,.08,.13][s.lv.bank],g9=G?Math.round(Math.min(s.cash,30000)*G):0;if(g9){pay(s,g9);book(s,g9,'Your money, working while you sleep');s.eveN.push({x:s.lv.bank>2?'Zurich pays you for the night':'Cyril’s cousin pays you for the night',n:g9})}{const w=wages(s);if(w)s.bills.push(['Wages for your crew',w])}const t=s.bills.reduce((a,b)=>a+b[1],0);book(s,-Math.min(t,s.cash),'Rent and wages');if(s.cash>=t)pay(s,-t);else{s.debt+=(t-s.cash)*3;s.short=t-s.cash;s.cash=0}s.next=line(s,s.day+1);if(s.refs){s.next.unshift(...s.refs);s.refs=null}brew(s,s.day+1,plan(s))}

/* evenings */
function odds(s){const f=s.fix;let P=DOGS.map(d=>d.p);if(s.drug)P[0]=.02;if(f){const r=P.reduce((a,b,i)=>a+(i==f.dog?0:b),0);P=P.map((p,i)=>i==f.dog?f.p:p/r*(1-f.p))}const t=P.reduce((a,b)=>a+b);return P.map(p=>p/t)}
/* once people hear a race is bent, that dog pays less */
const pays=(s,i)=>s.fix&&s.fix.dog==i&&s.fix.known?Math.min(3,DOGS[i].o):DOGS[i].o;
function race(s,dog,amt){const o=pays(s,dog),P=odds(s);let x=rnd(),w=0;while(w<3&&(x-=P[w])>0)w++;const win=w==dog;pay(s,-amt);if(win)pay(s,amt*o);else if(has(s,'nerve2b')&&!s.lostB){s.lostB=1;pay(s,amt/2)}if(amt>s.cash*.4)xp(s,'nerve',2);book(s,win?amt*(o-1):-amt,`The dogs. You bet on ${DOGS[dog].n}`);s.bet=true;s.slots--;s.fix=s.drug=s.tip9=null;return{w,win,amt,got:win?amt*o:0}}
const pawnV=(i,s)=>Math.max(1,Math.round(ITEMS[i].v*(s&&isFake(s,i)?.08:['passport','safe','fakes'].includes(i)?.3:.55)));
function pawn(s,i){const v=pawnV(i,s);lose(s,i);s.cash+=v;book(s,v,`The pawnbroker, for ${low(i)}`);return v}
const bag=s=>s.items.reduce((a,i)=>a+pawnV(i,s),0);
function hire(s){pay(s,-500);book(s,-500,'The private detective');s.slots--;s.pi=s.day+2}
/* the evening is only long enough for two things */
function pub(s){pay(s,-40);book(s,-40,'A round at The Crown');s.slots--;const e=s.ev.filter(e=>e.d==s.day+1&&e.w.length)[0];let t='';if(e){const w=e.w[0];w.said=1;t=` Somebody at the bar has heard something: “${w.x}”`}return`You buy a few drinks. ${learn(s,2)}${t}`}
const burnt=s=>{s.slots--;heat(s,-1);return'You feed Desmond’s letters into the stove, one at a time. There’s less for the police to find now.'};
const advert=s=>{pay(s,-300);book(s,-300,'An advert in the paper');s.slots--;s.ad=s.day+1;return'“PYM FUND: BETTER THAN A BANK.” It’ll be on page two tomorrow. People should bring more money.'};
const gifts=s=>s.items.filter(i=>['drink','sweet'].includes(ITEMS[i].k)).sort((a,b)=>ITEMS[a].v-ITEMS[b].v);
/* Cyril comes on Monday. After that, he comes if you pay him to */
const FEE=s=>[100,200,300,400,500,600,700,800,900][s.day]||900;
function ring9(s){const f=FEE(s);pay(s,-f);book(s,-f,'Cyril’s call-out fee');s.next.unshift({id:'slope',k:'odd'});s.called=s.day}
/* it isn't too late to pay somebody to forget */
const hushV=p=>Math.max(400,Math.round((p.owed||p.put||500)*.6/50)*50);
function hush9(s,p){const m=hushV(p);pay(s,-m);book(s,-m,`${p.n}, to keep quiet`);s.slots--;p.quiet=true;return`${p.n} doesn’t ask you in. You hand over ${$$$(m)} on the doorstep. “I never met you,” says ${p.n}, and counts it. That’s one less person who’ll talk.`}
const callOn=s=>met(s).filter(p=>INV.includes(D(p))&&Object.keys(p.told).length&&!p.quiet&&!p.paid);
function visit(s,p){s.slots--;const g=gifts(s)[0],d=p.doubt;if(d==3)return`${p.n} opens the door, sees who it is, and shuts it again.`;if(g)lose(s,g);const how=['is delighted to see you.','looks at you for a moment too long, then smiles.','doesn’t want to let you in at first.'][d];
 if(g||rnd()<.5){doubt(s,p,g?-2:-1);return`${p.n} ${how} ${g?`You brought ${low(g)}. `:''}You stay for an hour, and talk about anything but money. It seems to help. ${learn(s,1)}`}return`${p.n} ${how} “It’s late. Is something wrong?” You don’t get past the front step.`}
function porter(s){pay(s,-75);book(s,-75,'The porter');s.slots--;s.asked=s.day;return s.next.map(q=>`${s.ppl[q.id].n} (${low2(PEOPLE[q.id].job)})`)}
const low2=t=>/^(Desmond|Mr|Vane)/.test(t)?t:t[0].toLowerCase()+t.slice(1);

/* how tall and how shaky the pile is. The player sees the pile, not the numbers */
const cards=s=>met(s).reduce((a,p)=>a+(p.doubt>2?0:Object.keys(p.told).length+p.covers+p.rolls),0)+s.flat.length+(s.rupert?1:0);
function lean(s){let c=0;for(const r of s.rel){const[a,b]=r.split('|').map(i=>s.ppl[i]);if(a.met&&b.met&&!a.quiet&&!b.quiet)for(const t in a.told)if(clash(a.told[t],b.told[t]))c++}return cl(c*.05+met(s).reduce((a,p)=>a+(p.quiet?0:[0,.04,.11,.26][p.doubt]),0)+s.heat*.05,0,1)}

/* the end */
function over(s,how){s.ph='over';s.how=how;s.knew=truth(s).map(p=>({id:p.id,n:p.n,log:p.log.slice(-3)}));s.win=!!s.won;const c=s.cons.find(c=>c.k=='country');
 s.end=how!='win'?how:c?'president':s.fallen>2?'king':s.reg.st=='crew'?'crisp':'won';s.score=s.day+1;judge9(s);s.pts=score9(s);return s}
