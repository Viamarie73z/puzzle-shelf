/* Ways to earn: two endless puzzle games that drip chips, and two chores that pay when the job is finished.
   Each one is W.name(box, pay, bye): box is the element to draw in, pay(n, why) gives chips and returns what was really paid. */
const W={};
{
const el=(h)=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild},rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const UNIT=50,at=(e,b)=>{const r=b.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};

/* ---------- Tight fit: place blocks, clear lines, keep a streak alive ---------- */
const SH=[[1,1],[2,1],[1,2],[3,1],[1,3],[4,1],[1,4],[2,2],[3,3],[3,2],[2,3],'100/111','001/111','111/100','111/001','10/10/11','01/01/11','11/10/10','11/01/01','110/011','011/110','10/11/01','01/11/10','111/010','010/111','10/11/10','01/11/01','10/11','01/11','11/10','11/01',[5,1],[1,5]].map(s=>typeof s==='string'?s.split('/').map(r=>[...r].map(Number)):Array.from({length:s[1]},()=>Array(s[0]).fill(1)));
const COL=['#e63b2e','#f59a1b','#17b978','#2f7df0','#a14bf0','#ffd21f'];
W.fit=(box,pay,S)=>{const N=8;let g,tray,streak,score,miss,bank,drag=null,over=false;
 box.innerHTML='<div class="wk"><div class="wtop"><span id="fs"></span><span id="fk"></span></div><div class="crt"><canvas class="fit" id="fg" role="img" aria-label="Block board, 8 by 8"></canvas></div><div class="tray" id="ft"></div><p class="wmsg" id="fm" aria-live="polite"></p></div>';const G=box.querySelector('#fg'),TR=box.querySelector('#ft'),M=box.querySelector('#fm');
 const fits=(s,x,y)=>s.every((r,j)=>r.every((v,i)=>!v||(x+i>=0&&y+j>=0&&x+i<N&&y+j<N&&!g[y+j][x+i]))),any=s=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(fits(s,x,y))return true;return false};
 /* deal three, making sure at least one can be placed */
 const refill=()=>{for(let k=0;k<30;k++){tray=[0,0,0].map(()=>({s:pick(SH),c:rnd(COL.length)}));if(tray.some(t=>any(t.s)))return}};
 const keep=()=>{S.fit={g,tray,streak,score,miss,bank};S.save()};
 /* blocks are drawn once per color, then stamped onto the board */
 const c2=G.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let T=0,BL=[],ghost=null,wipe=null,bits=[],pop=null,land=null,raf=0,lt=0,dead=false;
 const shade=(h,k)=>{const n=parseInt(h.slice(1),16),f=x=>Math.max(0,Math.min(255,Math.round(k>0?x+(255-x)*k:x*(1+k))));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
 const size=()=>{const w=G.parentElement.clientWidth-16,d=Math.min(2,devicePixelRatio||1);T=Math.floor(w*d/N);G.width=G.height=T*N;G.style.width=G.style.height=T*N/d+'px';BL=COL.map(h=>{const c=document.createElement('canvas');c.width=c.height=T;const p=c.getContext('2d'),q=Math.max(2,Math.round(T/9));p.fillStyle='#0a0c22';p.fillRect(0,0,T,T);p.fillStyle=h;p.fillRect(1,1,T-2,T-2);p.fillStyle=shade(h,.5);p.beginPath();p.moveTo(1,1);p.lineTo(T-1,1);p.lineTo(T-1-q,1+q);p.lineTo(1+q,1+q);p.lineTo(1+q,T-1-q);p.lineTo(1,T-1);p.fill();p.fillStyle=shade(h,-.42);p.beginPath();p.moveTo(T-1,T-1);p.lineTo(1,T-1);p.lineTo(1+q,T-1-q);p.lineTo(T-1-q,T-1-q);p.lineTo(T-1-q,1+q);p.lineTo(T-1,1);p.fill();p.fillStyle=shade(h,.8);p.fillRect(1+q,1+q,Math.ceil(q*.8),Math.ceil(q*.8));return c})};
 const FL=.26,WP=.34;/* seconds: the full lines blink white, then break apart from the middle out */
 const frame=t=>{raf=0;if(dead)return;const dt=Math.min(.05,(t-lt)/1000||0);lt=t;let more=false;for(let y=0;y<N;y++)for(let x=0;x<N;x++){c2.fillStyle=(x+y)%2?'#1c2150':'#212760';c2.fillRect(x*T,y*T,T,T);const v=g[y][x];if(v)c2.drawImage(BL[v-1],x*T,y*T)}
  if(ghost){c2.globalAlpha=.55;for(const[x,y]of ghost.c)c2.drawImage(BL[ghost.col],x*T,y*T);c2.globalAlpha=.32+.14*Math.sin(t/90);c2.fillStyle='#fff';for(const y of ghost.r)c2.fillRect(0,y*T,N*T,T);for(const x of ghost.k)c2.fillRect(x*T,0,T,N*T);c2.globalAlpha=1;if(ghost.r.length+ghost.k.length)more=true}
  if(land){const p=(t-land.t)/170;if(p>=1)land=null;else{more=true;c2.globalAlpha=(1-p)*.75;c2.fillStyle='#fff';for(const[x,y]of land.c)c2.fillRect(x*T,y*T,T,T);c2.globalAlpha=1}}
  if(wipe){const e=(t-wipe.t)/1000;more=true;for(const w of wipe.c){if(e<FL){const on=Math.floor(e/(FL/4))%2===0;c2.drawImage(BL[w.v-1],w.x*T,w.y*T);if(on){c2.fillStyle='#fff';c2.fillRect(w.x*T,w.y*T,T,T)}}else{const f=(e-FL-w.d*WP*.6)/(WP*.4);if(f<0){c2.drawImage(BL[w.v-1],w.x*T,w.y*T);continue}if(!w.b){w.b=1;for(let i=0;i<4;i++)bits.push({x:(w.x+.25+.5*(i%2))*T,y:(w.y+.25+.5*(i>>1))*T,vx:(i%2?1:-1)*T*(2+Math.random()*5),vy:-T*(3+Math.random()*7),l:.65,s:T*.34,c:i%2?COL[w.v-1]:shade(COL[w.v-1],.4)})}if(f<1){const z=T*(1-f);c2.fillStyle='#fff';c2.fillRect(w.x*T+(T-z)/2,w.y*T+(T-z)/2,z,z)}}}if(e>FL+WP)wipe=null}
  if(bits.length){more=true;bits=bits.filter(b=>(b.l-=dt)>0);for(const b of bits){b.vy+=T*34*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;const z=b.s*Math.min(1,b.l/.35);c2.fillStyle=b.c;c2.fillRect(Math.round(b.x-z/2),Math.round(b.y-z/2),z,z)}}
  if(pop){const p=(t-pop.t)/950;if(p>=1)pop=null;else{more=true;const k=p<.12?p/.12:1,f=Math.round(T*pop.z*k);if(f>2){c2.font=`900 ${f}px "Courier New",monospace`;c2.textAlign='center';c2.lineJoin='round';c2.lineWidth=f*.24;c2.strokeStyle='#0a0c22';const y=pop.y*T-p*T*.7;c2.globalAlpha=p>.75?(1-p)*4:1;c2.strokeText(pop.s,N*T/2,y);c2.fillStyle=pop.c;c2.fillText(pop.s,N*T/2,y);c2.globalAlpha=1}}}
  if(more&&!raf)raf=requestAnimationFrame(frame)};
 const kick=()=>{if(!raf&&!dead){lt=performance.now();raf=requestAnimationFrame(frame)}};
 const draw=gh=>{ghost=gh||null;box.querySelector('#fs').textContent=`Score ${score.toLocaleString()}  ·  Best ${Math.max(S.bestFit||0,score).toLocaleString()}`;box.querySelector('#fk').textContent=streak>1?`Streak ${streak}`:'';kick()};
 const mini=t=>t?`<div class="pc" style="grid-template-columns:repeat(${t.s[0].length},1fr)">${t.s.flat().map(v=>`<i ${v?`style="background:${COL[t.c]}"`:'class="no"'}></i>`).join('')}</div>`:'';
 const dtray=()=>{TR.innerHTML=tray.map((t,i)=>`<button data-i="${i}" ${t?'':'disabled'} aria-label="${t?`Block ${t.s[0].length} by ${t.s.length}`:'Used'}" class="${t&&!any(t.s)?'cant':''}">${mini(t)}</button>`).join('')};
 const lines=(s,x,y)=>{const f=(a,b)=>g[b][a]||(a-x>=0&&b-y>=0&&s[b-y]?.[a-x]),r=[],k=[];for(let j=0;j<N;j++)if([...Array(N).keys()].every(i=>f(i,j)))r.push(j);for(let i=0;i<N;i++)if([...Array(N).keys()].every(j=>f(i,j)))k.push(i);return{r,k}};
 const drop=(i,x,y)=>{const t=tray[i];if(!t||!fits(t.s,x,y))return false;const L=lines(t.s,x,y);t.s.forEach((r,j)=>r.forEach((v,a)=>{if(v)g[y+j][x+a]=t.c+1}));score+=t.s.flat().filter(Boolean).length;const now=performance.now();land={t:now,c:t.s.flatMap((r,j)=>r.map((v,a)=>v?[x+a,y+j]:null)).filter(Boolean)};
  /* remember what was there, so it can be broken up on screen while the board is already free to use */
  if(!calm&&L.r.length+L.k.length){const c=[],mid=(N-1)/2;for(let b=0;b<N;b++)for(let a=0;a<N;a++){const h=L.r.includes(b),k=L.k.includes(a);if(h||k)c.push({x:a,y:b,v:g[b][a],d:Math.min(h?Math.abs(a-mid)/mid:9,k?Math.abs(b-mid)/mid:9)})}wipe={t:now,c}}
  for(const j of L.r)g[j]=Array(N).fill(0);for(const a of L.k)for(let j=0;j<N;j++)g[j][a]=0;tray[i]=0;const n=L.r.length+L.k.length;
  if(n){streak++;miss=0;if(!calm)pop={t:performance.now(),y:Math.min(6.5,Math.max(2,y+t.s.length/2+.4)),s:n>3?'QUAD!':n>2?'TRIPLE!':n>1?'DOUBLE!':streak>1?`STREAK ${streak}`:'CLEAR!',z:n>1?1.25:.9,c:n>1?'#ffe14d':'#ffffff'};score+=n*10*Math.min(streak,10);/* lines fill the jar; every third clear in a streak tips on top, double from the ninth */bank+=n;let c=Math.floor(bank/10)*UNIT;bank%=10;const tip=streak%3===0?UNIT*(streak>8?2:1):0;const got=c+tip?pay(c+tip,tip?`Streak of ${streak}`:'Ten lines cleared'):0;M.textContent=got?`+${got} chips${tip?` for a streak of ${streak}`:''}`:n>1?`${n} lines at once!`:streak>1?`Streak ${streak}. ${3-streak%3} more for a tip.`:`${10-bank} more line${10-bank===1?'':'s'} for ${UNIT} chips.`}
  else if(++miss>=3&&streak){streak=0;M.textContent='Streak over. Clear a line within three blocks to keep one going.'}
  if(tray.every(t=>!t))refill();if(!tray.some(t=>t&&any(t.s))){over=true;S.bestFit=Math.max(S.bestFit||0,score);S.fit=null;S.save();draw();dtray();M.innerHTML='No room left. <button id="ag" class="main">New board</button>';box.querySelector('#ag').onclick=fresh;return true}
  keep();draw();dtray();return true};
 const fresh=()=>{g=Array.from({length:N},()=>Array(N).fill(0));streak=score=miss=0;bank=bank||0;over=false;refill();M.textContent='Drag a block onto the board. Fill a whole row or column to clear it.';keep();draw();dtray()};
 /* the piece travels farther than the finger, so a short flick crosses the board, and it snaps to the closest place it fits */
 const GAIN=1.55,REACH=1.25;
 const near=(t,fx,fy)=>{let b=null,bd=REACH;const x0=Math.round(fx),y0=Math.round(fy);for(let y=y0-2;y<=y0+2;y++)for(let x=x0-2;x<=x0+2;x++){if(!fits(t.s,x,y))continue;const d=Math.hypot(x-fx,y-fy);if(d<bd){bd=d;b=[x,y]}}return b};
 const mv=e=>{if(!drag)return;const{t,f,R,c,sx,sy,bx,by}=drag,w=t.s[0].length*c,h=t.s.length*c;
  const L=Math.min(R.right-w*.5,Math.max(R.left-w*.5,bx+(e.clientX-sx)*GAIN)),T=Math.min(R.bottom+h,Math.max(R.top-h*.5,by+(e.clientY-sy)*GAIN));f.style.transform=`translate3d(${L}px,${T}px,0)`;
  const p=near(t,(L-R.left)/c,(T-R.top)/c),k=p?p.join():'';if(k===drag.k)return;drag.k=k;drag.p=p;if(p){const q=lines(t.s,...p);draw({c:t.s.flatMap((r,j)=>r.map((v,a)=>v?[p[0]+a,p[1]+j]:null)).filter(Boolean),col:t.c,...q})}else draw()};
 TR.onpointerdown=e=>{const b=e.target.closest('button');if(!b||over||drag)return;const i=+b.dataset.i,t=tray[i];if(!t)return;e.preventDefault();const R=G.getBoundingClientRect(),c=(R.right-R.left)/N,f=el(`<div class="fly">${mini(t)}</div>`);f.style.width=t.s[0].length*c+'px';document.body.append(f);
  /* it lifts clear of the finger straight away */
  drag={i,t,f,b,R,c,sx:e.clientX,sy:e.clientY,bx:e.clientX-t.s[0].length*c/2,by:e.clientY-t.s.length*c-(e.pointerType==='touch'?56:10),k:null,p:null};b.classList.add('up');TR.setPointerCapture(e.pointerId);mv(e)};
 TR.onpointermove=mv;TR.onpointerup=()=>{if(!drag)return;const d=drag;drag=null;d.f.remove();d.b.classList.remove('up');if(!d.p||!drop(d.i,...d.p))draw()};TR.onpointercancel=()=>{if(drag){drag.f.remove();drag.b.classList.remove('up');drag=null;draw()}};
 if(S.fit){({g,tray,streak,score,miss,bank}=S.fit);M.textContent='Welcome back to your board.';draw();dtray()}else{bank=0;fresh()}
 size();const rs=()=>{size();kick()};addEventListener('resize',rs);kick();
 W._t={drop:(i,x,y)=>drop(i,x,y),state:()=>({g,tray,score,streak,over}),any,fits};return()=>{dead=true;cancelAnimationFrame(raf);removeEventListener('resize',rs);if(drag)drag.f.remove()}};

