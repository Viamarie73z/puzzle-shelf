/* Case generator. make(level, seed) always gives the same case: a list of names, one criminal,
   and a set of true clues that together leave exactly one name standing. */
const rngOf=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const LEVELS={
 easy:{name:'Rookie',n:20,keep:.52,fam:0,cat:.35,tag:'R'},
 medium:{name:'Detective',n:40,keep:.55,fam:0,cat:.5,tag:'D'},
 hard:{name:'Inspector',n:70,keep:.58,fam:9,cat:.7,tag:'I'},
 expert:{name:'Mastermind',n:100,keep:.6,fam:14,cat:.75,tag:'M'}};
/* last names that have something in common; no name is in two groups */
const CATS={
 job:['a job','Archer Baker Barber Brewer Butler Carpenter Cook Farmer Fisher Gardener Hunter Judge Mason Miller Painter Piper Porter Potter Shepherd Singer Weaver'],
 color:['a color','Black Blue Brown Gold Gray Green Scarlet Silver White'],
 animal:['an animal or a bird','Badger Bird Bull Crane Crow Drake Finch Fox Hare Hawk Lamb Nightingale Partridge Peacock Sparrow Swan Wolf Wren'],
 weather:['a kind of weather or a season','Frost Gale Rains Snow Storm Summers Winters'],
 land:['something you would see in a landscape, like water, land or trees in a group','Beach Brook Field Forest Hill Lake Marsh Meadows Pond Ridge Rivers Stone Vale Woods'],
 plant:['a plant or part of one','Birch Branch Fern Flowers Ivy Moss Reed Thorn Willow'],
 food:['something you can eat','Bacon Bean Curry Honey Lemon Pepper Rice'],
 title:['a title, like someone in a palace, a church or a chess set','Baron Bishop Duke King Knight Pope Prince Queen'],
 building:['something people build','Barnes Bridges Castle Church Gates Hall House Mills Temple Towers']};
