/* All pictures: small objects, clue drawings, and the nine rooms. */
const INK='#33251c',BR='#e8bd5c';
const pol=(x,y,r,a)=>[+(x+r*Math.sin(a*Math.PI/180)).toFixed(1),+(y-r*Math.cos(a*Math.PI/180)).toFixed(1)];
const rng2=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
/* ten symbols */
const SY=['<circle r="10"/>','<path d="M-9-9H9V9H-9z"/>','<path d="M0-11L11 9H-11z"/>','<path d="M0-12L9 0 0 12-9 0z"/>','<path d="M0-12L3-4 12-4 5 2 8 11 0 6-8 11-5 2-12-4-3-4z"/>','<path d="M-4-11H4V-4H11V4H4V11H-4V4H-11V-4H-4z"/>','<path d="M4-11A11 11 0 1 0 4 11A13 13 0 0 1 4-11z"/>','<path d="M0 11C-16-1-9-12 0-5C9-12 16-1 0 11z"/>','<path d="M0-12C9 0 9 11 0 11S-9 0 0-12z"/>','<path d="M-9-11H9L-9 11H9z"/>'];
const sym=(i,x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}">${SY[i]}</g>`;
const tx=(x,y,s,t,c)=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" font-family="Young Serif,Georgia,serif">${t}</text>`;
const flower=(n,c,x,y,r)=>{const w=Math.min(r*.36,r*Math.sin(Math.PI/n)*.62);return`<g transform="translate(${x} ${y})">${rng2(n,i=>`<ellipse cy="${-r*.58}" rx="${w}" ry="${r*.42}" fill="${c}" stroke="#0005" stroke-width="${r*.04}" transform="rotate(${i*360/n})"/>`)}<circle r="${r*.2}" fill="#5b2c1c"/></g>`};
/* objects in a row: base at 0,0, up to 56 wide and 110 high; z 0..1 is the size */
const thing=(st,o,z)=>{const h=30+z*62,w=30+z*22,n=o.n,c=o.c;
 if(st==='flower'){const p=16+z*38,q=22+z*26;return`<path d="M0 ${-p}V${-p-26}" stroke="#4f9464" stroke-width="4"/><path d="M0 ${-p-3}q16-2 18-15q-17 0-18 15" fill="#6fae72"/><path d="M${-q/2} ${-p}h${q}L${q*.34} 0H${-q*.34}z" fill="#c9653f"/><path d="M${q*.1} ${-p}H${q/2}L${q*.34} 0H${q*.06}z" fill="#a04a2d"/><path d="M${-q*.58} ${-p-2}h${q*1.16}v${p*.22}H${-q*.58}z" fill="#dd7a50"/>${flower(n,c,0,-p-30,24)}`}
 if(st==='cake'){const b=16+z*44;return`${rng2(n,i=>{const x=(i-(n-1)/2)*Math.min(8,w*.95/n);return`<path d="M${x} ${-b}v-15" stroke="#fff" stroke-width="2.6"/><ellipse cx="${x}" cy="${-b-18}" rx="2" ry="3.6" fill="#ffb02e"/>`})}<path d="M${-w/2} ${-b}h${w}V-4H${-w/2}z" fill="${c}"/><path d="M${w*.2} ${-b}H${w/2}V-4H${w*.2}z" fill="#00000022"/><path d="M${-w/2} ${-b}h${w}v6q${-w/8} 8${-w/4} 0t${-w/4} 0t${-w/4} 0t${-w/4} 0z" fill="#fffaf0"/><path d="M${-w/2-5} -4h${w+10}v4H${-w/2-5}z" fill="#dfe9ea"/>`}
 if(st==='jar'){return`<path d="M${-w/2} ${-h+8}q0-6 6-6H${w/2-6}q6 0 6 6V-4q0 4-4 4H${-w/2+4}q-4 0-4-4z" fill="#e4f4f2" opacity=".75" stroke="#33251c55"/>${rng2(n,i=>`<circle cx="${(i%3-1)*w*.29}" cy="${-w*.17-(i/3|0)*w*.29}" r="${w*.135}" fill="${c}" stroke="#0006" stroke-width="1"/>`)}<path d="M${-w*.4} ${-h-5}h${w*.8}v8h${-w*.8}z" fill="#b98155"/>`}
 if(st==='book'){const H=h+14;if(!n)return`<rect x="-13" y="${-H}" width="26" height="${H}" rx="3" fill="${c}"/><path d="M5 ${-H}h5q3 0 3 3V-3q0 3-3 3H5z" fill="#0003"/>`;return`<rect x="-15" y="${-H}" width="30" height="${H}" rx="3" fill="#7a2f3a"/><path d="M7 ${-H}h5q3 0 3 3V-3q0 3-3 3H7z" fill="#0003"/>${rng2(n,i=>`<path d="M-15 ${-H+H*(i+.6)/(n+.2)}h30" stroke="${c}" stroke-width="${H*.42/(n+.2)}"/>`)}`}
 if(st==='box')return`<path d="M${-w/2} ${-h}h${w}V0H${-w/2}z" fill="#6d4a86"/><path d="M${w*.24} ${-h}H${w/2}V0H${w*.24}z" fill="#0002"/>${rng2(n,i=>`<circle cx="${(i%3-1)*w*.28}" cy="${-w*.17-(i/3|0)*w*.27}" r="${w*.1}" fill="${c}"/>`)}<path d="M${-w/2-3} ${-h-4}h${w+6}v9H${-w/2-3}z" fill="#8e68a8"/>`;
 if(st==='candle')return`<path d="M-9 ${-h}h18V-5H-9z" fill="${c}"/><path d="M3 ${-h}h6V-5H3z" fill="#0002"/><path d="M0 ${-h}v-6" stroke="${INK}" stroke-width="2"/><path d="M0 ${-h-20}q7 9 0 15q-7-6 0-15" fill="#ffb02e"/><path d="M-15-5h30v5h-30z" fill="${BR}"/>`;
 return`<path d="M-11 0q-13-16-4-32q3-6 1-12H14q-2 6 1 12q9 16-4 32z" fill="${c}"/><path d="M4 0q14-18 5-44h5q-2 6 1 12q9 16-4 32z" fill="#0002"/>`};
