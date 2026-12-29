/* Puzzle generator. gen(seed, room, house, picks) returns plain data for one room:
   a set of locks, the clue for each, where every clue is, and what each lock hides.
   Every opened container holds something a later lock needs; the door is last. */
if(typeof require!=='undefined'){Object.assign(globalThis,require('./words.js'),require('./toygen.js'))}
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};

/* Each room: its own things that can be locked (hosts: name, lock types, what you see when it is unused),
   its own kinds of clue, and its own places to find them. */
const ROOMS={
kitchen:{name:'Kitchen',n:4,pal:[['#f0b64a','#f5c566'],['#7fb3a6','#92c2b5'],['#d9775a','#e38b6f']],bg:'#4a2c12',wood:'#3f7f8a',dark:'#255760',text:'the recipe book',pool:'spices',rows:['cake','jar'],row:'the window sill',
 hosts:{scales:['The kitchen scales',['scales'],'The scales are level. There is nothing to weigh.'],fridge:['The icebox',['word','digits'],'Half a lemon and a smell.'],spice:['The spice jars',['rack'],'Four jars, all of them salt.'],oven:['The oven',['switch'],'Cold, and very clean.'],bin:['The bread bin',['colour','digits'],'Crumbs.']},
 door:['digits','colour','word','arrows'],kinds:['count','enigma','logic','target','order','six','sums','walk'],pics:{A:'the calendar page',B:'the tea towel',C:'the floor mat'}},
bathroom:{name:'Bathroom',n:4,pal:[['#2f8f9b','#43a5ae'],['#c9708a','#d6859c'],['#4f8f6b','#63a37e']],bg:'#0f3a42',wood:'#f0c6b4',dark:'#b0705c',text:'the damp newspaper',pool:'perfumes',rows:[],row:null,
 hosts:{sink:['The pipes under the sink',['pipes'],'A neat row of pipes, all sound.'],mosaic:['The tile mosaic',['nono'],'Plain white tiles.'],med:['The medicine cabinet',['digits','word'],'Empty, except for your reflection.'],heater:['The water heater',['switch'],'Humming quietly to itself.'],basket:['The laundry basket',['colour','arrows'],'One sock.']},
 door:['digits','arrows','colour','word'],kinds:['reflect','cards','maze','cipher','tangle','enigma'],pics:{A:'the poster by the door',B:'the towel on the tub',C:'the bath mat'}},
dining:{name:'Dining room',n:4,pal:[['#7b2f45','#93405a'],['#2f4a5f','#3f5d74'],['#6a5a2c','#7d6c3a']],bg:'#3a1420',wood:'#a4633b',dark:'#64351e',text:'the guest book',pool:'foods',rows:['candle'],row:'the mantelpiece',
 hosts:{table:['The place cards',['seats'],'Laid for six. Nobody has come.'],clock:['The grandfather clock',['clock'],'It ticks, and is only slightly wrong.'],portrait:['The portrait over the fire',['slider'],'Somebody’s ancestor, unimpressed.'],china:['The china cabinet',['colour','word'],'Plates, stacked by someone careful.'],silver:['The silver chest',['digits'],'Eleven forks.']},
 door:['digits','word','switch'],kinds:['height','mirror','riddle','dice','order','acrostic','windows'],pics:{A:'the small framed picture',B:'the picture over the china cabinet',C:'the table runner'}},
bedroom:{name:'Bedroom',n:4,pal:[['#3d4f8a','#5265a3'],['#8a5f8f','#9d74a1'],['#39766f','#4b8a82']],bg:'#1b2547',wood:'#e9b26e',dark:'#a0692f',text:'the diary on the bed',pool:'people',rows:[],row:null,lamp:1,
 hosts:{stars:['The night light',['lights'],'Nine little lamps, all glowing.'],box:['The music box',['simon'],'Wound down.'],wardrobe:['The wardrobe',['word','arrows'],'Coats, and behind the coats, a wardrobe back.'],bedside:['The bedside drawer',['digits','colour'],'A single cough drop.'],doll:['The dollhouse',['switch'],'Nobody home, at any scale.']},
 door:['digits','arrows','word','colour'],kinds:['windows','stars','walk','acrostic','maze','cards','grid'],pics:{A:'the picture beside the window',B:'the patchwork quilt',C:'the little picture over the music box'}},
music:{name:'Music room',n:5,pal:[['#b5452f','#c55a42'],['#3b5a80','#4c6d95'],['#c8902f','#dba644']],bg:'#3d150d',wood:'#3b2430',dark:'#23131c',text:'the program on the music stand',pool:'books',rows:[],row:null,
 hosts:{piano:['The piano',['piano'],'Slightly out of tune. You resist.'],bells:['The bells',['simon'],'Five bells. They ring, and that is all.'],gram:['The gramophone',['rings'],'It plays a waltz, then stops.'],cello:['The cello case',['digits','arrows'],'No cello.'],sheets:['The sheet music cabinet',['word','colour'],'Three hundred copies of the same waltz.']},
 door:['switch','digits','colour','word'],kinds:['staff','tangle','enigma','order','sums','six','walk','cipher'],pics:{A:'the concert poster',B:'the picture over the cabinet',C:'the picture over the piano'}},
library:{name:'Library',n:5,pal:[['#33453f','#43594f'],['#4a3040','#5d3f52'],['#2f3f5c','#3e5072']],bg:'#1a2622',wood:'#a5582f',dark:'#5f2d17',text:'the book on the lectern',pool:'books',rows:[],row:null,lamp:1,
 hosts:{chess:['The chessboard',['queens'],'A finished game. White resigned.'],shelf:['The gap in the shelves',['rack'],'Encyclopedias, all volume nine.'],safe:['The safe behind the books',['digits','word'],'Swinging open, and empty.'],globe:['The globe',['arrows'],'It spins nicely.'],desk:['The writing desk',['switch','colour','digits'],'Blotting paper. Nothing legible.']},
 door:['word','digits','colour'],kinds:['grid','sums','cipher','acrostic','logic','maze','enigma','cards','windows'],pics:{A:'the picture above the door',B:'the map in the bookcase',C:'the rug'}},
glasshouse:{name:'Glasshouse',n:5,pal:[['#f0a184','#f7c49a'],['#8fc7d9','#bfe0e2'],['#6a5a9a','#d98ba0']],bg:'#12302a',wood:'#a65a3c',dark:'#64321f',text:'the gardener’s notebook',pool:'herbs',rows:['flower'],row:'the potting bench',
 hosts:{beds:['The flower bed',['beds'],'Freshly raked. Nothing is planted yet.'],pump:['The watering pipes',['pipes'],'Dripping, but only a little.'],sundial:['The mechanical sundial',['clock'],'It says it is daytime.'],cab:['The potting cabinet',['digits','colour'],'Twine. So much twine.'],seeds:['The seed chest',['word','arrows'],'Every packet says “surprise.”']},
 door:['digits','colour','arrows','switch'],kinds:['count','hands','maze','sums','order','reflect','riddle','acrostic'],pics:{A:'the butterfly case',B:'the pinned chart',C:'the garden sign'}},
cellar:{name:'Cellar',n:5,pal:[['#574b52','#6b5d63'],['#4a5a52','#5b6d64'],['#5f4a3a','#735b48']],bg:'#241d22',wood:'#a0673a',dark:'#5e3718',text:'the cellar ledger',pool:'wines',rows:[],row:null,
 hosts:{barrels:['The three barrels',['jugs'],'Water, all three. You checked.'],wine:['The wine rack',['rack'],'Vinegar, vinegar, vinegar.'],fuse:['The fuse box',['switch'],'Everything is on. It is still dark.'],seal:['The stone seal',['rings'],'A carved circle, worn smooth.'],crate:['The iron-bound crate',['digits','arrows'],'Straw.']},
 door:['digits','word','arrows'],kinds:['six','tangle','cipher','logic','maze','dice','enigma','walk'],pics:{A:'the chalk drawing',B:'the notice on the wall',C:'the crate label'}},
attic:{name:'Attic',n:6,pal:[['#8a5f44','#a07354'],['#6a6f7a','#7c828e'],['#7a4f5c','#8f616f']],bg:'#33211a',wood:'#4d7a6d',dark:'#2c4d44',text:'the bundle of letters',pool:'towns',rows:['box'],row:'the beam under the window',
 hosts:{bulbs:['The string of lights',['lights'],'All lit, and rather cheerful.'],scope:['The telescope',['rings'],'Pointed at a chimney.'],theatre:['The toy theatre',['slider'],'The curtain is down for the season.'],cases:['The suitcases',['rack'],'Packed for a trip nobody took.'],drawers:['The chest of drawers',['digits','colour'],'Moth balls.'],trunk:['The travel trunk',['word','arrows'],'A hat with no head.']},
 door:['digits','switch','word','arrows'],kinds:['stars','dice','tangle','cards','enigma','walk','count','logic','six'],pics:{A:'the picture leaning on the wall',B:'the picture under the eaves',C:'the card pinned by the window'}}};