for(const k in CATS)CATS[k]={t:CATS[k][0],w:CATS[k][1].split(' ')};
CATS.building.w=CATS.building.w.filter(x=>x!=='Barnes');CATS.land.t='part of a landscape, like land, water or trees';
const PLAIN='Abbas Acosta Alvarez Anderson Bauer Bennett Cohen Collins Cruz Delgado Dubois Dunn Edwards Ellis Evans Flynn Fuentes Garcia Gibson Gomez Haddad Harris Hughes Ibarra Inoue Iqbal Ivanov Jacobs Jensen Johnson Keller Khan Kim Kowalski Larsen Lopez Lynch Martinez Mendoza Moreau Murphy Nelson Nguyen Nolan Novak Okafor Ortiz Osei Owens Patel Perez Petrov Quigley Quinn Ramirez Robinson Rossi Schmidt Silva Singh Sullivan Tanaka Thompson Torres Tran Ueda Underhill Usman Vargas Vega Vogel Walsh Watson Wilson Yamada Yates Young Zhang Zimmerman Zuniga'.split(' ').filter(x=>x!=='Underhill'&&x!=='Young');
const FIRST='Ada Alma Amir Andre Anita Arlo Asha Beatriz Bella Boris Bruno Callum Carmen Cedric Chloe Clara Cyrus Dahlia Dante Daria Denise Desmond Diego Edith Elena Eli Elsie Enzo Esther Ezra Farah Felix Fiona Flora Gemma Gideon Gloria Greta Gus Hana Hector Helena Hugo Ida Imani Ingrid Irene Isaac Ivan Jada Jasper Joel Jonah Judith Julius Kai Karim Keiko Kiran Kurt Layla Leona Lionel Lola Lucia Luther Mabel Malik Marta Mateo Maya Milo Minerva Mona Nadia Naomi Nell Nico Nina Noel Nora Octavia Odette Omar Opal Oscar Otis Otto Pablo Pearl Percy Petra Phoebe Priya Quentin Quincy Ramona Ravi Renee Rex Rita Roman Rosa Rufus Ruth Sadie Salma Samir Selma Silas Simone Sonia Stella Tariq Tess Theo Tobias Trudy Ulla Ulysses Uma Una Vera Victor Viola Vito Wanda Warren Wendell Wes Willa Winona Xavier Ximena Yara Yosef Yuki Yvette Zane Zara Zelda Zoe'.split(' ');
/* pairs that would name a well-known real person */
const FAMOUS=new Set(['Jonah Hill','Victor Cruz','Judith Butler','Percy Miller','Ruth Wilson','Diego Torres','Andre Johnson','Rufus King','Phoebe Bridges','Oscar Martinez','Roman Silver','Joel Edwards','Isaac Hayes','Luther Singer','Marta Silva','Nico Rossi','Vera Lynch']);
const CATOF={};for(const k in CATS)for(const w of CATS[k].w)CATOF[w]=k;
const CRIMES=['stole the town’s prize pumpkin','swapped every road sign on Main Street','ate the mayor’s birthday cake','painted the statue in the square bright pink','let forty chickens loose in the library','took the last page out of every mystery novel','stole the bell from the clock tower','replaced the museum’s vase with a teapot','rigged the pie contest','hid every left shoe at the bowling alley','robbed the candy store of all its red ones','forged a letter from the queen','stole the school’s trophy, then sent a thank-you card','filled the town fountain with soap','took the piano, one key at a time','unplugged the ice cream shop','sold the bridge to a tourist','stole the judge’s wig','switched the salt and sugar at every café','ran off with the lighthouse bulb','borrowed the mayor’s car and returned it upside down','stole a famous painting and left a doodle'];
const vow=c=>'aeiou'.includes(c.toLowerCase()),cnt=(s,f)=>[...s].filter(f).length,AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NM={f:'first name',l:'last name'},full=s=>s.f+' '+s.l,both=s=>(s.f+s.l).toLowerCase();
const dbl=s=>/(.)\1/i.test(s.f)||/(.)\1/i.test(s.l);
/* each maker looks at one person and returns something true about them: c is the wording, p the test */
const the=w=>`the criminal’s ${NM[w]}`;
const MAKE={
 half:(c,U)=>{const w=U.pick('fl'),a=c[w][0]<'N';return{c:`${the(w)} starts with a letter in the ${a?'first half of the alphabet, A to M':'second half of the alphabet, N to Z'}`,p:s=>s[w][0]<'N'===a}},
 range:(c,U)=>{const w=U.pick('fl'),i=AZ.indexOf(c[w][0]),n=6+U.int(6),a=Math.max(0,Math.min(26-n,i-U.int(n))),x=AZ[a],y=AZ[a+n-1];return{c:`${the(w)} starts with a letter from ${x} to ${y}`,p:s=>s[w][0]>=x&&s[w][0]<=y}},
 notrange:(c,U)=>{const w=U.pick('fl'),n=5+U.int(6),a=U.int(27-n),x=AZ[a],y=AZ[a+n-1];return c[w][0]>=x&&c[w][0]<=y?null:{c:`${the(w)} does not start with any letter from ${x} to ${y}`,p:s=>s[w][0]<x||s[w][0]>y}},
 vstart:(c,U)=>{const w=U.pick('fl'),v=vow(c[w][0]);return{c:`${the(w)} starts with a ${v?'vowel':'consonant'}`,p:s=>vow(s[w][0])===v,v:1}},
 vend:(c,U)=>{const w=U.pick('fl'),v=vow(c[w].at(-1));return{c:`${the(w)} ends with a ${v?'vowel':'consonant'}`,p:s=>vow(s[w].at(-1))===v,v:1}},
 len:(c,U)=>{const w=U.pick('fl'),n=c[w].length,m=U.int(5);if(m===0)return{c:`${the(w)} has exactly ${n} letters`,p:s=>s[w].length===n};const t=n+(m<3?-1-U.int(2):1+U.int(2));if(t<3||t>8)return null;return m<3?{c:`${the(w)} has more than ${t} letters`,p:s=>s[w].length>t}:{c:`${the(w)} has fewer than ${t} letters`,p:s=>s[w].length<t}},
 has:(c,U)=>{const x=U.pick(both(c));return{c:`there is a letter ${x.toUpperCase()} somewhere in the criminal’s full name`,p:s=>both(s).includes(x)}},
 lacks:(c,U)=>{const x=U.pick('aeiourstnlmd');return both(c).includes(x)?null:{c:`there is no letter ${x.toUpperCase()} anywhere in the criminal’s full name`,p:s=>!both(s).includes(x)}},
 double:c=>{const d=dbl(c);return{c:d?'the criminal’s first or last name has a double letter, like the TT in LETTER':'neither of the criminal’s names has a double letter, like the TT in LETTER',p:s=>dbl(s)===d}},
 longer:c=>{const g=Math.sign(c.f.length-c.l.length);return{c:`the criminal’s first name ${g>0?'is longer than the last name':g<0?'is shorter than the last name':'has the same number of letters as the last name'}`,p:s=>Math.sign(s.f.length-s.l.length)===g}},
 initials:c=>{const e=c.f[0]===c.l[0];return e?{c:'the criminal’s first and last names start with the same letter',p:s=>s.f[0]===s.l[0]}:null},
 order:c=>{if(c.f[0]===c.l[0])return null;const e=c.f[0]<c.l[0];return{c:`the first letter of the criminal’s first name comes ${e?'before':'after'} the first letter of the last name in the alphabet`,p:s=>s.f[0]!==s.l[0]&&s.f[0]<s.l[0]===e}},
 share:c=>{const n=s=>[...new Set(s.f.toLowerCase())].filter(x=>s.l.toLowerCase().includes(x)).length,k=n(c);return k>1?{c:'the criminal’s first and last names have at least two different letters in common',p:s=>n(s)>1}:k?{c:'the criminal’s first and last names have exactly one letter in common',p:s=>n(s)===1}:{c:'the criminal’s first and last names have no letters in common',p:s=>!n(s)}},
 parity:c=>{const e=both(c).length%2;return{c:`the criminal’s full name has an ${e?'odd':'even'} number of letters`,p:s=>both(s).length%2===e}},
 total:(c,U)=>{const n=both(c).length,m=U.int(2),t=n+(m?-1-U.int(2):1+U.int(2));return{c:`the criminal’s full name has ${m?'more':'fewer'} than ${t} letters`,p:s=>m?both(s).length>t:both(s).length<t}},
 vowels:(c,U)=>{const w=U.pick(['f','l','b']),g=s=>cnt(w==='b'?both(s):s[w],vow),n=g(c);return{c:`the criminal’s ${w==='b'?'full name':NM[w]} has exactly ${['no vowels','one vowel','two vowels','three vowels','four vowels','five vowels','six vowels','seven vowels','eight vowels'][n]}`.replace('exactly no','no'),p:s=>g(s)===n,v:1}},
 second:(c,U)=>{const w=U.pick('fl'),i=U.int(2)+1,v=vow(c[w][i]);return{c:`the ${['','second','third'][i]} letter of ${the(w)} is a ${v?'vowel':'consonant'}`,p:s=>vow(s[w][i])===v,v:1}},
 chain:c=>c.f.at(-1).toLowerCase()===c.l[0].toLowerCase()?{c:'the criminal’s first name ends with the same letter that the last name starts with',p:s=>s.f.at(-1).toLowerCase()===s.l[0].toLowerCase()}:null,
 repeat:c=>{const n=s=>new Set(both(s)).size===both(s).length,r=n(c);return{c:r?'no letter appears twice in the criminal’s full name':'at least one letter appears more than once in the criminal’s full name',p:s=>n(s)===r}},
 cat:c=>{const k=CATOF[c.l];return k?{c:`the criminal’s last name is also ${CATS[k].t}`,p:s=>CATOF[s.l]===k,cats:[k]}:null},
 notcat:(c,U)=>{const k=U.pick(Object.keys(CATS));return CATOF[c.l]===k?null:{c:`the criminal’s last name is not ${CATS[k].t}`,p:s=>CATOF[s.l]!==k,cats:[k]}},
 twocat:(c,U)=>{const k=CATOF[c.l];if(!k)return null;const o=U.pick(Object.keys(CATS).filter(x=>x!==k)),a=U.shuf([k,o]);return{c:`the criminal’s last name is either ${CATS[a[0]].t}, or ${CATS[a[1]].t}`,p:s=>a.includes(CATOF[s.l]),cats:a}},
 nottwo:(c,U)=>{const a=U.shuf(Object.keys(CATS).filter(x=>x!==CATOF[c.l])).slice(0,2);return{c:`the criminal’s last name is not ${CATS[a[0]].t}, and not ${CATS[a[1]].t} either`,p:s=>!a.includes(CATOF[s.l]),cats:a}},
 alpha:(c,U,B)=>{const o=U.pick(B.filter(s=>s.l!==c.l)),a=c.l>o.l;return{c:`in alphabetical order, the criminal’s last name comes ${a?'after':'before'} ${o.l}`,p:s=>a?s.l>o.l:s.l<o.l}},
 family:(c,U,B)=>{const n=s=>B.filter(x=>x.l===s.l).length>1,r=n(c);return{c:r?'the criminal is related to someone on the list. They share a last name':'the criminal is not related to anyone on the list. Nobody else has the same last name',p:s=>n(s)===r}},
 famsize:(c,U,B)=>{const n=s=>B.filter(x=>x.l===s.l).length,k=n(c);return k<2?null:{c:`exactly ${['','','two','three','four'][k]} people on the list have the criminal’s last name, counting the criminal`,p:s=>n(s)===k}},
 like:(c,U,B)=>{const w=U.pick('fl'),o=B.filter(s=>s!==c&&s[w][0]===c[w][0]&&s[w]!==c[w]);if(!o.length)return null;const x=U.pick(o);return{c:`${the(w)} starts with the same letter as ${full(x)}’s, but the criminal is not ${full(x)}`,p:s=>s!==x&&s[w][0]===x[w][0]}}};
