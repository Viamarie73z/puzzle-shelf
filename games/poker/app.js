/* The card room: your chips, the lobby, tables against the dealer or bots, and the jobs that earn chips. */
{
const $=i=>document.getElementById(i),main=$('main'),KEY='back-room-v1',START=10000,CAP=5000,LV=[50,100,500];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),fmt=n=>Math.round(n).toLocaleString('en-US'),still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let G={v:1,rev:0,chips:START,name:'',tab:null,hands:0,big:0,W:{}},V=null,close=null,tm=[];
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)G={...G,...s}}catch(e){}
/* friend rooms are gone; anybody who left chips in one gets them back */
if(G.room||G.owed?.length){G.chips+=(G.room?.last||0)+(G.owed||[]).reduce((a,o)=>a+(o.last||0),0);G.rev++}delete G.room;delete G.owed;
const mine=()=>G.tab?G.tab.T.seats[0].chips:0,total=()=>G.chips+mine();
const save=()=>{G.rev++;try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}bank()};
const bank=()=>{$('bk').textContent=fmt(G.chips)};
const later=(f,ms)=>{const t=setTimeout(f,still()?Math.min(ms,250):ms);tm.push(t);return t},calm=()=>{tm.forEach(clearTimeout);tm=[]};

/* the site keeps a second copy, so clearing the page or losing the save doesn't hand out a fresh 10,000 */
const API=/^https?:/.test(location.protocol)?'/api/poker':null;
const send=async m=>{if(!API)return{err:1};try{const r=await fetch(API,{method:'POST',body:JSON.stringify(m)});if(!r.ok)throw 0;return await r.json()}catch(e){return{err:1}}};
const small=()=>({rev:G.rev,chips:G.chips+mine(),hands:G.hands,big:G.big});let synced=0;
const sync=async(first)=>{if(!API||!first&&G.rev===synced)return;const at=G.rev,r=await send({op:'wallet',save:at?small():null});if(r.err)return;synced=at;if(r.save&&r.save.rev>G.rev){const s=r.save;Object.assign(G,{rev:s.rev,chips:s.chips+(s.room?.last||0)+(s.owed||[]).reduce((a,o)=>a+(o.last||0),0),hands:s.hands||0,big:s.big||0,tab:null});synced=G.rev;save();if(!V)lobby()}else if(!at){save();sync()}};
setInterval(()=>{if(!document.hidden)sync()},300e3);document.addEventListener('visibilitychange',()=>{if(document.hidden&&API&&G.rev!==synced){synced=G.rev;navigator.sendBeacon?.(API,JSON.stringify({op:'wallet',save:small()}))}});

/* pieces */
const RK='23456789TJQKA',SU=['♣','♦','♥','♠'],card=(c,x='')=>c==null?`<span class="c sl"></span>`:c<0?`<span class="c bk ${x}" role="img" aria-label="Face-down card"></span>`:`<span class="c ${c&3===3?'':''}${(c&3)===1||(c&3)===2?'r':''} ${x}" role="img" aria-label="${['Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Jack','Queen','King','Ace'][c>>2]} of ${['clubs','diamonds','hearts','spades'][c&3]}"><span aria-hidden="true">${RK[c>>2]==='T'?'10':RK[c>>2]}</span><i aria-hidden="true">${SU[c&3]}</i></span>`;
const show=(t,h)=>{$('dt').textContent=t;$('db').innerHTML=h;if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0};
const head=(t,back)=>{$('ttl').textContent=t;$('back').hidden=!back;$('back').onclick=back||null;bank()};
const leaveView=()=>{calm();if(close){close();close=null}V=null};
const names=['Marlow','Dot','Big Lou','Priya','Ozzie','June','Fitz','Nana Bea','Cruz','Winnie'];

