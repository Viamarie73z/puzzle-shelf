/* Turns the bank into prompts, and checks typed answers. */
const TIER=[{n:'Topsoil',p:10,c:'#8a5430'},{n:'Fool’s gold',p:15,c:'#a88a1e'},{n:'Copper',p:30,c:'#b8602f'},{n:'Silver',p:60,c:'#5f7482'},{n:'Gold',p:85,c:'#b47a00'},{n:'Diamond',p:100,c:'#0b7f96'}];
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/&/g,' and ').replace(/['’.]/g,'').replace(/[^a-z0-9]+/g,' ').trim().replace(/^(a|an|the) (?=.)/,'');
const ODD={wolves:'wolf',geese:'goose',mice:'mouse',feet:'foot',teeth:'tooth',leaves:'leaf',knives:'knife',calves:'calf',scarves:'scarf',lice:'louse',dice:'die',oxen:'ox',loaves:'loaf',halves:'half'};
const stem=s=>s.split(' ').map(w=>ODD[w]||(w.length<4?w:w.replace(/ies$/,'y').replace(/(ch|sh|ss|x|z|o)es$/,'$1').replace(/([^s])s$/,'$1'))).join('');
const parse=a=>a.split('/').flatMap((g,t)=>g.split(',').filter(Boolean).map(x=>{const al=x.split('=');return{n:al[0],al,t}}));
const near=(a,b,max)=>{if(Math.abs(a.length-b.length)>max)return 9;let p=null,q=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const r=[i];let m=i;for(let j=1;j<=b.length;j++){r[j]=Math.min(q[j]+1,r[j-1]+1,q[j-1]+(a[i-1]!==b[j-1]));if(p&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])r[j]=Math.min(r[j],p[j-2]+1);m=Math.min(m,r[j])}if(m>max)return 9;p=q;q=r}return q[b.length]};
/* in a narrowed prompt the best-known answer left becomes the obvious one, and the rarest becomes the top prize */
const retier=l=>{const s=l.map(x=>({...x})).sort((a,b)=>a.t-b.t),lo=s[0].t,hi=s.at(-1).t;s.forEach(x=>{if(x.t===lo)x.t=0});if(hi>lo&&hi<5)s.forEach(x=>{if(x.t===hi)x.t=5});return s};
const LET='ABCDEFGHIJKLMNOPQRSTUVWXYZ',letters=s=>norm(s).replace(/ /g,''),AN=x=>/^[AEFHILMNORSX]$/.test(x)?'an':'a';
const BASE={},WORLD=Object.entries(LANDS).flatMap(([k,a])=>parse(a).map(x=>({...x,k}))),byName=Object.fromEntries(WORLD.map(x=>[x.n,x]));
BANK.forEach((p,i)=>BASE['b'+i]={id:'b'+i,c:p.c,q:p.q,one:p.one,list:parse(p.a)});
BASE.w={id:'w',c:'Places',q:'Name a country',one:'country',list:WORLD};
BASE.s={id:'s',c:'Places',q:'Name a US state',one:'US state',list:parse(STATES)};
for(const k in LANDS)BASE['k'+k[0]+k.length]={id:'k'+k[0]+k.length,c:'Places',q:`Name a country in ${k}`,list:parse(LANDS[k])};
FACTS.forEach(([q,l],i)=>BASE['f'+i]={id:'f'+i,c:'Places',q,list:retier(l.split(',').map(n=>byName[n]))});
/* made-up variations, all worked out ahead of time */
const EXTRA=[],MIN=7;
const vary=(p,key,q,test)=>{const l=p.list.filter(x=>x.al.some(test)).map(x=>{const al=x.al.filter(test);return{...x,n:al[0],al}});if(l.length>=MIN&&l.length<p.list.length*.8)EXTRA.push({id:p.id+':'+key,from:p.id,c:p.c,q,list:retier(l),test})};
for(const p of Object.values(BASE))if(p.one){const a=/^[aeio]|^US/i.test(p.one)&&!/^US|^one/.test(p.one)?'an':'a';
 for(const L of LET)vary(p,'^'+L,`Name ${a} ${p.one} that starts with ${L}`,x=>letters(x)[0]===L.toLowerCase());
 for(const L of 'AENORSTY')vary(p,'$'+L,`Name ${a} ${p.one} that ends with ${L}`,x=>letters(x).at(-1)===L.toLowerCase());
 for(const n of[4,5,6,7,8])vary(p,'#'+n,`Name ${a} ${p.one} with exactly ${n} letters`,x=>letters(x).length===n);
 vary(p,'2',`Name ${a} ${p.one} with a double letter in it (like the TT in butter)`,x=>/([a-z])\1/.test(norm(x)));
 vary(p,'u',`Name ${a} ${p.one} with no repeated letters`,x=>new Set(letters(x)).size===letters(x).length);
 vary(p,'w',`Name ${a} ${p.one} that is two words or more`,x=>norm(x).includes(' '));
 vary(p,'e',`Name ${a} ${p.one} with no letter E in it`,x=>!letters(x).includes('e'))}
const EX=Object.fromEntries(EXTRA.map(p=>[p.id,p]));
/* look up what somebody typed */
const find=(list,raw)=>{const a=norm(raw);if(!a)return null;const s=stem(a);let best=null,bd=9,tie=false;
 for(const x of list)for(const y of x.al){const n=norm(y);if(n===a||stem(n)===s)return x}
 const max=s.length>8?2:s.length>4?1:0;if(max)for(const x of list)for(const y of x.al){const t=stem(norm(y));if(t.length<5||t[0]!==s[0])continue;const d=near(s,t,max);if(d<=max){if(d<bd){bd=d;best=x;tie=false}else if(d===bd&&x!==best)tie=true}}
 return best&&!tie?best:null};
if(typeof module!=='undefined')module.exports={BASE,EXTRA,find,TIER,norm};