const rowOf=(row,W,base,k)=>{const n=row.items.length;return row.items.map((o,i)=>`<g transform="translate(${(W*(i+.5)/n).toFixed(1)} ${base}) scale(${k})">${thing(row.style,o,n>1?o.z/(n-1):.5)}</g>`).join('')};
/* objects on the ordering shelf, box -20 -58 40 60 */
const shelfThing=(st,c)=>st==='bottle'?`<path d="M-6-48H6v14q12 5 12 16V-4q0 4-4 4H-14q-4 0-4-4V-18q0-11 12-16z" fill="#d9efe6" opacity=".5"/><path d="M-18-20H18V-4q0 4-4 4H-14q-4 0-4-4z" fill="${c}"/><path d="M-7-56H7v9H-7z" fill="#b98155"/><path d="M-13-30v22" stroke="#fff" stroke-width="2.5" opacity=".6"/>`
:st==='book'?`<rect x="-13" y="-54" width="26" height="54" rx="3" fill="${c}"/><path d="M-13-44h26M-13-12h26" stroke="#fff8" stroke-width="3"/><path d="M6-54h4q3 0 3 3V-3q0 3-3 3H6z" fill="#0003"/>`
:st==='portrait'?`<rect x="-17" y="-52" width="34" height="52" rx="17" fill="${BR}"/><rect x="-13" y="-48" width="26" height="44" rx="13" fill="${c}"/><circle cy="-29" r="7" fill="#f6dcc2"/><path d="M-10-7q0-13 10-13t10 13q-10 6-20 0" fill="${INK}"/><path d="M-8-29q0-10 8-10t8 10q-8-6-16 0" fill="#5b2c1c"/>`
:`<path d="M-7-40v-7q0-3 3-3h8q3 0 3 3v7" fill="none" stroke="${INK}" stroke-width="3"/><rect x="-18" y="-40" width="36" height="40" rx="4" fill="${c}"/><path d="M-10-40V0M10-40V0" stroke="#0004" stroke-width="4"/>`;
const face=(x,y,r,H,M,min,num)=>`<circle cx="${x}" cy="${y}" r="${r*1.14}" fill="#7c4029"/><circle cx="${x}" cy="${y}" r="${r*1.05}" fill="${BR}"/><circle cx="${x}" cy="${y}" r="${r*.96}" fill="#fbf1e6"/>${rng2(12,i=>{if(num){const p=pol(x,y,r*.78,(i+1)*30);return tx(p[0],p[1]+r*.065,r*.18,i+1,INK)}return`<path d="M${pol(x,y,r*.76,i*30)}L${pol(x,y,r*.88,i*30)}" stroke="${INK}" stroke-width="${r*.05}"/>`})}<path d="M${x} ${y}L${pol(x,y,r*.45,H*30+M/2)}" stroke="${INK}" stroke-width="${r*.09}" stroke-linecap="round"/>${min?`<path d="M${x} ${y}L${pol(x,y,r*.7,M*6)}" stroke="#c2462f" stroke-width="${r*.05}" stroke-linecap="round"/>`:''}<circle cx="${x}" cy="${y}" r="${r*.07}" fill="${INK}"/>`;
const moth=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-8C-14-40-52-44-60-28C-56-4-34 8-6 8C-34 10-42 30-32 44C-18 44-4 28 0 14C4 28 18 44 32 44C42 30 34 10 6 8C34 8 56-4 60-28C52-44 14-40 0-8Z" fill="#8a6a8e"/><path d="M-10-10C-24-30-42-34-52-27C-46-12-30-2-10 0ZM10-10C24-30 42-34 52-27C46-12 30-2 10 0Z" fill="#b792ae"/><circle cx="-34" cy="-20" r="5" fill="#f6e7cf"/><circle cx="34" cy="-20" r="5" fill="#f6e7cf"/><path d="M0-18q7 14 0 44q-7-30 0-44" fill="#4b3145" stroke="#4b3145" stroke-width="5"/><path d="M-1-20q-4-14-14-18M1-20q4-14 14-18" fill="none" stroke="#4b3145" stroke-width="2"/></g>`;
const MORE={door:'<path d="M0 0H260V200H0z" fill="#5a4a66"/><path d="M0 0L84 54V150L0 200zM260 0L176 54V150L260 200z" fill="#463852"/><path d="M0 200L84 150H176L260 200z" fill="#8a6a52"/><path d="M104 64h52v86h-52z" fill="#c2362f"/><path d="M110 70h40v32h-40zM110 108h40v36h-40z" fill="#a02a26"/><circle cx="149" cy="106" r="3.5" fill="#e8bd5c"/>',cat:'<path d="M0 0H260V200H0z" fill="#e8bd5c"/><path d="M70 200q-6-90 30-104l-6-40 26 20h20l26-20-6 40q36 14 30 104z" fill="#33251c"/><circle cx="112" cy="98" r="9" fill="#cfe07a"/><circle cx="148" cy="98" r="9" fill="#cfe07a"/><path d="M112 90v16M148 90v16" stroke="#33251c" stroke-width="4"/><path d="M124 114h12l-6 7z" fill="#e5744f"/>',tree:'<path d="M0 0H260V200H0z" fill="#d9e2d0"/><path d="M0 160q130-40 260 0v40H0z" fill="#8fa07a"/><path d="M124 170q4-60-4-90l-40-36 44 24 4-44 8 44 40-34-34 46q-6 40 0 90z" fill="#4b3145"/><circle cx="196" cy="48" r="16" fill="#e5744f"/>',stairs:'<path d="M0 0H260V200H0z" fill="#3f5d74"/><path d="M20 180h44v-30h44v-30h44v-30h44v-30h44v120z" fill="#e8cf9a"/><path d="M64 150v30M108 120v60M152 90v90M196 60v120" stroke="#b99a62" stroke-width="3"/><path d="M206 14h28v46h-28z" fill="#c2362f"/>'};
const decor=k=>MORE[k]?MORE[k]:k==='vase'?'<path d="M0 0H260V200H0z" fill="#cfd9c4"/><path d="M0 150H260V200H0z" fill="#a9714a"/><path d="M100 170q-24-40 14-66h32q38 26 14 66z" fill="#3f74a1"/><path d="M130 104V50M118 104L96 62M142 104L166 60" stroke="#4f8a68" stroke-width="4"/>'+flower(6,'#e5744f',130,46,20)+flower(5,'#fff4e6',94,58,17)+flower(5,'#e8bd5c',168,56,17):k==='fish'?'<path d="M0 0H260V200H0z" fill="#24627f"/><path d="M60 100Q120 40 180 98L214 66V136L180 104Q120 162 60 100z" fill="#e5744f"/><path d="M112 72q14 28 0 58M136 68q14 30 0 66" stroke="#fff8" stroke-width="5" fill="none"/><circle cx="86" cy="94" r="6" fill="#fff"/><circle cx="86" cy="94" r="3" fill="#33251c"/>':k==='moth'?moth(130,100,1.3):k==='hills'?'<path d="M0 0H260V200H0z" fill="#bfe0e2"/><circle cx="196" cy="52" r="22" fill="#fff4cf"/><path d="M0 120q60-60 130-10t130-20V200H0z" fill="#7fb08a"/><path d="M0 160q70-50 150-10t110-10V200H0z" fill="#4f8a68"/>':'<path d="M0 0H260V200H0z" fill="#f3c9a4"/><path d="M0 130H260V200H0z" fill="#3d7f95"/><path d="M128 40V126M134 46L190 118H134zM122 60L84 118H122z" fill="#fff8ea" stroke="#33251c" stroke-width="3"/><path d="M70 126H196L176 152H92z" fill="#a04a2d"/>';
const PIPS=[[],[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,-1],[-1,1],[1,1]],[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]];
const bott=(x,y,h,f)=>`<path d="M${x-12} ${y}v${-h+14}q0-8 7-10v-10h10v10q7 2 7 10V${y}z" fill="${f}" stroke="${INK}" stroke-width="1.5"/>`;
const CLUE2={
 stars:(s,c)=>`<rect width="260" height="200" fill="#1b2547"/>`+s.ch.map((o,i)=>`<g transform="translate(${8+i%3*84} ${8+(i/3|0)*96})"><path d="M${o.p.map(p=>p.join(' ')).join('L')}" fill="none" stroke="#8fa3d8" stroke-width="1.2"/>${o.p.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.6" fill="#fff0c4"/>`).join('')}${tx(37,82,14,o.x,'#fff')}</g>`).join(''),
 dice:(s,c)=>s.v.map((v,i)=>{const w=s.v.length>4?40:48,x=130+(i-(s.v.length-1)/2)*(w+8);return`<rect x="${x-w/2}" y="${92-w/2}" width="${w}" height="${w}" rx="8" fill="#fffaf0" stroke="${c}" stroke-width="3"/><path d="M${x-w/2+4} ${92+w/2+6}h${w-8}" stroke="${c}" stroke-width="3" opacity=".3"/>${PIPS[v].map(p=>`<circle cx="${x+p[0]*w*.27}" cy="${92+p[1]*w*.27}" r="${w*.095}" fill="${c}"/>`).join('')}`}).join(''),
 tangle:(s,c)=>{const n=s.p.length,X=i=>130+(i-(n-1)/2)*(n>4?48:58);return s.p.map((b,i)=>{const d=`M${X(i)} 34C${X(s.m[i][0])} 74 ${X(s.m[i][1])} 116 ${X(b)} 152`;return`<path d="${d}" fill="none" stroke="#f6e7cf" stroke-width="12"/><path d="${d}" fill="none" stroke="${['#c2462f','#2f6f8a','#8d5bbd','#3f8a52','#b8862a'][i]}" stroke-width="5" stroke-linecap="round"/>`}).join('')+s.p.map((b,i)=>rng2(i+1,k=>`<circle cx="${X(i)+(k-i/2)*8}" cy="22" r="3" fill="${c}"/>`)+tx(X(i),182,26,s.d[i],c)).join('')},
 staff:(s,c,k)=>{const n=s.a.length;return rng2(5,i=>`<path d="M16 ${60+i*18}H244" stroke="${c}" stroke-width="2"/>`)+s.a.map((a,i)=>{const x=(k?30:42)+i*(k?33:(190/(n-1))),y=150-a*9;return(a===0?`<path d="M${x-16} 150h32" stroke="${c}" stroke-width="2"/>`:'')+`<ellipse cx="${x}" cy="${y}" rx="10" ry="7.5" fill="${c}" transform="rotate(-18 ${x} ${y})"/><path d="M${x+9} ${y-3}v-42" stroke="${c}" stroke-width="2.5"/>${k?tx(x,186,20,'CDEFGAB'[a],c):''}`}).join('')},
 staffkey:(s,c)=>CLUE2.staff({a:[0,1,2,3,4,5,6]},c,1),
 reflect:(s,c)=>`<path d="M0 100H260V200H0z" fill="#bcd9de"/>`+s.it.map((o,i)=>bott(30+i*40,96,44+o[1]*16,s.cs[o[0]])).join('')+`<path d="M8 96H252v8H8z" fill="#fff"/><g transform="translate(0 200) scale(1 -1)" opacity=".75">${s.al.map((o,i)=>bott(30+i*40,96,44+o[1]*16,s.cs[o[0]])).join('')}</g>`};
/* clue drawings, 260 x 200 */
const clueArt=(s,c)=>{
 if(CLUE2[s.type])return CLUE2[s.type](s,c);
 if(s.type==='sums'){const n=s.eq.length,h=n>3?33:38;return s.eq.map(([e,v],i)=>{const y=22+i*h,W=e.length*28+58;let x=130-W/2+14;return e.map(t=>{const o=typeof t==='number'?sym(t,x,y,1,c):tx(x,y+8,24,t,c);x+=28;return o}).join('')+tx(x,y+8,24,'=',c)+tx(x+30,y+8,24,v,c)}).join('')+`<path d="M24 ${10+n*h}H236" stroke="${c}" stroke-width="2" stroke-dasharray="5 5"/>`+s.seq.map((k,i)=>sym(k,130+(i-(s.seq.length-1)/2)*38,38+n*h-2,1.25,c)).join('')}
 if(s.type==='grid')return`<g transform="translate(50 20)">${rng2(16,i=>{const x=(i&3)*40,y=(i>>2)*40;return`<path d="M${x} ${y}h40v40h-40z" fill="none" stroke="${c}" stroke-width="1.5"/>${s.mk.includes(i)?`<circle cx="${x+20}" cy="${y+20}" r="15" fill="none" stroke="${c}" stroke-width="2.5"/>`:''}${s.p[i]?tx(x+20,y+29,25,s.p[i],c):''}`})}<path d="M0 0H160V160H0zM80 0V160M0 80H160" fill="none" stroke="${c}" stroke-width="4"/></g>`;
 if(s.type==='chart')return s.ch.map(([k,v],i)=>{const x=40+(i%4)*60,y=36+(i>>2)*92;return sym(k,x,y,1.5,c)+tx(x,y+48,28,v,c)}).join('')+`<path d="M20 100H240" stroke="${c}" stroke-width="1.5" opacity=".5"/>`;
 if(s.type==='msg')return s.seq.map((k,i)=>sym(k,130+(i-(s.seq.length-1)/2)*48,100,1.75,c)).join('');
 if(s.type==='maze')return`<g transform="translate(40 10)" stroke="${c}" stroke-width="4" stroke-linecap="square">${s.op.map((o,i)=>{const x=i%5*36,y=(i/5|0)*36;return(o[0]?'':`<path d="M${x} ${y}h36"/>`)+(o[3]?'':`<path d="M${x} ${y}v36"/>`)+(i%5===4&&!o[1]?`<path d="M${x+36} ${y}v36"/>`:'')+(i>19&&!o[2]?`<path d="M${x} ${y+36}h36"/>`:'')}).join('')}<g stroke="none"><circle cx="${s.s%5*36+18}" cy="${(s.s/5|0)*36+18}" r="8" fill="${c}"/>${sym(4,s.e%5*36+18,(s.e/5|0)*36+18,.95,c)}</g></g>`;
 if(s.type==='cards')return`<g transform="translate(130 100)">${s.cs.map((k,i)=>{const n=s.cs.length,p=pol(0,0,33,s.rot+(n===4?[0,180,90,270][i]:i*144));return`<rect x="-41" y="-41" width="82" height="82" rx="5" fill="${COL[k]}" stroke="${INK}" stroke-width="2.5" transform="translate(${p}) rotate(${(i*37+s.rot)%30-15})"/>`}).join('')}</g>`;
 if(s.type==='windows')return`<path d="M30 62L130 8L230 62z" fill="${c}"/><path d="M42 62H218V192H42z" fill="none" stroke="${c}" stroke-width="4"/>${s.b.map((b,i)=>`<path d="M${62+i%3*50} ${76+(i/3|0)*58}h36v42h-36z" fill="${b?'#ffd25e':'#2a2230'}" stroke="${c}" stroke-width="3"/>${b?`<path d="M${80+i%3*50} ${76+(i/3|0)*58}v42" stroke="${INK}" stroke-width="2"/>`:''}`).join('')}`;
 if(s.type==='six')return s.b.map((b,i)=>`<path d="M${22+i*40} 80h18v80h-18z" fill="${c}"/><path d="M${14+i*40} 160h34v8h-34z" fill="${c}"/><path d="M${31+i*40} 80v-9" stroke="${c}" stroke-width="3"/>${b?`<path d="M${31+i*40} 34q15 20 0 36q-15-16 0-36" fill="#ffc02e" stroke="${c}" stroke-width="2"/>`:''}`).join('');
 if(s.type==='hands')return moth(130,100,1.25)+rng2(12,i=>{const p=pol(130,100,86,i*30);return`<circle cx="${p[0]}" cy="${p[1]}" r="${i?3.4:7}" fill="${c}"/>`})+`<path d="M130 100L${pol(130,100,40,s.H*30+s.M/2)}" stroke="${c}" stroke-width="11" stroke-linecap="round"/><path d="M130 100L${pol(130,100,74,s.M*6)}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
 if(s.type==='mirror')return`<path d="M0 0H260V200H0z" fill="#bcd9de"/><path d="M0 150L150 0H200L0 200z" fill="#fff5"/><g transform="translate(260 0) scale(-1 1)">${face(130,100,78,s.H,s.M,1,1)}</g>`;
 return''};
