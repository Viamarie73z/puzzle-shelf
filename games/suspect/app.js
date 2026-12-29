/* The game: menu, board, clues, checking and arrests. Everything is saved in this browser. */
{
const $=i=>document.getElementById(i),KEY='last-suspect-v1',cap=s=>s[0].toUpperCase()+s.slice(1);
let G={v:1,won:{easy:0,medium:0,hard:0,expert:0},stars:0,cur:null},C=null,S=null,aim=false,hot=null,msg='';
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)G={...G,...s}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}};
const open=(level,seed)=>{C=make(level,seed);S=G.cur={level,seed,x:[],hist:[],shown:1,at:0,wrong:[],peek:0,sort:'f',hide:false,done:null};save();play()};
const fresh=level=>open(level,Math.floor(Math.random()*100000));
const total=()=>Object.values(G.won).reduce((a,b)=>a+b,0);

/* menu */
const figure=(x,s,c)=>`<g transform="translate(${x} 230) scale(${s})" fill="${c}"><path d="M-46 0q-2-78 28-84h36q30 6 28 84z"/><path d="M-9-96h18v18H-9z"/><ellipse cy="-112" rx="21" ry="26"/>`;
const HAT=['<path d="M-34-126q34 12 68 0l-10-6q-2-24-24-22q-22-2-24 22z"/>','<circle cx="-19" cy="-128" r="13"/><circle cx="19" cy="-128" r="13"/><circle cy="-138" r="15"/>','<path d="M-25-122q0-26 25-26t25 26z"/><circle cy="-150" r="7"/>','<path d="M-24-112q-6-34 24-34t24 34q8 34 2 46h-10l-2-46h-28l-2 46h-10q-6-12 2-46z"/>','<path d="M-22-130h44v-34h-44z"/><path d="M-34-126h68v-7h-68z"/>'];
const picture=()=>`<path d="M0 0H600V230H0z" fill="#f3fbfa"/>${[30,70,110,150,190].map((y,i)=>`<path d="M0 ${y}H600" stroke="#9cc4bf" stroke-width="${i%2?2:4}"/>`).join('')}${[[70,.95],[185,1.12],[300,1.02],[415,1.2],[530,.9]].map(([x,s],i)=>figure(x,s,i===3?'#c8202f':'#10222b')+HAT[i]+'</g>').join('')}<path d="M371 168h88v40h-88z" fill="#ffe169" stroke="#10222b" stroke-width="4"/><path d="M383 182h64M383 194h40" stroke="#10222b" stroke-width="4"/>`;
const menu=()=>{aim=false;$('play').hidden=true;$('menu').hidden=false;$('pic').innerHTML=picture();const live=G.cur&&!G.cur.done;
 $('cont').innerHTML=live?`<div class="lv"><button id="go" class="main"><b>Keep going</b><span style="color:#fff">${LEVELS[G.cur.level].name} case</span></button></div>`:'';
 $('lv').innerHTML=Object.entries(LEVELS).map(([k,l])=>`<button data-l="${k}"><b>${l.name}</b><span>${l.n} suspects${G.won[k]?`<br>${G.won[k]} solved`:''}</span></button>`).join('')};
$('menu').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='go'){S=G.cur;C=make(S.level,S.seed);return play()}
 if(b.dataset.l){if(G.cur&&!G.cur.done&&(G.cur.shown>1||G.cur.x.length)&&!b.dataset.sure){b.dataset.sure=1;b.lastChild.textContent='Tap again to drop your open case';return}return fresh(b.dataset.l)}
 if(b.id==='cg')code()});
const code=()=>{const c=readCode($('ci').value);if(!c){$('ce').textContent='A case code looks like D-04821.';return}$('ce').textContent='';$('ci').value='';open(c.level,c.seed)};
$('ci').addEventListener('keydown',e=>{if(e.key==='Enter')code()});

