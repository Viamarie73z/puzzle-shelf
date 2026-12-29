/* The eighteen newer puzzles: how each is built, and what the next good move is. Nothing is drawn here.
   gen(U,hard) returns {init, ...}: init is the starting state, copied into the save. next(l,a) returns a sentence. */
if(typeof require!=='undefined'&&typeof MOTTO==='undefined')Object.assign(globalThis,require('./words.js'));
const NUMW=['no','one','two','three','four','five','six'],ORD=['first','second','third','fourth','fifth','sixth','seventh','eighth'];
const segHit=(a,b,c,d)=>{const o=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0};
const crossings=(p,E)=>{const o=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const[a,b]=E[i],[c,d]=E[j];if(a!==c&&a!==d&&b!==c&&b!==d&&segHit(p[a],p[b],p[c],p[d]))o.push([i,j])}return o};
/* light through a 5 by 5 grid of mirrors: 0 none, 1 is /, 2 is \ */
const shine=(m,row)=>{let x=-1,y=row,d=1;const path=[[x,y]],seen=new Set();for(let k=0;k<80;k++){x+=[0,1,0,-1][d];y+=[-1,0,1,0][d];path.push([x,y]);if(x<0||y<0||x>4||y>4)return{path,out:[x,y]};const v=m[y*5+x];if(v===1)d=[1,0,3,2][d];else if(v===2)d=[3,2,1,0][d];const key=x+','+y+d;if(seen.has(key))return{path,out:null};seen.add(key)}return{path,out:null}};
/* sliding boxes on a 5 by 5 floor. piece: [x,y,len,vertical]; piece 0 leaves on the right */
const jamGrid=(P,at)=>{const g=Array(25).fill(-1);P.forEach(([x,y,n,v],i)=>{for(let k=0;k<n;k++){const X=v?x:at[i]+k,Y=v?at[i]+k:y;g[Y*5+X]=i}});return g};
const jamMoves=(P,at)=>{const g=jamGrid(P,at),o=[];P.forEach(([x,y,n,v],i)=>{for(const s of[-1,1])for(let k=1;k<5;k++){const e=s<0?at[i]-k:at[i]+n-1+k;if(e<0||e>4||g[v?e*5+x:y*5+e]>=0)break;o.push([i,at[i]+s*k])}});return o};
const jamSolve=(P,at0,cap=2500)=>{const Q=[[at0,null]],seen=new Set([at0.join('')]);for(let q=0;q<Q.length&&q<cap;q++){const at=Q[q][0];if(at[0]===3){let n=q,path=[];while(Q[n][1]){path.unshift(Q[n][1][1]);n=Q[n][1][0]}return path}for(const m of jamMoves(P,at)){const b=[...at];b[m[0]]=m[1];const k=b.join('');if(!seen.has(k)){seen.add(k);Q.push([b,[q,m]])}}}return null};
/* one-stroke drawing: can the lines that are left be finished from here? */
const strokeEnd=(E,used,at)=>{const left=E.map((e,i)=>i).filter(i=>!used.includes(i));if(!left.length)return[];for(const i of left){const[a,b]=E[i];for(const[x,y]of at==null?[[a,b],[b,a]]:a===at?[[a,b]]:b===at?[[b,a]]:[]){const r=strokeEnd(E,[...used,i],y);if(r)return[...(at==null?[x]:[]),y,...r]}}return null};
const nearWord=(d,big)=>d<0?big[0]:big[1];
const TOYS={
motto:{name:'The framed motto',part:'brass letter',gone:'A motto in a frame, all in numbers. One brass letter has been taken off its hook.',
 tip:'Each number is always the same letter. Short words are the way in: a lone letter is usually A or I, and three letters are very often THE.',
 gen(U,hard){const s=U.pick(MOTTO),L=[...new Set(s.replace(/ /g,''))],nums=U.shuf(Array.from({length:26},(_,i)=>i+1)),map=Object.fromEntries(L.map((c,i)=>[c,nums[i]])),n=c=>s.split(c).length-1;
  /* letters seen once are the unfair ones, so they come already filled in */
  const o=U.shuf(L).sort((a,b)=>n(b)-n(a)),hid=o.slice(0,Math.min(hard?9:7,Math.max(4,L.length-3))),pool=U.shuf([...hid,...U.shuf([...'ABCDEFGHIKLMNOPRSTUWY'].filter(c=>!L.includes(c))).slice(0,3)]);return{s,map,hid,pool,init:{f:{},at:null}}},
 won:(l,a)=>l.hid.every(c=>a.f[l.map[c]]===c),
 next(l,a){const bad=l.hid.find(c=>a.f[l.map[c]]&&a.f[l.map[c]]!==c),c=bad||l.hid.find(c=>!a.f[l.map[c]]);a.at=l.map[c];return bad?`Number ${l.map[c]} is not ${a.f[l.map[c]]}. It is ${c}.`:`Number ${l.map[c]} is ${c}.`}},
crowd:{name:'The garden party painting',part:'picture hook',gone:'A very large painting of a party, hanging face to the wall. It needs its hook before it will turn around.',
 tip:'Mr. Pell always wears the same thing: a yellow bowler hat, round glasses, a mustache, and a green and white striped coat. Search one row at a time. Lots of guests have one or two of those, but only he has them all.',
 gen(U,hard){const C=9,R=9,P=[],hats=['bowler','top','sun','cap','none','bow'],hc=['#e8b93c','#c2462f','#3f74a1','#5b3a52','#4f8a68','#33251c'],cc=['#4f8a68','#c2462f','#3f74a1','#8d5bbd','#e8a04e','#5b3a52','#d86b8b'],pt=['plain','stripe','dots'];
  const seat=(1+U.int(R-2))*C+1+U.int(C-2);
  for(let i=0;i<C*R;i++){const p={x:22+(i%C)*39.5+((i/C|0)%2)*8+U.int(9)-4,y:78+(i/C|0)*43+U.int(9)-4,h:U.pick(hats),hc:U.pick(hc),c:U.pick(cc),p:U.pick(pt),g:U.r()<.35,m:U.r()<.3,s:U.int(4),w:U.r()<.4};
   /* near misses, each with something wrong */
   if(U.r()<(hard?.34:.22)){Object.assign(p,{h:'bowler',hc:'#e8b93c',c:'#4f8a68',p:'stripe',g:true,m:true,w:false});const o=U.int(5);if(o===0)p.hc=U.pick(hc.slice(1));else if(o===1)p.c=U.pick(cc.slice(1));else if(o===2)p.p='plain';else if(o===3)p.h=U.pick(['top','none','cap']);else p.p='dots'}
   if(i===seat)Object.assign(p,{h:'bowler',hc:'#e8b93c',c:'#4f8a68',p:'stripe',g:true,m:true,w:false});
   else if(p.h==='bowler'&&p.hc==='#e8b93c'&&p.c==='#4f8a68'&&p.p==='stripe')p.p='plain';P.push(p)}
  return{P,seat,sky:U.int(3),init:{h:0,x:null}}},
 won:(l,a)=>a.x===l.seat,
 next(l,a){const p=l.P[l.seat];a.h++;return a.h>1?'He is inside the ring.':`He is in the ${p.y<200?'top':p.y<330?'middle':'bottom'} third of the painting, toward the ${p.x<130?'left':p.x<250?'middle':'right'}.`}},
twins:{name:'The twin paintings',part:'corner of a painting',gone:'Two paintings of the same shelf. The second has a corner missing, and it seems important.',
 tip:'Compare one shelf at a time, left to right. Things can change color, size or kind, and sometimes a thing is simply gone.',
 gen(U,hard){const K=['flower','bottle','book','portrait','case','candle','clock','fish','vase'],cs=['#d86bb0','#6d5bd0','#e8c14f','#5fae6a','#4aa7b5','#e5744f'],A=Array.from({length:12},()=>({k:U.pick(K),c:U.int(6),n:3+U.int(5),z:.85+U.int(3)*.15})),B=A.map(o=>({...o})),d=U.shuf([...Array(12).keys()]).slice(0,hard?5:4);
  d.forEach((i,q)=>{const o=B[i];const w=q===0?'gone':U.pick(['color','kind','size']);if(w==='gone')o.k='none';else if(w==='color'&&!['clock','fish','vase'].includes(o.k))o.c=(o.c+1+U.int(5))%6;else if(w==='size')o.z=o.z>1?.7:1.25;else o.k=U.pick(K.filter(k=>k!==o.k))});return{A,B,d,cs,init:{f:[]}}},
 won:(l,a)=>l.d.every(i=>a.f.includes(i)),
 next(l,a){const i=l.d.find(i=>!a.f.includes(i));return`Look at the ${ORD[i/4|0]} shelf, ${ORD[i%4]} thing from the left.${l.B[i].k==='none'?' It has gone.':''}`}},
wires:{name:'The telephone switchboard',part:'telephone cord',gone:'A switchboard, buzzing. One of its cords has been pulled out and taken away.',
 tip:'Drag from a plug on the left to the socket with the same color and the same mark. To undo one, just drag that plug somewhere else.',
 gen(U,hard){const n=hard?7:6,A=U.shuf([0,1,2,3,4,5,6,7]).slice(0,n);let B;do B=U.shuf(A);while(B.filter((x,i)=>x===A[i]).length>1);return{A,B,init:{to:Array(n).fill(-1)}}},
 won:(l,a)=>a.to.every((t,i)=>t>=0&&l.B[t]===l.A[i]),
 next(l,a){const i=a.to.findIndex((t,i)=>t<0||l.B[t]!==l.A[i]);return`The ${ORD[i]} plug on the left goes to the ${ORD[l.B.indexOf(l.A[i])]} socket on the right.`}},
drawers:{name:'The numbered drawers',part:'tiny drawer',gone:'A cabinet of tiny drawers, each with a number. One drawer is missing, so none of them will open.',
 tip:'Open them in order, starting from 1. If you open the wrong one, they all shut again, so find the next number before you tap.',
 gen(U,hard){const n=hard?20:16;return{n,g:U.shuf(Array.from({length:n},(_,i)=>i+1)),tilt:Array.from({length:n},()=>[U.int(5)-2,U.int(4)]),init:{at:0}}},
 won:(l,a)=>a.at>=l.n,
 next(l,a){const i=l.g.indexOf(a.at+1);return`Number ${a.at+1} is in row ${(i/4|0)+1}, ${ORD[i%4]} from the left.`}},
polish:{name:'The tarnished plaque',part:'polishing cloth',gone:'A brass plaque, black with tarnish. You would need a cloth.',
 tip:'Rub it with your finger. The corners count too.',
 gen(U){return{say:U.pick(['HERE STOOD A WALL. IT WALKED OFF.','IN MEMORY OF THE TENTH ROOM','WELL DONE. NOBODY ELSE BOTHERED.','A. PELL WAS HERE. A. PELL IS HERE.','THIS PLAQUE INTENTIONALLY SHINY','PLEASE DO NOT READ THIS PLAQUE','ON THIS SPOT, NOTHING. YET.','THE HOUSE THANKS YOU. IT ITCHED.']),init:{c:''}}},
 won:(l,a)=>a.c.length>0&&[...a.c].filter(x=>x==='1').length>=a.c.length*.93,
 next(l,a){const i=a.c.indexOf('0');if(i<0)return'Start anywhere and rub.';return`There is still a dark patch in the ${i/12<3?'top':i/12<5?'middle':'bottom'} ${i%12<4?'left':i%12<8?'center':'right'}.`}},
radio:{name:'The wireless',part:'radio valve',gone:'A big old wireless. It hisses, but one glass valve is missing.',
 tip:'Make your wave lie exactly on top of the pale one. Set how many waves there are first, then how tall they are, then slide them sideways.',
 gen(U,hard){const g=[2+U.int(7),2+U.int(7),hard?U.int(8):0];let s;do s=[1+U.int(9),1+U.int(9),hard?U.int(8):0];while(s.some((v,i)=>v===g[i]&&(i<2||hard)));return{g,knobs:hard?3:2,init:{v:s}}},
 won:(l,a)=>a.v.join()===l.g.join(),
 next(l,a){const i=a.v.findIndex((v,i)=>v!==l.g[i]),d=l.g[i]-a.v[i];return`Move “${['Waves','Height','Shift'][i]}” ${d>0?'up':'down'} by ${Math.abs(d)}.`}},
dial:{name:'The iron wall safe',part:'safe dial',gone:'A small iron safe in the wall. The dial has been unscrewed.',
 tip:'Turn the dial slowly and watch the listening tube. The more bars you see, the closer you are. When all five are lit, press Set.',
 gen(U,hard){const n=hard?4:3,a=[];while(a.length<n){const v=U.int(40);if(!a.length||Math.min(Math.abs(v-a[a.length-1]),40-Math.abs(v-a[a.length-1]))>8)a.push(v)}if(a[0]<8||a[0]>32)a[0]=12+U.int(16);return{ans:a,init:{v:0,k:0}}},
 won:(l,a)=>a.k>=l.ans.length,
 next(l,a){return`The ${ORD[a.k]} number is ${l.ans[a.k]}.`}},
pairs:{name:'The card table',part:'playing card',gone:'Cards laid out face down in rows. One is missing, which spoils the pairs.',
 tip:'Turn over two at a time and remember where things were. Say them out loud: “moon, top left.” It helps.',
 gen(U,hard){const n=hard?8:6,s=U.shuf([0,1,2,3,4,5,6,7,8,9]).slice(0,n);return{g:U.shuf([...s,...s]),init:{f:[],up:[]}}},
 won:(l,a)=>a.f.length>=l.g.length,
 next(l,a){const i=a.up.length===1?a.up[0]:l.g.findIndex((_,i)=>!a.f.includes(i)),j=l.g.findIndex((s,k)=>k!==i&&s===l.g[i]),w=i=>`row ${(i/4|0)+1}, ${ORD[i%4]}`;return`${w(i)[0].toUpperCase()+w(i).slice(1)} card matches ${w(j)} card.`}},
mirrors:{name:'The box of mirrors',part:'small mirror',gone:'A glass case with a beam of light and a lot of little mirrors. One mirror is missing.',
 tip:'Follow the beam from the left. At the first mirror that sends it the wrong way, tap it to tip it the other way. Mirrors the beam never touches do not matter.',
 gen(U,hard){for(let q=0;q<400;q++){const row=U.int(5),m=Array.from({length:25},()=>U.r()<.46?1+U.int(2):0),s=shine(m,row),hit=[...new Set(s.path.filter(([x,y])=>x>=0&&y>=0&&x<5&&y<5&&m[y*5+x]).map(([x,y])=>y*5+x))];if(!s.out||hit.length<(hard?6:4)||hit.length>9||s.out[0]<0&&s.out[1]===row)continue;const init=m.map(v=>v&&U.r()<.5?3-v:v);if((shine(init,row).out||[]).join()===s.out.join())continue;return{row,goal:s.out,ans:m,init:{m:init}}}return null},
 won:(l,a)=>(shine(a.m,l.row).out||[]).join()===l.goal.join(),
 next(l,a){const p=shine(l.ans,l.row).path,c=p.find(([x,y])=>x>=0&&y>=0&&x<5&&y<5&&a.m[y*5+x]!==l.ans[y*5+x]);return`Tip the mirror in row ${c[1]+1}, column ${c[0]+1}.`}},
stroke:{name:'The board of pins',part:'ball of string',gone:'Brass pins on a board, with a pattern painted between them. The string is gone.',
 tip:'Count the lines at each pin. If two pins have an odd number, start at one of them and you will finish at the other. If none do, start anywhere.',
 gen(U,hard){for(let q=0;q<200;q++){const n=hard?13:9,E=[],key=(a,b)=>Math.min(a,b)*9+Math.max(a,b),S=new Set();let at=U.int(9);for(let t=0;t<200&&E.length<n;t++){const o=[...Array(9).keys()].filter(b=>b!==at&&Math.abs(b%3-at%3)<2&&Math.abs((b/3|0)-(at/3|0))<2&&!S.has(key(at,b)));if(!o.length)break;const b=U.pick(o);S.add(key(at,b));E.push([at,b]);at=b}if(E.length===n&&new Set(E.flat()).size>6)return{E:U.shuf(E),init:{p:[]}}}return null},
 used(l,a){return a.p.slice(1).map((b,i)=>l.E.findIndex(e=>e.includes(b)&&e.includes(a.p[i])&&b!==a.p[i]))},
 won(l,a){return a.p.length===l.E.length+1},
 next(l,a){const w=i=>i===4?'center':`${['top','middle','bottom'][i/3|0]} ${['left','center','right'][i%3]}`;if(!a.p.length)return`Start at the ${w(strokeEnd(l.E,[],null)[0])} pin.`;const r=strokeEnd(l.E,this.used(l,a),a.p[a.p.length-1]);return r?`Go to the ${w(r[0])} pin.`:'It cannot be finished from here. Take back the last line and ask again.'}},
knot:{name:'The tangled web',part:'silver pin',gone:'A net of thread and pins, in a terrible knot. It needs one more pin to hold it.',
 tip:'Find a pin with only two threads and move it to the outside. Do that a few times and the knot opens up. Red threads are still crossing something.',
 gen(U,hard){for(let q=0;q<60;q++){const n=hard?9:7,p=[];let t=0;while(p.length<n&&t++<900){const c=[25+U.int(250),25+U.int(230)];if(p.every(o=>Math.hypot(o[0]-c[0],o[1]-c[1])>58))p.push(c)}if(p.length<n)continue;const all=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)all.push([i,j]);const E=[];for(const e of U.shuf(all)){if(E.length>=n+(hard?5:3))break;const len=Math.hypot(p[e[0]][0]-p[e[1]][0],p[e[0]][1]-p[e[1]][1]);if(len<190&&!crossings(p,[...E,e]).length&&p.every((o,k)=>e.includes(k)||Math.abs((p[e[1]][0]-p[e[0]][0])*(p[e[0]][1]-o[1])-(p[e[0]][0]-o[0])*(p[e[1]][1]-p[e[0]][1]))/len>14))E.push(e)}
   if(p.some((_,i)=>E.filter(e=>e.includes(i)).length<2))continue;const o=U.shuf(p.map((_,i)=>i)),init=p.map((_,i)=>{const a=o[i]/n*Math.PI*2;return[Math.round(150+118*Math.sin(a)),Math.round(140-112*Math.cos(a))]});if(crossings(init,E).length<(hard?6:3))continue;return{E,ans:p,init:{p:init,g:null}}}return null},
 won:(l,a)=>!crossings(a.p,l.E).length,
 next(l,a){const c=a.p.map((_,i)=>crossings(a.p,l.E).filter(([x,y])=>l.E[x].includes(i)||l.E[y].includes(i)).length);const far=a.p.map((q,i)=>Math.hypot(q[0]-l.ans[i][0],q[1]-l.ans[i][1])),i=far.map((d,i)=>[d>12?c[i]+d/1e3:-1,i]).sort((x,y)=>y[0]-x[0])[0][1];a.g=i;return'Drag the gold pin to the gold ring.'}},