/* lobby */
const lobby=()=>{leaveView();head('The back room');const low=total()<100,t=G.tab;
 main.innerHTML=`<div class="pad"><p>Play chips only. They can’t be bought, sold or cashed in.</p>${t?`<button class="main" data-go="resume" style="width:100%;margin-bottom:12px">Back to your table (${fmt(mine())} chips on it)</button>`:''}
 ${low?'<p class="note"><b>Out of chips?</b> Pick a job below to earn your way back to a table.</p>':''}
 ${[['reg','Texas hold’em','Two cards each, five on the board, and a pot to fight over. Best hand or best bluff wins it.','Heads-up'],['ult','Ultimate Texas hold’em','Everyone plays the dealer, not each other. Bet early for more, or wait and see.','Just the dealer']].map(([k,n,d,s])=>`<section class="gm"><h3>${n}</h3><p>${d}</p><div class="trio"><button data-new="${k}" data-m="solo">${s}${k==='reg'?'<br>vs dealer':''}</button><button data-new="${k}" data-m="bots">With bots</button></div></section>`).join('')}
 <h2 style="margin-top:26px">Earn chips</h2><p>${total()>=CAP?`You have ${fmt(total())} chips, so these are just for fun. They pay again when you drop below ${fmt(CAP)}.`:`These pay until you’re back up to ${fmt(CAP)}. Games drip chips slowly. Chores take more work and pay when they’re done.`}</p>
 <div class="jobs"><button data-w="fit"><b>Tight fit</b><span>Pack blocks, clear lines, build a streak. Endless.</span></button><button data-w="swap"><b>Suit swap</b><span>Match three suits and set off chains. Endless.</span></button><button data-w="cook"><b>Dinner shift</b><span>Cook three orders. Pays up to 600.</span></button><button data-w="clean"><b>House clean</b><span>Four jobs, one house. Pays 500.</span></button></div>
 <div class="row"><button class="quiet" data-go="hands">Hand rankings</button><button class="quiet" data-go="rreg">Hold’em rules</button><button class="quiet" data-go="rult">Ultimate rules</button></div></div>`;scrollTo(0,0)};

/* earning. Pay only ever tops you up to CAP, in steps of the lowest bet */
const pay=(n)=>{const got=Math.max(0,Math.min(n,Math.floor((CAP-total())/50)*50));if(got>0){G.chips+=got;save();note()}return got>0?got:0};
let note=()=>{};const WN={fit:'Tight fit',swap:'Suit swap',cook:'Dinner shift',clean:'House clean'};
const work=k=>{leaveView();V='work';head(WN[k],lobby);main.innerHTML='<div class="pad"><p class="note" id="nt" style="text-align:center"></p><div id="bx"></div></div>';note=()=>{const e=$('nt');if(e)e.textContent=total()>=CAP?`Just for fun: you’re at ${fmt(total())}. Paying starts below ${fmt(CAP)}.`:`Paying until you reach ${fmt(CAP)}. You’re at ${fmt(total())}.`};note();const S=G.W;S.save=save;close=W[k]($('bx'),pay,S);scrollTo(0,0)};

/* choosing a table */
let O=null;const setup=(kind,mode)=>{O={kind,mode,unit:O?.unit&&G.chips>=O.unit*4?O.unit:50,bb:0,n:4};if(G.chips<200)return show('Not enough chips',`<p>The smallest table takes 200 chips. You have ${fmt(G.chips)}.</p><p>A game or a chore will get you back in.</p><div class="row"><button class="main" data-d="no">Show me the jobs</button></div>`);pickT()};
const buys=u=>{const m=Math.min(G.chips-G.chips%u,u*200),a=[20,40,100].map(x=>x*u).filter(x=>x<m);return[...a.slice(-2),m]};
const pickT=()=>{leaveView();V='setup';head(O.kind==='reg'?'Texas hold’em':'Ultimate',lobby);const b=buys(O.unit);if(!b.includes(O.bb))O.bb=b[Math.max(0,b.length-2)];
 main.innerHTML=`<div class="pad"><h2>${{solo:'You and the dealer',bots:'A table with bots'}[O.mode]}</h2><span class="lab">${O.kind==='reg'?'Blinds':'Lowest bet'}</span><div class="seg">${LV.map(u=>`<button data-u="${u}" aria-pressed="${u===O.unit}" ${G.chips<u*4?'disabled':''}>${O.kind==='reg'?`${u/2} / ${u}`:u}</button>`).join('')}</div>
 ${O.mode==='bots'?`<span class="lab">How many bots?</span><div class="seg">${(O.kind==='reg'?[2,3,4,5]:[1,2,3]).map(n=>`<button data-n="${n}" aria-pressed="${n===O.n}">${n}</button>`).join('')}</div>`:''}
 <span class="lab">Chips to bring</span><div class="seg">${b.map(x=>`<button data-b="${x}" aria-pressed="${x===O.bb}">${fmt(x)}${x===b.at(-1)&&x<=G.chips&&x+O.unit>G.chips?'<small>Everything</small>':''}</button>`).join('')}</div>
<p class="err" id="er" aria-live="polite"></p><button class="main" data-go="sit" style="width:100%;min-height:56px">Sit down</button></div>`;scrollTo(0,0)};
const sitDown=()=>{if(G.tab)cash();const{kind,unit,mode,bb}=O,size=kind==='reg'?6:4,T=P.table(kind,unit,size);P.sit(T,{id:'me',name:'You',chips:bb});const nb=mode==='solo'?(kind==='reg'?1:0):Math.min(O.n,size-1),bn=[...names].sort(()=>Math.random()-.5);for(let i=0;i<nb;i++)P.sit(T,{id:'b'+i,name:mode==='solo'?'Dealer':bn[i],bot:i+1+Math.floor(Math.random()*4),chips:unit*(60+10*Math.floor(Math.random()*7))});G.chips-=bb;G.tab={T,mode};save();table()};
const cash=()=>{if(!G.tab)return;const T=G.tab.T;if(T.kind==='reg')P.quit(T,0);G.chips+=T.seats[0].chips;G.tab=null;save()};

