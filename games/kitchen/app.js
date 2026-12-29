/* Drawing the kitchen and passing taps on to the rules. */
{
const $=i=>document.getElementById(i),KEY='belt-rush-v1',fmt=n=>Math.round(n).toLocaleString('en-US'),mmss=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
let S={v:1,best:{},rush:false,runs:0,seen:{}},G=null,raf=0,last=0,el=new Map(),paused=false,geo=null,bx=0,ms=0;
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)S={...S,...s}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},LV=['','Easy','Medium','Hard','Hardest'];
const paint=p=>['a','b','c','d'].forEach((k,i)=>document.documentElement.style.setProperty('--'+k,p.c[i]));
const key=id=>id+(S.rush?'!':'');

const menu=()=>{stop();G=null;$('play').hidden=true;$('menu').hidden=false;paint(PLACES.sushi);
 $('mode').innerHTML=[[0,'Relaxed','5 messed-up orders'],[1,'Rush','3 messed-up orders, 1.5x points']].map(([v,n,t])=>`<button data-r="${v}" aria-pressed="${!!v===S.rush}">${n}<small>${t}</small></button>`).join('');
 $('pl').innerHTML=Object.values(PLACES).map(p=>{const b=S.best[key(p.id)];return`<button data-p="${p.id}" style="background:${p.c[0]}"><b>${p.name}</b><i>${LV[p.level]}</i><span>${p.say} ${p.menu.length} dishes.</span>${b?`<span>Best: ${fmt(b.s)} points, ${mmss(b.t)}</span>`:''}<div>${p.bins.slice(0,8).map(k=>svg(IC[k])).join('')}</div></button>`}).join('');scrollTo(0,0)};
$('menu').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.r){S.rush=b.dataset.r==='1';save();return menu()}begin(b.dataset.p)};

const size=()=>{const r=$('belt').getBoundingClientRect(),W=r.width,H=r.height,h=Math.min(170,(H-6)/2),w=Math.min(132,Math.max(104,W*.285));document.documentElement.style.setProperty('--w',w+'px');document.documentElement.style.setProperty('--h',h+'px');const y1=(H/2-h)/2,y2=H/2+(H/2-h)/2,b=y2-y1,L=[W-w-6,b,W-w-6];geo={W,H,w,h,y1,y2,L,all:L[0]+L[1]+L[2]};if(G)G.room=(w+5)/geo.all;
 $('belt').querySelectorAll('.run').forEach((d,i)=>{d.style.top=(i?y2:y1)+h-38+'px'});const t=$('belt').querySelector('.turn');t.style.top=y1+h-38+'px';t.style.height=y2-y1+'px'};
/* along the top, down the side, back along the bottom and out */
const spot=p=>{const{W,w,y1,y2,L,all}=geo;let d=p*all;if(d<L[0])return[6+d,y1];d-=L[0];if(d<L[1])return[W-w,y1+d];return[W-w-(d-L[1]),y2]};
const begin=id=>{G=K.start(id,S.rush);el=new Map();paint(G.place);$('menu').hidden=true;$('play').hidden=false;$('belt').innerHTML='<div class="turn"></div><div class="run"><i></i></div><div class="run"><i></i></div>';
 $('pan').innerHTML=G.place.bins.map(k=>`<button data-k="${k}">${svg(IC[k])}${NAMES[k]}</button>`).join('');size();hud();say('First order coming in');
 if(!S.seen[id]){S.seen[id]=1;save();return how()}run()};
const run=()=>{paused=false;last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)},stop=()=>{paused=true;cancelAnimationFrame(raf)};
const loop=t=>{const dt=Math.min(.1,(t-last)/1000);last=t;K.step(G,dt);news();if(paused)return;const T=K.ride(G);bx=(bx+geo.all/T*dt)%24;const r=$('belt').querySelectorAll('.run i');r[0].style.transform=`translateX(${bx}px)`;r[1].style.transform=`translateX(${-bx}px)`;for(const o of G.orders)place(o);hud();if(ms&&t>ms){ms=0;$('ms').textContent=''}raf=requestAnimationFrame(loop)};
const say=(t,keep)=>{$('ms').textContent=t;ms=keep?0:performance.now()+2200};
let hs='';const hud=()=>{const s=`${fmt(K.total(G))}<small>${mmss(G.t)}${G.streak>1?`  ·  ${G.streak} in a row`:''}</small>`;if(s!==hs){hs=s;$('sc').innerHTML=s}const x=G.max+'/'+G.strikes;if($('st').dataset.x!==x){$('st').dataset.x=x;$('st').setAttribute('aria-label',`${G.strikes} of ${G.max} messed up`);$('st').innerHTML=Array.from({length:G.max},(_,i)=>`<i class="${i<G.strikes?'x':''}">${i<G.strikes?'×':''}</i>`).join('')}};