hats:{name:'The stack of hatboxes',part:'smallest hatbox',gone:'Three stands and a stack of hatboxes. The smallest is missing, and the others refuse to move without it.',
 tip:'To move a big box you first have to get everything on top of it onto the one stand you do not need. Think about where the biggest box goes, then work backward.',
 gen(U,hard){const n=hard?5:4;for(;;){const s=Array.from({length:n},()=>U.int(3));if(s[n-1]===2)continue;const m=this.dist(s);if(m>=(hard?14:8)&&m<=(hard?24:15))return{n,init:{s,up:null}}}},
 step(s,t=2,k=s.length-1){for(;k>=0;k--)if(s[k]!==t){const via=3-s[k]-t;for(let j=k-1;j>=0;j--)if(s[j]!==via)return this.step(s,via,k-1);return[k,t]}return null},
 dist(s){s=[...s];let n=0,m;while(m=this.step(s)){s[m[0]]=m[1];n++}return n},
 won:(l,a)=>a.s.every(x=>x===2),
 next(l,a){a.up=null;const m=this.step(a.s),w=['left','middle','right'];return`Move the top box from the ${w[a.s[m[0]]]} stand to the ${w[m[1]]} stand. ${this.dist(a.s)} moves to go.`}},
typed:{name:'The typewriter',part:'typewriter key',gone:'A typewriter with a sheet of paper in it. One key has been pried off.',
 tip:'The line on the paper tells you what the word is. Look for common pairs, like CH, SH, or two of the same letter side by side.',
 gen(U){const[w,q]=U.pick(TYPED);let s;do s=U.shuf([...w]);while(s.join('')===w);return{w,q,g:s,init:{p:[]}}},
 won:(l,a)=>a.p.map(i=>l.g[i]).join('')===l.w,
 next(l,a){let k=0;while(k<a.p.length&&l.g[a.p[k]]===l.w[k])k++;a.p.length=k;const i=l.g.findIndex((c,i)=>c===l.w[k]&&!a.p.includes(i));a.p.push(i);return`The ${ORD[k]||'ninth'} letter is ${l.w[k]}. It is in place now.`}},