/* ---- drawing a table: ---- */
/* 'a pair', but just 'two pair' */
const ah=h=>(/^(Two|Three|Four)/.test(h)?'':h==='High card'?'only a ':'a ')+h.toLowerCase();
let seen=0,ui={},lastN=-1;
/* what you are allowed to see: your own cards, and everybody's once there's a showdown */
const view=()=>{if(V!=='table')return null;const T=G.tab.T,over=T.phase==='over';return{me:0,T:{...T,deck:null,turn:T.turn??-1,house:over?T.house:T.house?.length?[-1,-1]:[],seats:T.seats.map((s,i)=>{if(!s)return null;const see=!i||over&&T.show&&!s.fold;return{...s,hand:see?s.hand:'',cards:s.cards.map(c=>see?c:-1)}})}}};
const paint=()=>{const v=view();if(!v)return;const T=v.T,me=T.seats[v.me];if(!me)return;if(T.n!==lastN||T.phase==='bets'){if(T.n!==lastN)seen=0;lastN=T.n;if(T.phase==='bets')seen=0}
 /* turn the board over a street at a time, so an all-in still has some suspense */
 const want=T.board.length,old=seen;let revealing=false;if(seen<want){seen=seen<3?Math.min(3,want):T.kind==='ult'?want:seen+1;if(seen<want){revealing=true;later(paint,T.show?1100:700)}}
 if(revealing&&T.phase==='over')for(const s of T.seats)if(s)s.chips-=s.won;
 const over=T.phase==='over'&&!revealing,bd=T.board.slice(0,seen),reg=T.kind==='reg',sh=c=>c.length&&c[0]>=0;
 const best=sh(me.cards)&&bd.length>=3&&!me.fold?P.HAND[P.kind(P.score([...me.cards,...bd]))]:'';
 const ops=T.seats.map((s,i)=>({s,i})).filter(o=>o.i!==v.me&&(o.s||0));const ord=ops.sort((a,b)=>((a.i-v.me+9)%T.seats.length)-((b.i-v.me+9)%T.seats.length));
 const seat=({s,i})=>{const w=over&&(reg?s.won>0:s.res==='win'),cs=over||!T.show?s.cards:s.cards.map(c=>T.show&&revealing&&reg?c:-1);return`<div class="op ${T.turn===i&&!over?'tn':''} ${reg&&s.fold||s.away?'ou':''} ${w?'wn':''}"><b>${reg&&T.btn===i?'<span class="dl">D</span> ':''}${esc(s.name)}</b>${fmt(s.chips)}<div class="cs">${s.cards.length&&!(reg&&s.fold)?cs.map(c=>card(c)).join(''):''}</div>${s.away?'Away':over&&w?`+${fmt(reg?s.won:s.net)}`:over&&s.hand&&!s.fold?esc(s.hand):reg?s.bet?`${esc(s.say)}`:esc(s.say):s.ante&&!over?`Bet ${fmt(s.put)}${s.say?'<br>'+esc(s.say):''}`:over&&s.cards.length?s.net<0?`−${fmt(-s.net)}`:'Even':esc(s.say)}</div>`};
 let mid='';const res=[];if(over){if(reg){const w=T.wins||[],m=w.find(x=>x.i===v.me);res.push(w.map(x=>`${x.i===v.me?'You win':esc(T.seats[x.i]?.name||'Player')+' wins'} ${fmt(x.amt)}${x.hand?`<small>${x.hand}</small>`:''}`).join(''))}
  else if(me.cards.length)res.push(`${me.net>0?`You win ${fmt(me.net)}`:me.net<0?`You lose ${fmt(-me.net)}`:'You break even'}<small>${me.fold?`You folded. The dealer had ${ah(T.houseHand)}.`:`You had ${ah(me.hand)}, the dealer had ${ah(T.houseHand)}.${T.open?'':' The dealer didn’t open, so your ante comes back.'}`}</small>`);else res.push(`The dealer had ${ah(T.houseHand)}`)}
 const p=T.seats.reduce((a,s)=>a+(s?s.put:0),0);
 mid=`${reg?'':`<div><div class="cs" style="--w:44px;justify-content:center">${T.house.length?(over?T.house:[-1,-1]).map(c=>card(c)).join(''):card()+card()}</div><div style="font-size:14px;margin-top:3px">Dealer</div></div>`}<div class="cs bd">${[0,1,2,3,4].map(i=>card(bd[i],i>=old&&i<seen?'nw':'')).join('')}</div>${reg?`<div class="pt">${T.phase==='idle'?'':over?'':`Pot ${fmt(p)}`}</div>`:''}<div class="rs" ${res.length||me.say&&!reg?'':'style="visibility:hidden"'} aria-live="polite">${res[0]||esc(me.say||'')}</div>`;
 const part=n=>me.parts?.find(x=>x[0]===n)?.[1],spot=(n,a)=>a?`<span class="${over&&part(n)>0?'w':over&&part(n)<0?'l':''}">${n}<b>${over&&part(n)!=null?(part(n)>0?'+':part(n)<0?'−':'')+fmt(Math.abs(part(n))||a):fmt(a)}</b></span>`:'';
 const my=!over&&(reg?T.turn===v.me:P.uLegal(T,v.me)||T.phase==='bets'&&!me.acted);
 if(!$('tb'))main.innerHTML='<div id="tb" class="'+T.kind+'"><div class="felt" id="fl"></div><div id="ct"></div></div>';
 $('fl').innerHTML=`<div class="ops" ${ord.length?'':'hidden'}>${ord.map(seat).join('')}</div><div class="mid">${mid}</div>${reg?'':`<div class="spots">${spot('Trips',me.trips)}${spot('Ante',me.ante)}${spot('Blind',me.ante)}${spot('Play',me.play>=1?me.play:0)}</div>`}<div class="me ${my?'tn':''}"><div class="cs">${me.cards.length?me.cards.map(c=>card(c,(reg&&me.fold||!reg&&me.fold)?'dm':'')).join(''):card()+card()}</div><div class="nf"><b>${reg&&T.btn===v.me?'<span class="dl">D</span> ':''}${fmt(me.chips)}</b>${best?esc(best):me.cards.length?'Your cards':'Your chips'}${reg&&me.say&&!over?`<br>${esc(me.say)}`:''}</div></div>`;
 ctl(v,over,revealing);if(over)ended(v);if(!revealing)drive()};