/* one order: the slip on top, the plate below, and what to tap next */
const stat=o=>[o.st,o.i,o.need?.length,o.had.length,G.sel===o.id,o.note].join();
const draw=(o,b)=>{const s=o.steps[o.i],left=o.st==='add'?[...o.need]:[],now=o.st==='add'?s:null;
 /* show what this step needs; once a step is done, show the next thing to add */
 const want=now?now.add:(o.steps.slice(o.i).find(x=>x.add)||{add:[]}).add,L=[...left],ic=want.map(k=>{let ok=false;if(now){const i=L.indexOf(k);if(i<0)ok=true;else L.splice(i,1)}return svg(IC[k],ok?'ok':'')}).join('');
 const heat=s&&s.lo!=null,lab=o.st==='done'?'Serve!':o.st==='start'?s.v:o.st==='run'?heat?'Take off':s.v.replace(/e?$/,'')+(s.v==='Bag'?'ging':'ing'):'';
 const w=o.steps.find(x=>x.want)?.want,late=b.classList.contains('late');b.className=`or ${G.sel===o.id?'se':''} ${o.st==='done'?'done':''} ${late?'late':''}`;
 b.setAttribute('aria-label',`${o.d.n}${o.note?', '+o.note:''}. ${lab||'Needs '+left.map(k=>NAMES[k]).join(', ')}`);
 b.innerHTML=`<div class="sl"><b>${o.d.n}</b>${o.note?`<em>${o.note}</em>`:''}<div>${ic}</div><small>${o.steps.map((x,i)=>x.v?`<q class="${i<o.i?'ok':''}">${x.want||x.v}</q>`:'').join('')}</small></div><div class="dish">${svg(LOOK[G.place.look](o.had,o.d.n,w))}</div>${lab?`<div class="go">${o.st==='run'?`${heat?`<s style="left:${s.lo*100}%;width:${(s.hi-s.lo)*100}%"></s>`:''}<u></u>`:''}<span>${lab}</span></div>`:''}`};