boxes:{name:'The packed crate',part:'crate lid',gone:'A crate of little boxes, wedged in tight, with a brass key among them. Without the lid it will not slide.',
 tip:'The brass key has to slide out on the right. Look at what is blocking it, then at what is blocking that.',
 gen(U,hard){for(let q=0;q<4000;q++){const P=[[0,2,2,0]],at=[U.int(2)],g=jamGrid(P,at),n=(hard?6:5)+U.int(2);for(let t=0;t<40&&P.length<n;t++){const v=U.r()<.6?1:0,len=U.r()<.72?2:3,x=v?U.int(5):0,y=v?0:U.pick([0,1,3,4]),s=U.int(6-len),cs=Array.from({length:len},(_,k)=>v?(s+k)*5+x:y*5+s+k);if(cs.some(c=>g[c]>=0))continue;cs.forEach(c=>g[c]=P.length);P.push([x,y,len,v]);at.push(s)}
   if([at[0]+2,at[0]+3,at[0]+4].filter(x=>x<5&&g[10+x]>=0).length<1)continue;const r=jamSolve(P,at,900);if(r&&r.length>=(hard?5:4)&&r.length<=(hard?14:9))return{P,init:{at}}}return null},
 won:(l,a)=>a.at[0]>=3,
 next(l,a){const p=jamSolve(l.P,a.at,99999),[i,to]=p[0],v=l.P[i][3],d=to-a.at[i];return`Slide ${i?`the ${v?'tall':'wide'} box marked ${i}`:'the key'} ${v?d>0?'down':'up':d>0?'right':'left'} by ${Math.abs(d)}. ${p.length} slide${p.length>1?'s':''} to go.`}},
