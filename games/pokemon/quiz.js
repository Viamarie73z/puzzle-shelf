/* Question makers. ask(kind, id) builds a question; a question is {q, sub, o options, a right answers, why, name: the answer is a Pokémon}. */
const rnd=a=>a[Math.floor(Math.random()*a.length)],mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const M=DEX.map((r,i)=>({i:i+1,n:r[0],t:r[2]?[r[1],r[2]]:[r[1]],g:r[3],from:r[4],col:r[5],cat:r[6],h:r[7],w:r[8],leg:r[9]&1,myth:r[9]&2,baby:r[9]&4,kids:[]}));
const mon=i=>M[i-1];M.forEach(m=>{if(m.from)mon(m.from).kids.push(m.i)});
M.forEach(m=>{let r=m,d=0;while(r.from){r=mon(r.from);d++}m.root=r.i;m.d=d;m.reg=regOf(m.i)});
const leaves=m=>m.kids.length?m.kids.flatMap(k=>leaves(mon(k))):[m.d+1];M.forEach(m=>{const l=leaves(mon(m.root));m.len=new Set(l).size===1?l[0]:0});
const tn=t=>t.map(x=>TYPES[x]).join(' and '),hit=(a,m)=>m.t.reduce((x,t)=>x*EFF[a][t]/100,1),an=w=>(/^[AEIOU]/i.test(w)?'an ':'a ')+w,list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
const T18=[...Array(18)].map((_,i)=>i+1),share=(a,b)=>a.t.some(x=>b.t.includes(x));
let POOL=M;const setPool=g=>{POOL=M.filter(m=>g.includes(m.g))};
/* wrong answers: from the chosen generations, leaning towards ones that look plausible */
const wrong=(n,ok,like,must=[])=>{const s=new Set(must),src=[POOL,M];for(const p of src){const a=p.filter(ok);for(const l of like?[mix(a.filter(like)),mix(a)]:[mix(a)])for(const m of l){if(s.size>=n)break;s.add(m.i)}}return[...s].slice(0,n)};
const names=(ids)=>ids.map(i=>mon(i).n);
const Q=(q,right,bad,why,x={})=>({q,o:mix([...right.slice(0,1),...bad]),a:right,why,...x});
const evo=m=>m.len===3?`The line goes ${line(m)}.`:`${mon(m.from).n} evolves into ${m.n}.`;
const line=m=>{const r=mon(m.root),f=x=>x.kids.length?`${x.n} → ${x.kids.length>1?x.kids.map(k=>f(mon(k))).join(' or '):f(mon(x.kids[0]))}`:x.n;return f(r)};
const inP=m=>POOL.includes(m),reg4=r=>mix(REG.map((_,i)=>i).filter(i=>i!==r)).slice(0,3).map(i=>REG[i].n);
const KINDS={
evolutions:{
 into:m=>{if(!m.kids.length)return;const k=m.kids.filter(i=>inP(mon(i)));if(!k.length)return;const c=mix(k),g=mon(c[0]).kids;return Q(m.kids.length>1?`Who can ${m.n} evolve into?`:`Who does ${m.n} evolve into?`,[c[0],...m.kids.filter(i=>i!==c[0])],wrong(3,x=>!m.kids.includes(x.i)&&x!==m,x=>share(x,m)&&x.d,g.slice(0,1)),m.kids.length>1?`${m.n} can become ${list(names(m.kids))}.`:evo(mon(c[0])),{name:1})},
 from:m=>{if(!m.from)return;return Q(`Who does ${m.n} evolve from?`,[m.from],wrong(3,x=>x.i!==m.from&&x!==m,x=>share(x,m)&&x.kids.length,m.kids.slice(0,1)),evo(m),{name:1})},
 gap:m=>{if(!m.from||m.kids.length!==1)return;const a=mon(m.from),c=mon(m.kids[0]);return Q(`Who goes in the middle?`,[m.i],wrong(3,x=>x!==m&&x!==a&&x!==c,x=>share(x,m)&&x.d===m.d),`The line goes ${line(m)}.`,{name:1,sub:`${a.n} → ? → ${c.n}`})},
 lone:m=>{if(m.kids.length||m.from||m.leg||m.myth)return;return Q('Which of these never evolves, and didn’t evolve from anything?',[m.i],wrong(3,x=>x.kids.length||x.from,x=>share(x,m)),`${m.n} stands alone. The others all belong to an evolution line.`,{name:1})},
 first:m=>{if(m.d!==2)return;return Q(`Who starts the line that ends with ${m.n}?`,[m.root],wrong(3,x=>x.i!==m.root&&x!==m,x=>share(x,m)&&!x.from&&x.kids.length,[m.from]),`The line goes ${line(m)}.`,{name:1})}},
regions:{
 where:m=>{if(m.reg<0)return;return Q(`Which region did ${m.n} first appear in?`,[REG[m.reg].n],reg4(m.reg),`${m.n} arrived with ${REG[m.reg].n} in ${REG[m.reg].games}.`)},
 pick:m=>{if(m.reg<0)return;return Q(`Which of these first appeared in ${REG[m.reg].n}?`,[m.i],wrong(3,x=>x.reg>=0&&x.reg!==m.reg,x=>share(x,m)),`${m.n} is from ${REG[m.reg].n}.`,{name:1,tell:x=>x.reg<0?'':REG[x.reg].n})},
 odd:m=>{if(m.reg<0)return;const r=rnd(REG.map((_,i)=>i).filter(i=>i!==m.reg&&i!==9&&POOL.some(x=>x.reg===i)));if(r==null)return;return Q(`Three of these are from ${REG[r].n}. Which one isn’t?`,[m.i],wrong(3,x=>x.reg===r,x=>share(x,m)),`${m.n} is from ${REG[m.reg].n}.`,{name:1,pick:1,tell:x=>REG[x.reg].n})},
 legend:m=>{if(!m.leg||m.reg<0)return;return Q(`Which legendary first appeared in ${REG[m.reg].n}?`,[m.i],wrong(3,x=>x.leg&&x.reg>=0&&x.reg!==m.reg),`${m.n} is one of ${REG[m.reg].n}’s legendaries.`,{name:1,tell:x=>REG[x.reg].n})},
 lead:m=>{const r=REG.findIndex(r=>r.lead?.includes(m.i));if(r<0)return;const all=REG.flatMap((x,i)=>x.lead&&i!==r?x.lead:[]);return Math.random()<.5?Q(`Which of these could you start with in ${REG[r].n}?`,[m.i],mix(all).slice(0,3),`${REG[r].n}’s three are ${list(names(REG[r].lead))}.`,{name:1,pick:1,tell:x=>REG[x.reg].n}):Q(`Which one is ${REG[r].n}’s ${TYPES[m.t[0]]} starter?`,[m.i],mix(all.filter(i=>mon(i).t[0]===m.t[0])).slice(0,3),`${REG[r].n}’s three are ${list(names(REG[r].lead))}.`,{name:1,tell:x=>REG[x.reg].n})},
 fact:m=>{if(m.reg<0)return;const r=REG[m.reg],k=rnd(['games','prof','foe','champ','home','land','leader','leader','gym','gym']),oth=f=>mix([...new Set(REG.filter(x=>x!==r&&x[f]).map(x=>x[f]))].filter(v=>v!==r[f])).slice(0,3),Z=(q,f,w)=>r[f]&&Q(q,[r[f]],oth(f),w);
  if(k==='games')return Z(`Which games first took players to ${r.n}?`,'games',`${r.n} arrived in ${r.games}.`);
  if(k==='prof')return Z(`Which professor gets you started in ${r.n}?`,'prof',`${r.prof} works in ${r.n}.`);
  if(k==='foe')return Z(r.n==='Hoenn'?'Which two teams cause trouble in Hoenn?':`Which team causes trouble in ${r.n}?`,'foe',`${r.foe} ${/ and /.test(r.foe)?'are':'is'} from the ${r.n} games.`);
  if(k==='champ')return Z(`Who is the champion in ${r.n==='Paldea'?'Paldea, at the top of the League':`${r.games}, set in ${r.n}`}?`,'champ',`${r.champ} is the champion there.`);
  if(k==='home')return Z(r.n==='Hisui'?'Where is your base in Hisui?':`In which town does your adventure in ${r.n} begin?`,'home',`It’s ${r.home}.`);
  if(k==='land')return Z(`Which real place inspired ${r.n}?`,'land',`${r.n} is based on ${r.land}.`);
  if(!r.gym)return;const l=rnd(Object.keys(r.gym)),t=r.gym[l];if(k==='gym')return Q(`Which type does ${r.n} gym leader ${l} use?`.replace('leader Tate and Liza use','leaders Tate and Liza use').replace('does Hoenn gym leaders','do Hoenn gym leaders'),[TYPES[t]],mix(T18.filter(x=>x!==t)).slice(0,3).map(x=>TYPES[x]),`${l} ${/ and /.test(l)?'lead':'leads'} ${r.n}’s ${TYPES[t]} gym.`,{typed:1});
  const o=mix(REG.filter(x=>x!==r&&x.gym).flatMap(x=>Object.keys(x.gym))).slice(0,3);return Q(`Who is a gym leader in ${r.n}?`,[l],o,`${l} ${/ and /.test(l)?'lead':'leads'} ${r.n}’s ${TYPES[t]} gym.`)}},
types:{
 what:m=>{const k=t=>t.map(x=>TYPES[x]).join(' and '),s=new Set(),r=k(m.t);while(s.size<3){const x=rnd(M);if(x.t.length===m.t.length&&k([...x.t].sort())!==k([...m.t].sort())&&(share(x,m)||m.t.length===1||Math.random()<.1)&&![...s].some(v=>v===k([...x.t].reverse())))s.add(k(x.t))}return Q(`What type is ${m.n}?`,[r],[...s],`${m.n} is ${r}.`,{typed:1})},
 which:m=>{const same=x=>x.t.length===m.t.length&&x.t.every(t=>m.t.includes(t));return m.t.length>1?Q(`Which of these is both ${tn(m.t)}?`,[m.i],wrong(3,x=>!same(x),x=>share(x,m)),`${m.n} is ${tn(m.t)}.`,{name:1,pick:1,tell:x=>tn(x.t)}):Q(`Which of these is pure ${TYPES[m.t[0]]}?`,[m.i],wrong(3,x=>!same(x),x=>share(x,m)),`${m.n} is ${TYPES[m.t[0]]} and nothing else.`,{name:1,pick:1,tell:x=>tn(x.t)})},
 not:m=>{const t=rnd(T18.filter(t=>!m.t.includes(t)));return Q(`Which of these is not ${TYPES[t]} type?`,[m.i],wrong(3,x=>x.t.includes(t)),`${m.n} is ${tn(m.t)}.`,{name:1,pick:1,tell:x=>tn(x.t)})},
 weak:m=>{const w=T18.filter(a=>hit(a,m)>1),n=T18.filter(a=>hit(a,m)<=1);if(!w.length||m.i===292)return;const a=rnd(w);return Q(`Which type of move does extra damage to ${m.n}?`,[TYPES[a],...w.filter(x=>x!==a).map(x=>TYPES[x])],mix(n).slice(0,3).map(x=>TYPES[x]),`${m.n} is ${tn(m.t)}, so it’s weak to ${list(w.map(x=>TYPES[x]))}.`,{typed:1,sub:'Going by type, not abilities'})},
 quad:m=>{const w=T18.filter(a=>hit(a,m)===4);if(!w.length)return;const a=rnd(w),h=mix(T18.filter(x=>hit(x,m)===2)),n=mix(T18.filter(x=>hit(x,m)<2));return Q(`Which type of move does 4 times the damage to ${m.n}?`,[TYPES[a],...w.filter(x=>x!==a).map(x=>TYPES[x])],[...h.slice(0,2),...n].slice(0,3).map(x=>TYPES[x]),`${m.n} is ${tn(m.t)}, and both sides are weak to ${list(w.map(x=>TYPES[x]))}.`,{typed:1,sub:'Going by type, not abilities'})},
 none:m=>{const w=T18.filter(a=>!hit(a,m));if(!w.length)return;const a=rnd(w),n=mix(T18.filter(x=>hit(x,m)>0)),l=mix(n.filter(x=>hit(x,m)<1));return Q(`Which type of move can’t hurt ${m.n} at all?`,[TYPES[a],...w.filter(x=>x!==a).map(x=>TYPES[x])],[...new Set([...l.slice(0,2),...n])].slice(0,3).map(x=>TYPES[x]),`${m.n} is ${tn(m.t)}, so ${list(w.map(x=>TYPES[x]))} moves do nothing.`,{typed:1,sub:'Going by type, not abilities'})},
 beats:m=>{const a=m.t[0],good=x=>hit(a,x)>1&&x.i!==292,p=POOL.filter(good);if(!p.length)return;const r=rnd(p);return Q(`Which of these is weak to ${TYPES[a]} moves?`,[r.i],wrong(3,x=>hit(a,x)<=1),`${r.n} is ${tn(r.t)}.`,{name:1,pick:1,sub:'Going by type, not abilities',tell:x=>tn(x.t)})},
 chart:m=>{const d=m.t[0],mode=rnd(['w','r']),v=mode==='w'?200:50,ok=T18.filter(a=>mode==='w'?EFF[a][d]===v:EFF[a][d]<=v),no=T18.filter(a=>!ok.includes(a));if(!ok.length)return;const a=rnd(ok);return Q(mode==='w'?`What beats ${TYPES[d]} types?`:`Which attack is weak against ${TYPES[d]} types?`,[TYPES[a],...ok.filter(x=>x!==a).map(x=>TYPES[x])],mix(no).slice(0,3).map(x=>TYPES[x]),mode==='w'?`${TYPES[d]} is weak to ${list(ok.map(x=>TYPES[x]))}.`:`${TYPES[d]} types shrug off ${list(ok.map(x=>TYPES[x]))} moves.`,{typed:1})}}};
