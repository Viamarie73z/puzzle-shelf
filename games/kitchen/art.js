/* Every picture in the kitchen, drawn on a 48 by 48 grid. */
const _=(f,d,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,o_=(x,y,r,f,s='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s}/>`,e_=(x,y,a,b,f,s='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${s}/>`,l_=(d,s='')=>`<path d="${d}" fill="none" ${s}/>`,N='stroke="none"';
const svg=(h,c='')=>`<svg viewBox="0 0 48 48" class="${c}" aria-hidden="true" stroke="#2a1a1f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${h}</svg>`;
const bottle=(c,t)=>_(t,'M21 4h6v7h-6z')+_(c,'M18 11h12l4 8v21q0 3-3 3H17q-3 0-3-3V19z')+_('#fff8','M18 24h12v10H18z',N),cup=(c,lid='#fff')=>_('#fff','M12 13h24l-3 30H15z')+_(c,'M13 20h22l-1.4 14H14.4z',N)+_(lid,'M10 9h28v5H10z')+l_('M25 9l3-6h6');
const IC={
rice:_('#fff','M7 27Q8 9 24 9t17 18z')+_('#4a7fb5','M5 27h38q-2 15-19 15T5 27z')+l_('M16 18h2M24 15h2M30 20h2M21 22h2'),
crab:'<g transform="rotate(-35 24 24)">'+_('#fff3ea','M6 17h36v14H6z')+_('#f0503c','M6 17h36v6H6z',N)+l_('M6 17h36v14H6zM14 23v8M23 23v8M32 23v8')+'</g>',
cuke:o_(24,24,17,'#3c9a4a')+o_(24,24,12.5,'#d5f0b4',N)+[[24,16],[31,20],[31,28],[24,32],[17,28],[17,20]].map(([x,y])=>e_(x,y,1.6,2.6,'#8fc46a',N)).join(''),
avo:_('#3f7a35','M24 5q9 6 12 18 2 20-12 20T12 23Q15 11 24 5z')+_('#dfeea0','M24 11q6 5 8 13 1 14-8 14t-8-14q2-8 8-13z',N)+o_(24,29,6.5,'#8a5226'),
salmon:_('#ff8a5c','M6 30Q8 13 26 12q14 0 16 9 0 12-14 14T6 30z')+l_('M14 19q4 6 2 14M23 14q5 8 3 19M32 14q5 7 3 17','stroke="#ffd9c4" stroke-width="3"'),
tuna:_('#c42847','M7 17l30-5 4 16-29 9z')+_('#e8607a','M7 17l30-5 1 4-30 6z',N)+l_('M7 17l30-5 4 16-29 9z'),
shrimp:_('#ff9f80','M38 14Q22 4 12 17T18 39q9 5 14-1-10 1-12-7t7-11q6-1 10 2z')+l_('M14 16l7 6M11 26l8 1M15 36l6-5')+_('#f0503c','M32 38l9 3-3-8z')+o_(33,14,1.4,'#2a1a1f',N),
cream:_('#fffdf5','M7 19l12-7 22 4v14l-13 7-21-5z')+l_('M7 19l21 4 13-7M28 23v14'),
mayo:bottle('#ff8f3f','#d3402b'),mango:_('#ffb52e','M10 33Q4 18 18 10t22 9q3 14-10 20t-20-6z')+_('#ff7a3d','M30 11q9 3 10 10 0 6-4 10 1-12-6-20z',N)+l_('M22 9q1-5 6-5'),
bun:_('#e8a04e','M6 25Q6 9 24 9t18 16z')+_('#f3c07d','M6 30h36q0 9-7 9H13q-7 0-7-9z')+l_('M16 16h1M24 14h1M32 17h1M21 20h1M29 21h1','stroke="#fff4dc" stroke-width="3"'),
patty:_('#7a4426','M6 20q18-9 36 0v8q-18 9-36 0z')+_('#96592f','M6 20q18-9 36 0-18 9-36 0z')+l_('M14 19l8 3M25 17l8 3','stroke="#4c2712"'),
dog:'<g transform="rotate(-28 24 24)">'+_('#cf5436','M12 16h24q8 0 8 8t-8 8H12q-8 0-8-8t8-8z')+l_('M13 20l5 8M23 20l5 8M33 20l3 6','stroke="#8a2c17"')+'</g>',
cheese:_('#ffc93c','M5 30L35 11q8 6 8 14v13H5z')+_('#ffdf80','M5 30L35 11q8 6 8 14z')+o_(16,34,2.6,'#e09a12',N)+o_(29,31,3.2,'#e09a12',N),
lettuce:_('#7ccb4f','M24 6q6-2 8 3 7 0 7 7 5 5 1 10 1 7-6 8-3 7-10 6-7 1-10-6-7-1-6-8-4-5 1-10 0-7 7-7 2-5 8-3z')+l_('M24 12v24M24 20l-7-4M24 20l7-4M24 29l-7-4M24 29l7-4','stroke="#4c9a2b"'),
tomato:o_(24,25,17,'#e93c36')+o_(24,25,12.5,'#ff7a66',N)+[[24,18],[30,28],[18,28]].map(([x,y])=>e_(x,y,3.4,4.4,'#ffd38a',N)).join(''),
onion:o_(24,24,17,'#f3e3f5')+o_(24,24,11.5,'none','stroke="#a866b8" stroke-width="3"')+o_(24,24,5.5,'none','stroke="#a866b8" stroke-width="3"'),
pickle:o_(17,20,12,'#7fa52e')+o_(17,20,8,'#c4d970',N)+o_(31,30,12,'#7fa52e')+o_(31,30,8,'#c4d970',N)+l_('M28 28h.1M33 32h.1M33 27h.1M15 18h.1M19 22h.1','stroke-width="3" stroke="#7fa52e"'),
ketchup:bottle('#dd2f2f','#fff'),mustard:bottle('#ffc21f','#fff'),
flour:_('#f3e8d2','M12 11h24l4 28q-16 6-32 0z')+_('#d9c4a0','M12 11q12 5 24 0l-2-6H14z')+l_('M24 20v14M24 24l-5-3M24 24l5-3M24 30l-5-3M24 30l5-3','stroke="#b98d3e"'),
egg:_('#fff6e8','M17 10q10 8 10 18t-10 10T7 28t10-18z')+_('#f4d3b0','M32 13q9 7 9 16t-9 9-9-9 9-16z'),
butter:_('#ffe066','M5 24l24-9 14 6v11l-24 9-14-6z')+_('#fff0a6','M5 24l24-9 14 6-24 9z')+l_('M19 30v11'),
sugar:_('#fff','M9 20h30v20H9z')+_('#cfe6ff','M9 20l6-9h30l-6 9z')+l_('M39 20l6-9v20l-6 9')+l_('M16 27h.1M25 32h.1M32 26h.1M20 35h.1','stroke-width="3" stroke="#a9c4de"'),
choc:_('#6b3a20','M9 7h30v34H9z')+l_('M9 18h30M9 30h30M19 7v34M29 7v34','stroke="#3e1f0e"'),
berry:_('#ef3349','M24 43Q6 31 9 18q15-6 30 0 3 13-15 25z')+_('#4fae3d','M10 18l7-8 7 4 7-4 7 8-7 1-7 4-7-4z')+l_('M18 26h.1M25 29h.1M31 25h.1M23 36h.1','stroke="#ffe39a" stroke-width="3"'),
whip:_('#fff','M7 36q-1-9 8-9-2-9 8-9 0-8 5-12 3 7 2 12 8 1 6 9 7 2 6 9-17 6-35 0z')+l_('M15 27q8 4 20 0M22 18q4 3 9 0','stroke="#c9d6e6"'),
icing:_('#ff8fc0','M10 8h28L27 33h-6z')+_('#d7dde6','M21 33h6l-2 9h-2z')+l_('M17 10l6 20M30 10l-5 20','stroke="#d65a94"'),
sprinkle:_('#fff','M9 21h30l-3 21H12z')+[['#ff4f79',10,8,15,12],['#ffc21f',20,5,24,10],['#38b6d8',31,6,29,12],['#7ed321',37,12,40,17],['#9a5be0',16,15,21,16],['#ff7a1a',27,16,33,17]].map(([c,a,b,d,e])=>l_(`M${a} ${b}L${d} ${e}`,`stroke="${c}" stroke-width="4"`)).join('')+l_('M17 30h14'),
blue:o_(16,19,10,'#4a62c9')+o_(32,20,10,'#5a74dd')+o_(24,33,10,'#3f55b5')+l_('M13 16l3 2 3-2M29 17l3 2 3-2M21 30l3 2 3-2','stroke="#22317a"'),
steak:_('#c94a3d','M7 24Q7 9 22 9q17-1 20 12 1 11-11 12-3 7-12 6Q7 37 7 24z')+_('#f7d9c4','M12 24q0-10 10-10 13-1 15 7-10-4-13 3t-6 9q-6-2-6-9z',N)+o_(17,29,3,'#fff'),
ribs:_('#a8442a','M7 14q17-7 34 0v18q-17 7-34 0z')+l_('M14 13v20M22 11v24M30 12v23M37 14v18','stroke="#6e2513" stroke-width="3"')+[14,22,30].map(x=>o_(x,38,3,'#fff4e0')).join(''),
potato:_('#c89455','M8 27Q6 12 21 10t20 11q3 14-11 17T8 27z')+l_('M17 19h2M29 17h2M24 28h2M33 28h1M15 28h1','stroke="#8a5c28"'),
greens:'<g transform="rotate(24 24 24)">'+[14,24,34].map(x=>_('#5aa83b',`M${x-3.5} 44V18q0-9 3.5-14 3.500 5 3.500 14v26z`)+l_(`M${x-3} 28l3-4M${x+3} 35l-3-4`,'stroke="#2f6d1e"')).join('')+'</g>',
corn:_('#ffd23c','M24 4q9 6 9 20t-9 18-9-18T24 4z')+l_('M20 10v26M28 10v26M15 18h18M15 26h18M18 34h12','stroke="#d99a12"')+_('#63ab3f','M24 44Q9 40 8 22q10 5 16 22zM24 44q15-4 16-22-10 5-16 22z'),
shroom:_('#d9a679','M6 25Q7 8 24 8t18 17q-18 6-36 0z')+_('#fbecd6','M18 27h12l2 14q-8 4-16 0z')+o_(17,18,2.500,'#f7e2c8',N)+o_(27,14,3,'#f7e2c8',N)+o_(34,20,2,'#f7e2c8',N),
sauce:_('#eef2f6','M5 19h27l9-6 2 4-8 10q-3 11-13 11Q7 38 5 19z')+_('#8a3b1c','M8 19h24q-3 5-12 5T8 19z')+l_('M5 22q-4 3 3 9'),
salad:_('#6cbf45','M8 24q-1-9 7-10 3-7 10-5 8-2 10 5 7 2 5 10z')+o_(18,18,4,'#e93c36')+o_(31,19,3.500,'#fff')+_('#c98a4b','M4 24h40q-3 17-20 17T4 24z'),
nugget:_('#dd9437','M6 20q2-9 11-8 8-1 8 7t-9 9q-10 0-10-8z')+_('#eeb05a','M22 29q1-10 11-10t9 9-9 11q-11 0-11-10z')+_('#c87c25','M8 36q0-7 8-7t8 6-7 6-9-5z'),
fries:[13,19,25,31].map((x,i)=>_('#ffd355',`M${x} ${[10,5,8,6][i]}h5v24h-5z`)).join('')+_('#e3392f','M9 21q15 7 30 0l-4 22H13z')+_('#fff','M20 30h8v7h-8z',N),
wrap:o_(24,24,18,'#f1d7a4')+[[17,17],[30,16],[24,26],[15,29],[33,29],[25,36]].map(([x,y])=>e_(x,y,2.600,1.800,'#cf9f5a',N)).join(''),
chicken:_('#e0963f','M10 9q12-8 21 3t2 19q-4 4-9 2l-3-2Q3 26 10 9z')+_('#fff6e6','M28 32l7 7q5-2 6 2t-4 4-5-2-3-1-6-6z')+l_('M15 15q6-3 9 2','stroke="#ffcf8a"'),
cola:cup('#5b2a17','#e3392f'),orange:cup('#ff8f1f','#ffb347'),shake:_('#ffd3e2','M13 17h22l-4 27H17z')+_('#fff','M11 17q1-10 13-10t13 10z')+o_(24,6,3.500,'#e3392f')+l_('M30 9l5-7'),
box:_('#ffce3a','M8 20h32v23H8z')+_('#e3392f','M8 20l5-8h22l5 8z')+l_('M16 12q0-8 8-8t8 8')+_('#fff','M24 25l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z')};
const CO={rice:'#fff',crab:'#f0503c',cuke:'#6dbb52',avo:'#b9d667',salmon:'#ff8a5c',tuna:'#c42847',shrimp:'#ffb097',cream:'#fffbe8',mayo:'#ff8f3f',mango:'#ffb52e',bun:'#e8a04e',patty:'#7a4426',dog:'#cf5436',cheese:'#ffc93c',lettuce:'#7ccb4f',tomato:'#e93c36',onion:'#eac9f0',pickle:'#9dbb42',ketchup:'#dd2f2f',mustard:'#ffc21f'};
/* what is on the plate right now, worked out from what has gone on it so far */
const pile=h=>h.slice(-6).map((k,i,a)=>{const n=a.length,s=n>2?.48:n>1?.56:.8,c=Math.min(n,3),x=24+((i%3)-(Math.min(c,n-Math.floor(i/3)*3)-1)/2)*(n===2?21:14),y=n>3?16+Math.floor(i/3)*15:25;return`<g transform="translate(${x} ${y}) scale(${s}) translate(-24 -24)">${IC[k]}</g>`}).join('');
const LOOK={
roll:h=>{const f=h.filter(k=>k!=='rice'&&CO[k]).map(k=>CO[k]);if(h.includes('Slice'))return[[12,17],[27,14],[20,31],[36,29]].map(([x,y])=>o_(x,y,8.500,'#1d3a2e')+o_(x,y,6.200,'#fff',N)+f.slice(0,4).map((c,i)=>o_(x+[-1.700,1.700,-1.700,1.700][i],y+[-1.700,-1.700,1.700,1.700][i],1.900,c,N)).join('')).join('');if(h.includes('Roll'))return _('#1d3a2e','M9 16h28q6 0 6 8t-6 8H9q-5 0-5-8t5-8z')+e_(9,24,5,8,'#fff')+f.slice(0,3).map((c,i)=>o_(9,20.500+i*3.500,1.800,c,N)).join('');return h.length?_('#1d3a2e','M4 13h40v24H4z')+(h.includes('rice')?_('#fff','M8 16h32v18H8z',N):'')+f.map((c,i)=>_(c,`M10 ${17+i*4.600}h28v3.600H10z`,'stroke-width="1"')).join(''):''},
stack:h=>{if(!h.length)return'';const g=h.includes('Grill'),x=h.filter(k=>CO[k]&&k!=='bun');if(h.includes('dog')){const t=x.filter(k=>k!=='dog');return(h.includes('bun')?_('#e8a04e','M5 21q19-8 38 0v10q-19 9-38 0z'):'')+_(g?'#a83a20':'#cf5436','M9 18h30q6 0 6 5t-6 5H9q-6 0-6-5t6-5z')+t.map((k,i)=>l_(`M9 ${20+i*2.200}q4-4 7 0t7 0 7 0 8 0`,`stroke="${CO[k]}" stroke-width="3"`)).join('')+(h.includes('bun')?_('#f3c07d','M5 27q19 9 38 0v5q-19 10-38 0z'):'')}
 const L=x.map(k=>k==='patty'&&!g?'#c2584a':CO[k]),n=L.length,H=n>5?4:5,b=h.includes('bun'),y0=38;return(b?_('#e8a04e',`M8 ${y0}h32q0 6-6 6H14q-6 0-6-6z`):'')+L.map((c,i)=>_(c,`M${c==='#7ccb4f'?5:7} ${y0-(i+1)*H}h${c==='#7ccb4f'?38:34}v${H}H${c==='#7ccb4f'?5:7}z`,'stroke-width="1.500"')).join('')+(b?_('#e8a04e',`M8 ${y0-n*H}q0-13 16-13t16 13z`)+l_(`M18 ${y0-n*H-7}h1M27 ${y0-n*H-8}h1M33 ${y0-n*H-4}h1`,'stroke="#fff4dc" stroke-width="3"'):'')},
bake:(h,n)=>{const b=h.includes('Bake')||h.includes('Fry');if(!h.length)return'';if(!b)return _('#cfd8e3','M5 22h38q-2 20-19 20T5 22z')+_(h.includes('choc')?'#8a5230':'#f7e3b5','M8 22q3-9 16-9t16 9z')+(h.includes('blue')?o_(18,19,2.500,'#4a62c9')+o_(29,18,2.500,'#4a62c9'):'');
 const ch=h.includes('choc'),d='#dfa253',ic=h.includes('icing'),sp=h.includes('sprinkle'),S=(x,y)=>sp?[['#ff4f79',-7,0],['#38b6d8',0,-4],['#ffc21f',7,0],['#7ed321',-2,4],['#9a5be0',5,5]].map(([c,a,e])=>l_(`M${x+a} ${y+e}l2 2`,`stroke="${c}" stroke-width="3"`)).join(''):'';
 if(/cookie/.test(n))return[[15,17],[33,18],[24,33]].map(([x,y])=>o_(x,y,10,d)+(ch?[[-3,-2],[3,1],[-1,4]].map(([a,e])=>o_(x+a,y+e,1.700,'#5a2f18',N)).join(''):l_(`M${x-4} ${y-3}h.1M${x+3} ${y-1}h.1M${x-1} ${y+4}h.1`,'stroke="#fff" stroke-width="3"'))).join('');
 if(/donut/.test(n))return o_(24,24,18,d)+(h.indexOf('choc')>h.indexOf('Fry')&&ch?o_(24,24,15,'#6b3a20',N):'')+o_(24,24,5.500,'#fff8ee')+S(24,13)+S(24,34);
 if(/muffin|cupcake/.test(n))return _('#c96f8f','M12 25h24l-4 18H16z')+_(ic?'#ff8fc0':d,'M8 26q-2-7 5-9 1-9 11-9t11 9q7 2 5 9z')+(h.includes('blue')?o_(18,19,2.600,'#4a62c9')+o_(29,18,2.600,'#4a62c9')+o_(24,13,2.600,'#4a62c9'):'')+S(24,17);
 if(/tart/.test(n))return _(d,'M4 25h40l-5 14H9z')+(h.includes('whip')?_('#fff','M7 25q2-9 17-9t17 9z'):'')+(h.lastIndexOf('berry')>0?o_(17,17,4.500,'#ef3349'):'')+(h.includes('blue')?o_(29,16,4,'#4a62c9'):'');
 const c=ch?'#7a4526':'#f2c777',t=ic?'#ff8fc0':h.includes('whip')?'#fff':c,sl=h.includes('Slice');return(sl?_(c,'M7 22h25v18H7z')+_(t,'M7 15h25v9q-4 5-8 0-4 5-8 0-5 4-9 0z')+_(c,'M36 24l8-2v17l-8 2z')+_(t,'M36 17l8-2v9l-8 2z'):_(c,'M6 22h36v18H6z')+_(t,'M6 14h36v10q-4 5-9 0-4 5-9 0-5 5-9 0-5 4-9 0z'))+(h.includes('berry')?o_(19,11,4.500,'#ef3349')+(sl?'':o_(30,11,4.500,'#ef3349')):'')},
plate:(h,n,want)=>{const k=h.filter(x=>IC[x]),c=h.includes('Sear')||h.includes('Smoke');if(!k.length)return'';let s=pile(k);if(c&&k.includes('steak'))s=s.replaceAll('#c94a3d',{Rare:'#a83a34',Medium:'#8a4a30','Well done':'#5b3320'}[want]||'#7a4a30');return s},
tray:(h,n)=>{if(/burger/.test(n))return LOOK.stack(h);const k=h.filter(x=>IC[x]);if(h.includes('Bag'))return _('#d9a566','M9 12l5-4 5 4 5-4 5 4 5-4 5 4v31H9z')+o_(24,28,8,'#fff')+_('#ff5a36','M24 23l1.700 3.500 3.800.5-2.800 2.700.7 3.800-3.400-1.800-3.400 1.800.7-3.800-2.800-2.700 3.800-.5z',N);if(h.includes('Wrap'))return _('#f1d7a4','M15 12q9-6 18 0l-3 30H18z')+_('#7ccb4f','M15 13q3-7 9-4t9 4q-9 5-18 0z')+_('#ff5a36','M16.500 27h15l-1.500 15H18z');return pile(k)}};
if(typeof module!=='undefined')module.exports={IC,LOOK,svg};