seals:{name:'The wax seals',part:'stick of wax',gone:'A box with four round hollows, and seals to press into them. There is no wax.',
 tip:'Change one or two seals at a time and see how the counts change. No seal is used twice.',
 gen(U,hard){const n=hard?7:6,pool=U.shuf([0,1,2,3,4,5,6,7,8,9]).slice(0,n);return{pool,ans:U.shuf(pool).slice(0,4),init:{now:[],g:[]}}},
 mark:(l,g)=>[g.filter((x,i)=>x===l.ans[i]).length,g.filter((x,i)=>x!==l.ans[i]&&l.ans.includes(x)).length],
 won:(l,a)=>a.g.length>0&&a.g[a.g.length-1].join()===l.ans.join(),
 next(l,a){a.h=(a.h||0)+1;const i=Math.min(3,a.h-1);return`The ${ORD[i]} seal is the ${['circle','square','triangle','diamond','star','cross','moon','heart','drop','hourglass'][l.ans[i]]}.`}},
pins:{name:'The old iron lock',part:'bent hairpin',gone:'An iron lock on a chain. You could pick it, if you had something thin and bent.',
 tip:'Tap when the needle is over the gold part. If it feels too fast, wait for it to come around again. There is no rush.',
 gen(U,hard){const n=hard?5:4;return{g:Array.from({length:n},(_,i)=>[12+U.int(66),Math.max(9,19-i*2-(hard?2:0)),.62+i*.1+(hard?.1:0)]),init:{k:0,slow:1}}},
 won:(l,a)=>a.k>=l.g.length,
 next(l,a){a.slow=Math.max(.4,a.slow*.65);return'The needle has slowed down for you.'}},