/* who's that: clues that each narrow it down. k is the clue's value, so two Pokémon with the same k can't be told apart by it */
const ft=h=>{const i=Math.round(h*3.93701);return i<12?`${i} in`:`${Math.floor(i/12)} ft${i%12?` ${i%12} in`:''}`},lb=w=>{const p=w*.220462;return p<10?`${p.toFixed(1)} lb`:`${Math.round(p).toLocaleString()} lb`};
const CLUE={
 col:m=>({k:m.col,s:`It’s mostly ${m.col}.`,art:['c',m.col]}),
 tall:m=>{const f=m.h*.328;return f<2?{k:0,s:'It’s less than 2 feet tall.',art:['h',0]}:f<4?{k:1,s:'It’s between 2 and 4 feet tall.',art:['h',1]}:f<7?{k:2,s:'It’s between 4 and 7 feet tall.',art:['h',2]}:{k:3,s:'It’s more than 7 feet tall.',art:['h',3]}},
 heavy:m=>{const p=m.w*.2205;return p<20?{k:0,s:'It weighs less than 20 pounds.'}:p<100?{k:1,s:'It weighs between 20 and 100 pounds.'}:p<250?{k:2,s:'It weighs between 100 and 250 pounds.'}:{k:3,s:'It weighs more than 250 pounds.'}},
 stage:m=>m.leg?{k:'l',s:'It’s legendary.'}:m.myth?{k:'m',s:'It’s mythical.'}:m.kids.length?m.from?{k:'mid',s:'It evolved once, and it can evolve again.'}:{k:'a',s:'It hasn’t evolved yet, but it can.'}:m.from?{k:'z'+m.d,s:m.d===2?'It’s the last of three stages.':'It’s fully evolved, from one earlier stage.'}:{k:'n',s:'It never evolves.'},
 gen:m=>({k:m.g,s:m.reg<0?`It arrived in generation ${m.g}.`:`It first appeared in ${REG[m.reg].n}.`}),
 type:m=>({k:[...m.t].sort().join(),art:['t',m.t],s:m.t.length>1?`It’s ${tn(m.t)} type.`:`It’s ${TYPES[m.t[0]]} type, and only that.`}),
 cat:m=>({k:m.cat,s:`It’s known as the ${m.cat} Pokémon.`})};