const place=o=>{let b=el.get(o.id);if(!b){b=document.createElement('button');b.dataset.o=o.id;b.className='or in';$('belt').append(b);b.s='';el.set(o.id,b)}const k=stat(o);if(b.s!==k){b.s=k;draw(o,b);b.u=b.querySelector('u')}const[x,y]=spot(o.p);b.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;if(o.p>.78&&!b.l){b.l=1;b.classList.add('late')}if(b.u&&o.st==='run')b.u.style.width=Math.min(100,o.tm/o.steps[o.i].t*100)+'%'};
const fx=(o,t,no)=>{const[x,y]=spot(o.p),d=document.createElement('div');d.className='fx'+(no?' no':'');d.textContent=t;d.style.left=Math.min(geo.W-50,Math.max(50,x+geo.w/2))+'px';d.style.top=y+geo.h*.45+'px';$('belt').append(d);setTimeout(()=>d.remove(),900)};
const buzz=n=>{try{navigator.vibrate?.(n)}catch(e){}};
const news=()=>{for(const n of G.news){const o=n.o,b=o&&el.get(o.id);if(n.k==='serve'){fx(o,'+'+n.x);if(G.streak%5===0&&G.streak)say(`${G.streak} in a row!`)}else if(n.k==='slip'){fx(o,{burnt:'Burnt!',overdone:'Overdone!',raw:'Too soon!'}[n.x]||'Wrong!',1);say({burnt:'That burned. Start it again.',overdone:'Cooked too long. Start it again.',raw:'It wasn’t done yet. Start it again.'}[n.x]||`${o.d.n} doesn’t take ${NAMES[n.x].toLowerCase()}`);buzz(60);if(b){b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')}const c=$('pan').querySelector(`[data-k="${n.x}"]`);if(c){c.classList.add('no');setTimeout(()=>c.classList.remove('no'),300)}}
  else if(n.k==='strike'){fx(o,n.x==='late'?'Too late!':'Ruined!',1);say(n.x==='late'?`The ${o.d.n.toLowerCase()} never got finished`:`The ${o.d.n.toLowerCase()} was ruined`);buzz([80,60,80])}else if(n.k==='dish')say(`New on the menu: ${n.x}`);else if(n.k==='early')say('Not yet. Wait for the green.');else if(n.k==='none')say(G.orders.length?'Nothing needs that right now. Tap a plate.':'No orders yet');else if(n.k==='over')done()}
 G.news=[];for(const[id,b]of el)if(!G.orders.some(o=>o.id===id)){b.remove();el.delete(id)}};
const show=(t,h)=>{$('dt').textContent=t;$('db').innerHTML=h;if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0};
const HOW={sushi:'When the filling is in, tap the plate to roll it, then tap again to slice it. Both run by themselves, so work on another order while you wait.',burger:'Put the meat on, then tap the plate to grill it. Tap again to take it off when the bar is in the green.',bakery:'Mix the first ingredients, then tap to bake. Take it out while the bar is in the green, then decorate.',steak:'Check how each steak is ordered. The green part of the bar moves for rare, medium and well done.',fast:'Meals have several parts, and some slips have a special request in red. Read before you grab.'};
const how=()=>{stop();show(G.place.name,`<ul><li>The plate with the yellow edge is the one you’re filling. Tap another plate to switch.</li><li>Tap the food its slip shows.</li><li>${HOW[G.place.id]}</li><li>Tap Serve! when it’s done. Don’t let a plate reach the end of the belt.</li></ul><p>One wrong item costs time. Too many on the same plate ruins it. ${G.max} messed-up orders and the kitchen closes.</p><div class="row"><button class="main" data-d="go">${G.t?'Back to work':'Start cooking'}</button></div>`)};
const done=()=>{stop();const s=K.total(G),k=key(G.place.id),b=S.best[k],nb=!b||s>b.s;S.runs++;if(nb)S.best[k]={s,t:G.t,n:G.served};save();setTimeout(()=>show(nb&&b?'New best!':'Kitchen closed',`<div class="big">${fmt(s)}</div><div class="tb"><span>Orders served</span><b>${G.served}</b><span>From orders</span><b>${fmt(G.pts)}</b><span>Time ${mmss(G.t)}</span><b>${fmt(s-G.pts)}</b><span>Longest streak</span><b>${G.top}</b>${b&&!nb?`<span>Your best</span><b>${fmt(b.s)}</b>`:''}</div><p>Messed up: ${G.lost.map(([n,w])=>`${n.toLowerCase()} (${w==='late'?'too late':'ruined'})`).join(', ')}.</p><div class="row"><button class="main" data-d="again">Cook again</button><button data-d="menu">Other restaurants</button></div>`),500)};
const pause=()=>{if(!G||G.over||paused)return;stop();show('Paused',`<p>${G.place.name}. ${G.served} served in ${mmss(G.t)}.</p><div class="row"><button class="main" data-d="go">Keep cooking</button><button data-d="how">How to play</button><button data-d="menu">Quit</button></div>`)};
$('pz').onclick=pause;document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});addEventListener('resize',()=>{if(G)size()});
/* act on the press, not the release, so quick taps never get lost */
const hit=(e,f)=>{if(paused||!G||G.over)return;f();news();if(!G.over)for(const o of G.orders)place(o)};
$('pan').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b)hit(e,()=>K.bin(G,b.dataset.k))});$('belt').addEventListener('pointerdown',e=>{const b=e.target.closest('.or');if(b)hit(e,()=>K.tap(G,+b.dataset.o))});
for(const i of['pan','belt'])$(i).addEventListener('click',e=>{if(e.detail)return;const b=e.target.closest('button');if(b)hit(e,()=>b.dataset.k?K.bin(G,b.dataset.k):K.tap(G,+b.dataset.o))});
$('dlg').addEventListener('cancel',e=>e.preventDefault());$('dlg').onclick=e=>{const d=e.target.closest('button')?.dataset.d;if(!d)return;if(d==='how')return how();$('dlg').close();if(d==='go')run();else if(d==='again')begin(G.place.id);else menu()};
menu();globalThis._K=()=>G;
}