/* ---------- Suit swap: line up three or more of a suit. Drawn on a canvas as big pixels, moving smoothly ---------- */
const PX={/* 11 by 11 pixel pictures: # is the color, + a highlight, - a shadow */
 0:'....###....|...#+###...|...####-...|...####-...|.##.##-.##.|#+######+##|####-######|###-.#.###-|.--..#..--.|....###....|...#####...',
 1:'.....#.....|....#+#....|...#+###...|..#+#####..|.#+#######.|#+########-|.########-.|..######-..|...####-...|....##-....|.....-.....',
 2:'.###...###.|#++##.#####|#+#########|#+########-|##########-|.########-.|.########-.|..######-..|...####-...|....##-....|.....-.....',
 3:'.....#.....|....#+#....|...#+###...|..#+#####..|.#+#######.|#+########-|##########-|####.#.###-|.--..#..--.|....###....|...#####...',
 4:'.....#.....|....#+#....|....#+#....|####+######|.##+#####-.|..#+####-..|..#######..|..#######-.|.####.####.|.##-...-##.|.#-.....-#.',
 5:'...#####...|..#++####..|.#+#---##-.|#+#-###-##-|#+-#####-#-|##-#####-#-|##-#####-#-|###-###-##-|.###---##-.|..######-..|...----....',
 9:'.....+.....|.....+.....|....+#+....|.+..###..+.|..+#####+..|+++#####+++|..+#####+..|.+..###..+.|....+#+....|.....+.....|.....+.....'};