/* picking from six: order the clues so the list shrinks a little each time and only the last one settles it */
const whoPick=m=>{for(let tries=0;tries<40;tries++){const o=[m.i,...wrong(5,x=>x!==m&&x.root!==m.root,x=>share(x,m)||x.col===m.col)],K=Object.keys(CLUE),cl=[];let left=o,use=K.filter(k=>CLUE[k](m).s);
 while(left.length>1){let b=null,bl=null,bs=-1;for(const k of mix(use)){const v=CLUE[k](m).k,l=left.filter(i=>CLUE[k](mon(i)).k===v);if(l.length<left.length&&l.length>bs&&!(k==='cat'&&left.length>2)){bs=l.length;b=k;bl=l}}if(!b)break;use=use.filter(k=>k!==b);cl.push(CLUE[b](m));left=bl}
 if(left.length===1&&cl.length>=3)return{o:mix(o),cl}}return null};
const whoType=m=>{const a=mix(['col','tall','heavy']).slice(0,1),c=[...a,'type',...mix(['gen','stage']),'cat'].map(k=>CLUE[k](m));const w=m.n.replace(/[^\p{L}]/gu,'');c.push({s:`Its name starts with ${m.n[0]} and has ${w.length} letters.`});return{cl:c,o:null}};
const make=(kind,id,typing)=>{const m=mon(id);if(kind==='who'){const w=(typing?null:whoPick(m))||whoType(m);return{who:1,q:'Who’s that Pokémon?',...w,a:[id],name:1,why:`${m.n}, the ${m.cat} Pokémon, is ${tn(m.t)} type${m.reg<0?'':` and first appeared in ${REG[m.reg].n}`}. It’s ${ft(m.h)} tall and weighs ${lb(m.w)}.`}}
 const[t,k]=kind.split('.'),q=KINDS[t][k](m);if(!q||q.o.length<3||new Set(q.o).size<q.o.length)return null;if(typing&&q.name&&!q.pick&&t==='evolutions'&&k!=='lone')q.o=null;return q};
const nrm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/♀/g,' f').replace(/♂/g,' m').replace(/[^a-z0-9]/g,'');
const dist=(a,b,x)=>{if(Math.abs(a.length-b.length)>x)return 9;let q=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const r=[i];for(let j=1;j<=b.length;j++)r[j]=Math.min(q[j]+1,r[j-1]+1,q[j-1]+(a[i-1]!==b[j-1]));q=r}return q[b.length]};
/* the Pokémon somebody typed, forgiving small slips */
const lookup=s=>{const a=nrm(s);if(!a)return null;let x=M.find(m=>nrm(m.n)===a||nrm(m.n).replace(/[fm]$/,'')===a&&/[♀♂]/.test(m.n));if(x)return x;let b=null,bd=9,tie=0;const max=a.length>7?2:a.length>4?1:0;for(const m of M){const d=dist(a,nrm(m.n),max);if(d<=max){if(d<bd){bd=d;b=m;tie=0}else if(d===bd)tie=1}}return b&&!tie?b:null};
if(typeof module!=='undefined')module.exports={M,KINDS,make,setPool,lookup,mon,EFF,hit,REG,TYPES};
