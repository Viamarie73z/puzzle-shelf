/* Every game on the site. To add one: put its files in games/NAME/, a cover (900 x 1125) in covers/, and a block here.
   files lists everything the game needs, so it can be saved for offline play.
   progress(save) is optional: it turns the game's own saved data into a short line. */
const GAMES=[
{id:'house-of-locked-rooms',name:'The house of locked rooms',src:'games/house/index.html',cover:'covers/house.jpg',alt:'A cutaway house at night with nine locked rooms',
 text:'Nine rooms, every one locked. Pour, tune, weigh and reason your way out, then find the attic. Each house builds new puzzles, so it never runs out.',
 facts:['Endless','33 kinds of puzzle','Save codes'],key:'locked-rooms-v1',
 files:['games/house/index.html','games/house/gen.js','games/house/draw.js','games/house/hints.js','games/house/app.js'],
 progress:s=>{const d=Object.values(s.house.rooms).filter(r=>r.done).length;return s.house.n>1||d||Object.values(s.house.rooms).some(r=>r.st)?`House ${s.house.n}, ${d} of 9 rooms escaped`:''}},
{id:'the-last-suspect',name:'The last suspect',src:'games/suspect/index.html',cover:'covers/suspect.jpg',alt:'Five shadowy figures in a police line-up, one of them red',
 text:'One criminal is hiding in a long list of names. Every clue is about letters, last names or family ties. Cross out everyone who doesn’t fit until one is left.',
 facts:['Endless','20 to 100 suspects','Case codes to share'],key:'last-suspect-v1',
 files:['games/suspect/index.html','games/suspect/cases.js','games/suspect/app.js'],fonts:['https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Barlow+Semi+Condensed:wght@500;600;700&display=swap'],
 progress:s=>{const n=Object.values(s.won).reduce((a,b)=>a+b,0),o=s.cur&&!s.cur.done;return[n?`${n} case${n===1?'':'s'} solved`:'',o?'1 open':''].filter(Boolean).join(', ')}}
];
