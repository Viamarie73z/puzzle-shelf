/* Online rooms. The room keeps the cards, so nobody's browser is ever told what the others hold.
   handle(store, message) does one request; store.get and store.put save a room only if nobody else changed it first. */
(function(root){
const P=typeof require!=='undefined'?require('./engine.js'):root.P;
const TURN=30e3,GAP=6e3,SIX=6,ABC='ABCDEFGHJKMNPQRSTUVWXYZ',LV=[50,100,500];
const code=()=>{const a=root.crypto.getRandomValues(new Uint8Array(4));return[...a].map(x=>ABC[x%ABC.length]).join('')},token=()=>[...root.crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');
const clean=n=>String(n||'').replace(/[<>&"]/g,'').trim().slice(0,14)||'Player';
const find=(R,k)=>R.T.seats.findIndex(s=>s&&s.id===k);
const timer=(R,now)=>{const T=R.T;R.due=0;if(!R.on)return;if(T.kind==='reg')R.due=T.phase==='over'?now+GAP+(T.show?2500:0):T.turn>=0?now+(T.seats[T.turn].away?800:TURN):0;else R.due=T.phase==='over'?now+GAP+4e3:T.phase==='bets'?now+TURN:now+TURN};
/* anybody who left mid-hand is folded, then paid out when the hand is over */
const sweep=R=>{const T=R.T;if(T.phase==='over'||T.phase==='idle'||T.phase==='bets')T.seats.forEach((s,i)=>{if(s&&s.gone&&!(T.phase==='bets'&&s.put)){if(!s.settled)R.paid[s.id]=s.chips;T.seats[i]=null;T.v++}})};
const go=(R,now)=>{const T=R.T;sweep(R);if(!R.on)return;if(T.kind==='reg'){if(!P.deal(T)){T.phase='idle';R.on=P.ready(T).length>1;T.board=[];T.turn=-1;T.v++}}else if(P.ready(T).length)P.uOpen(T);else{T.phase='idle';R.on=false;T.v++}timer(R,now)};
const gone=R=>{const T=R.T;for(let k=0;k<20;k++){if(T.kind!=='reg'||T.turn<0||!T.seats[T.turn]?.gone)return;P.act(T,T.turn,'fold')}};
const ult=(R,now)=>{const T=R.T;for(let k=0;k<5;k++){for(let i=0;i<T.seats.length;i++){const s=T.seats[i];if(s?.gone){if(T.phase==='bets')s.acted=true;else if(P.uNeed(s)){const L=P.uLegal(T,i);P.uAct(T,i,L.check?'check':L.free?'play':'fold',0)}}}
 if(T.phase==='bets'){const p=T.seats.filter(s=>s&&!s.away&&!s.gone&&s.chips+s.put>=T.unit*2);if(!T.seats.some(s=>s&&s.ante)||p.some(s=>!s.acted))return;P.uDeal(T);timer(R,now);continue}
 if(!['pre','flop','river'].includes(T.phase)||!P.uDone(T))return;P.uNext(T);timer(R,now)}};
/* move things along when a clock has run out. Two missed turns in a row and you are sat out, so the table never waits long */
const tick=(R,now)=>{const T=R.T;gone(R);let k=0;while(R.on&&R.due&&now>=R.due&&k++<12){const was=T.v;if(T.phase==='over'||T.phase==='idle'){go(R,now);continue}
 if(T.kind==='reg'){const s=T.seats[T.turn];if(++s.miss>1)s.away=true;P.act(T,T.turn,'fold');gone(R);timer(R,now)}
 else if(T.phase==='bets'){for(const s of T.seats)if(s&&!s.acted){s.acted=true;s.say='Sitting out';if(++s.miss>1)s.away=true}if(T.seats.some(s=>s&&s.ante)){P.uDeal(T);timer(R,now)}else{T.phase='idle';R.on=false;T.v++}}
 else{T.seats.forEach((s,i)=>{if(P.uNeed(s)){const L=P.uLegal(T,i);s.miss++;P.uAct(T,i,L.check?'check':L.free?'play':'fold',0)}});P.uNext(T);timer(R,now)}
 if(T.v===was)break}if(T.kind==='ult')ult(R,now);sweep(R)};
/* what one player is allowed to see */
const view=(R,me,now)=>{const T=R.T,over=T.phase==='over';return{code:R.code,v:T.v,on:R.on,host:R.host===me,me:find(R,me),due:R.due?Math.max(0,R.due-now):0,T:{kind:T.kind,unit:T.unit,btn:T.btn,phase:T.phase,board:T.board,n:T.n,log:T.log.slice(-6),cur:T.cur,raise:T.raise,turn:T.turn??-1,wins:T.wins,show:T.show,pot:T.pot,house:over?T.house:T.house?.length?[-1,-1]:[],houseHand:over?T.houseHand:'',open:T.open,
 seats:T.seats.map(s=>{if(!s)return null;const{id,sc,...o}=s;const see=id===me||over&&T.show&&!s.fold;return{...o,sc:0,hand:see?s.hand:'',cards:s.cards.map(c=>see?c:-1)}})}}};
const handle=async(store,m,now=Date.now())=>{
 if(m.op==='create'){const unit=LV.includes(+m.unit)?+m.unit:50,kind=m.kind==='ult'?'ult':'reg',chips=Math.round(+m.chips);if(!(chips>=unit*4&&chips<=unit*200))return{err:'That’s not a buy-in this table takes.'};
  for(let k=0;k<8;k++){const c=code(),T=P.table(kind,unit,SIX),me=token();P.sit(T,{id:me,name:clean(m.name),chips});const R={code:c,T,host:me,on:false,due:0,paid:{},made:now,seen:now};if(await store.put(c,R,null))return{key:me,...view(R,me,now)}}return{err:'Couldn’t open a room. Try again.'}}
 const c=String(m.code||'').toUpperCase().replace(/[^A-Z]/g,'');if(c.length!==4)return{err:'A room code is 4 letters.'};
 for(let tries=0;tries<6;tries++){const g=await store.get(c);if(!g)return{err:'There’s no room with that code.',none:1};const R=g.data,T=R.T;let me=m.key;const v0=T.v,d0=R.due,on0=R.on;let extra={},dirty=false;
  tick(R,now);
  if(m.op==='join'){if(T.seats.every(s=>s))return{err:'That room is full.'};const chips=Math.round(+m.chips);if(m.peek)return{kind:T.kind,unit:T.unit,names:T.seats.filter(Boolean).map(s=>s.name)};if(!(chips>=T.unit*4&&chips<=T.unit*200))return{err:'That’s not a buy-in this table takes.'};
   let n=clean(m.name),k=2;while(T.seats.some(s=>s&&s.name===n))n=clean(m.name).slice(0,11)+' '+k++;me=token();const i=P.sit(T,{id:me,name:n,chips});if(T.kind==='ult'&&T.phase==='bets')T.seats[i].acted=false;extra.key=me;if(!T.seats.some(s=>s&&s.id===R.host))R.host=me}
  const i=find(R,me);if(i<0){if(R.paid[me]!=null)return{left:R.paid[me]};return{err:'You’re not at this table any more.',none:1}}const s=T.seats[i];let ok=true;if(s.settled)return{left:R.paid[me]};
  if(m.op==='start'&&!R.on){if(P.ready(T).length<(T.kind==='ult'?1:2))return{err:'You need at least two players with chips.',...view(R,me,now)};R.on=true;go(R,now)}
  else if(m.op==='act'){if(m.v!=null&&T.kind==='reg'&&T.turn!==i)ok=false;else{ok=T.kind==='reg'?P.act(T,i,m.a,m.x):m.a==='bet'?P.uBet(T,i,m.x,m.y):P.uAct(T,i,m.a,m.x);if(ok){s.miss=0;s.away=false;if(T.kind==='reg'){gone(R);timer(R,now)}else ult(R,now)}}}
  else if(m.op==='back'){s.away=false;s.miss=0;T.v++}
  else if(m.op==='add'){const x=Math.round(+m.chips);if(x>0&&s.chips+x<=T.unit*200&&(T.phase==='over'||T.phase==='idle'||!s.cards.length||s.fold)){if(R.adds?.[m.id])ok=true;else{s.chips+=x;(R.adds=R.adds||{})[m.id]=1;T.v++}}else ok=false}
  else if(m.op==='leave'){s.gone=true;s.away=true;T.v++;if(R.host===me)R.host=T.seats.find(x=>x&&!x.gone)?.id||me;
   if(T.kind==='reg'){const was=T.turn;P.quit(T,i);if(T.turn!==was||T.phase==='over')timer(R,now);
    /* a folded player can't win any more, so they can be paid now while their bets stay in the pot */
    if(T.phase!=='over'&&T.phase!=='idle'&&!P.inn(s)){R.paid[me]=s.chips;s.chips=0;s.settled=true}}else ult(R,now);
   sweep(R);if(R.paid[me]!=null)extra.left=R.paid[me];else extra.leaving=1}
  if(T.v!==v0||R.due!==d0||R.on!==on0||extra.key)dirty=true;if(now-R.seen>6e4){R.seen=now;dirty=true}
  if(!dirty){if(extra.leaving)return extra;if(m.op==='poll'&&m.v===T.v)return{same:1,due:R.due?Math.max(0,R.due-now):0};return{...extra,ok,...view(R,me,now)}}
  R.seen=now;if(await store.put(c,R,g.etag)){if(extra.left!=null||extra.leaving)return extra;return{...extra,ok,...view(R,me,now)}}}
 return{err:'The table is busy. Try that again.',busy:1}};
const X={handle,view,tick};root.Room=X;if(typeof module!=='undefined')module.exports=X;
})(globalThis);