let doneN=-1;const ended=v=>{const key=v.T.n;if(doneN===key)return;doneN=key;const me=v.T.seats[v.me];if(me.cards.length){G.hands++;if(me.won>G.big)G.big=me.won;save()}};
const more=()=>`<div class="btns" style="margin-top:7px"><button data-t="help" style="min-height:44px">Help</button><button data-t="add" style="min-height:44px">Add chips</button><button data-t="leave" style="min-height:44px">Leave</button></div>`;
const ctl=(v,over,rev)=>{const T=v.T,me=T.seats[v.me],c=$('ct');let h='';const reg=T.kind==='reg';
 const L=!over&&!rev?(reg?P.legal(T,v.me):P.uLegal(T,v.me)):null;if(!L||!reg)ui.rz=false;
 if(L&&reg){if(ui.rz){const st=T.unit/2;ui.to=Math.min(L.max,Math.max(L.min,ui.to||L.min));const pot=L.pot+L.call,q=[['Min',L.min],['½ pot',T.cur+Math.round(pot/2/st)*st],['Pot',T.cur+Math.round(pot/st)*st],['All in',L.max]];h=`<div class="rz"><div class="q">${q.map(([n,x])=>`<button data-r="${Math.min(L.max,Math.max(L.min,x))}">${n}</button>`).join('')}</div><input type="range" id="rg" aria-label="Bet size" min="${L.min}" max="${L.max}" step="${st}" value="${ui.to}"><div class="btns"><button data-t="unrz">Back</button><button class="main" data-t="raise" id="rb"></button></div></div>`}
  else h=`<div class="btns"><button data-t="fold">Fold</button><button data-t="call" class="${L.raise?'':'main'}">${L.call?`Call<small>${fmt(L.call)}${L.call===me.chips?', all in':''}</small>`:'Check'}</button>${L.raise?`<button class="main" data-t="rz">${T.cur?'Raise':'Bet'}</button>`:''}</div>`}
 else if(L){h=`<div class="btns">${L.fold?`<button data-t="ufold">Fold</button>`:''}${L.check?'<button data-t="check">Check</button>':''}${L.free?'<button class="main" data-t="play" data-x="0">Stay in</button>':''}${L.plays.slice().reverse().map(x=>`<button class="main" data-t="play" data-x="${x}">Play ${x%me.ante===0?x/me.ante+'x':'all in'}<small>${fmt(x)}</small></button>`).join('')}</div>`}
 else if(!reg&&T.phase==='bets'&&!me.acted&&!rev){const mx=Math.floor(me.chips/2/T.unit)*T.unit;if(mx<T.unit)h=broke();else{ui.ante=Math.min(mx,ui.ante||T.unit);ui.tr=Math.min(me.chips-ui.ante*2,ui.tr||0);const s=(n,k,x)=>`<div class="stp"><b>${n}</b><button data-s="${k}" data-by="-1" aria-label="Less ${n}">−</button><output>${k==='ante'?`${fmt(x)} + ${fmt(x)}`:fmt(x)}</output><button data-s="${k}" data-by="1" aria-label="More ${n}">+</button></div>`;h=s('Ante and Blind','ante',ui.ante)+s('Trips bonus','tr',ui.tr)+`<button class="main" data-t="deal" style="width:100%;min-height:52px">Deal for ${fmt(ui.ante*2+ui.tr)}</button>`}}
 else if(over){h=me.chips<(reg?1:T.unit*2)?broke():`<button class="main" data-t="next" style="width:100%;min-height:56px">Next hand</button>`}
 else h=`<p style="text-align:center;margin:14px 0">${reg&&me.fold&&me.cards.length?'You’re out of this hand':T.turn>=0&&T.seats[T.turn]?`Waiting for ${esc(T.seats[T.turn].name)}`:me.cards.length||rev?'Waiting':'You’re in the next hand'}</p>`;
 const f=document.activeElement?.dataset?.t;c.innerHTML=h+(ui.rz?'':more());if(ui.rz)rng();if(f)c.querySelector(`[data-t="${f}"]`)?.focus({preventScroll:true})};