for(const k in ROOMS)Object.assign(ROOMS[k].pics,{D:'the framed print behind you',E:'the pinned note behind you'});
const ORDER=Object.keys(ROOMS);
/* which clue kinds can open which lock; SELF locks are puzzles in themselves */
const KF={digits:['count','sums','grid','cipher','stars','dice','tangle'],word:['acrostic','cipher','enigma'],arrows:['maze','walk'],colour:['height','cards','order'],switch:['windows','six','reflect'],clock:['hands','mirror','riddle'],rack:['logic'],seats:['seatlogic'],piano:['staff'],scales:['target']};
const SELF={pipes:['Tap a piece of pipe to turn it. Water comes in at the top left and leaves at the bottom right.','Every piece is used and nothing may leak. Begin with the corners and edges, which have the fewest ways to sit.'],lights:['Each lamp also changes the ones directly beside it. All nine must be lit.','Pressing a lamp twice does nothing, so each one is pressed once or not at all. Settle the top row first, then fix it using the row below.'],slider:['Slide the pieces into the gap until the picture is whole.','Finish the top row first, then the left column, and leave those alone.'],queens:['No two queens may share a row, a column or a diagonal.','Cross out every square that the fixed queens can reach. One row will have only one square left.'],nono:['The numbers are the lengths of dark runs in that row or column, in order.','Start with any row or column that adds up to five, counting one space between runs.'],rings:['Each lever moves more than one ring. All the gaps must point straight up.','One lever moves the inner ring. Settle that one first, then work outward.'],jugs:['Pour from one barrel to another. A pour stops when one is full or the other is empty.','Keep filling the smallest barrel and emptying it back into the largest. Watch what is left over.'],beds:['Four kinds of flower. Each kind appears once in every row, column and corner block.','Look for a row, column or block with only one empty space.'],simon:['Listen, or watch which one lights up, then repeat it.','You can play it as many times as you like. Learn it in two halves.']};
for(const k in TOYS)SELF[k]=[TOYS[k].tip,''];
const RID=[['CLOCK','I have a face and two hands, and never wash either.'],['STAIR','I go up and down all day and never move.'],['CANDLE','The longer I stand, the shorter I grow.'],['MIRROR','I show everyone who visits, and remember none of them.'],['SHADOW','I follow you in the sun and leave you in the dark.'],['BREAD','I rise before breakfast without ever having slept.'],['NAIL','Hit me on the head and I only hold on harder.'],['SPONGE','I am full of holes and still hold water.'],['TOWEL','The more I dry, the wetter I get.'],['ECHO','I speak only when spoken to, and always agree.'],['RIVER','I have a mouth and never eat, a bed and never sleep.'],['GLOVE','I have five fingers and not a single bone.'],['BOTTLE','I have a neck and no head.'],['NEEDLE','I have one eye and cannot see.'],['PIANO','I have many keys and open no doors.'],['COMB','I have teeth and have never bitten anyone.'],['STAMP','I travel the world and stay in one corner.'],['SMOKE','I am born of fire and leave by the chimney.'],['ANCHOR','You throw me away when you need me and take me back when you do not.'],['BUTTON','I am pushed through a hole every morning, and nobody apologizes.'],['HOLE','The more you take from me, the bigger I become.'],['TEAPOT','I am short and stout only in songs. In life I am mostly hot water.'],['BOOK','I have a spine and no ribs, and leaves but no branches.'],['TABLE','I have four legs and have never gone for a walk.'],['LADDER','I am all steps and no journey.'],['UMBRELLA','I go up when the rain comes down.'],['CARPET','Everyone walks all over me and I take it lying down.'],['WINDOW','I have panes and never complain of them.']].filter(r=>r[0].length<7);
const POOLS={
herbs:['bottle','herb bottles','Anise Basil Clover Dill Elder Fennel Ginseng Hyssop Iris Laurel Mint Nettle Orchid Parsley Rue Sage Thyme Willow Yarrow'],
spices:['bottle','spice jars','Allspice Bay Cumin Dill Endive Fennel Ginger Hops Indigo Lemon Mace Nutmeg Onion Paprika Rosemary Sumac Thyme Wasabi Yeast'],
perfumes:['bottle','perfume bottles','Amber Bloom Cedar Dusk Ember Fern Gloria Haze Ivory Lilac Musk Nectar Opal Petal Rose Silk Tulip Wisp Yuzu'],
foods:['bottle','preserves','Apple Beet Cherry Date Egg Fig Grape Honey Ice Lemon Mango Nut Olive Plum Raisin Salt Tomato Walnut Yam'],
books:['book','books','Atlas Birds Chess Drama Ethics Fables Games Herbs Insects Logic Music Nature Opera Poems Rivers Stars Trees Whales Yachts'],
people:['portrait','portraits','Agnes Bertie Clara Dora Edith Flora Greta Hester Ida Lucy Mabel Nora Otto Pearl Rosa Sylvia Thea Winnie Yvonne'],
wines:['bottle','wine bottles','Avila Bordo Chateau Douro Esk Fino Gamay Hock Isola Loire Muscat Nero Olmo Port Rioja Sherry Tokay Weiss Yvorne'],
towns:['case','suitcases','Athens Bergen Cairo Dublin Exeter Florence Geneva Havana Ibiza Lisbon Madrid Naples Oslo Paris Rome Seville Tunis Warsaw York']};
const WORDS='FERNS PLANT BREAD STORM CHAIR LEMON WATCH GHOST PEARL DREAM NIGHT SMILE HONEY TIGER PLATE CANDY BROWN SHARP FLAME CROWN EARTH OCEAN TOWER CLIMB WHALE SWORD PAINT LIGHT MAGIC STONE FROST SPINE GRAPE MONTH THORN WORLD BEACH DAISY SPICE PIANO ORGAN STAGE CHARM PRISM CLOTH FLINT MARSH BRAID CLEAN TRAIL MOTH BIRD LAMP ROSE GOLD WOLF IRON FISH BOAT SAND WIND RAIN CLAY MIST PALE HOME SALT CORN BELT GATE LION PATH WAND TIDE SNOW MILE CAGE HERB RING SHIP DOME LACE NEST PEAR FROG WISH COAT DAWN FERN'.split(' ');
const COL={red:'#e5483a',blue:'#3f74d1',green:'#3f9a5c',yellow:'#f2c53d',white:'#fbf4ea',purple:'#8d5bbd'};
const NTH=['first','second','third','fourth','fifth'],NUM=['no','one','two','three','four','five','six'];

