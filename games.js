/* Every game on the site. To add one: put its files in games/NAME/, a cover (900 x 1125) in covers/, and a block here.
   files lists everything the game needs, so it can be saved for offline play.
   progress(save) is optional: it turns the game's own saved data into a short line. */
const GAMES=[
{id:'house-of-locked-rooms',name:'The house of locked rooms',src:'games/house/index.html',cover:'covers/house.jpg',alt:'A cutaway house at night with nine locked rooms',
 text:'Nine rooms, every one locked. Pour, tune, weigh and reason your way out, then find the attic. Each house builds new puzzles, so it never runs out.',
 facts:['Endless','33 kinds of puzzle','Save codes'],key:'locked-rooms-v1',
 files:['games/house/index.html','games/house/gen.js','games/house/draw.js','games/house/hints.js','games/house/app.js'],
 progress:s=>{const d=Object.values(s.house.rooms).filter(r=>r.done).length;return s.house.n>1||d||Object.values(s.house.rooms).some(r=>r.st)?`House ${s.house.n}, ${d} of 9 rooms escaped`:''}}
];