const SIMPLE=['half','range','vstart','vend','len','has','lacks','longer','double','parity','cat','notcat','second','order'];
/* harder clues are built from two or three simple statements; a statement true of somebody else but not the criminal serves as the false one */
const stmt=(c,U,B,truth)=>{for(let i=0;i<60;i++){const d=truth?c:U.pick(B),k=U.pick(SIMPLE),m=MAKE[k](d,U,B);if(m&&m.p(c)===truth)return{...m,k}}return null};
const COMBO={
 xor:(c,U,B)=>{const a=stmt(c,U,B,true),b=stmt(c,U,B,false);if(!a||!b||a.k===b.k)return null;const l=U.shuf([a,b]);return{c:'exactly one of these is true, and the other is false',li:l,p:s=>l[0].p(s)!==l[1].p(s)}},
 same:(c,U,B)=>{const t=U.int(2)===1,a=stmt(c,U,B,t),b=stmt(c,U,B,t);if(!a||!b||a.k===b.k)return null;return{c:'these are either both true or both false',li:[a,b],p:s=>a.p(s)===b.p(s)}},
 lie:(c,U,B)=>{const a=stmt(c,U,B,true),b=stmt(c,U,B,true),d=stmt(c,U,B,false);if(!a||!b||!d||new Set([a.k,b.k,d.k]).size<3)return null;const l=U.shuf([a,b,d]);return{c:'three witnesses spoke, and exactly one of them is lying',li:l,p:s=>l.filter(x=>x.p(s)).length===2}}};