const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
const holds=(c,p)=>{const a=p.indexOf(c.a),b=p.indexOf(c.b),n=p.length;return c.k==='imm'?b-a===1:c.k==='left'?a<b:c.k==='adj'?Math.abs(a-b)===1:c.k==='nadj'?Math.abs(a-b)>1:c.k==='gap'?Math.abs(a-b)===c.n+1:c.k==='end'?a===0||a===n-1:c.k==='nend'?a>0&&a<n-1:a===c.n};
/* smallest random set of true statements that leaves exactly one order */
const logic=(sol,U,easy)=>{const all=perms(sol),cs=[];
 for(const a of sol){for(const b of sol)if(a!==b){for(const k of['imm','left'])cs.push({k,a,b});if(a<b){cs.push({k:'adj',a,b},{k:'nadj',a,b});for(const n of[1,2])cs.push({k:'gap',a,b,n})}}
  cs.push({k:'end',a},{k:'nend',a});if(easy)cs.push({k:'pos',a,n:sol.indexOf(a)})}
 let use=[],left=all;
 for(const c of U.shuf(cs.filter(c=>holds(c,sol)))){const nx=left.filter(p=>holds(c,p));if(nx.length<left.length){use.push(c);left=nx}if(left.length===1)break}
 for(const c of [...use]){const t=use.filter(x=>x!==c);if(all.filter(p=>t.every(x=>holds(x,p))).length===1)use=t}
 return U.shuf(use)};
const sayPlace=c=>({imm:`${c.a} is immediately to the left of ${c.b}.`,left:`${c.a} is somewhere to the left of ${c.b}.`,adj:`${c.a} and ${c.b} are next to each other.`,nadj:`${c.a} is never next to ${c.b}.`,gap:`Exactly ${c.n>1?'two stand':'one stands'} between ${c.a} and ${c.b}.`,end:`${c.a} is at one of the ends.`,nend:`${c.a} is not at either end.`,pos:`${c.a} is ${NTH[c.n]} from the left.`})[c.k];
const sayTime=c=>({imm:`Right after ${c.a} came ${c.b}.`,left:`${cap(c.a)} was some time before ${c.b}.`,adj:`${cap(c.a)} and ${c.b} went one after the other, though I forget which led.`,nadj:`${cap(c.a)} and ${c.b} did not follow one another.`,gap:`Exactly ${c.n>1?'two others':'one other'} came between ${c.a} and ${c.b}.`,end:`${cap(c.a)} was either first or last.`,nend:`${cap(c.a)} was neither first nor last.`,pos:`${cap(c.a)} was the ${NTH[c.n]}.`})[c.k];
const cap=s=>s[0].toUpperCase()+s.slice(1);

const gridSolve=(g,lim=2)=>{const i=g.indexOf(0);if(i<0)return[g];const out=[];for(let v=1;v<=4;v++){const r=i>>2,c=i&3;if(g.every((x,j)=>x!==v||!((j>>2)===r||(j&3)===c||((j>>3)===(r>>1)&&((j&3)>>1)===(c>>1))))){const h=[...g];h[i]=v;out.push(...gridSolve(h,lim-out.length));if(out.length>=lim)break}}return out};
const DIR=[[0,-1],[1,0],[0,1],[-1,0]],DNAME=['up','right','down','left'],COMP=['north','east','south','west'];
const mkMaze=(len,U)=>{for(let q=0;q<300;q++){const N=5,op=Array.from({length:25},()=>[0,0,0,0]),par=Array(25).fill(-1),seen=new Set(),s=U.int(25),st=[s];seen.add(s);
  while(st.length){const c=st[st.length-1],o=U.shuf([0,1,2,3]).find(d=>{const x=c%5+DIR[d][0],y=(c/5|0)+DIR[d][1];return x>=0&&y>=0&&x<5&&y<5&&!seen.has(y*5+x)});if(o===undefined){st.pop();continue}const n=c+DIR[o][0]+DIR[o][1]*5;op[c][o]=1;op[n][(o+2)%4]=1;par[n]=[c,o];seen.add(n);st.push(n)}
  for(const e of U.shuf([...Array(25).keys()])){if(e===s)continue;const steps=[];let c=e;while(c!==s){steps.unshift(par[c][1]);c=par[c][0]}const runs=steps.filter((d,i)=>d!==steps[i-1]);if(runs.length===len&&steps.length>len)return{op,s,e,ans:runs}}}return null};