const broke=()=>`<div style="text-align:center">You’re out of chips at this table.</div><div class="btns" style="margin-top:7px">${G.chips>=200?'<button class="main" data-t="add">Bring more chips</button>':'<button class="main" data-t="earn">Go earn some chips</button>'}</div>`;
const rng=()=>{const r=$('rg'),v=view(),L=P.legal(v.T,v.me);if(!r||!L)return;const x=+r.value>=L.max-v.T.unit/2?L.max:+r.value;ui.to=x;$('rb').innerHTML=x===L.max?`All in<small>${fmt(x)}</small>`:`${v.T.cur?'Raise to':'Bet'} ${fmt(x)}`};

/* ---- a table on this device ---- */
const table=()=>{leaveView();V='table';const T=G.tab.T;head(T.kind==='reg'?`Blinds ${T.unit/2} / ${T.unit}`:'Ultimate',()=>lobby());main.innerHTML='';lastN=T.n;seen=T.board.length;ui={};if(T.phase==='idle')start();else paint()};
const start=()=>{const T=G.tab.T;for(const s of T.seats)if(s&&s!==T.seats[0]&&s.chips<T.unit*12)s.chips+=T.unit*(50+10*Math.floor(Math.random()*5));if(T.kind==='reg'){if(!P.deal(T)){paint();return}}else P.uOpen(T);save();paint()};
const drive=()=>{const T=G.tab?.T;if(!T)return;calm();if(T.kind==='reg'){if(T.turn>0){const quick=!P.inn(T.seats[0]);later(()=>{const b=P.bot(T,T.turn);if(b)P.act(T,T.turn,b.a,b.to);save();paint()},quick?380:650+Math.random()*650)}return}
 const i=T.seats.findIndex((s,i)=>i&&s&&(T.phase==='bets'?!s.acted:P.uNeed(s)));if(i>0)return void later(()=>{const s=T.seats[i];if(T.phase==='bets')P.uBet(T,i,T.unit*(1+Math.floor(Math.random()*3)),Math.random()<.4?T.unit:0);else{const b=P.uBot(T,i);P.uAct(T,i,b.a,b.x)}save();paint()},420);
 if(T.phase==='bets'&&T.seats[0].acted){P.uDeal(T);save();return paint()}if(['pre','flop','river'].includes(T.phase)&&P.uDone(T))later(()=>{P.uNext(T);save();paint()},450)};