/* case */
const play=()=>{aim=false;hot=null;msg=S.shown===1&&!S.x.length?'Tap a name to cross it out. Tap again to bring it back.':'';$('menu').hidden=true;$('play').hidden=false;draw();$('board').scrollTop=0;if(S.done)end()};
const standing=()=>C.names.map((_,i)=>i).filter(i=>!S.x.includes(i));
const wording=q=>`${cap(q.c)}${q.li?':':'.'}`;
const clueHtml=(q)=>`<p>${wording(q)}</p>${q.li?`<ul>${q.li.map(x=>`<li>${cap(x.c)}.</li>`).join('')}</ul>`:''}${q.v||q.li?.some(x=>x.v)?'<small>Vowels are A, E, I, O and U. Y is a consonant.</small>':''}`;
const cats=q=>[...new Set([...(q.cats||[]),...(q.li||[]).flatMap(x=>x.cats||[])])];
function draw(){const q=C.clues[S.at],left=standing(),last=S.shown===C.clues.length;
 $('ti').innerHTML=`${LEVELS[S.level].name}<small>Case ${C.code}</small>`;$('num').innerHTML=`${left.length}<small>standing</small>`;
 $('clue').innerHTML=`<div class="t"><span>Clue ${S.at+1} of ${C.clues.length}</span><button id="pv" aria-label="Earlier clue" ${S.at?'':'disabled'}>◂</button><button id="nx" aria-label="Later clue" ${S.at<S.shown-1?'':'disabled'}>▸</button></div>${S.at===0?`<small style="margin:0">Somebody ${C.crime}.</small>`:''}${clueHtml(q)}${cats(q).length?'<button class="link" id="wc">Which names count?</button>':''}${S.at===S.shown-1&&!last&&!S.done?'<button class="go" id="more">Next clue</button>':''}`;
 const ord=C.names.map((_,i)=>i);if(S.sort==='l')ord.sort((a,b)=>C.names[a].l<C.names[b].l?-1:C.names[a].l>C.names[b].l?1:a-b);
 const b=$('board'),y=b.scrollTop;b.className=(S.hide?'hide ':'')+(aim?'aim':'');
 b.innerHTML=ord.map(i=>{const s=C.names[i],x=S.x.includes(i);return`<button class="n ${x?'x':''} ${hot?hot.miss.includes(i)?'miss':hot.over.includes(i)?'over':'':''}" data-i="${i}" aria-pressed="${x}" aria-label="${full(s)}${x?', crossed out':''}">${s.f}<b>${s.l}</b></button>`}).join('');b.scrollTop=y;
 $('say').textContent=msg;$('undo').disabled=!S.hist.length||!!S.done;$('check').disabled=!!S.done;
 $('arrest').disabled=!left.length&&!S.done;$('arrest').textContent=S.done?'Result':aim?'Cancel':left.length===1?`Arrest ${C.names[left[0]].f}`:'Arrest'}
/* which names should be out, going only by the clues seen so far */
const errors=()=>{const ok=C.names.map(s=>C.clues.slice(0,S.shown).every(q=>q.p(s)));return{miss:standing().filter(i=>!ok[i]),over:S.x.filter(i=>ok[i]&&!S.wrong.includes(i))}};
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const say=t=>{msg=t;draw()};
const show=(t,b)=>{$('dt').textContent=t;$('db').innerHTML=b;if(!$('dlg').open)$('dlg').showModal()};
const stars=()=>Math.max(1,3-S.wrong.length-(S.peek?1:0));
const end=()=>{const w=C.names[C.who],ok=S.done==='won';
 show(ok?'Case closed':'They got away',`<div class="stamp">${full(w)}</div>${ok?`<div class="stars" aria-label="${stars()} of 3 stars">${'★'.repeat(stars())}${'☆'.repeat(3-stars())}</div><p>${full(w)} ${C.crime}. You needed ${S.shown} of the ${C.clues.length} clues${S.wrong.length?` and ${plural(S.wrong.length,'wrong arrest')}`:''}.</p>`:`<p>Three wrong arrests, and ${full(w)} slipped out of town. ${full(w)} ${C.crime}.</p>`}<details><summary>All the clues</summary><ol>${C.clues.map(q=>`<li>${wording(q)}${q.li?' '+q.li.map(x=>cap(x.c)+'.').join(' '):''}</li>`).join('')}</ol></details><p>Dare a friend to solve it: case code <b>${C.code}</b></p><div class="row"><button class="main" data-d="again">Next case</button><button data-d="copy">Copy code</button><button data-d="menu">All levels</button></div>`)};