const PC=[['#1fa35b','#8df0b0','#0f6236'],['#ff9a1f','#ffe08a','#b45408'],['#f0304a','#ffa0ac','#8f1128'],['#4d62ff','#b3bdff','#2430a0'],['#c04dff','#ecbcff','#6a1c9c'],['#14b8c8','#a5f6ff','#0b6a78']],GN=['club','diamond','heart','spade','star','chip'];
W.swap=(box,pay,S)=>{const X=7,Y=8,JAR=700;let g,score=S.swScore||0,jar=S.swJar||0,busy=false,sel=null,dead=false,queue=null,raf=0,cur=[3,4],keys=false;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 /* a cell is a suit 0-5, plus 10 for one that clears its row and column, or 99 for one that takes every tile of a suit */
 box.innerHTML='<div class="wk"><div class="wtop"><span id="ss"></span><span id="sj"></span></div><div class="crt"><canvas id="sg" tabindex="0" role="application" aria-label="Suit swap board. Arrow keys move, Enter picks a tile, then an arrow swaps it."></canvas></div><p class="wmsg" id="sm" aria-live="polite">Swipe a tile toward its neighbor to line up three or more.</p></div>';const cv=box.querySelector('#sg'),M=box.querySelector('#sm'),x2=cv.getContext('2d'),K=v=>v===99?-9:v%10;
 const at=(y,x)=>g[y][x],sw=(x,y,u,v)=>{const t=g[y][x];g[y][x]=g[v][u];g[v][u]=t};
 const runs=()=>{const R=[];const scan=(n,m,h)=>{const f=h?(a,b)=>K(at(a,b)):(a,b)=>K(at(b,a));for(let a=0;a<n;a++){let s=0;for(let b=1;b<=m;b++)if(b===m||f(a,b)!==f(a,s)||f(a,b)<0){if(b-s>2&&f(a,s)>=0)R.push({h,a,s,n:b-s});s=b}}};scan(Y,X,true);scan(X,Y,false);return R};
 const cells=r=>Array.from({length:r.n},(_,i)=>r.h?[r.s+i,r.a]:[r.a,r.s+i]);
 const moves=()=>{for(let y=0;y<Y;y++)for(let x=0;x<X;x++)for(const[a,b]of[[1,0],[0,1]]){const u=x+a,v=y+b;if(u>=X||v>=Y)continue;if(at(y,x)===99||at(v,u)===99)return[[x,y],[u,v]];sw(x,y,u,v);const ok=runs().length;sw(x,y,u,v);if(ok)return[[x,y],[u,v]]}return null};
 const fill=()=>{do{g=Array.from({length:Y},()=>Array.from({length:X},()=>rnd(6)))}while(runs().length||!moves())};

 /* pictures are drawn once at the right size, then only moved around */
 let T=0,sp={};const size=()=>{const w=cv.parentElement.clientWidth-16,d=Math.min(2,devicePixelRatio||1);T=Math.floor(w*d/X);cv.width=T*X;cv.height=T*Y;cv.style.width=T*X/d+'px';cv.style.height=T*Y/d+'px';sp={};
  const u=Math.max(1,Math.floor(T*.72/11)),mk=(id,col,kind)=>{const c=document.createElement('canvas');c.width=c.height=T;const p=c.getContext('2d'),q=Math.max(1,Math.round(T/26)),o=Math.floor((T-u*11)/2);
   if(kind!=='wild'){p.fillStyle='#0a0c22';p.fillRect(q,q,T-2*q,T-2*q);p.fillStyle='#e9e4d0';p.fillRect(2*q,2*q,T-4*q,T-4*q);p.fillStyle='#fffdf0';p.fillRect(2*q,2*q,T-4*q,q);p.fillRect(2*q,2*q,q,T-4*q);p.fillStyle='#b3ab8c';p.fillRect(2*q,T-3*q,T-4*q,q);p.fillRect(T-3*q,2*q,q,T-4*q)}else{p.fillStyle='#0a0c22';p.fillRect(q,q,T-2*q,T-2*q);['#f0304a','#ff9a1f','#ffe14d','#1fa35b','#4d62ff','#c04dff'].forEach((k,i)=>{p.fillStyle=k;const h=(T-4*q)/6;p.fillRect(2*q,2*q+Math.round(i*h),T-4*q,Math.ceil(h))})}
   if(kind==='cross'){p.fillStyle=col[0];for(const[a,b,w,h]of[[2,2,T/q-4,1.6],[2,T/q-3.6,T/q-4,1.6],[2,2,1.6,T/q-4],[T/q-3.6,2,1.6,T/q-4]])p.fillRect(Math.round(a*q),Math.round(b*q),Math.round(w*q),Math.round(h*q))}
   PX[id].split('|').forEach((r,y)=>[...r].forEach((k,x)=>{if(k==='.')return;p.fillStyle=k==='#'?col[0]:k==='+'?col[1]:col[2];p.fillRect(o+x*u,o+y*u,u,u)}));return c};
  for(let i=0;i<6;i++){sp[i]=mk(i,PC[i]);sp[10+i]=mk(i,PC[i],'cross')}sp[99]=mk(9,['#ffffff','#ffffff','#ffffff'],'wild')};

 /* everything on screen is worked out from the time, so a slow phone skips ahead instead of stuttering */
 let an=null,bits=[],pop=null,last=0;const GR=52;
 const frame=t=>{if(dead)return;const dt=Math.min(.05,(t-last)/1000||0);last=t;const c=x2;for(let y=0;y<Y;y++)for(let x=0;x<X;x++){c.fillStyle=(x+y)%2?'#1c2150':'#232a63';c.fillRect(x*T,y*T,T,T)}
  const e=an?(t-an.t0)/1000:0;let more=false;
  for(let y=0;y<Y;y++)for(let x=0;x<X;x++){const v=g[y][x];if(v<0)continue;let px=x*T,py=y*T,sc=1;
   if(an?.k==='swap'){const p=Math.min(1,e/an.d),q=p*p*(3-2*p),[a,b]=an.p,w=an.back?Math.sin(p*Math.PI):1-q;if(x===a[0]&&y===a[1]){px+=(b[0]-a[0])*T*w;py+=(b[1]-a[1])*T*w}else if(x===b[0]&&y===b[1]){px+=(a[0]-b[0])*T*w;py+=(a[1]-b[1])*T*w}}
   else if(an?.k==='pop'&&an.set.has(y*X+x)){const p=Math.min(1,e/an.d);sc=p<.3?1+p*.5:Math.max(0,1.15*(1-(p-.3)/.7))}
   else if(an?.k==='fall'){const h=an.off[y*X+x];if(h){const d=.5*GR*e*e,tl=Math.sqrt(2*h/GR);if(d<h)py-=(h-d)*T;else{const b=e-tl;if(b<.13)py-=Math.sin(b/.13*Math.PI)*T*.07*Math.min(1,h/3)}}}
   if(sel&&sel[0]===x&&sel[1]===y&&!an)py-=Math.abs(Math.sin(t/170))*T*.08;
   const s=sp[v];if(sc===1)c.drawImage(s,Math.round(px),Math.round(py));else if(sc>0){c.imageSmoothingEnabled=false;c.drawImage(s,px+T*(1-sc)/2,py+T*(1-sc)/2,T*sc,T*sc)}}
  if(sel||keys){const m=sel||cur,q=Math.max(2,Math.round(T/16));c.strokeStyle=sel?'#ffe14d':'#ffffff';c.lineWidth=q;c.strokeRect(m[0]*T+q/2,m[1]*T+q/2,T-q,T-q);more=!!sel}
  if(bits.length){more=true;const q=Math.max(2,Math.round(T/11));bits=bits.filter(b=>(b.l-=dt)>0);for(const b of bits){b.vy+=T*26*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;c.fillStyle=b.c;c.fillRect(Math.round(b.x/q)*q,Math.round(b.y/q)*q,q,q)}}
  if(pop){const p=(t-pop.t0)/750;if(p>=1)pop=null;else{more=true;const f=Math.round(T*.62);c.font=`900 ${f}px "Courier New",monospace`;c.textAlign='center';c.lineJoin='round';c.lineWidth=f*.22;c.strokeStyle='#0a0c22';const yy=pop.y*T+T*.7-p*T*.8;c.strokeText(pop.s,T*X/2,yy);c.fillStyle='#ffe14d';c.fillText(pop.s,T*X/2,yy)}}
  if(an){if(e>=an.d){const f=an.done;an=null;f()}more=true}
  raf=more||an?requestAnimationFrame(frame):0};
 const kick=()=>{if(!raf&&!dead){last=performance.now();raf=requestAnimationFrame(frame)}};
 const anim=o=>new Promise(done=>{if(dead)return;an={...o,t0:performance.now(),d:calm?.01:o.d,done};kick()});
 const text=()=>{box.querySelector('#ss').textContent=`Score ${score.toLocaleString()}`;box.querySelector('#sj').textContent=`Next ${UNIT} chips: ${Math.min(99,Math.floor(jar/JAR*100))}%`};
 const burst=set=>{const q=[...set];while(q.length){const k=q.pop(),x=k%X,y=Math.floor(k/X),v=g[y][x];if(v>9&&v<99){for(let i=0;i<X;i++)if(!set.has(y*X+i)){set.add(y*X+i);q.push(y*X+i)}for(let j=0;j<Y;j++)if(!set.has(j*X+x)){set.add(j*X+x);q.push(j*X+x)}}}return set};
 const clear=async(set,make,ch)=>{burst(set);const p=set.size*10*ch;score+=p;jar+=p;text();let my=0;if(!calm)for(const k of set){const x=k%X,y=Math.floor(k/X),v=g[y][x];my+=y;for(let i=0;i<(set.size>14?3:6);i++)bits.push({x:(x+.5)*T,y:(y+.5)*T,vx:(Math.random()-.5)*T*9,vy:-Math.random()*T*7,l:.35+Math.random()*.25,c:v===99?'#fff':PC[K(v)][i%2]})}
  if(ch>1)pop={s:`${ch}x CHAIN`,y:Math.max(1,Math.min(Y-1,my/set.size)),t0:performance.now()};await anim({k:'pop',set,d:.17});if(dead)return;
  for(const k of set)g[Math.floor(k/X)][k%X]=-1;for(const[k,v]of make)g[Math.floor(k/X)][k%X]=v;const off={};let far=0;for(let x=0;x<X;x++){let w=Y-1;for(let y=Y-1;y>=0;y--)if(g[y][x]>=0){if(w!==y){g[w][x]=g[y][x];g[y][x]=-1;off[w*X+x]=w-y}w--}const n=w+1;for(;w>=0;w--){g[w][x]=rnd(6);off[w*X+x]=n}far=Math.max(far,n,...Array.from({length:Y},(_,y)=>off[y*X+x]||0))}
  await anim({k:'fall',off,d:Math.sqrt(2*far/GR)+.13})};
 const settle=async hot=>{let ch=1,best=0;for(;;){const R=runs();if(!R.length||dead)break;const set=new Set(),make=[];for(const r of R){const c=cells(r);c.forEach(([x,y])=>set.add(y*X+x));const m=c.find(([x,y])=>hot?.some(h=>h[0]===x&&h[1]===y))||c[r.n>>1],k=m[1]*X+m[0];if(r.n>4)make.push([k,99]);else if(r.n===4)make.push([k,10+K(at(m[1],m[0]))])}await clear(set,make,ch);best=ch++;hot=null}
  if(dead)return;let paid=0;while(jar>=JAR){jar-=JAR;paid+=UNIT}const tip=best>=4?UNIT:0,got=paid+tip?pay(paid+tip,'Suit swap'):0;M.textContent=got?`+${got} chips${tip?` for ${best} matches in a chain`:''}`:best>1?`${best} matches in a chain!`:'';if(!moves()){M.textContent='No swaps left, so here’s a fresh board.';fill()}S.sw=g;S.swScore=score;S.swJar=jar;S.save();text();kick()};
 const go=async(a,b)=>{/* a swipe made while tiles are still falling is remembered, not ignored */if(busy){queue=[a,b];return}busy=true;sel=null;const[x,y]=a,[u,v]=b,wa=at(y,x)===99,wb=at(v,u)===99;sw(x,y,u,v);const ok=wa||wb||runs().length;if(!ok){sw(x,y,u,v);await anim({k:'swap',p:[a,b],back:true,d:.24});M.textContent='That swap doesn’t line anything up.'}
  else{await anim({k:'swap',p:[a,b],d:.13});if(wa||wb){const w=wa?[u,v]:[x,y],o=wa?[x,y]:[u,v],k=at(o[1],o[0]),set=new Set([w[1]*X+w[0]]);for(let j=0;j<Y;j++)for(let i=0;i<X;i++)if(k===99||K(at(j,i))===K(k))set.add(j*X+i);g[w[1]][w[0]]=99;await clear(set,[],2);await settle()}else await settle([a,b])}
  busy=false;if(queue&&!dead){const q=queue;queue=null;go(...q)}else kick()};
 const cell=e=>{const r=cv.getBoundingClientRect();return[Math.min(X-1,Math.max(0,Math.floor((e.clientX-r.left)/r.width*X))),Math.min(Y-1,Math.max(0,Math.floor((e.clientY-r.top)/r.height*Y)))]};
 const pickAt=(x,y)=>{if(sel&&Math.abs(sel[0]-x)+Math.abs(sel[1]-y)===1){const s=sel;sel=null;return go(s,[x,y])}sel=sel&&sel[0]===x&&sel[1]===y?null:[x,y];kick()};
 let st=null;cv.onpointerdown=e=>{keys=false;st={c:cell(e),x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!st)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;if(Math.hypot(dx,dy)<11)return;const h=Math.abs(dx)>Math.abs(dy),a=st.c,b=[a[0]+(h?Math.sign(dx):0),a[1]+(h?0:Math.sign(dy))];st=null;sel=null;if(b[0]>=0&&b[1]>=0&&b[0]<X&&b[1]<Y)go(a,b)};cv.onpointerup=()=>{if(st){const c=st.c;st=null;if(!busy)pickAt(...c)}};cv.onpointercancel=()=>st=null;
 cv.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d&&e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();keys=true;if(!d){if(!busy)pickAt(...cur)}else{const n=[Math.min(X-1,Math.max(0,cur[0]+d[0])),Math.min(Y-1,Math.max(0,cur[1]+d[1]))];if(sel&&!busy){const s=sel;sel=null;if(n.join()!==s.join())go(s,n)}cur=n}M.textContent=`${at(cur[1],cur[0])===99?'Wild':GN[K(at(cur[1],cur[0]))]}, row ${cur[1]+1}, column ${cur[0]+1}`;kick()};cv.onblur=()=>{keys=false;kick()};
 if(S.sw)g=S.sw;else fill();size();text();kick();const rs=()=>{size();kick()};addEventListener('resize',rs);
 W._t={go,moves,state:()=>({g,score,jar,busy})};return()=>{dead=true;cancelAnimationFrame(raf);removeEventListener('resize',rs)}};
}