const tm=m=>{m=((m%720)+720)%720;return`${Math.floor(m/60)||12}:${String(m%60).padStart(2,'0')}`};

/* --- puzzles that are their own lock --- */
const rot=m=>((m<<1)|(m>>3))&15;
const PN=4,pipeOK=(a,i,m)=>{const x=i%PN,y=i/PN|0;return!!(m&1)===(y>0&&!!(a[i-PN]&4))&&!!(m&8)===(x>0?!!(a[i-1]&2):y===0)&&!(y===PN-1&&m&4)&&!(x===PN-1&&!!(m&2)!==(y===PN-1))};
const pipeCount=(ms,a=[],lim=2)=>{const i=a.length;if(i===ms.length)return 1;let n=0;for(const m of new Set([ms[i],rot(ms[i]),rot(rot(ms[i])),rot(rot(rot(ms[i])))]))if(pipeOK(a,i,m)){n+=pipeCount(ms,[...a,m],lim-n);if(n>=lim)break}return n};
const MECH={
 pipes(U){for(let q=0;q<400;q++){const a=Array(16).fill(0),seen=new Set([0]),st=[0];while(st.length){const k=U.int(3)?st.length-1:U.int(st.length),c=st[k],o=U.shuf([0,1,2,3]).find(d=>{const x=c%4+DIR[d][0],y=(c>>2)+DIR[d][1];return x>=0&&y>=0&&x<4&&y<4&&!seen.has(y*4+x)});if(o===undefined){st.splice(k,1);continue}const n=c+DIR[o][0]+DIR[o][1]*4;a[c]|=1<<o;a[n]|=1<<(o+2)%4;seen.add(n);st.push(n)}
  a[0]|=8;a[15]|=2;if(a.includes(15)||pipeCount(a)!==1)continue;let init=a.map(m=>{for(let k=U.int(4);k--;)m=rot(m);return m});if(init.join()===a.join())continue;return{ans:a,init}}return null},
 lights(U,hard){const a=Array(9).fill(1);for(const c of U.shuf([...Array(9).keys()]).slice(0,hard?6:4))press(a,c);return a.every(x=>x)?null:{init:a}},
 slider(U,hard){const a=[...Array(9).keys()];let b=8,last=-1;for(let k=0;k<(hard?60:26);k++){const o=U.shuf([0,1,2,3]).map(d=>{const x=b%3+DIR[d][0],y=(b/3|0)+DIR[d][1];return x>=0&&y>=0&&x<3&&y<3?y*3+x:-1}).find(n=>n>=0&&n!==last);[a[b],a[o]]=[a[o],a[b]];last=b;b=o}return a.every((x,i)=>x===i)?null:{init:a,art:U.pick(['boat','hills','vase','fish'])}},
 queens(U,hard){const N=hard?6:5,all=[],go=p=>{if(p.length===N){all.push(p);return}for(let c=0;c<N;c++)if(p.every((x,r)=>x!==c&&Math.abs(x-c)!==p.length-r))go([...p,c])};go([]);const s=U.pick(all),rows=U.shuf([...Array(N).keys()]);let g=rows.slice();for(const r of rows){const t=g.filter(x=>x!==r);if(all.filter(p=>t.every(x=>p[x]===s[x])).length===1)g=t}if(g.length===N||!g.length)return null;return{N,ans:s,giv:g,init:Array.from({length:N*N},(_,i)=>g.includes(i/N|0)&&s[i/N|0]===i%N?1:0)}},
 nono(U){const run=a=>a.join('').split('0').filter(x=>x).map(x=>x.length),pats=Array.from({length:32},(_,m)=>[0,1,2,3,4].map(i=>m>>i&1));for(let q=0;q<200;q++){const g=Array.from({length:5},()=>Array.from({length:5},()=>U.r()<.58?1:0)),R=g.map(run),C=[0,1,2,3,4].map(c=>run(g.map(r=>r[c])));if([...R,...C].some(x=>!x.length))continue;const cs=R.map(r=>pats.filter(p=>run(p).join()===r.join()));let n=0;const go=(k,a)=>{if(n>1)return;if(k===5){if(C.every((c,x)=>run(a.map(r=>r[x])).join()===c.join()))n++;return}for(const p of cs[k])go(k+1,[...a,p])};go(0,[]);if(n===1)return{ans:g.flat(),R,C,init:Array(25).fill(0)}}return null},
 rings(U,hard){const s=()=>U.pick([1,-1]),lv=U.shuf([[s(),0,0].map((v,i)=>i===1?s():v),[0,s(),0].map((v,i)=>i===0&&hard?2*s():v),[s(),0,s()]]);if(!hard)lv.forEach(v=>{if(v[1]&&!v[0]&&!v[2])v[0]=0});const a=[0,0,0];for(const v of lv){const k=1+U.int(7);v.forEach((x,i)=>a[i]=(a[i]+x*k+80)%8)}return a.some(x=>!x)?null:{lv,init:a}},
 jugs(U,hard){for(let q=0;q<80;q++){const b=3+U.int(5),c=2+U.int(b-2),A=b+c+U.int(2),st={},s0=[A,0,0],Q=[s0];st[s0]=0;while(Q.length){const s=Q.shift();for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){const n=pour([A,b,c],s,i,j);if(!(n in st)){st[n]=st[s]+1;Q.push(n)}}}const best={};for(const k in st)for(const v of k.split(','))if(+v&&(best[v]==null||st[k]<best[v]))best[v]=st[k];const o=Object.keys(best).filter(v=>best[v]>=(hard?5:3)&&best[v]<=8);if(o.length&&b!==c)return{caps:[A,b,c],goal:+U.pick(o),init:s0}}return null},
 beds(U,hard){const g=mkGrid(U,hard?11:9);return{ans:g.g,p:g.p,init:[...g.p]}},
 simon(U,hard){const a=[];while(a.length<(hard?7:5)){const k=U.int(5);if(k!==a[a.length-1])a.push(k)}return{ans:a,init:[]}}};
/* the board is judged by the rules of chess, so any safe arrangement counts. First house: an empty 6 by 6. Later: 7 by 7 with one queen fixed. */
const loosen=(l,house)=>{if(house<2){l.giv=[];l.init=Array(36).fill(0);return}
 const N=7,all=[],go=p=>{if(p.length===N){all.push(p);return}for(let c=0;c<N;c++)if(p.every((x,r)=>x!==c&&Math.abs(x-c)!==p.length-r))go([...p,c])};go([]);const k=hash(l.ans.join()+l.giv.join()+house),s=all[k%all.length],r=(k>>>9)%N;Object.assign(l,{N,ans:s,giv:[r],init:Array.from({length:49},(_,i)=>i===r*N+s[r]?1:0)})};