const accuse=i=>{aim=false;const s=C.names[i];show(`Arrest ${full(s)}?`,`<p>${S.wrong.length===2?'This is your last arrest. If you are wrong, the criminal gets away.':`You have ${3-S.wrong.length} arrests left. A wrong one costs a star.`}</p><div class="row"><button class="main" data-a="${i}">Arrest</button><button data-d="no">Not yet</button></div>`);draw()};
$('board').addEventListener('click',e=>{const b=e.target.closest('.n');if(!b||S.done)return;const i=+b.dataset.i;hot=null;if(aim){if(!S.x.includes(i))accuse(i);return}
 if(S.wrong.includes(i))return say(`${full(C.names[i])} has an alibi.`);S.x=S.x.includes(i)?S.x.filter(k=>k!==i):[...S.x,i];S.hist.push(i);if(S.hist.length>300)S.hist.shift();msg='';save();draw();document.querySelector(`.n[data-i="${i}"]`)?.focus({preventScroll:true})});
$('clue').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='pv')S.at--;else if(b.id==='nx')S.at++;else if(b.id==='more'){S.shown++;S.at=S.shown-1;hot=null;msg=''}
 else if(b.id==='wc'){return show('Which names count?',cats(C.clues[S.at]).map(k=>`<p><b>${cap(CATS[k].t)}:</b> ${CATS[k].w.join(', ')}</p>`).join('')+'<p>These are all the last names in the game that count. Not all of them are in this case.</p><div class="row"><button data-d="no">Close</button></div>')}
 save();draw();$('clue').scrollTop=0});
$('undo').onclick=()=>{const i=S.hist.pop();if(i==null)return;S.x=S.x.includes(i)?S.x.filter(k=>k!==i):[...S.x,i];hot=null;msg=`${full(C.names[i])} is ${S.x.includes(i)?'crossed out again':'back'}.`;save();draw()};
$('view').onclick=()=>show('View',`<div class="row" style="flex-direction:column"><button data-d="sort">Sort by ${S.sort==='f'?'last':'first'} name</button><button data-d="hide">${S.hide?'Show':'Hide'} crossed-out names</button><button data-d="how">How to play</button><button data-d="no">Close</button></div>`);
$('check').onclick=()=>{const r=errors(),n=r.miss.length+r.over.length;hot=null;if(!n)return say(S.shown===C.clues.length?'All correct. One name should be left!':'All correct so far.');
 show('Something is off',`<p>${[r.miss.length?`${plural(r.miss.length,'name')} still standing should be out`:'',r.over.length?`${plural(r.over.length,'name')} crossed out should be back in`:''].filter(Boolean).join(', and ')}, going by the clues you have seen.</p><p>You can look again, or have them marked on the board. ${S.peek?'You have already used the star this costs.':'Marking them costs a star, once per case.'}</p><div class="row"><button class="main" data-d="no">I’ll look again</button><button data-d="mark">Mark them</button></div>`)};
$('arrest').onclick=()=>{if(S.done)return end();if(aim){aim=false;return say('')}const l=standing();if(l.length===1)return accuse(l[0]);aim=true;hot=null;say('Tap the name you want to arrest.')};
$('back').onclick=()=>{save();menu()};
$('dlg').addEventListener('click',e=>{const b=e.target.closest('button');if(e.target===$('dlg'))return $('dlg').close();if(!b)return;const d=b.dataset.d;
 if(b.dataset.a!=null){const i=+b.dataset.a;$('dlg').close();if(i===C.who){S.done='won';G.won[S.level]++;G.stars+=stars();save();draw();return end()}S.wrong.push(i);if(!S.x.includes(i))S.x.push(i);S.hist=S.hist.filter(k=>k!==i);if(S.wrong.length>2){S.done='lost';save();draw();return end()}save();return say(`Wrong! ${full(C.names[i])} has an alibi.`)}
 if(d==='copy'){const ok=()=>b.textContent='Copied';navigator.clipboard?.writeText(C.code).then(ok,()=>b.textContent=C.code);return}
 if(d==='how')return show('How to play','<ol><li>Read the clue at the top.</li><li>Tap every name it rules out. Tap again to undo.</li><li>Tap Next clue when you are ready.</li><li>When one name is left, arrest them. You can also guess early.</li></ol><p>Every clue is true, and only one name fits them all. Some hard clues hold a lie inside, and they always say so.</p><div class="row"><button data-d="no">Got it</button></div>');
 $('dlg').close();if(d==='again')fresh(S.level);else if(d==='menu')menu();else if(d==='sort'){S.sort=S.sort==='f'?'l':'f';save();draw();$('board').scrollTop=0}else if(d==='hide'){S.hide=!S.hide;save();draw()}else if(d==='mark'){S.peek=1;hot=errors();save();say('Red names should be out. Blue names should be back in.');document.querySelector('.miss,.over')?.scrollIntoView({block:'center'})}});
menu();
}