const mini=(s,x,y,w,h,c)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 260 200">${clueArt(s,c)}</svg>`;

/* the small lock drawn on a container */
const plate=(l,x,y,off)=>{if(!['digits','word','arrows','colour','switch'].includes(l.t))return'';const n=l.n||6;
 if(l.t==='digits'||l.t==='word')return`<rect x="${x-n*5-5}" y="${y-12}" width="${n*10+10}" height="24" rx="5" fill="${BR}"/>${rng2(n,i=>`<rect x="${x-n*5+i*10+1}" y="${y-7}" width="8" height="14" rx="1.5" fill="${off&&i===1?'#a77b22':l.t==='word'?'#fff3da':'#33230a'}"/>`)}`;
 if(l.t==='arrows')return`<circle cx="${x}" cy="${y}" r="16" fill="${BR}"/>${rng2(4,i=>`<path d="M${x} ${y-13}l5 6h-10z" fill="#33230a" transform="rotate(${i*90} ${x} ${y})"/>`)}<circle cx="${x}" cy="${y}" r="4.5" fill="${off?'#a77b22':'#c2462f'}"/>`;
 if(l.t==='colour')return`<rect x="${x-25}" y="${y-15}" width="50" height="30" rx="5" fill="#33230a"/>${Object.values(COL).map((c,i)=>`<circle cx="${x-15+i%3*15}" cy="${y-6.5+(i/3|0)*13}" r="4.6" fill="${off&&i===4?'#000':c}"/>`).join('')}`;
 return`<rect x="${x-25}" y="${y-15}" width="50" height="30" rx="4" fill="#dfe3df"/>${rng2(6,i=>`<rect x="${l.grid===3?x-18+i%3*13.5:x-22+i*7.6}" y="${l.grid===3?y-11+(i/3|0)*12:y-7}" width="${l.grid===3?9:5.6}" height="${l.grid===3?9:14}" rx="1.5" fill="${off?'#8a8f8a':'#33443f'}"/>`)}`};