/* rules */
const hands=()=>show('Hand rankings',`<p>Best to worst. You use the best five cards out of seven.</p>${[['Royal flush',[48,44,40,36]],0].slice(0,0).join('')}${[['Royal flush','A♥ K♥ Q♥ J♥ 10♥'],['Straight flush','9♠ 8♠ 7♠ 6♠ 5♠'],['Four of a kind','Q♣ Q♦ Q♥ Q♠ 4♦'],['Full house','8♣ 8♦ 8♥ K♠ K♦'],['Flush','A♦ J♦ 8♦ 6♦ 2♦'],['Straight','10♣ 9♦ 8♥ 7♠ 6♣'],['Three of a kind','7♣ 7♦ 7♥ K♠ 2♦'],['Two pair','J♣ J♦ 5♥ 5♠ A♣'],['Pair','10♣ 10♦ A♥ 8♠ 3♦'],['High card','A♣ Q♦ 9♥ 6♠ 3♣']].map(([n,h])=>`<div style="padding:7px 0;border-top:1px solid #0002"><b>${n}</b><br><span style="font-size:18px">${h.replace(/\S*[♥♦]/g,x=>`<span style="color:#c4162a">${x}</span>`)}</span></div>`).join('')}<div class="row"><button class="main" data-d="no">Close</button></div>`);
const rreg=()=>show('Texas hold’em',`<ol><li>Two players post the blinds, and everyone gets two cards.</li><li>Bet, call, raise or fold. Then three cards land on the board, then one more, then the last. There’s a round of betting each time.</li><li>If more than one player is left, the best five-card hand takes the pot. If everyone else folds, you win without showing.</li></ol><p>If you go all in for less than the others bet, you can only win your share. The rest goes in a side pot.</p><div class="row"><button class="main" data-d="no">Close</button><button data-d="hands">Hand rankings</button></div>`);
const rult=()=>show('Ultimate Texas hold’em',`<ol><li>Bet the same amount on Ante and Blind. Trips is an extra bet that pays on your hand alone.</li><li>You get one chance to make a Play bet: 3 or 4 times your ante before the flop, 2 times after it, or 1 time once all five cards are out.</li><li>If you check all the way and don’t like your hand at the end, fold and lose your ante and blind.</li><li>Beat the dealer and Ante and Play pay even money. If the dealer doesn’t have at least a pair, your ante just comes back.</li></ol><p>Blind only pays extra when you win with a straight or better:</p><table><tr><td>Hand</td><td>Blind / Trips</td></tr>${[['Royal flush','500 / 50'],['Straight flush','50 / 40'],['Four of a kind','10 / 30'],['Full house','3 / 8'],['Flush','1.5 / 7'],['Straight','1 / 4'],['Three of a kind','even / 3']].map(r=>`<tr><td>${r[0]}</td><td>${r[1]} to 1</td></tr>`).join('').replace('even / 3 to 1','returned / 3 to 1')}</table><div class="row"><button class="main" data-d="no">Close</button><button data-d="hands">Hand rankings</button></div>`);

