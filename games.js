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
 text:'One criminal is hiding in a long list of names. Every clue is about letters, last names or family ties. Finish one clue to open the next, until one name is left.',
 facts:['Endless','20 to 100 suspects','Case codes to share'],key:'last-suspect-v1',
 files:['games/suspect/index.html','games/suspect/cases.js','games/suspect/app.js'],fonts:['https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Barlow+Semi+Condensed:wght@500;600;700&display=swap'],
 progress:s=>{const n=Object.values(s.won).reduce((a,b)=>a+b,0),o=s.cur&&!s.cur.done;return[n?`${n} case${n===1?'':'s'} solved`:'',o?'1 open':''].filter(Boolean).join(', ')}},
{id:'dig-deeper',name:'Dig deeper',src:'games/dig/index.html',cover:'covers/dig.jpg',alt:'A smiling yellow drill tunneling down past copper, silver and gold',
 text:'Any right answer scores, but rare ones take you deepest. Practice without end, see the answers you missed, and study the best ones until they stick.',
 facts:['Over 800 prompts','6,500 answers','Study mode'],key:'dig-deeper-v1',
 files:['games/dig/index.html','games/dig/bank.js','games/dig/core.js','games/dig/import.js','games/dig/app.js'],fonts:['https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@600;700;800&display=swap'],
 progress:s=>s.n?`${s.n} prompt${s.n===1?'':'s'} answered`:''},
{id:'tall-grass',name:'Tall grass trivia',src:'games/pokemon/index.html',cover:'covers/grass.jpg',alt:'A wooden signpost with question marks standing in tall green grass',
 text:'A fan-made Pokémon quiz that never runs out. Work out who’s hiding from clues, then test yourself on evolutions, regions and types.',
 facts:['All 1,025 Pokémon','Choose your regions','Keeps your streak'],key:'tall-grass-v1',
 files:['games/pokemon/index.html','games/pokemon/dex.js','games/pokemon/facts.js','games/pokemon/quiz.js','games/pokemon/app.js'],fonts:['https://fonts.googleapis.com/css2?family=Titan+One&family=Figtree:wght@500;600;700;800&display=swap'],
 progress:s=>{const n=Object.keys(s.found||{}).length;return s.n?`${s.n} answered, ${n} Pokémon found`:''}},
{id:'back-room',name:'The back room',src:'games/poker/index.html',cover:'covers/poker.jpg',alt:'A red card table with the ace and king of spades and a stack of gold chips',
 text:'Texas hold’em and Ultimate Texas hold’em with play chips. Take on the dealer, sit with bots, or open a room and share the code. Out of chips? Cook, clean or puzzle your way back in.',
 facts:['Play with friends','Two kinds of hold’em','Four ways to earn chips'],key:'back-room-v1',
 files:['games/poker/index.html','games/poker/engine.js','games/poker/room.js','games/poker/work.js','games/poker/chores.js','games/poker/app.js'],fonts:['https://fonts.googleapis.com/css2?family=Limelight&family=Hanken+Grotesk:wght@500;600;700;800&display=swap'],
 progress:s=>s.hands?`${(s.chips||0).toLocaleString()} chips, ${s.hands} hand${s.hands===1?'':'s'} played`:''}
];