const press=(a,c)=>{for(const[d,e]of[[0,0],...DIR]){const x=c%3+d,y=(c/3|0)+e;if(x>=0&&y>=0&&x<3&&y<3)a[y*3+x]^=1}};
const pour=(C,s,i,j)=>{const n=[...s],k=Math.min(n[i],C[j]-n[j]);n[i]-=k;n[j]+=k;return n};
const mkGrid=(U,holes)=>{let g=gridSolve(Array(16).fill(0),1)[0];const mp=U.shuf([1,2,3,4]),bl=U.shuf([0,2]),bc=U.shuf([0,2]),ro=bl.flatMap(b=>U.shuf([b,b+1])),co=bc.flatMap(b=>U.shuf([b,b+1]));g=g.map((_,i)=>mp[g[ro[i>>2]*4+co[i&3]]-1]);const p=[...g];let n=0;for(const i of U.shuf([...Array(16).keys()])){const q=p[i];p[i]=0;if(gridSolve(p).length!==1)p[i]=q;else if(++n>=holes)break}return{g,p}};
/* fewest true statements that leave one arrangement */
const narrow=(all,cs,fn,U)=>{let use=[],left=all;for(const c of U.shuf(cs)){const nx=left.filter(p=>fn(c,p));if(nx.length<left.length){use.push(c);left=nx}if(left.length===1)break}for(const c of[...use]){const t=use.filter(x=>x!==c);if(all.filter(p=>t.every(x=>fn(x,p))).length===1)use=t}return U.shuf(use)};
const seatHolds=(c,p)=>{const d=(p.indexOf(c.b)-p.indexOf(c.a)+6)%6;return c.k==='opp'?d===3:c.k==='cw'?d===1:c.k==='nx'?d===1||d===5:d!==1&&d!==5};
const saySeat=c=>({opp:`${c.a} sits directly across from ${c.b}.`,cw:`Going clockwise, ${c.b} comes straight after ${c.a}.`,nx:`${c.a} sits beside ${c.b}.`,no:`${c.a} refuses to sit beside ${c.b}.`})[c.k];
/* --- the house plan: which puzzle goes where, chosen for all nine rooms at once so that a house does not repeat itself --- */
const GENERIC=['digits','word','arrows','colour','switch'];
const lockCount=(room,house)=>Math.min(6,ROOMS[room].n+house-1);
/* every puzzle a room can hold on its first wall: [place, lock, clue] */
const kindsFor=(t,R)=>SELF[t]?[t]:KF[t].filter(k=>k==='count'?R.rows.some(s=>s!=='candle'):k==='height'?R.row:true);
const choices=(room,door)=>{const R=ROOMS[room],o=[];for(const[h,x]of door?[['D',[0,R.door]]]:Object.entries(R.hosts)){const ts=!door&&x[1].some(t=>GENERIC.includes(t))?[...new Set([...x[1],...GENERIC])]:x[1];for(const t of ts)for(const k of kindsFor(t,R))o.push([h,t,k])}return o};
const planMemo={};
function pickRoom(U,room,house,used,locks,avoid){const n=lockCount(room,house),back=n<6||house===1?2:3,out=[],here=new Set(),row=k=>k==='count'||k==='height';let cost=0;
 const take=o=>{let best=null,bs=1e9;for(const c of o){const s=(used[c[2]]||0)*100+(SELF[c[1]]?0:(locks[c[1]]||0)*7)+(avoid?.has(c[2])?60:0)+U.r()*9;if(s<bs){bs=s;best=c}}if(!best)return false;cost+=(used[best[2]]||0)*100+(SELF[best[1]]?0:(locks[best[1]]||0)*7);out.push(best);here.add(best[1]);if(row(best[2]))here.add('row');used[best[2]]=(used[best[2]]||0)+1;locks[best[1]]=(locks[best[1]]||0)+1;return true};
 const ok=c=>!here.has(c[1])&&!(row(c[2])&&here.has('row'))&&!out.some(x=>x[0]===c[0]);
 if(!take(choices(room,true)))return null;for(let i=0;i<n-1-back;i++)if(!take(choices(room).filter(ok)))return null;
 for(let i=0;i<back;i++)if(!take(Object.keys(TOYS).filter(k=>!here.has(k)).map(k=>['b'+i,k,k])))return null;return{out,cost}}
function planHouse(base,house){const key=base+'/'+house;if(planMemo[key])return planMemo[key];let best=null;
 for(let q=0;q<40;q++){const U=mkU(rng(hash(key+'/'+q))),used={},locks={},P={};let c=0;for(const r of U.shuf(ORDER)){const p=pickRoom(U,r,house,used,locks);if(!p){c=1e9;break}P[r]=p.out;c+=p.cost}if(!best||c<best.c)best={c,P,used,locks}}
 return planMemo[key]=best}
const mkU=r=>({r,int:n=>Math.floor(r()*n),pick:a=>a[Math.floor(r()*a.length)],shuf:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}});
/* one room of one house. The nth swap of a room gets puzzles that were not in it before */
function build(base,house,room,tr=0){const plan=planHouse(base,house);let p=plan.P[room];
 for(let k=0;k<30;k++){if(tr||k){const avoid=new Set(plan.P[room].map(c=>c[2]));p=pickRoom(mkU(rng(hash([base,house,room,tr,k,'swap'].join()))),room,house,{...plan.used},{...plan.locks},avoid)?.out;if(!p)continue}const L=gen(hash([base,house,room,tr].join()),room,house,p);if(L)return L}throw Error('no room')}
