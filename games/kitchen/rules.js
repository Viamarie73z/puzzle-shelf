/* The game itself, with no drawing in it. An order rides the belt from p=0 to p=1; if it gets there unfinished, that's a strike. */
(function(root){
const PL=typeof require!=='undefined'?require('./menu.js').PLACES:PLACES;
const start=(id,rush)=>({place:PL[id],rush,t:0,pts:0,served:0,strikes:0,max:rush?3:5,streak:0,top:0,orders:[],sel:null,next:.6,n:0,menu:2,news:[],over:false,lost:[],room:.165});
/* it never stops getting faster. warm is how long the easy opening lasts */
const clock=G=>G.t+(G.rush?28:0);
const gap=G=>Math.max(1.2,9.6*G.place.pace/(1+clock(G)/82)),ride=G=>Math.max(13,46*Math.sqrt(G.place.pace)/(1+clock(G)/210));
const say=(G,k,o,x)=>G.news.push({k,id:o?.id,x,o});
const enter=o=>{const s=o.steps[o.i];if(!s){o.st='done';return}o.tm=0;if(s.add){o.st='add';o.need=[...s.add]}else o.st='start'};
const add=G=>{const L=Math.min(G.place.menu.length,G.menu);/* the newest dish shows up more often at first */let d=G.fresh!=null?G.place.menu[G.fresh]:G.place.menu[Math.floor(Math.random()*L)];if(G.fresh==null&&d.i===G.last&&L>2)d=G.place.menu[Math.floor(Math.random()*L)];G.fresh=null;G.last=d.i;
 const o={id:++G.n,d,p:0,i:0,err:0,note:'',steps:d.s.map(s=>s.add?{add:[...s.add]}:s),had:[]};
 if(G.place.mods&&clock(G)>35&&Math.random()<.4){const s=o.steps.find((s,i)=>i&&s.add&&s.add.length>2);if(s){const c=s.add.filter(x=>['cheese','pickle','lettuce','onion'].includes(x));if(c.length){const x=c[Math.floor(Math.random()*c.length)];if(Math.random()<.65){s.add.splice(s.add.indexOf(x),1);o.note='No '+x}else{s.add.push(x);o.note='Extra '+x}}}}
 o.taps=o.steps.reduce((a,s)=>a+(s.add?s.add.length:s.lo!=null?2:1),1);enter(o);G.orders.push(o);if(!cur(G))G.sel=o.id;return o};
const cur=G=>G.orders.find(o=>o.id===G.sel&&o.st==='add');
/* when a plate is full, the hand moves on to the next one that still needs something */
const move=G=>{if(cur(G))return;const o=G.orders.filter(o=>o.st==='add').sort((a,b)=>b.p-a.p)[0];G.sel=o?o.id:null};
const drop=(G,o)=>{G.orders=G.orders.filter(x=>x!==o);if(G.sel===o.id)G.sel=null;move(G)};
const strike=(G,o,why)=>{G.strikes++;G.streak=0;G.lost.push([o.d.n,why]);say(G,'strike',o,why);drop(G,o);if(G.strikes>=G.max){G.over=true;say(G,'over')}};
/* one slip costs time. Spoil the same order again and it's ruined */
const slip=(G,o,why)=>{o.err++;G.streak=0;if(o.err>(G.rush?1:2))return strike(G,o,'ruined');o.p=Math.min(.97,o.p+.06);say(G,'slip',o,why)};
const step=(G,dt)=>{if(G.over)return;G.t+=dt;const want=Math.min(G.place.menu.length,2+Math.floor(clock(G)/(20-G.place.level*1.5)));if(want>G.menu){G.menu++;G.fresh=G.menu-1;say(G,'dish',null,G.place.menu[G.fresh].n)}
 const T=ride(G);for(const o of[...G.orders]){o.p+=dt/T;if(o.st==='run'){o.tm+=dt;const s=o.steps[o.i];if(o.tm>=s.t){if(s.lo!=null){o.st='start';o.tm=0;slip(G,o,'burnt')}else{o.had.push(s.v);o.i++;enter(o);say(G,'ready',o);move(G)}}}if(o.p>=1&&G.orders.includes(o))strike(G,o,'late');if(G.over)return}
 G.next-=dt;if(G.next<=0||!G.orders.length&&G.next>1.2&&G.t>4){if(G.orders.length<6&&(!G.orders.length||Math.min(...G.orders.map(o=>o.p))>G.room)){add(G);G.next=gap(G)*(.85+Math.random()*.3)}else G.next=.15}};
const bin=(G,k)=>{if(G.over)return;let o=cur(G);if(!o){move(G);o=cur(G);if(!o)return say(G,'none')}const i=o.need.indexOf(k);if(i<0)return slip(G,o,k);o.need.splice(i,1);o.had.push(k);say(G,'add',o,k);if(!o.need.length){o.i++;enter(o);move(G)}};
const tap=(G,id)=>{const o=G.orders.find(x=>x.id===id);if(!o||G.over)return;const s=o.steps[o.i];if(o.st==='add'){G.sel=id;return say(G,'pick',o)}if(o.st==='start'){o.st='run';o.tm=0;return say(G,'go',o)}
 if(o.st==='run'){if(s.lo==null)return;const f=o.tm/s.t;if(f<s.lo){/* tapping too soon only matters for a steak ordered a certain way */if(s.want&&f>s.lo*.45){o.st='start';return slip(G,o,'raw')}return say(G,'early',o)}if(f>s.hi){o.st='start';o.tm=0;return slip(G,o,s.want?'overdone':'burnt')}o.had.push(s.v);o.i++;enter(o);say(G,'ready',o);move(G);return}
 if(o.st==='done'){G.streak++;G.top=Math.max(G.top,G.streak);G.served++;const m=1+Math.min(20,G.streak-1)*.05,x=Math.round((o.taps*15+(1-o.p)*60)*m*(G.rush?1.5:1)/5)*5;G.pts+=x;say(G,'serve',o,x);drop(G,o)}};
const total=G=>G.pts+Math.floor(G.t)*5;
const K={start,step,bin,tap,cur,total,gap,ride,PL};root.K=K;if(typeof module!=='undefined')module.exports=K;
})(globalThis);