const KINDS={easy:['half','half','range','range','vstart','vend','len','len','has','lacks','longer','notrange'],
 medium:['range','notrange','vstart','vend','len','has','lacks','double','longer','initials','share','parity','total','vowels','chain','cat','notcat','second','order'],
 hard:['range','vend','len','has','lacks','double','longer','initials','share','total','vowels','chain','cat','notcat','twocat','twocat','nottwo','nottwo','alpha','alpha','family','family','famsize','like','second','order','xor'],
 expert:['notrange','len','has','lacks','double','share','total','vowels','chain','repeat','twocat','twocat','nottwo','nottwo','alpha','family','famsize','like','second','order','xor','xor','xor','same','same','lie','lie','lie']};
function build(level,r){const S=LEVELS[level],U={r,int:n=>Math.floor(r()*n),pick:a=>a[Math.floor(r()*a.length)],shuf:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}};
 /* the list of names */
 const nc=Math.round(S.n*S.cat),pools=U.shuf(Object.keys(CATS)),cw=[];let q=pools.map(k=>U.shuf(CATS[k].w));if(level!=='easy')q=q.slice(0,level==='medium'?6:9);while(cw.length<nc&&q.some(a=>a.length))for(const a of q)if(a.length&&cw.length<nc)cw.push(a.pop());
 const pl=U.shuf(PLAIN);let last=[...cw];while(last.length<S.n&&pl.length)last.push(pl.pop());
 if(S.fam){last=U.shuf(last);const drop=[],fam=[];for(let i=0;i<S.fam;i++){const k=1+(U.int(3)===0?1:0)+(U.int(5)===0?1:0);for(let j=0;j<k;j++)fam.push(last[i])}last=[...last.slice(0,S.n-fam.length),...fam]}
 const seen=new Set(),B=[];let fs=U.shuf(FIRST);for(const l of last){let f,g=0;do{if(!fs.length)fs=U.shuf(FIRST);f=fs.pop()}while((seen.has(f+l)||f===l||FAMOUS.has(f+' '+l))&&g++<20);seen.add(f+l);B.push({f,l})}
 if(B.length!==S.n||seen.size!==S.n)return null;
 const who=U.pick(B);let left=B;const clues=[],used={},M={...MAKE,...COMBO};
 while(left.length>1){if(clues.length>13)return null;const n=left.length;let best=null,bs=1e9;const txt=new Set(clues.map(x=>x.c));
  for(let i=0;i<140;i++){const k=U.pick(KINDS[level]),m=M[k](who,U,B);if(!m||txt.has(m.c)&&!m.li)continue;const nx=left.filter(m.p);if(nx.length>=n||!nx.includes(who))continue;
   const goal=n<=3?1:Math.max(1,n*S.keep),sc=Math.abs(Math.log(nx.length/goal))+(used[k]||0)*.55+r()*.25-(level!=='easy'&&/cat|two/.test(k)&&!clues.some(x=>/cat|two/.test(x.k))?(S.fam?1.3:.5):0)-(S.fam&&/^fam/.test(k)&&!clues.some(x=>/^fam/.test(x.k))?1:0);if(sc<bs){bs=sc;best={...m,k,nx}}}
  if(!best)return null;used[best.k]=(used[best.k]||0)+1;left=best.nx;delete best.nx;clues.push(best)}
 B.sort((a,b)=>a.f<b.f?-1:a.f>b.f?1:a.l<b.l?-1:1);
 return{level,names:B,who:B.indexOf(who),clues,crime:U.pick(CRIMES)}}
function make(level,seed){for(let k=0;k<300;k++){const c=build(level,rngOf(seed*31+k*7919+LEVELS[level].n));if(c)return{...c,seed,code:LEVELS[level].tag+'-'+String(seed).padStart(5,'0')}}throw Error('no case')}
const readCode=t=>{const m=t.toUpperCase().match(/^\s*([RDIM])\s*-?\s*(\d{1,5})\s*$/);return m?{level:Object.keys(LEVELS).find(k=>LEVELS[k].tag===m[1]),seed:+m[2]}:null};
if(typeof module!=='undefined')module.exports={make,LEVELS,CATS,PLAIN,readCode,full};
