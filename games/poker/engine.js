/* The rules of both games. The same file runs in the browser (dealer and bots) and online (rooms), so everyone plays by one set of rules.
   Cards are 0 to 51: rank is c>>2 (0 is a two, 12 an ace), suit is c&3 (clubs, diamonds, hearts, spades). */
(function(root){
const rint=n=>{const a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n;do{root.crypto.getRandomValues(a)}while(a[0]>=lim);return a[0]%n};
const deck=()=>{const d=[...Array(52).keys()];for(let i=51;i>0;i--){const j=rint(i+1);[d[i],d[j]]=[d[j],d[i]]}return d};
const HAND=['High card','Pair','Two pair','Three of a kind','Straight','Flush','Full house','Four of a kind','Straight flush','Royal flush'];
const straight=m=>{for(let h=12;h>=4;h--)if((m>>(h-4)&31)===31)return h;return(m&4111)===4111?3:-1};
/* best five from up to seven cards, as one number: bigger is better. The kind of hand is the top digit. */
const score=cs=>{const n=Array(13).fill(0),s=[0,0,0,0],sc=[0,0,0,0];let m=0;for(const c of cs){const r=c>>2;n[r]++;s[c&3]|=1<<r;sc[c&3]++;m|=1<<r}
 const out=(k,a)=>{let v=k;for(let i=0;i<5;i++)v=v*13+(a[i]??0);return v},f=sc.findIndex(x=>x>4);
 if(f>=0){const h=straight(s[f]);if(h>=0)return out(h===12?9:8,[h])}
 const by=k=>{const a=[];for(let r=12;r>=0;r--)if(n[r]===k)a.push(r);return a},q=by(4),t=by(3),p=by(2),top=(ex,c)=>{const a=[];for(let r=12;r>=0&&a.length<c;r--)if(n[r]&&!ex.includes(r))a.push(r);return a};
 if(q.length)return out(7,[q[0],...top([q[0]],1)]);
 if(t.length>1)return out(6,[t[0],t[1]]);if(t.length&&p.length)return out(6,[t[0],p[0]]);
 if(f>=0){const a=[];for(let r=12;r>=0&&a.length<5;r--)if(s[f]>>r&1)a.push(r);return out(5,a)}
 const h=straight(m);if(h>=0)return out(4,[h]);if(t.length)return out(3,[t[0],...top([t[0]],2)]);
 if(p.length>1)return out(2,[p[0],p[1],...top([p[0],p[1]],1)]);if(p.length)return out(1,[p[0],...top([p[0]],3)]);return out(0,top([],5))};
const kind=v=>Math.floor(v/371293);

/* a table: kind 'reg' is ordinary Texas hold'em, 'ult' is Ultimate, where everybody plays the dealer. unit is the lowest bet */
const table=(kd,unit,size)=>({kind:kd,unit,seats:Array(size).fill(null),btn:-1,phase:'idle',board:[],deck:[],n:0,log:[],v:0});
const sit=(T,o)=>{const i=T.seats.findIndex(s=>!s);if(i<0)return-1;T.seats[i]={id:o.id,name:o.name,bot:o.bot||0,chips:o.chips,cards:[],bet:0,put:0,fold:true,allin:false,acted:false,away:false,miss:0,say:'',won:0};T.v++;return i};
const say=(T,t)=>{T.log.push(t);if(T.log.length>30)T.log.shift()};
const ready=T=>T.seats.filter(s=>s&&!s.away&&!s.gone&&s.chips>=(T.kind==='ult'?T.unit*2:1));

/* ---- ordinary hold'em ---- */
const inn=s=>s&&s.cards.length&&!s.fold,nextFrom=(T,i,f)=>{const n=T.seats.length;for(let k=1;k<=n;k++){const j=(i+k)%n;if(f(T.seats[j],j))return j}return-1};
const pay=(s,x)=>{x=Math.min(x,s.chips);s.chips-=x;s.bet+=x;s.put+=x;if(!s.chips)s.allin=true;return x};
const deal=T=>{const p=ready(T);if(p.length<2)return false;T.n++;T.v++;T.deck=deck();T.board=[];T.phase='pre';T.wins=null;T.show=false;T.log=[];
 for(const s of T.seats)if(s){const on=p.includes(s);Object.assign(s,{cards:on?[T.deck.pop(),T.deck.pop()]:[],bet:0,put:0,fold:!on,allin:false,acted:false,say:'',won:0,hand:''})}
 T.btn=nextFrom(T,T.btn,inn);const sb=p.length===2?T.btn:nextFrom(T,T.btn,inn),bb=nextFrom(T,sb,inn);T.sb=sb;T.bb=bb;pay(T.seats[sb],T.unit/2);pay(T.seats[bb],T.unit);T.seats[sb].say='Small blind';T.seats[bb].say='Big blind';
 T.cur=T.unit;T.raise=T.unit;T.turn=bb;step(T);return true};
const pot=T=>T.seats.reduce((a,s)=>a+(s?s.put:0),0);
const canAct=s=>inn(s)&&!s.allin;
const step=T=>{const live=T.seats.filter(inn);if(live.length===1)return finish(T);
 const need=s=>canAct(s)&&(!s.acted||s.bet<T.cur),j=nextFrom(T,T.turn,need),act=live.filter(s=>!s.allin);
 if(j>=0&&!(act.length===1&&act[0].bet>=T.cur&&(act[0].bet>=Math.max(...live.filter(s=>s!==act[0]).map(s=>s.bet))))){T.turn=j;return}
 for(const s of T.seats)if(s){s.bet=0;s.acted=false;if(inn(s)&&!s.allin)s.say=''}T.cur=0;T.raise=T.unit;
 const add=T.board.length===0?3:T.board.length<5?1:0;if(!add)return finish(T);T.deck.pop();for(let k=0;k<add;k++)T.board.push(T.deck.pop());T.phase={3:'flop',4:'turn',5:'river'}[T.board.length];
 T.turn=T.btn;if(T.seats.filter(canAct).length<2){T.show=true;return step2(T)}T.turn=nextFrom(T,T.btn,canAct)};
const step2=T=>{while(T.board.length<5){T.deck.pop();T.board.push(T.deck.pop())}finish(T)};
/* share out the pot, one layer for every different all-in amount */
const finish=T=>{const S=T.seats,live=S.filter(inn);T.phase='over';T.turn=-1;const wins=[];
 if(live.length===1){const s=live[0],t=pot(T);s.chips+=t;s.won=t;wins.push({i:S.indexOf(s),amt:t,hand:''});say(T,`${s.name} wins ${t}`)}
 else{T.show=true;for(const s of live){s.sc=score([...s.cards,...T.board]);s.hand=HAND[kind(s.sc)]}
  const lv=[...new Set(live.map(s=>s.put))].sort((a,b)=>a-b);let prev=0;for(const l of lv){let amt=0;for(const s of S)if(s)amt+=Math.max(0,Math.min(s.put,l)-prev);if(l===lv.at(-1))for(const s of S)if(s)amt+=Math.max(0,s.put-l);
   const el=live.filter(s=>s.put>=l),best=Math.max(...el.map(s=>s.sc)),w=el.filter(s=>s.sc===best);const sh=Math.floor(amt/w.length);let odd=amt-sh*w.length;
   let j=T.btn;for(let k=0;k<w.length;k++){j=nextFrom(T,j,x=>w.includes(x));const g=sh+(odd>0?1:0);if(odd>0)odd--;S[j].chips+=g;S[j].won+=g}prev=l}
  for(const s of live)if(s.won){wins.push({i:S.indexOf(s),amt:s.won,hand:s.hand});say(T,`${s.name} wins ${s.won} with ${s.hand.toLowerCase()}`)}}
 T.wins=wins;T.pot=pot(T);for(const s of S)if(s)s.net=s.won-s.put;T.v++};
const legal=(T,i)=>{if(T.kind!=='reg'||T.turn!==i||!['pre','flop','turn','river'].includes(T.phase))return null;const s=T.seats[i],call=Math.min(T.cur-s.bet,s.chips),max=s.bet+s.chips,min=Math.min(max,T.cur+T.raise),others=T.seats.some(x=>x!==s&&canAct(x));
 return{call,min,max,raise:max>T.cur&&others&&!(s.acted&&!s.open),pot:pot(T)}};
const act=(T,i,a,to)=>{const L=legal(T,i);if(!L)return false;const s=T.seats[i];
 if(a==='fold'){if(!L.call)a='call';else{s.fold=true;s.say='Fold'}}
 if(a==='call'){pay(s,L.call);s.say=s.allin?'All in':L.call?'Call '+L.call:'Check'}
 else if(a==='raise'){if(!L.raise)return false;to=Math.round(+to);if(!(to>=L.min&&to<=L.max))return false;const up=to-T.cur,was=T.cur;pay(s,to-s.bet);const full=up>=T.raise;if(full)T.raise=up;T.cur=to;for(const x of T.seats)if(x&&x!==s&&canAct(x)){if(full){x.acted=false;x.open=true}else if(x.acted)x.open=false}s.say=s.allin?'All in':(was?'Raise to ':'Bet ')+to}
 else if(a!=='fold')return false;
 s.acted=true;s.open=true;T.v++;step(T);return true};

/* leaving the table: a real fold, even when a check was free. Somebody already all in stays in the hand */
const quit=(T,i)=>{const s=T.seats[i];if(T.phase==='over'||T.phase==='idle'||!inn(s)||s.allin)return;s.fold=true;s.say='Left';T.v++;if(T.turn===i)step(T);else if(T.seats.filter(inn).length===1)finish(T)};

/* ---- Ultimate: ante and blind are equal, then one chance to play: 3 or 4 times before the flop, 2 times on it, once at the end ---- */
const BLIND={9:500,8:50,7:10,6:3,5:1.5,4:1},TRIPS={9:50,8:40,7:30,6:8,5:7,4:4,3:3};
const uOpen=T=>{T.phase='bets';T.board=[];T.house=[];T.wins=null;T.v++;for(const s of T.seats)if(s)Object.assign(s,{cards:[],ante:0,trips:0,play:0,fold:true,acted:false,won:0,put:0,say:'',hand:'',net:0})};
const uBet=(T,i,ante,trips)=>{const s=T.seats[i];ante=Math.round(+ante);trips=Math.round(+trips||0);if(T.phase!=='bets'||!s||s.acted)return false;if(ante===0){s.acted=true;s.say='Sitting out';T.v++;return true}
 if(!(ante>=T.unit)||ante%T.unit||trips<0||trips%T.unit||ante*2+trips>s.chips)return false;s.ante=ante;s.trips=trips;s.put=ante*2+trips;s.chips-=s.put;s.fold=false;s.acted=true;s.say='';T.v++;return true};
const uDeal=T=>{const p=T.seats.filter(s=>s&&s.ante);if(!p.length)return false;T.n++;T.deck=deck();for(const s of p){s.cards=[T.deck.pop(),T.deck.pop()];s.acted=false}T.house=[T.deck.pop(),T.deck.pop()];T.phase='pre';T.v++;return true};
const uNeed=s=>s&&s.cards.length&&!s.fold&&!s.play&&!s.acted;
const uLegal=(T,i)=>{const s=T.seats[i];if(T.kind!=='ult'||!uNeed(s))return null;const m={pre:[4,3],flop:[2],river:[1]}[T.phase];if(!m)return null;
 /* with too few chips for the full bet, you may still go in with everything you have */
 const o=m.map(k=>k*s.ante).filter(x=>x<=s.chips);if(!o.length&&s.chips>0&&(T.phase==='river'||s.chips>=s.ante))o.push(s.chips);return{plays:o,check:T.phase!=='river',fold:T.phase==='river',free:T.phase==='river'&&!s.chips}};
const uAct=(T,i,a,x)=>{const L=uLegal(T,i);if(!L)return false;const s=T.seats[i];if(a==='play'){x=Math.round(+x);if(L.free)x=0;else if(!L.plays.includes(x))return false;s.play=x||.5;s.chips-=x;s.put+=x;s.say=x?'Plays '+x:'All in'}else if(a==='check'&&L.check)s.say='Check';else if(a==='fold'&&L.fold){s.fold=true;s.say='Fold'}else return false;s.acted=true;T.v++;return true};
const uDone=T=>!T.seats.some(uNeed);
const uNext=T=>{for(const s of T.seats)if(s)s.acted=false;T.v++;if(T.phase==='pre'){T.deck.pop();T.board=[T.deck.pop(),T.deck.pop(),T.deck.pop()];T.phase='flop'}else if(T.phase==='flop'){T.deck.pop();T.board.push(T.deck.pop(),T.deck.pop());T.phase='river'}else return uEnd(T);
 if(!T.seats.some(s=>s&&s.cards.length&&!s.fold&&!s.play)){if(T.phase==='flop'){T.board.push(T.deck.pop(),T.deck.pop());T.phase='river'}uEnd(T)}};
const uEnd=T=>{while(T.board.length<5)T.board.push(T.deck.pop());const d=score([...T.house,...T.board]),q=kind(d)>0;T.phase='over';T.show=true;T.houseHand=HAND[kind(d)];T.open=q;T.wins=[];T.v++;
 for(const s of T.seats)if(s&&s.cards.length){const v=score([...s.cards,...T.board]),k=kind(v),play=s.play>=1?s.play:0;s.hand=HAND[k];let back=0;const parts=[];const line=(n,b,r)=>{if(b){back+=b+r;parts.push([n,r])}};
  if(s.trips)line('Trips',s.trips,TRIPS[k]?s.trips*TRIPS[k]:-s.trips);
  if(s.fold){parts.push(['Ante',-s.ante],['Blind',-s.ante])}
  else if(v>d){line('Ante',s.ante,q?s.ante:0);line('Blind',s.ante,s.ante*(BLIND[k]||0));line('Play',play,play)}
  else if(v===d){line('Ante',s.ante,0);line('Blind',s.ante,0);line('Play',play,0)}
  else{line('Ante',s.ante,q?-s.ante:0);line('Blind',s.ante,-s.ante);line('Play',play,-play)}
  back=Math.floor(back);s.parts=parts;s.won=back;s.chips+=back;s.net=back-s.put;s.res=s.fold?'fold':v>d?'win':v===d?'push':'lose'}};

/* ---- bots ---- */
/* the chance of holding the best hand, by dealing out the rest many times */
const odds=(cards,board,opp,n)=>{const used=new Set([...cards,...board]),d=[];for(let c=0;c<52;c++)if(!used.has(c))d.push(c);let w=0;const need=5-board.length+opp*2;for(let k=0;k<n;k++){for(let i=0;i<need;i++){const j=i+Math.floor(Math.random()*(d.length-i));const t=d[i];d[i]=d[j];d[j]=t}const b=[...board,...d.slice(0,5-board.length)],me=score([...cards,...b]);let best=true,tie=1;for(let o=0;o<opp;o++){const a=5-board.length+o*2,v=score([d[a],d[a+1],...b]);if(v>me){best=false;break}if(v===me)tie++}if(best)w+=1/tie}return w/n};
/* tight: how good a hand it wants. bold: how often it raises or bluffs */
const STYLE=[{tight:.02,bold:.35},{tight:-.05,bold:.12},{tight:.06,bold:.22},{tight:-.08,bold:.45},{tight:0,bold:.28}];
const bot=(T,i)=>{const L=legal(T,i);if(!L)return null;const s=T.seats[i],st=STYLE[s.bot%STYLE.length]||STYLE[0],opp=T.seats.filter(x=>x!==s&&inn(x)).length,e=odds(s.cards,T.board,Math.min(opp,5),160),fair=1/(opp+1),price=L.call/(L.pot+L.call||1),r=Math.random();
 const size=f=>{let to=T.cur+Math.max(T.raise,Math.round(L.pot*f/T.unit)*T.unit);to=Math.min(L.max,Math.max(L.min,to));return L.max-to<T.unit*2?L.max:to};
 const strong=e>fair*1.55+.05,big=e>.78||e>fair*2.1&&e>.6,tired=T.cur>T.unit*12&&e<.7;
 if(L.raise&&!tired&&(big&&r<.8||strong&&r<.3+st.bold||!L.call&&r<st.bold*.35))return{a:'raise',to:size(big?.75:strong?.6:.5)};
 if(!L.call)return{a:'call'};
 /* a bet means the other side has something, so a call needs more than the bare price */
 const pre=T.phase==='pre',hot=Math.min(.16,L.call/(T.unit*40))+(L.call>L.pot*.45?.05:0),need=pre?Math.max(price*.9,fair*1.08)+st.tight+hot:Math.max(price*1.2+.06,fair*.95)+st.tight+hot;if(e>need||pre&&L.call<=T.unit&&e>fair*.92&&r<.55)return{a:'call'};return{a:'fold'}};
const uBot=(T,i)=>{const s=T.seats[i],L=uLegal(T,i);if(!L)return null;const c=s.cards,b=T.board;if(T.phase==='pre'){const[h,l]=[Math.max(c[0]>>2,c[1]>>2),Math.min(c[0]>>2,c[1]>>2)],su=(c[0]&3)===(c[1]&3),go=h===l?h>0:h===12||h===11&&(su||l>=3)||h===10&&(su?l>=4:l>=6)||h===9&&(su?l>=6:l>=8);return go&&L.plays.length?{a:'play',x:L.plays[0]}:{a:'check'}}
 const e=odds(c,b,1,150);if(T.phase==='flop')return e>.62&&L.plays.length?{a:'play',x:L.plays[0]}:{a:'check'};return L.free||e>.24&&L.plays.length?{a:'play',x:L.plays[0]||0}:{a:'fold'}};

const P={quit,deck,score,kind,HAND,table,sit,ready,deal,legal,act,pot,finish,inn,uOpen,uBet,uDeal,uNeed,uLegal,uAct,uDone,uNext,bot,uBot,odds,BLIND,TRIPS};
root.P=P;if(typeof module!=='undefined')module.exports=P;
})(globalThis);
