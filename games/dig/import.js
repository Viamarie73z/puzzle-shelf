/* Reads a day's prompts and answers out of pasted text, and keeps them on this device. */
const TIERNAMES={plankton:0,topsoil:0,'too clever':1,'fools gold':1,schooler:2,copper:2,rare:3,silver:3,'deep cut':4,'deep cuts':4,gold:4,'one in a krillion':5,krillion:5,diamond:5},PTS={10:0,15:1,30:2,60:3,85:4,100:5};
const TN='one in a krillion|plankton|topsoil|too clever|fool[’\']?s gold|schooler|copper|rare|silver|deep cuts?|gold|krillion|diamond',tierOf=s=>TIERNAMES[s.toLowerCase().replace(/[’']/g,'')];
const readTier=line=>{let m=/^(10|15|30|60|85|100)\s*(?:points?|pts)\s*[:–—-]?\s*(.*)$/i.exec(line)||/^(10|15|30|60|85|100)\s*:\s*(.*)$/.exec(line);if(m)return{t:PTS[m[1]],rest:m[2]};
 m=new RegExp('^[^\\p{L}\\d]*('+TN+')(?![\\p{L}])(.*)$','iu').exec(line);if(!m)return null;const t=tierOf(m[1]),r=m[2],own=!/^(copper|silver|gold|diamond|topsoil)$/i.test(m[1]);
 /* each name has one point value, so "Deep Cut · 853Hide" can only mean 85 points, 3 answers and a button */
 let p=new RegExp('^(?:\\s*answers?)?[\\s(·•|:,–—-]*'+[10,15,30,60,85,100][t]+'(?:\\s*(?:points?|pts)\\b)?\\)?[\\s:·•|–—-]*([\\d,]*\\d)?\\s*(?:answers?\\b)?\\s*(?:hide|reveal)?(?![a-z])[\\s:·•|–—-]*(.*)$','u').exec(r)||new RegExp('^(?:\\s*answers?)?[\\s(·•|:,–—-]*'+[10,15,30,60,85,100][t]+'([\\d,]*\\d)?\\s*(?:Hide|Reveal)(?=\\p{Lu}|\\d|$)(.*)$','u').exec(r);
 if(p)return{t,pts:1,n:+(p[1]||'0').replace(/,/g,''),rest:p[2].replace(/^(Hide|Reveal)(?=\p{Lu}|\d|$)/u,'').trim()};
 if(!r.trim()&&own)return{t,rest:'',bare:1};if(/^\s*(?:answers?)?\s*:/i.test(r))return{t,rest:r.replace(/^[^:]*:/,'').trim()};return null};
const POPLINE=/(.+?)\s*(One in a Krillion|Plankton|Too Clever|Schooler|Rare|Deep Cut)\s*\d[\d.,]*\s*[KM]?(?=\s|\p{Lu}|$)/gu;
const parseDay=text=>{const out=[];let cur=null,t=null,pop=false,last='',hit=0,fresh=false,want=false,tiles='',sec=null,over=false;
 const add=(n,tt,h)=>{n=n.replace(/^[•*·‣▪–-]\s+/,'').replace(/\s+/g,' ').trim();if(!cur||tt==null||!norm(n)||n.length>70)return;const k=norm(n),o=cur.map.get(k)||cur.map.get('~'+k.replace(/ /g,''));if(o){o.h=o.h||h;if(tt===5)o.t=5;return}const x={n,t:tt,h:h?1:0};cur.list.push(x);cur.map.set(k,x);cur.map.set('~'+k.replace(/ /g,''),x)};
 /* some browsers copy a row of answers with nothing between them; the page's own count says when that happened */
 const endSec=()=>{const s=sec;sec=null;if(!s||!cur)return;if(!s.items.length){if(s.n)cur.closed=(cur.closed||0)+1;return}let l=s.items;if(l.length<Math.min(s.n,60)*.7){const c=l.flatMap(x=>x.split(/(?<=[\p{Ll}\d)’'.!?])(?=\p{Lu})/u));if(c.length>l.length&&c.length<=s.n*1.3)l=c}l.forEach(x=>add(x,s.t))};
 const endTiles=()=>{endSec();if(tiles.length>2)add(tiles[0]+tiles.slice(1).toLowerCase(),5);tiles=''};
 const start=q=>{q=q.replace(/^\d+[.)]\s*/,'').replace(/\s+/g,' ').trim();if(cur&&cur.q===q)return;cur={q,list:[],map:new Map()};out.push(cur);t=null;pop=false;last='';tiles='';want=false};
 for(let line of text.replace(/\r/g,'').split(/[\n\t]+/)){line=line.replace(/\u00a0/g,' ').trim();if(!line)continue;
  let m=/^prompt\s*#?\s*\d+\s*[:.–—-]?\s*(.*)$/i.exec(line);if(m){endTiles();t=null;pop=false;if(m[1].length>8)start(m[1]);else want=true;continue}
  if(want){if(line.length>8)start(line);continue}
  if(/^(\d+[.)]\s*)?name (an?|any|one|something|someone|somewhere|the|two|three|\d)\b.{4,}/i.test(line)){endTiles();start(line);continue}
  if(!cur){/* the copy began partway down, so these answers belong to a prompt we can't see */const z=!out.length&&!over&&(readTier(line)?.pts||/^most common answers/i.test(line));if(!z){if(/^how .+ works$/i.test(line))over=true;continue}cur={q:'',list:[],map:new Map()};out.push(cur)}
  if(/^most common answers/i.test(line)){endTiles();pop=true;t=null;last='';continue}
  if((m=/answer is\s+(.+?)\.?$/i.exec(line))&&t===5){tiles='';const s=m[1];add(s===s.toUpperCase()?s[0]+s.slice(1).toLowerCase():s,5);t=null;continue}
  if(/^(show|hide) answer$/i.test(line)){if(/^show/i.test(line)){endTiles();t=null}continue}
  if(/^(reveal|hide|show|\?|how .+ works|feedback|show all [\d,]+)$/i.test(line)||/^(is my answer on|what players typed|filter the|the game[’']s designated|tap a tile)/i.test(line)){if(/^how |^feedback/i.test(line)){endTiles();t=null;pop=false;cur=null;over=true}continue}
  if(pop){const g=[...line.matchAll(POPLINE)];if(g.length){g.forEach(m=>add(m[1],tierOf(m[2]),1));last='';continue}const b=readTier(line);if(b&&b.bare&&last){add(last,b.t,1);last='';continue}if(!b||b.bare){if(!/^[\d.,]+\s*[KM]?$/.test(line))last=line;continue}}
  const h=readTier(line);if(h){endTiles();pop=false;t=h.t;fresh=true;if(h.pts&&t<5)sec={t,n:h.n||0,items:[]};if(h.rest){if(sec&&!/[,;]/.test(h.rest))sec.items.push(h.rest);else h.rest.split(/\s*[,;]\s*/).forEach(x=>add(x,t))}continue}
  if(t==null)continue;
  if(fresh&&/^[\d,]+$/.test(line)){fresh=false;if(sec)sec.n=+line.replace(/,/g,'');continue}fresh=false;
  if(t===5&&line.length===1){tiles+=line;continue}
  if(t===5&&(line.length>45||/\.$/.test(line)))continue;
  if((line.match(/[,;]/g)||[]).length>1)line.split(/\s*[,;]\s*/).forEach(x=>add(x,t));else if(sec)sec.items.push(line);else add(line,t);
  if(t===5)t=null}
 endTiles();const d=/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? \d{1,2}, 20\d\d/.exec(text);
 const by=new Map();const hidden=[];for(const p of out)if(!p.list.length){if(p.q.length>8&&p.closed)hidden.push(p.q)}else{const k=norm(p.q);if(!by.has(k)||by.get(k).list.length<p.list.length)by.set(k,p)}
 return{day:d?d[0]:'',hidden:hidden.filter(q=>!by.has(norm(q))),prompts:[...by.values()].map(({q,list,closed})=>({q,list,closed:closed||0}))}};
/* a copied web page keeps each answer in its own tag, which is safer to read than its plain text */
const htmlLines=h=>{const d=new DOMParser().parseFromString(h,'text/html'),o=[];d.querySelectorAll('script,style').forEach(e=>e.remove());const w=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_COMMENT),c=[];while(w.nextNode())if(w.currentNode.nodeType===8)c.push(w.currentNode);c.forEach(e=>e.remove());d.body.normalize();const v=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT);while(v.nextNode())o.push(v.currentNode.data.replace(/\s+/g,' '));return o.join('\n')};
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};

/* storage: a day can hold thousands of answers, so these live in the browser's database, not beside the save */
const DB={open:()=>new Promise((y,n)=>{const r=indexedDB.open('dig-deeper',1);r.onupgradeneeded=()=>r.result.createObjectStore('days',{keyPath:'id'});r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)}),
 run:async(mode,f)=>{const d=await DB.open();return new Promise((y,n)=>{const x=d.transaction('days',mode),r=f(x.objectStore('days'));x.oncomplete=()=>{d.close();y(r&&r.result)};x.onerror=x.onabort=()=>{d.close();n(x.error)}})}};
const PACK={};
/* the ones worth learning first: the top prize, rare picks people really gave, then names you could hold on to */
const packUp=r=>{const base=Object.values(BASE).find(b=>norm(b.q)===norm(r.q)),list=r.list.map(([n,t,h])=>{const s=n.replace(/\s*\([^)]*\)\s*/g,' ').trim();return{n,al:s&&s!==n?[n,s]:[n],t,h,r:t===5?0:h&&t>2?1:2+hash(n)/4294967296+(/\d/.test(n)||n.length>20||n.split(' ').length>3?2:0)}});
 if(base){const have=new Set(list.map(x=>stem(norm(x.n))));for(const x of base.list){const y=list.find(z=>x.al.some(a=>stem(norm(a))===stem(norm(z.n))));if(y)y.al=[...new Set([...y.al,...x.al])];else if(!have.has(stem(norm(x.n))))list.push({...x,r:9})}}
 return PACK[r.id]={id:r.id,c:'Mine',q:r.q,list,pack:1,day:r.day,at:r.at,dup:base&&base.id}};
const loadPacks=async()=>{for(const r of await DB.run('readonly',s=>s.getAll()))packUp(r)};
const savePacks=async({day,prompts})=>{const rows=prompts.map(p=>({id:'x'+hash(norm(p.q)).toString(36),q:p.q,day,at:Date.now(),list:p.list.map(x=>[x.n,x.t,x.h])}));rows.forEach(packUp);let kept=true;try{await DB.run('readwrite',s=>{rows.forEach(r=>s.put(r))})}catch(e){kept=false}return{ids:rows.map(r=>r.id),kept}};
const dropPack=id=>{delete PACK[id];return DB.run('readwrite',s=>{s.delete(id)}).catch(()=>{})};
if(typeof module!=='undefined')Object.assign(module.exports,{parseDay});