function tryGen(r,room,house,picks){
 const R=ROOMS[room],U=mkU(r),n=picks.length,hard=house>1||R.n>4,used0=new Set();
 const mk=([slot,t,k])=>{const l={t,slot,k};if(t==='digits'){l.n=k==='tangle'||k==='grid'?U.pick([4,hard?5:4]):U.pick([3,hard?5:4])}used0.add(t);if(t==='arrows')l.n=hard?U.pick([5,6]):4;if(t==='colour')l.n=hard?5:4;return l};
 const locks=[...U.shuf(picks.slice(1)),picks[0]].map(mk);
 for(const l of locks)if(SELF[l.t]){const m=TOYS[l.t]?TOYS[l.t].gen(U,house>1):MECH[l.t](U,hard);if(!m)return null;Object.assign(l,m);if(l.t==='queens')loosen(l,house)}
 /* links: lock i hides what lock to[i] needs */
 const need=locks.map(()=>({}));let lens=-1;
 for(let i=0;i<n-1;i++){const o=[];for(let j=i+1;j<n;j++)for(const k of SELF[locks[j].t]?['part']:['part','clue'])if(!(k in need[j]))o.push([j,k]);if(!o.length||i===n-2&&!o.some(x=>x[0]===n-1))return null;const[j,k]=U.pick(i===n-2?o.filter(x=>x[0]===n-1):o);need[j][k]=i;locks[i].gives={k,j}}
 /* answers and clues */
 const clues=[];let row=null;
 const wi=locks.findIndex(l=>l.t==='word'),ri=locks.findIndex(l=>l.t==='rack');
 const word=U.pick(WORDS),linked=wi>=0&&ri>=0&&ri<wi&&r()<.65;
 for(let j=0;j<n;j++){const l=locks[j];if(SELF[l.t]){clues.push({j,k:l.t,self:1,h:[...SELF[l.t]]});continue}const c={j};
  const k=c.k=l.t==='word'&&linked?'rackword':l.k;
  if(l.t==='word'){const en=k==='enigma'&&U.pick(RID);l.ans=[...(en?en[0]:word)];l.n=l.ans.length;if(en){c.text=[en[1]];c.h=['The riddle in @ has a one-word answer.',`It starts with ${en[0][0]} and has ${en[0].length} letters.`]}l.wheels=l.ans.map(a=>U.shuf([a,...U.shuf([...'ABCDEFGHILMNOPRSTWY'].filter(x=>x!==a)).slice(0,5)]));}
  if(k==='count'){const v=U.shuf([3,4,5,6,7,8,9]).slice(0,l.n),rule=U.pick(['up','down','rtl']),pos=U.shuf(v.map((_,i)=>i)),cols=U.shuf(['#ff6a55','#ffd25e','#b79bff','#fff4e6','#6cc3c9']);
   row={type:'count',style:U.pick(R.rows.filter(s=>s!=='candle')),items:pos.map((i,x)=>({n:v[i],c:cols[x],z:i}))};
   if(rule==='rtl'){const a=row.items.map(o=>o.n).reverse();l.ans=a}else l.ans=rule==='up'?v:[...v].reverse();
   c.text=[U.pick(SAY[rule]),U.pick(SAY.calm)];
   c.h=[`Look closely at ${R.row}. Each one has something you can count.`,({up:'Go from the smallest to the largest.',down:'Go from the largest to the smallest.',rtl:'Read them from right to left.'})[rule]]}
  else if(k==='height'){const cs=U.shuf(Object.keys(COL)).slice(0,l.n),rule=U.pick(['up','down']);row={type:'height',style:'candle',items:U.shuf(cs.map((x,i)=>({c:COL[x],name:x,z:i})))};l.ans=rule==='up'?cs:[...cs].reverse();
   c.text=[U.pick(SAY['h'+rule])];
   c.h=[`Look at the colors on ${R.row}, and at how tall each one is.`,rule==='up'?'Go from shortest to tallest.':'Go from tallest to shortest.']}
  else if(k==='sums'){const m=l.n>3?4:3,v=U.shuf([1,2,3,4,5,6,7,8,9]).slice(0,m),s=U.shuf([0,1,2,3,4,5,6,7]).slice(0,m),eq=[];
   eq.push(r()<.5?[[s[0],'+',s[0]],v[0]*2]:[[s[0],'+',s[0],'+',s[0]],v[0]*3]);
   for(let i=1;i<m;i++){const a=i-1;eq.push(v[i]>v[a]&&r()<.4?[[s[i],'−',s[a]],v[i]-v[a]]:hard&&v[a]*v[i]<50&&r()<.35?[[s[a],'×',s[i]],v[a]*v[i]]:r()<.5?[[s[a],'+',s[i]],v[a]+v[i]]:[[s[i],'+',s[a]],v[a]+v[i]])}
   const seq=U.shuf([...Array(l.n).keys()].map(i=>i%m));l.ans=seq.map(i=>v[i]);c.spec={type:'sums',eq:U.shuf(eq),seq:seq.map(i=>s[i])};
   c.h=['Each shape in @ stands for one number.','Start with the line that uses only one shape. The bottom row is what you need.']}
  else if(k==='grid'){const{g,p}=mkGrid(U,hard?11:9);
   const mk=U.shuf([...Array(16).keys()].filter(i=>!p[i])).slice(0,l.n).sort((a,b)=>a-b);l.ans=mk.map(i=>g[i]);c.spec={type:'grid',p,mk,j,sol:g};
   c.h=['The squares in @ can be filled in: 1 to 4 once in every row, column and corner block. Tap to fill them.','Only the circled squares matter. Read them like a page.']}
  else if(k==='cipher'){const sy=U.shuf([0,1,2,3,4,5,6,7,8,9]).slice(0,8),isW=l.t==='word';if(!isW)l.ans=Array.from({length:l.n},()=>1+U.int(9));const vals=[...new Set(l.ans)];for(const x of U.shuf(isW?[...'ABCDEFGHILMNOPRSTWY']:[1,2,3,4,5,6,7,8,9]))if(vals.length<8&&!vals.includes(x))vals.push(x);
   const ch=U.shuf(vals).map((v,i)=>[sy[i],v]);c.spec2={type:'chart',ch};c.spec={type:'msg',seq:l.ans.map(v=>ch.find(x=>x[1]===v)[0])};
   c.h=['There is a row of symbols in @. The same symbols appear somewhere else: %.','Swap each symbol for what is drawn beside it on the chart.']}
  else if(k==='acrostic'){c.lines=l.ans.map(a=>U.pick(LINES[a]));c.h=['One set of short lines in @ is not as pointless as it looks.','Look at how each line begins.']}
  else if(k==='rackword'){c.text=[U.pick(['I have found the word I was looking for. It was on the shelf all along, once I had tidied.','The word? I put it away properly, left to right, where anyone could see it.'])];c.h=['You need a word, and you have already put it in order.',`Read the first letter of each of the ${POOLS[R.pool][1]}, left to right.`]}
  else if(k==='maze'){const m=mkMaze(l.n,U);if(!m)return null;l.ans=m.ans;c.spec={type:'maze',op:m.op,s:m.s,e:m.e};c.h=['There is a maze in @. Go from the dot to the star.','Each straight stretch is one push, however long it is. Only the turns matter.']}
  else if(k==='walk'){const a=[];while(a.length<l.n){const d=U.int(4);if(d!==a[a.length-1])a.push(d)}l.ans=a;const pl=U.shuf(['the well','the old oak','the gate','the pond','the wall','the stile','the beehives']);
   c.text=[U.pick(SAY.walk)+' '+a.map((d,i)=>i?`${COMP[d]} to ${pl[i]}`:`I set off ${COMP[d]} to ${pl[0]}`).join(', then ')+'. '+U.pick(SAY.walkend)];c.h=['Someone went for a walk in @.','North is up, east is right, south is down, west is left.']}
  else if(k==='cards'){const cs=U.shuf(Object.keys(COL)).slice(0,l.n);l.ans=cs;c.spec={type:'cards',cs,rot:U.int(360)};c.h=['The colored papers in @ were laid down one at a time.','The one at the very bottom went first. The one on top went last.']}
  else if(k==='order'){const cs=U.shuf(Object.keys(COL)).slice(0,l.n);l.ans=cs;c.text=[U.pick(SAY.ribbon)];c.cons=logic(cs,U,!hard);c.rules=c.cons.map(sayTime);c.h=['Somebody tied ribbons in a certain order. See @.',`The ${NTH[1]} was ${cs[1]}, and the last was ${cs[l.n-1]}.`]}
  else if(k==='windows'||k==='six'){let b;do b=Array.from({length:6},()=>U.int(2));while(b.reduce((a,x)=>a+x)<2||b.reduce((a,x)=>a+x)>4);l.ans=b;l.grid=k==='windows'?3:6;const mir=k==='windows'&&hard&&r()<.5;if(mir&&b[0]===b[2]&&b[3]===b[5])return null;c.spec={type:k,b:mir?[b[2],b[1],b[0],b[5],b[4],b[3]]:b,mir};
   c.h=[`Something in @ is lit in some places and dark in others.`,mir?'It is a reflection, so swap left and right.':'Lit means on. Dark means off.']}
  else if(k==='hands'||k==='mirror'){let H,M;do{H=1+U.int(12);M=5*U.int(12)}while(H===12&&M===0||H%12*5===M);l.ans=[H,M];c.spec={type:k,H,M};c.h=[k==='hands'?'The moth in @ has a ring of twelve dots around it.':'There is a clock face in @, but it is a reflection.',k==='hands'?'The biggest dot is twelve. The short line is the hour, the long one the minutes.':'The numbers are only backwards. Read where the hands point as usual.']}
  else if(k==='riddle'){let t=60*(1+U.int(12))+5*U.int(12);const ev=U.shuf(['the milk came','the post arrived','the kettle boiled','the cat asked to go out','the piano stopped','the baker knocked','the lamps went out']),tx=[`On the last ordinary day, ${ev[0]} at ${tm(t)}.`],m=hard?3:2;c.steps=[[ev[0],tm(t)]];
   for(let i=1;i<=m;i++){const h=1+U.int(3),q=5*(1+U.int(11)),d=r()<.5?1:-1,w=r()<.5?[h*60,`${NUM[h]} hour${h>1?'s':''}`]:[q,`${q} minutes`];t+=d*w[0];c.steps.push([ev[i],tm(t)]);tx.push(`${cap(ev[i])} ${w[1]} ${d>0?'after':'before'} ${ev[i-1]}.`)}
   t=((t%720)+720)%720;const H=Math.floor(t/60)||12,M=t%60;if(H===12&&M===0)return null;l.ans=[H,M];tx.push(`And time stopped the moment ${ev[m]}.`);c.text=tx;c.h=['Somebody wrote about the last ordinary day. See @.','Work forward one line at a time, adding for “after” and subtracting for “before”.']}
  else if(k==='enigma');
  else if(k==='reflect'){let b;do b=Array.from({length:6},()=>U.int(2));while(b.reduce((a,x)=>a+x)<2||b.reduce((a,x)=>a+x)>4);l.ans=b;l.grid=6;const cs=['#d86bb0','#5fae6a','#e8c14f','#5b8fd6','#e5744f'];const it=b.map(()=>[U.int(5),U.int(3)]);c.spec={type:'reflect',it,al:it.map(([x,h],i)=>!b[i]?[x,h]:U.int(2)?[(x+1+U.int(4))%5,h]:[x,(h+1+U.int(2))%3]),cs};c.h=['In @, six bottles stand above their own reflections.','Some reflections are wrong. Those are the switches to turn on.']}
  else if(k==='stars'){const nm=U.shuf(['Lion','Crown','Ship','Swan','Kettle','Ladder']),nn=U.shuf([3,4,5,6,7,8]),ch=nm.map((x,i)=>{const p=[];let t=0;while(p.length<nn[i]&&t++<900){const q=[6+U.int(62),6+U.int(52)];if(p.every(o=>Math.hypot(o[0]-q[0],o[1]-q[1])>15))p.push(q)}return{x,p}});if(ch.some((o,i)=>o.p.length!==nn[i]))return null;const seq=U.shuf([0,1,2,3,4,5]).slice(0,l.n);l.ans=seq.map(i=>nn[i]);c.spec2={type:'stars',ch};c.text=[U.pick(SAY.stars)+' I saw '+seq.map((i,x)=>(x===l.n-1?'and finally ':x?'then ':'first ')+'the '+nm[i]).join(', ')+'. I went over every star in each of them.'];c.h=['Somebody watched the sky. See @. The star chart is %.','Count the stars in each constellation, in the order they were seen.']}
  else if(k==='dice'){const v=Array.from({length:l.n},()=>1+U.int(6));l.ans=v.map(x=>7-x);c.spec={type:'dice',v,cap:'“What matters is what they are standing on.”'};c.h=['The dice in @ show you the wrong side.','Opposite sides of a die always add up to seven.']}
  else if(k==='tangle'){const p=U.shuf([...Array(l.n).keys()]),d=U.shuf([1,2,3,4,5,6,7,8,9]).slice(0,l.n);if(p.filter((x,i)=>x===i).length>1)return null;l.ans=p.map(x=>d[x]);c.spec={type:'tangle',p,d,m:p.map(()=>[U.int(l.n),U.int(l.n)])};c.h=['Follow the strings in @ from top to bottom.','The dots at the top give the order: one dot first, then two, and so on.']}
  else if(k==='staff'){const a=[];while(a.length<(hard?6:5)){const x=U.int(7);if(x!==a[a.length-1])a.push(x)}l.n=a.length;l.ans=a;l.init=[];c.spec={type:'staff',a};c.spec2={type:'staffkey'};c.h=['The tune is written in @. The letter for each line and space is on another sheet: %.','Match how high each note sits, then play those letters.']}
  else if(k==='target'){const w=U.shuf([2,3,4,5,6,7,8,9,11,12,13,14,16,17,19]).slice(0,7),sums={};for(let m=1;m<128;m++){const t=w.reduce((a,x,i)=>a+(m>>i&1?x:0),0);(sums[t]=sums[t]||[]).push(m)}const o=Object.keys(sums).filter(t=>sums[t].length===1&&[3,4].includes(w.filter((_,i)=>sums[t][0]>>i&1).length));if(!o.length)return null;const t=+U.pick(o);l.ans=w.map((_,i)=>sums[t][0]>>i&1);l.w=w;l.goal=t;l.init=Array(7).fill(0);c.text=[U.pick(SAY.cake).replace('%',t)];c.h=['The right total weight is in @.','Weigh each thing by itself first. Only one combination gives the exact total.']}
  else if(k==='seatlogic'){const P=U.shuf(POOLS.people[2].split(' ')).slice(0,6),h=P[0],all=perms(P.slice(1)).map(p=>[h,...p]),cs=[];l.ans=P;l.n=6;l.cols=Object.fromEntries(P.map((x,i)=>[x,['#d86bb0','#6d5bd0','#e8c14f','#5fae6a','#4aa7b5','#e5744f'][i]]));for(const a of P)for(const b of P)if(a!==b){cs.push({k:'cw',a,b});if(a<b)cs.push({k:'opp',a,b},{k:'nx',a,b},{k:'no',a,b})}
   do l.init=[h,...U.shuf(P.slice(1))];while(l.init.join()===P.join());c.text=[`Supper for six. ${h} sits at the head of the table, by the window, as always.`];c.cons=narrow(all,cs.filter(c=>seatHolds(c,P)),seatHolds,U);c.rules=c.cons.map(saySeat);c.h=['The seating rules are in @.',`${P[3]} sits across from ${h}, and ${P[1]} comes next to ${h}, going clockwise.`]}
  else{const P=POOLS[R.pool][2].split(' '),names=linked?[...word].map(x=>P.find(q=>q[0]===x)):U.shuf(P).slice(0,hard?5:4);if(names.some(x=>!x))return null;l.n=names.length;l.ans=names;l.cols=Object.fromEntries(names.map((x,i)=>[x,U.shuf(['#d86bb0','#6d5bd0','#e8c14f','#5fae6a','#7fc4c0','#e5744f'])[0]]));
   const cc=U.shuf(['#d86bb0','#6d5bd0','#e8c14f','#5fae6a','#4aa7b5','#e5744f']);names.forEach((x,i)=>l.cols[x]=cc[i]);do l.init=U.shuf(names);while(l.init.join()===names.join());
   c.text=[U.pick(SAY.shelf).replace('%',POOLS[R.pool][1])];c.cons=logic(names,U,!hard);c.rules=c.cons.map(sayPlace);c.h=['The rules for the shelf are in @.',`${names[1]} goes second.`]}
  clues.push(c)}
 /* put the clues somewhere */
 const L={room,house,locks,clues,pics:{},papers:{},diary:[],row,lens:null,need,dec:(d=>Object.fromEntries(['A','B','C','D','E'].map((k,i)=>[k,d[i]])))(U.shuf(['hills','boat','vase','fish','door','cat','tree','stairs',...(room==='glasshouse'?['moth']:[])]))};
 if(R.lamp)for(const c of clues)if('clue'in need[c.j]&&lens<0&&c.spec&&['maze','sums','windows','six','msg'].includes(c.spec.type)){lens=c.j;L.lens=c.j;L.hidden=c.spec;c.at=R.pics.A+', in red light'}
 const spots=U.shuf(['A','B','C','D','E'].filter(s=>s!=='A'||lens<0));
 const place=s=>{const p=spots.pop();if(p){L.pics[p]=s;return R.pics[p]}L.diary.push({spec:s});return R.text};
 for(const c of clues){if(c.self)continue;const g='clue'in need[c.j],pg={text:c.text,lines:c.lines,rules:c.rules};
  if(c.spec2)c.at2=place(c.spec2);
  if(c.j===lens);else if(g){L.papers[c.j]=c.spec?{spec:c.spec}:pg;c.at='the torn page you found'}
  else if(c.spec)c.at=place(c.spec);else{L.diary.push(pg);c.at=R.text}
  c.h=c.h.map(x=>x.replace('@',c.at).replace('%',c.at2||''));if(c.j===lens)c.h.unshift('The red lens fits the lamp. See what the light falls on.');
  const l=locks[c.j],a=l.ans;c.h.push(l.t==='digits'||l.t==='word'?`The answer is ${a.join('')}.`:l.t==='arrows'?`The answer is ${a.map(d=>DNAME[d]).join(', ')}.`:l.t==='colour'?`The answer is ${a.join(', ')}.`:l.t==='switch'?`On or off, row by row: ${a.map(x=>x?'on':'off').join(', ')}.`:l.t==='clock'?`Set it to ${a[0]}:${String(a[1]).padStart(2,'0')}.`:l.t==='piano'?`Play ${a.map(x=>'CDEFGAB'[x]).join(', ')}.`:l.t==='scales'?`Put on the ones that weigh ${l.w.filter((_,i)=>a[i]).join(', ')}.`:l.t==='seats'?`Clockwise from the head: ${a.join(', ')}.`:`From the left: ${a.join(', ')}.`)}
 for(let q=0;q<3;q++){const[text,...notes]=BOOK[room][((house-1)*3+q)%12].split('|');L.diary.push({text:[text],notes})}
 L.diary=U.shuf(L.diary);const d0=U.int(7);L.diary.forEach((p,i)=>p.day=`${r()<.08?DAYS[7+U.int(2)]:DAYS[(d0+i)%7]}, ${U.pick(WX)}`);
 /* the wall behind you: six places, shuffled */
 const cell=U.shuf([0,1,2,3,4,5]),toys=locks.map((l,i)=>TOYS[l.t]?i:-1).filter(i=>i>=0);L.back={at:{}};for(const x of[...toys.map(i=>'l'+i),'pD','pE'])L.back.at[x]=cell.pop();L.back.extra=cell;L.back.art=U.shuf([0,1,2,3,4,5,6,7]).slice(0,cell.length);
 return L}
function gen(seed,room,house,picks){for(let k=0;k<160;k++){const L=tryGen(rng(seed+k*7919),room,house,picks);if(L)return L}return null}
if(typeof module!=='undefined')module.exports={gen,build,planHouse,hash,ORDER,ROOMS,SELF,gridSolve,pipeCount,lockCount,TOYS};