/* taps */
const local=f=>{f(G.tab.T);save();calm();paint()};
const DOT={fold:()=>local(T=>P.act(T,0,'fold')),call:()=>local(T=>P.act(T,0,'call')),rz:()=>{ui.rz=true;ui.to=0;paint()},unrz:()=>{ui.rz=false;paint()},raise:()=>{const x=ui.to;ui.rz=false;local(T=>P.act(T,0,'raise',x))},
 check:()=>local(T=>P.uAct(T,0,'check')),ufold:()=>local(T=>P.uAct(T,0,'fold')),play:b=>{const x=+b.dataset.x;local(T=>P.uAct(T,0,'play',x))},deal:()=>local(T=>P.uBet(T,0,ui.ante,ui.tr)),
 next:()=>{calm();start()},help:()=>view().T.kind==='reg'?rreg():rult(),earn:()=>{cash();lobby()},
 leave:()=>{const v=view(),T=v.T,me=T.seats[v.me],live=me.put>0&&!me.fold&&T.phase!=='over';show('Leave the table?',`<p>${live?'You’ll lose what you’ve already bet on this hand. ':''}The ${fmt(me.chips)} chips in front of you go back to your bank.</p><div class="row"><button class="main" data-d="leave">Leave</button><button data-d="no">Stay</button></div>`)},
 add:()=>{const v=view(),T=v.T,me=T.seats[v.me],busyH=T.phase!=='over'&&T.phase!=='idle'&&me.cards.length&&!me.fold&&!(T.phase==='bets'),mx=Math.min(G.chips-G.chips%T.unit,T.unit*200-me.chips-(T.unit*200-me.chips)%T.unit);if(busyH)return show('Not mid-hand','<p>You can add chips once this hand is over.</p><div class="row"><button class="main" data-d="no">OK</button></div>');if(mx<T.unit)return show('No chips to add',`<p>${G.chips<T.unit?'Your bank is empty. A game or a chore will fill it back up a little.':'You’re already at the most this table allows.'}</p><div class="row"><button class="main" data-d="no">OK</button></div>`);const o=[...new Set([T.unit*20,T.unit*40,mx].filter(x=>x<=mx))];show('Add chips',`<p>You have ${fmt(G.chips)} in your bank.</p><div class="row">${o.map(x=>`<button data-add="${x}">${fmt(x)}</button>`).join('')}</div><div class="row"><button data-d="no">Never mind</button></div>`)}};
main.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;if(d.new)return setup(d.new,d.m);if(d.w)return work(d.w);if(d.t)return DOT[d.t](b);if(d.r){$('rg').value=d.r;return rng()}if(d.s){const v=view(),T=v.T,me=T.seats[v.me],n=(ui[d.s]||0)+T.unit*d.by;if(d.s==='ante')ui.ante=Math.max(T.unit,Math.min(n,Math.floor((me.chips-0)/2/T.unit)*T.unit));else ui.tr=Math.max(0,n);ui.tr=Math.max(0,Math.min(ui.tr||0,me.chips-ui.ante*2));ui.tr-=ui.tr%T.unit;return paint()}
 if(d.u){O.unit=+d.u;return pickT()}if(d.n&&V==='setup'){O.n=+d.n;return pickT()}if(d.b&&V==='setup'){O.bb=+d.b;return pickT()}
 const g=d.go;if(g==='resume')table();else if(g==='sit')sitDown();else if(g==='hands')hands();else if(g==='rreg')rreg();else if(g==='rult')rult()});
main.addEventListener('input',e=>{if(e.target.id==='rg')rng()});
$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))return $('dlg').close();const b=e.target.closest('button');if(!b)return;if(b.dataset.add){const x=+b.dataset.add;$('dlg').close();G.chips-=x;local(T=>{T.seats[0].chips+=x});return}
 const d=b.dataset.d;if(d==='hands')return hands();$('dlg').close();if(d==='leave'){cash();lobby()}});
lobby();sync(true);
globalThis._G=()=>({G,V,total});
}