const books=(x,y,w,h,k)=>{let o='',p=x,i=k;const C=['#c2553f','#e8bd5c','#4f8a78','#f0dcc0','#7b4b82','#3f74a1','#a04a2d'];while(p<x+w-6){const bw=7+(i*7)%6,bh=h*(.7+((i*13)%7)/24);o+=`<path d="M${p} ${y-bh}h${Math.min(bw,x+w-p)}v${bh}h${-Math.min(bw,x+w-p)}z" fill="${C[i%7]}"/>`;p+=bw+1;i++}return o};
const DEFS=`<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a3f78"/><stop offset=".55" stop-color="#e8756a"/><stop offset="1" stop-color="#ffc58a"/></linearGradient><linearGradient id="beam" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff4b3e" stop-opacity=".65"/><stop offset="1" stop-color="#ff4b3e" stop-opacity=".25"/></linearGradient><clipPath id="arch"><path d="M112 226V104a88 88 0 0 1 176 0V226z"/></clipPath><clipPath id="port"><circle cx="200" cy="118" r="76"/></clipPath><clipPath id="fr"><rect width="400" height="580" rx="16"/></clipPath></defs>`;
/* nine different rooms */
const B=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const P=(d,f,s,w=2)=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w}"`:''}/>`;
const C=(x,y,r,f,s,w)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="${w}"`:''}/>`;
const DK='#1a1210',SH='#0003',boards=c=>P('M0 488H400M0 520H400M0 554H400M60 460L10 580M150 460L130 580M250 460L270 580M340 460L390 580',0,c,2.5);
const tiles=(f,y0)=>rng2(4,r=>rng2(10,i=>{if((r+i)%2)return'';const y=[0,.18,.4,.68,1].map(v=>y0+(580-y0)*v),q=(k,yy)=>200+(k-5)*(48+(yy-y0)*.3);return P(`M${q(i,y[r])} ${y[r]}H${q(i+1,y[r])}L${q(i+1,y[r+1])} ${y[r+1]}H${q(i,y[r+1])}z`,f)}));
const door1=(x,y,w,h,f,d,o)=>o?P(`M${x-7} ${y+h}V${y-7}h${w+14}v${h+7}z`,'#f3dcc0')+B(x,y,w,h,'#ffd98f')+P(`M${x} ${y+h}l14-34h${w-28}l14 34z`,'#c98a4b'):P(`M${x-7} ${y+h}V${y-7}h${w+14}v${h+7}z`,'#f3dcc0')+B(x,y,w,h,f)+B(x+9,y+10,w-18,h*.3,d,3)+B(x+9,y+h*.62,w-18,h*.32,d,3);
const book=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M0 0q-20-12-40-4v-20q20-8 40 4z','#f6e7cf')+P('M0 0q20-12 40-4v-20q-20-8-40 4z','#e6cfae')+P('M-33-17q14-4 26 2M-33-11q14-4 26 2M7-15q14-6 26-2M7-9q14-6 26-2',0,'#8a6a52',1.6)+P('M-40-4q20-8 40 4q20-12 40-4v5h-80z','#b8453a')}</g>`;
const lampArt=(x,y,on)=>P(`M${x-16} ${y}h32v-6h-32z`,'#c9973a')+P(`M${x} ${y-6}V${y-28}L${x-12} ${y-40}`,0,BR,5)+P(`M${x-30} ${y-40}l18-18 16 16-14 16z`,BR)+C(x-22,y-35,8,on?'#ff4b3e':'#fff4cf');
const SC={
kitchen:(c,W,D)=>B(0,0,400,470,c.w1)+rng2(9,i=>P(`M0 ${i*36+14}H400`,0,c.w2,2)+rng2(8,k=>P(`M${k*56+(i%2)*28} ${i*36+14}v36`,0,c.w2,2)))+B(0,462,400,118,'#f0dcc0')+tiles('#c9583f',462)
 +B(112,52,130,142,'#fff1de')+B(120,60,114,130,'#a9d8dd')+C(212,88,13,'#fff4cf')+P('M120 160q30-30 58-8t56-10V190H120z','#7fb08a')+P('M177 60V190M120 122H234',0,'#fff1de',5)+P('M106 46H248V80q-12 12-24 0t-24 0t-24 0t-24 0t-23 0t-23 0z','#fbf4ea')+P('M118 48V82M142 48V82M166 48V82M189 48V82M213 48V82M237 48V82',0,'#d9573a',6)
 +c.row(116,192,122,.55)+B(104,192,146,9,'#fff1de')
 +P('M112 224H286',0,'#8a8f8a',4)+[[132,18],[170,14],[206,20],[244,15]].map(p=>P(`M${p[0]} 224v18`,0,'#55605c',4)+C(p[0],242+p[1],p[1],'#c0703f')+C(p[0]-3,239+p[1],p[1]*.6,'#dd8f5a')).join('')
 +c.host('spice',256,72,134,86,B(262,140,122,8,W)+B(262,148,122,6,D),[0,0],[0,0],c.rack(323,140,.8,28))
 +c.exit(14,186,78,276,(o)=>door1(20,196,66,266,W,D,o),53,318)
 +B(96,338,200,12,'#fbf4ea')+B(100,350,192,122,W)+B(100,466,192,8,D)+B(106,358,80,100,D,4)+B(110,362,72,92,W,3)
 +c.host('oven',194,350,96,116,B(196,350,94,116,'#e6efe9',5)+B(204,386,78,68,c.open?DK:'#33443f',5)+P('M206 380h74',0,'#8a8f8a',5),[243,367],[210,392,66,56])
 +c.host('scales',100,266,62,72,P('M110 338l8-26h30l8 26z','#c2462f')+C(133,324,9,'#fff8ea')+P('M133 324l4-6',0,INK,2)+P('M106 298h54l-8 14h-38z',BR)+P('M133 312v4',0,D,4),[0,0])
 +c.text(162,300,54,38,book(189,336,.62))
 +c.host('bin',214,284,80,54,P('M218 338v-24q0-26 36-26t36 26v24z','#e9d9b6')+P('M218 318h72',0,'#b99a62',3),[254,322],[224,302,60,32])
 +c.host('fridge',298,172,98,296,B(302,176,92,288,D,14)+B(302,176,86,288,'#dfeee9',14)+P('M302 262H388',0,D,3)+P('M376 208v34M376 286v50',0,D,5)+B(306,462,12,9,D)+B(372,462,12,9,D),[342,350],[312,272,66,180])
 +c.pic('A',20,52,72,78,'pin')+c.pic('B',112,372,66,76,'cloth')+c.pic('C',120,500,170,58,'mat'),
bathroom:(c,W,D)=>B(0,0,400,440,c.w1)+P(rng2(14,i=>`M${i*30} 0V440`)+rng2(15,i=>`M0 ${i*30}H400`),0,c.w2,2)+B(0,218,400,10,'#fbf4ea')+B(0,432,400,148,'#e9e2d4')+tiles('#24505a',432)
 +C(318,82,60,'#fbf4ea')+C(318,82,50,'#cfeaf0')+P('M269 92q12-9 25 0t25 0t25 0t24 0A50 50 0 0 1 269 92z','#3b86a8')+P('M302 62l16 26h-28zM282 90h38l-7 9h-24z','#fff')+P('M318 32V132M268 82H368',0,'#fbf4ea',4)
 +c.host('med',16,92,102,132,B(20,98,94,120,'#fbf4ea',8)+B(27,105,80,106,'#c5dfe4',5)+P('M32 190L90 106h14L38 208z','#fff6'),[67,160],[27,105,80,106])
 +c.host('sink',8,282,122,192,P('M14 300h110q-4 46-40 48H54q-36-2-40-48z','#fbf4ea')+B(10,292,118,12,'#fff',5)+P('M69 292v-22h18v8',0,'#9aa7a5',7)+C(48,284,6,'#5b8fd6')+C(92,284,6,'#e5483a')+P('M69 348v28h-26v36h52v34h22',0,'#7f8f8e',11)+P('M43 384h52v-10M95 420h-30v28',0,'#a9b8b6',9)+C(43,376,8,'#5e6e6c')+C(95,412,8,'#5e6e6c')+C(69,372,8,'#5e6e6c'))
 +c.exit(138,176,86,266,o=>door1(148,186,66,250,W,D,o),181,304)
 +c.pic('A',142,46,78,90,'pin')
 +c.host('mosaic',230,166,112,114,B(233,170,106,106,'#fbf4ea',4)+rng2(25,i=>B(238+i%5*20,175+(i/5|0)*20,17,17,c.open?['#e5744f','#24505a','#e8c14f'][i%3]:i%7?'#cfe3e4':'#24505a',2)))
 +P('M372 270V366M372 150V190',0,'#9aa7a5',7)
 +c.host('heater',344,176,56,102,B(347,182,50,92,'#fbf4ea',12)+(c.open?B(353,192,38,70,DK,8):P('M352 258h40',0,'#e5744f',5)+C(372,200,7,BR)),[372,230])
 +P('M236 372H396v46q-2 52-50 54h-60q-48-2-50-54z','#fff')+P('M340 372h56v46q-2 52-50 54h-20q30-20 14-100z','#0001')+B(228,362,176,14,'#fbf4ea',7)+P('M262 470q-10 18 4 24M364 470q12 18-2 24',0,BR,9)+[[262,356,11],[284,348,15],[310,354,12],[334,346,16],[362,354,13]].map(b=>C(b[0],b[1],b[2],'#fffd')).join('')
 +c.pic('B',300,372,58,74,'cloth')
 +c.text(238,376,56,46,B(240,384,52,8,W)+book(266,384,.56))
 +c.host('basket',14,484,100,86,P('M20 496h88l-9 78H29z','#d9a45b')+P('M24 516h80M26 536h76M29 556h70M44 498l4 74M64 498v74M84 498l-4 74',0,'#a8752f',3)+B(16,488,96,14,'#e8bd78',6),[64,534],[30,500,68,12])
 +c.pic('C',152,506,190,58,'mat'),
dining:(c,W,D)=>B(0,0,400,430,c.w1)+rng2(9,i=>P(`M${i*48+8} 0V300`,0,c.w2,18))+B(0,298,400,132,D)+rng2(8,i=>B(6+i*50,308,40,82,W,3))+B(0,290,400,10,W)+B(0,404,400,176,'#5b3022')+P('M0 440H400M0 480H400M0 530H400',0,'#43210f',2.5)
 +c.host('clock',10,96,74,314,P('M14 150h62v252H14z',W)+P('M20 150q25-70 50 0z',D)+B(8,398,74,12,D)+B(24,204,42,150,c.open?DK:D,4)+(c.open?C(45,320,12,'#ff8f70'):P('M45 204v96',0,BR,3)+C(45,306,12,BR)),[45,150])
 +c.exit(92,170,78,240,o=>door1(99,180,64,226,W,D,o),131,292)
 +c.host('portrait',186,24,98,126,B(190,30,90,116,BR,45)+B(198,38,74,100,'#5a7a6a',37)+(c.open?B(198,38,74,100,DK,37):P('M206 126q2-34 29-34t29 34q-28 18-58 0','#33251c')+C(235,74,17,'#f6dcc2')+P('M216 74q-2-24 19-24t19 24q-18-14-38 0','#8a8f8a')+P('M228 84q7 5 14 0',0,'#8a4a2f',2)))
 +c.row(182,226,106,.52)+B(172,226,126,14,'#f0dcc0')+B(180,240,110,166,'#d9c0a0')+P('M194 406V288a41 36 0 0 1 82 0V406z',DK)+P('M235 396q-34-6-22-44q8 10 10-24q18 16 20 36q6-8 6-16q18 40-14 48z','#ff8f3a')+P('M235 396q-16-6-9-26q8 6 10-10q18 24-1 36z','#ffd25e')+P('M206 398h58',0,'#7c4029',10)
 +c.host('china',304,140,92,270,B(306,150,88,256,W)+B(302,142,96,12,D)+B(313,162,74,120,c.open?DK:'#cfe0dd',3)+[190,226,262].map(y=>P(`M313 ${y+8}h74`,0,D,4)+C(330,y-4,10,'#fff')+C(330,y-4,5,'#5b8fd6')+C(354,y-4,10,'#fff')+C(354,y-4,5,'#5b8fd6')).join('')+P('M350 162v120',0,W,5)+B(313,294,74,100,D,3),[350,342],[318,298,64,90])
 +c.pic('A',96,60,72,66,'frame')+c.pic('B',312,56,74,68,'frame')
 +c.host('table',34,404,332,66,'<ellipse cx="200" cy="452" rx="176" ry="44" fill="#fbf4ea"/>'+P('M24 452V520q88 44 352 0V452z','#e9ddcc')+P('M80 470v66M140 488v54M200 494v50M260 488v54M320 470v66',0,'#d5c5b0',3)+[[74,450],[128,428],[272,428],[326,450],[276,472],[124,472]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="24" ry="8" fill="#fff" stroke="#c9b48f" stroke-width="2"/>`+P(`M${p[0]-9} ${p[1]}v-12l9-6 9 6v12z`,'#f0c6b4')).join(''))
 +c.host('silver',170,412,62,44,B(174,420,54,32,'#8fa0a6',4)+P('M174 432h54',0,'#5e6e74',3)+P('M190 420q11-12 22 0',0,'#5e6e74',3),[201,442],[180,424,42,8])
 +c.text(36,494,70,46,book(72,536,.8))+c.pic('C',130,496,140,54,'cloth'),
bedroom:(c,W,D)=>B(0,0,400,430,c.w1)+rng2(40,i=>sym(4,20+(i%8)*52+((i>>3)%2)*26,24+(i>>3)*78,.42,c.w2))+B(0,418,400,162,'#b98a63')+boards('#946945')+B(0,412,400,9,D)
 +c.host('wardrobe',6,120,96,300,B(10,132,88,280,W)+P('M4 132q50-32 100 0z',D)+(c.open?B(17,142,74,250,DK)+P('M28 150v110h16V150zM52 150v130h18V150z','#e5744f'):B(16,142,36,250,D,3)+B(56,142,36,250,D,3)+B(20,148,28,110,W,12)+B(60,148,28,110,W,12))+B(12,410,14,10,D)+B(82,410,14,10,D),[54,290])
 +c.host('stars',112,34,92,106,P('M158 14v26',0,BR,2)+sym(4,158,88,4.4,'#fff0c4')+(c.open?sym(4,158,88,3.6,'#ffd25e'):'')+rng2(9,i=>C(142+i%3*16,76+(i/3|0)*16,5,c.open||i%2?'#ffb02e':'#8d7f63')))
 +c.pic('C',118,164,76,64,'frame')
 +c.host('box',110,244,92,70,B(112,304,88,8,W)+B(134,278,44,26,'#a84f6d',3)+P('M134 278l4-22h36l4 22z','#7d2f4a')+C(156,264,4,'#ffd9e0')+P('M156 268l-7 12h14z','#ffd9e0')+P('M178 292h9v-6',0,BR,3))
 +c.exit(212,150,80,270,o=>door1(220,160,64,254,'#f0dcc0','#d9bf98',o),252,280)
 +c.pic('A',216,52,74,76,'frame')
 +B(304,34,88,130,'#f3dcc0')+B(311,41,74,116,'#182a5e')+P('M360 60a20 20 0 1 0 10 34a24 24 0 0 1-10-34z','#fff0c4')+[[324,60],[330,96],[352,130],[322,136]].map(p=>sym(4,p[0],p[1],.35,'#fff')).join('')+P('M348 41V157M311 99H385',0,'#f3dcc0',4)+P('M298 28h28q0 90-20 142h-8zM398 28h-28q0 90 20 142h8z','#e5744f')+B(294,22,108,7,BR)
 +c.lamp(346,322,296,262)
 +c.host('bedside',306,318,84,92,B(306,320,84,10,D)+B(312,330,72,78,W)+B(318,336,60,40,c.open?DK:D,3)+C(348,394,4,BR),[348,356])
 +B(378,340,16,180,D,6)+B(110,372,14,150,D,6)+B(122,420,262,96,'#f6efe4',10)+P('M300 400q34-16 74 0v34h-74z','#fff')+P('M122 432h196q10 0 10 10v72q0 14-12 14H122z','#a84f6d')
 +c.pic('B',146,440,144,80,'quilt')+c.text(236,396,64,36,book(268,430,.7))
 +c.host('doll',4,446,106,118,P('M8 482L56 448L104 482z','#c2462f')+B(14,482,84,80,'#fbe3c0')+(c.open?B(20,488,72,68,DK):rng2(6,i=>B(23+i%3*25,492+(i/3|0)*38,16,20,'#5b8fd6',1)))+P('M10 562h92',0,D,5),[56,524]),
music:(c,W,D)=>B(0,0,400,430,c.w1)+rng2(6,i=>P(`M${i*80-20} 40q30 30 0 60q-30-30 0-60M${i*80+20} 150q30 30 0 60q-30-30 0-60M${i*80-20} 260q30 30 0 60q-30-30 0-60`,c.w2))+B(0,418,400,162,'#a4683c')+boards('#7d4a26')+B(0,410,400,10,W)
 +P('M0 0H400V34q-25 30-50 0t-50 0t-50 0t-50 0t-50 0t-50 0t-50 0t-50 0z','#7b2f45')+P('M0 34q25 30 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0',0,BR,4)
 +c.host('bells',114,62,176,84,P('M118 72H286',0,D,8)+rng2(5,i=>{const x=136+i*33,s=1.15-i*.13;return P(`M${x} 74v10`,0,D,3)+P(`M${x-14*s} ${84+34*s}q4-6 4-18q0-16 ${10*s}-16q${10*s} 0 ${10*s} 16q0 12 4 18z`,BR)+C(x,86+36*s,4,'#8a5a1c')}))
 +c.host('sheets',8,206,92,214,B(12,214,84,200,W)+B(6,206,96,11,D)+(c.open?B(20,224,68,180,DK)+P('M20 284h68M20 344h68',0,W,5):rng2(5,i=>B(20,224+i*37,68,31,D,2)+P(`M46 ${240+i*37}h16`,0,BR,3))),[54,314])
 +c.pic('B',16,96,76,78,'frame')
 +c.exit(114,168,84,252,o=>door1(122,178,68,236,'#e9d2a6','#cfae72',o),156,290)
 +c.pic('A',212,166,76,98,'pin')+c.pic('C',306,82,80,70,'frame')
 +c.host('cello',304,166,88,220,P('M340 172h20v50q26 6 26 34q0 16-10 24q18 14 18 44q0 46-44 46t-44-46q0-30 18-44q-10-8-10-24q0-28 26-34z','#4a3a34')+P('M344 178h12v52q22 6 22 28q0 16-12 24q20 12 20 42q0 38-36 38z',c.open?DK:'#6b564c')+P('M306 320h-6v18h6',0,BR,3),[350,244])
 +c.host('piano',206,330,190,196,P('M212 392q0-54 60-54h40q20 0 36 18t46 18V424H212z',W)+P('M212 392q0-54 60-54h40q20 0 36 18t46 18',0,'#ffffff30',4)+P('M230 384L372 296l20 74q-30 0-44-16t-36-16h-40q-32 0-42 46z',D)+B(206,420,190,18,D)+B(214,408,174,14,'#fffdf5')+rng2(14,i=>P(`M${226+i*12} 408v14`,0,'#999',1)+(i%7===2||i%7===6?'':B(223+i*12,408,6,8,INK)))+B(222,438,13,86,D)+B(370,438,13,86,D)+B(296,438,12,72,D)+P('M288 510h28',0,BR,4))
 +c.text(122,430,76,130,P('M160 480V556M160 536l-22 22M160 536l22 22',0,D,5)+P('M126 474l8-40h56l8 40z',D)+book(161,466,.62))
 +c.host('gram',6,418,108,150,B(18,520,74,42,'#a4633b',4)+B(12,556,86,9,'#64351e')+'<ellipse cx="55" cy="520" rx="34" ry="8" fill="#1a1210"/>'+P('M80 516q18-10 8-34L68 474',0,BR,6)+P('M76 480Q40 470 14 424q46-8 72 14q10 20-10 42z',BR)+P('M14 424q46-8 72 14q-40 16-72-14z','#a8752f')),
library:(c,W,D)=>B(0,0,400,430,c.w1)+B(0,418,400,162,'#4a2a1c')+boards('#331a0f')
 +[[6,150],[250,144]].map(([x,w],q)=>B(x,14,w,406,W)+B(x+7,22,w-14,392,'#2a130b')+[84,146,208,270,332,404].map((y,i)=>books(x+9,y,w-18,46,i*5+q*3+1)+B(x+7,y,w-14,7,W)).join('')).join('')+B(0,6,400,10,D)
 +c.pic('A',166,46,74,74,'frame')
 +c.exit(158,152,90,268,o=>door1(168,162,70,252,W,D,o),203,280)
 +c.host('shelf',12,150,138,64,B(13,153,136,55,'#160a06')+B(13,208,136,8,BR),[0,0],0,c.rack(81,208,.86,26))
 +c.pic('B',262,92,120,62,'pin')
 +c.host('safe',282,218,84,56,B(286,220,76,52,'#4a5a62',4)+B(291,225,66,42,c.open?DK:'#6b7d86',3),[324,246])
 +P('M112 30l-34 390M136 30l-34 390'+rng2(9,i=>`M${108-i*3.7} ${62+i*42}h24`),0,'#d9a45b',5)
 +c.lamp(364,372,240,96)
 +c.host('desk',268,370,130,118,B(268,372,130,11,D)+B(274,383,50,98,W)+B(342,383,50,98,W)+B(324,383,18,26,W)+B(279,390,40,38,c.open?DK:D,2)+B(279,434,40,38,D,2)+B(347,390,40,38,D,2)+B(347,434,40,38,D,2)+P('M284 372q4-26 22-30q-6 14-16 30z','#fff'),[300,408])
 +c.host('globe',6,410,98,154,C(54,470,42,'#4f93a8')+P('M30 450q14-22 34-12q4 14-10 18t-6 22q-22-4-18-28zM66 470q18-8 24 4q-4 22-18 24q-10-12-6-28z','#7fb08a')+P('M22 428A56 56 0 1 0 96 506',0,BR,6)+P('M54 524v22',0,D,8)+B(26,544,56,12,D,5),[56,474])
 +c.host('chess',112,440,142,112,P('M118 480L146 446H222L250 480z','#f0dcc0')+rng2(4,r=>rng2(6,i=>(r+i)%2?'':(()=>{const y=k=>446+34*k/4,X=(k,yy)=>184+(k-3)*(12.6+(yy-446)*.27);return P(`M${X(i,y(r))} ${y(r)}H${X(i+1,y(r))}L${X(i+1,y(r+1))} ${y(r+1)}H${X(i,y(r+1))}z`,'#6b3a28')})()))+B(118,480,132,8,W)+P('M130 488v58M238 488v58',0,D,9)+[[160,470,'#fff8ea'],[206,476,INK],[190,458,'#fff8ea'],[226,466,INK]].map(p=>P(`M${p[0]-7} ${p[1]}l4-16-5-9 5 3 3-7 3 7 5-3-5 9 4 16z`,p[2],'#0006',1)).join(''))
 +c.text(108,340,56,76,P('M136 384v34M120 420h32',0,D,7)+P('M110 384l8-24h36l8 24z',D)+book(136,380,.62))
 +c.pic('C',270,504,122,60,'mat'),
glasshouse:(c,W,D)=>B(0,0,400,430,c.w1)+B(0,170,400,260,c.w2)+C(310,96,26,'#fff4dc')+P('M0 330q70-70 140-20t130-30t130 20V430H0z','#7fae8a')+P('M0 372q60-40 130-10t130-10t140 6V430H0z','#4f8a68')
 +P('M200-10L-10 96V430M200-10L410 96V430M200-10V430M100 40V430M300 40V430M0 96H400M0 200H400M0 304H400',0,'#f6efe4',6)+B(0,414,400,166,'#8a6a52')+P('M0 450H400M0 492H400M0 540H400M50 414v36M140 414v36M230 414v36M320 414v36M90 450v42M190 450v42M290 450v42M40 492v48M150 492v48M260 492v48M370 492v48',0,'#6b4f3a',3)
 +[[30,60],[128,44],[262,50],[372,70]].map(([x,l],k)=>P(`M${x} 0q10 ${l/2} 0 ${l}`,0,'#3f7a52',3)+[.4,.7,1].map((f,i)=>`<ellipse cx="${x+(i%2?-8:9)}" cy="${l*f}" rx="11" ry="6" fill="${(i+k)%2?'#5fae6a':'#3f8a5c'}"/>`).join('')).join('')
 +c.exit(218,168,82,250,o=>B(222,172,74,246,'#f6efe4')+(o?B(229,179,60,239,'#ffd98f'):B(229,179,60,239,'#cfeaf0')+P('M259 179v239M229 240h60M229 360h60',0,'#f6efe4',5)),259,300)
 +c.pic('A',14,116,78,76,'frame')+c.pic('B',110,112,78,78,'pin')
 +c.row(96,330,118,.62)+B(88,330,132,10,W)+B(96,340,9,96,D)+B(203,340,9,96,D)+B(96,410,116,8,D)
 +c.host('seeds',112,350,82,60,B(116,362,74,48,W,3)+B(113,354,80,13,c.open?DK:D,3)+(c.open?P('M116 356l4-14h66l4 14z',D):''),[153,390])
 +c.host('pump',4,244,82,196,P('M24 440V270h34v40h20v60H46v70',0,'#5b7f86',12)+P('M24 330h22v40',0,'#7fa3aa',10)+C(24,270,10,'#3f5d64')+C(58,310,10,'#3f5d64')+C(46,370,10,'#3f5d64')+C(24,392,13,'none','#c2462f',5)+P('M24 379v26M11 392h26',0,'#c2462f',3))
 +c.host('cab',308,196,88,226,B(310,206,84,210,W)+B(305,197,94,11,D)+(c.open?B(318,216,68,190,DK)+P('M318 310h68',0,D,5):B(317,215,33,192,D,3)+B(354,215,33,192,D,3)),[352,300])
 +c.host('sundial',306,420,88,142,P('M334 480h36l6 74h-48z','#b8b0a0')+B(322,552,60,10,'#8f8778',3)+B(330,474,44,8,'#8f8778',3),[352,456])
 +c.host('beds',92,440,206,112,P('M96 548L112 470H280L296 548z','#5b3a28')+P('M88 548h216v12H88zM104 462h184v9H104z',W)+rng2(16,i=>{const r=i>>2,x=196+(i%4-1.5)*(40+r*4),y=484+r*18;return c.open||i%3===0?flower(5+i%2,['#ff6a55','#ffd25e','#b79bff','#fff4e6'][i%4],x,y-4,10):C(x,y,3.5,'#3a2214')}))
 +c.text(6,498,78,66,B(10,534,68,30,W)+P('M10 544h68M10 554h68',0,D,2)+book(44,534,.72))+c.pic('C',102,196,92,58,'cloth'),
cellar:(c,W,D)=>B(0,0,400,430,c.w1)+rng2(13,r=>rng2(8,i=>`<rect x="${i*56-(r%2)*28+2}" y="${r*34+2}" width="52" height="30" rx="5" fill="${(r*5+i*3)%4?c.w1:c.w2}" stroke="#0003" stroke-width="2"/>`))
 +P('M0 0H400V60Q300 10 200 60Q100 10 0 60z','#2d262b')+P('M190 60h20V430h-20z','#3f363c')+P('M0 60Q100 10 200 60Q300 10 400 60',0,'#4b4046',9)
 +B(0,418,400,162,'#4b4046')+P('M0 452H400M0 494H400M0 540H400M70 418v34M170 418v34M280 418v34M120 452v42M230 452v42M340 452v42M60 494v46M180 494v46M300 494v46',0,'#332a30',3)
 +P('M200 0v84',0,'#1a1210',3)+P('M184 84h32l8 34h-48z',BR)+P('M176 118L120 420H280L224 118z','#ffd98f1c')
 +c.pic('A',18,64,82,76,'chalk')+c.pic('B',114,66,64,70,'pin')
 +c.host('wine',10,158,172,104,B(14,162,164,96,D,4)+B(20,168,152,84,'#1a1210')+B(20,238,152,14,W),[0,0],0,c.rack(96,238,1,31))
 +c.host('fuse',224,150,62,86,B(228,154,54,78,'#8a9490',4)+B(233,159,44,68,c.open?DK:'#a9b3ae',2)+P('M255 154V60',0,'#1a1210',4),[255,192])
 +c.host('seal',294,72,100,100,C(344,122,46,'#8d8088')+C(344,122,36,'#6f636b')+C(344,122,25,'#8d8088')+C(344,122,13,c.open?DK:'#5b5057')+P('M344 76v10M312 110l8 4M362 140l6 6',0,'#ffd98f',5))
 +c.exit(292,196,104,228,o=>P('M296 424V250a48 48 0 0 1 96 0V424z','#2d262b')+P('M304 424v-22h20v-24h20v-24h20v-24h20v94z',o?'#ffd98f':'#7b6f76')+(o?'':P(rng2(5,i=>`M${308+i*18} 216V424`)+'M296 300h96M296 380h96',0,'#141012',5)),344,340)
 +c.host('barrels',6,282,192,146,[[52,1],[118,.82],[170,.64]].map(([x,s])=>`<g transform="translate(${x} 426) scale(${s})">${P('M-34 0q-14-66 0-132h68q14 66 0 132z',W)+P('M-41-40h82M-41-94h82M-36-124h72M-36-10h72',0,D,8)+P('M-14-130v128M14-130v128',0,D,1.5)}${C(0,-28,6,BR)}</g>`).join(''))
 +c.host('crate',18,462,120,102,B(22,472,112,88,W)+P('M22 486h112M22 546h112M36 472v88M120 472v88',0,D,9)+(c.open?B(26,466,104,12,DK):B(18,464,120,12,D)),[78,516])
 +c.text(206,470,84,84,B(214,520,64,8,W)+P('M222 528v32M270 528v32',0,D,7)+book(246,519,.78))+c.pic('C',146,500,56,52,'pin'),
attic:(c,W,D)=>B(0,0,400,440,c.w1)+rng2(12,i=>P(`M0 ${i*38+10}H400`,0,c.w2,3))+P('M0 0H400V210L200 6L0 210z','#33211a')+P('M-6 216L200 8L406 216',0,'#5d3b29',16)
 +B(0,428,400,152,'#6b452f')+boards('#4a2d1c')+B(0,422,400,8,D)
 +C(200,132,50,'#5d3b29')+C(200,132,41,'url(#dusk)')+P('M200 91V173M159 132H241',0,'#5d3b29',5)
 +c.host('bulbs',84,60,232,52,P('M88 122Q130 90 166 84Q200 40 234 84Q270 90 312 122',0,'#2c1a12',3)+[[96,118],[118,104],[142,92],[166,84],[200,62],[234,84],[258,92],[282,104],[304,118]].map((p,i)=>C(p[0],p[1]+7,6.5,c.open||i%2?'#ffd25e':'#8d7258')).join(''))
 +c.row(136,250,128,.5)+B(126,250,148,9,'#5d3b29')
 +c.pic('A',34,196,74,70,'frame')+c.pic('B',288,190,72,66,'frame')
 +c.host('cases',132,280,138,66,'',[0,0],0,c.rack(201,350,.9,29))
 +c.host('drawers',126,350,150,84,B(130,350,142,80,W)+B(124,346,154,8,D)+B(136,359,62,30,c.open?DK:D,3)+B(204,359,62,30,D,3)+B(136,394,130,30,D,3)+[[235,374],[170,409],[232,409]].map(p=>C(p[0],p[1],3.5,BR)).join(''),[167,374])
 +c.host('theatre',8,288,110,138,P('M14 326L63 292L112 326z','#7b2f45')+B(14,326,98,96,'#a84f6d')+B(24,336,78,70,c.open?DK:'#f3c9a4')+P('M24 336h22q-2 40-22 70zM102 336h-22q2 40 22 70z','#c2462f')+B(14,408,98,15,'#7b2f45')+P('M20 326h86',0,BR,4))
 +c.host('scope',284,268,112,162,P('M344 344L312 428M344 344L376 428M344 344V428',0,D,7)+`<g transform="rotate(-32 344 334)">${B(292,320,70,26,BR,4)+B(356,325,36,16,'#a8752f',3)+B(284,316,12,34,'#a8752f',3)}</g>`+C(344,342,8,D))
 +c.host('trunk',112,456,146,104,B(116,486,138,72,W,5)+P(c.open?'M116 486l8-36h122l8 36z':'M116 488v-14q0-16 16-16h106q16 0 16 16v14z',D)+(c.open?B(120,482,130,10,DK):'')+P('M140 '+(c.open?486:460)+'V558M230 '+(c.open?486:460)+'V558',0,BR,6),[185,520])
 +c.text(18,470,80,86,P('M22 548l10-44h56l8 44z','#a4633b')+[0,1,2].map(i=>P(`M${28+i*4} ${500-i*8}h54v20h-54z`,i%2?'#f6e7cf':'#fffaf0','#b98a72',1.5)).join('')+P('M60 480v42',0,'#c2462f',4))
 +c.exit(272,466,124,92,o=>P('M292 470h92l12 86H276z','#3a2217')+(o?P('M298 478h80l9 70H285z','#ffd98f')+P('M320 478l-8 70M356 478l8 70M317 494h42M315 512h46M313 530h50',0,'#8a5a34',5):P('M298 478h80l9 70H285z','#a4633b')+P('M325 478l-5 70M352 478l5 70',0,'#7a4627',3)),336,508)+c.pic('C',84,132,60,56,'pin')};

/* draws one room; tap = false for the small ones on the map */
function scene(L,st,tap){const R=ROOMS[L.room],pal=R.pal[(L.house-1)%R.pal.length],off=i=>'part'in L.need[i]&&!st.fit[i],iD=L.locks.length-1;
 const spot=(o,l,x,y,w,h,s)=>tap?`<g data-o="${o}" role="button" tabindex="0" aria-label="${l}">${s}<rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></g>`:s;
 let beam='';
 const c={w1:pal[0],w2:pal[1],
  text:(x,y,w,h,a)=>spot('book',cap(R.text),x,y,w,h,a),
  row:(x,y,w,k)=>spot('sill',cap(R.row),x-6,y-70,w+12,80,L.row?`<g transform="translate(${x} 0)">${rowOf(L.row,w,y,k*(L.row.items.length>4?.88:1))}</g>`:`<g transform="translate(${x} ${y})">${[.22,.78].map(f=>`<g transform="translate(${w*f} 0) scale(${k})">${thing('vase',{c:R.wood},0)}</g>`).join('')}</g>`),
  lamp:(x,y,tx,ty)=>{if(st.lamp){const p=PICS[L.room];beam=P(`M${x-22} ${y-35}L${p[0]} ${p[1]+p[3]}V${p[1]}H${p[0]+p[2]}z`,'#ff4b3e55').replace('<path','<path pointer-events="none"')}return spot('lamp','Lamp',x-36,y-64,58,66,lampArt(x,y,st.lamp))},
  exit:(x,y,w,h,f,px,py)=>spot('l'+iD,'The way out',x,y,w,h,f(!!st.open[iD])+(st.open[iD]?'':plate(L.locks[iD],px,py,0)+('part'in L.need[iD]?C(px,py+28,8,BR)+P(`M${px} ${py+25}v8`,0,'#33230a',4):''))),
  pic:(s,x,y,w,h,k)=>{if(R.nopic?.includes(s)||w<2)return'';const red=s==='A'&&st.lamp,sp=red?L.hidden:L.pics[s],ink=k==='chalk'||red?'#fff':INK,bg=red?'#c42a22':k==='chalk'?'#3a3338':'#f6e7cf';let f;
   if(k==='mat')f=P(`M${x+16} ${y}H${x+w-16}L${x+w} ${y+h}H${x}z`,'#b8453a')+(sp?`<g transform="translate(${x+w*.16} ${y+4}) scale(${w*.68/260} ${(h-8)/200})">${B(0,0,260,200,bg)}${clueArt(sp,ink)}</g>`:P(`M${x+26} ${y+8}H${x+w-26}L${x+w-16} ${y+h-8}H${x+16}z`,0,'#ffc58a',3));
   else if(k==='quilt')f=B(x-4,y-4,w+8,h+8,'#f0c6b4',4)+(sp?B(x,y,w,h,bg)+mini(sp,x+4,y+3,w-8,h-6,ink):rng2(24,i=>B(x+i%6*w/6,y+(i/6|0)*h/4,w/6,h/4,['#f6e7cf','#e8bd5c','#7fc4c0','#e5744f','#8d6bb0'][(i*7+(i/6|0))%5])));
   else{f=k==='cloth'?B(x,y,w,h,'#fffaf0',2)+P(`M${x} ${y+h-7}h${w}M${x} ${y+7}h${w}`,0,'#d9573a',3):k==='chalk'?B(x,y,w,h,'#7a5a42',3)+B(x+5,y+5,w-10,h-10,bg):k==='pin'?B(x+3,y+4,w,h,SH)+B(x,y,w,h,bg)+C(x+w/2,y+4,3.5,'#c2462f'):B(x+4,y+6,w,h,SH)+B(x,y,w,h,BR)+B(x+5,y+5,w-10,h-10,bg);
    f+=sp?mini(sp,x+6,y+8,w-12,h-16,ink):k==='cloth'?P(`M${x+w/2} ${y+18}V${y+h-18}`,0,'#7fc4c0',4):k==='chalk'?P(`M${x+18} ${y+h-20}q14-30 26-8t20-12`,0,'#fff8',3):`<svg x="${x+5}" y="${y+5}" width="${w-10}" height="${h-10}" viewBox="0 0 260 200" preserveAspectRatio="xMidYMid ${L.dec[s]==='moth'?'meet':'slice'}">${decor(L.dec[s])}</svg>`}
   return spot('p'+s,cap(R.pics[s]),x,y,w,h,f)},
  rack:(x,y,s,g)=>{const i=L.locks.findIndex(l=>l.t==='rack'),k=POOLS[R.pool][0];const a=i<0?['','','','']:st.in[i]||L.locks[i].init;return a.map((n,q)=>i>=0&&off(i)&&n===L.locks[i].ans[1]?'':`<g transform="translate(${x+(q-(a.length-1)/2)*g} ${y}) scale(${s})">${shelfThing(k,i<0?['#8a8f8a','#a9a294'][q%2]:L.locks[i].cols[n])}</g>`).join('')}};
 /* host art is written before its state is known, so each call looks it up by id */
 let cur=null;Object.defineProperty(c,'open',{get:()=>cur});
 c.host=(id,x,y,w,h,a,pl,ob,extra='')=>{const i=L.locks.findIndex(l=>l.slot===id),l=L.locks[i],o=i>=0&&st.open[i];if(w<2)return'';let s=a+extra;
  if(o&&ob)s+=B(ob[0],ob[1],ob[2],ob[3],DK,4);
  if(l&&!o&&pl&&pl[0]&&l.t!=='clock')s+=plate(l,pl[0],pl[1],off(i));
  if(pl&&pl[0]&&(l?l.t==='clock':R.hosts[id][1][0]==='clock')){const t=i>=0&&st.in[i]||[12,0];s+=face(pl[0],pl[1],30,t[0],t[1],i<0||!off(i))}
  return spot(i>=0?'l'+i:'h'+id,R.hosts[id][0],x,y,w,h,s)};
 const real=SC[L.room],src=c.host;
 /* two passes: find the order in which hosts are drawn, then draw with the right open state */
 const ids=[];c.host=(id)=>{ids.push(id);return''};real(c,R.wood,R.dark);
 let k=0;const isOpen=id=>{const i=L.locks.findIndex(l=>l.slot===id);return i>=0&&!!st.open[i]};
 const nextOpen=()=>cur=ids[k]!=null&&isOpen(ids[k]);
 c.host=(...a)=>{const r=src(...a);k++;nextOpen();return r};nextOpen();
 return real(c,R.wood,R.dark)+beam}
const PICS={bedroom:[216,52,74,76],library:[166,46,74,74]};