search:{name:'The letter cabinet',part:'printing block',gone:'A tray of printing blocks, packed in a square. One block is missing.',
 tip:'Words run across, down or diagonally, never backward. Tap the first letter, then the last. Look for the rarest letter in each word.',
 gen(U,hard){const N=hard?8:7,B='LANTERN MIRROR STAIR CANDLE SHADOW WINDOW KETTLE VELVET CORRIDOR ATTIC CELLAR PARLOR GHOST CLOCK RAVEN WHISPER HINGE TEAPOT GLOVE MOTH LADDER CURTAIN PORTRAIT'.split(' ').filter(w=>w.length<=N);
  for(let q=0;q<200;q++){const g=Array(N*N).fill(''),W=[];for(const w of U.shuf(B)){if(W.length===(hard?6:5))break;for(let t=0;t<60;t++){const[dx,dy]=U.pick([[1,0],[0,1],[1,1],[1,-1]]),x=U.int(N),y=U.int(N),ex=x+dx*(w.length-1),ey=y+dy*(w.length-1);if(ex>=N||ey>=N||ey<0)continue;const c=[...w].map((_,k)=>(y+dy*k)*N+x+dx*k);if(c.some((i,k)=>g[i]&&g[i]!==w[k]))continue;c.forEach((i,k)=>g[i]=w[k]);W.push({w,c});break}}if(W.length===(hard?6:5))return{N,W,g:g.map(c=>c||U.pick([...'ABCDEFGHILMNOPRSTUWY'])),init:{f:[],s:null}}}return null},
 won:(l,a)=>a.f.length>=l.W.length,
 next(l,a){const i=l.W.findIndex((_,i)=>!a.f.includes(i)),c=l.W[i].c[0];a.s=c;return`${l.W[i].w} starts in row ${(c/l.N|0)+1}, column ${c%l.N+1}. I have marked it. Now tap its last letter.`}}};
for(const k in TOYS)if(TOYS[k].name.length>30)throw k;
if(typeof module!=='undefined')module.exports={TOYS,shine,crossings,jamMoves,jamSolve,strokeEnd,jamGrid};
