/* Regions, and hand-written facts about them. */
const TYPES=['','Normal','Fighting','Flying','Poison','Ground','Rock','Bug','Ghost','Steel','Fire','Water','Grass','Electric','Psychic','Ice','Dragon','Dark','Fairy'];
const TCOL=['','#6b6b5c','#a8322b','#5a6fb8','#86399a','#94672a','#7d6b2c','#65790f','#5a4783','#55677c','#c74a16','#2563b8','#2c7a3a','#947000','#c2356a','#20797f','#4a35c4','#4b3a33','#b03f8c'];
/* n name, g generation, games, prof, foe villain team, champ, land it is based on, lead first partner choices, gym leaders and their types */
const REG=[
{n:'Kanto',g:1,games:'Red and Blue',prof:'Professor Oak',foe:'Team Rocket',champ:'Blue',home:'Pallet Town',land:'the Kantō area of Japan, around Tokyo',lead:[1,4,7],gym:{Brock:6,Misty:11,'Lt. Surge':13,Erika:12,Koga:4,Sabrina:14,Blaine:10,Giovanni:5}},
{n:'Johto',g:2,games:'Gold and Silver',prof:'Professor Elm',champ:'Lance',home:'New Bark Town',land:'western Japan, around Kyoto and Osaka',lead:[152,155,158],gym:{Falkner:3,Bugsy:7,Whitney:1,Morty:8,Chuck:2,Jasmine:9,Pryce:15,Clair:16}},
{n:'Hoenn',g:3,games:'Ruby and Sapphire',prof:'Professor Birch',foe:'Team Magma and Team Aqua',champ:'Steven',home:'Littleroot Town',land:'the Japanese island of Kyushu',lead:[252,255,258],gym:{Roxanne:6,Brawly:2,Wattson:13,Flannery:10,Norman:1,Winona:3,'Tate and Liza':14,Juan:11}},
{n:'Sinnoh',g:4,games:'Diamond and Pearl',prof:'Professor Rowan',foe:'Team Galactic',champ:'Cynthia',home:'Twinleaf Town',land:'the Japanese island of Hokkaido',lead:[387,390,393],gym:{Roark:6,Gardenia:12,Maylene:2,'Crasher Wake':11,Fantina:8,Byron:9,Candice:15,Volkner:13}},
{n:'Unova',g:5,games:'Black and White',prof:'Professor Juniper',foe:'Team Plasma',champ:'Alder',home:'Nuvema Town',land:'New York City',lead:[495,498,501],gym:{Lenora:1,Burgh:7,Elesa:13,Clay:5,Skyla:3,Brycen:15,Drayden:16}},
{n:'Kalos',g:6,games:'X and Y',prof:'Professor Sycamore',foe:'Team Flare',champ:'Diantha',home:'Vaniville Town',land:'France',lead:[650,653,656],gym:{Viola:7,Grant:6,Korrina:2,Ramos:12,Clemont:13,Valerie:18,Olympia:14,Wulfric:15}},
{n:'Alola',g:7,games:'Sun and Moon',prof:'Professor Kukui',foe:'Team Skull',land:'Hawaii',lead:[722,725,728]},
{n:'Galar',g:8,games:'Sword and Shield',prof:'Professor Magnolia',foe:'Team Yell',champ:'Leon',home:'Postwick',land:'Great Britain',lead:[810,813,816],gym:{Milo:12,Nessa:11,Kabu:10,Bea:2,Allister:8,Opal:18,Gordie:6,Melony:15,Piers:17,Raihan:16}},
{n:'Paldea',g:9,games:'Scarlet and Violet',foe:'Team Star',champ:'Geeta',land:'Spain and Portugal',lead:[906,909,912],gym:{Katy:7,Brassius:12,Iono:13,Kofu:11,Larry:1,Ryme:8,Tulip:14,Grusha:15}},
{n:'Hisui',g:8,games:'Legends: Arceus',prof:'Professor Laventon',home:'Jubilife Village'}];
/* Hisui's own seven sit inside generation 8. Two that began in Pokémon GO, and the later add-on lands, are left out of region questions. */
const regOf=i=>i>=899&&i<=905?9:i===808||i===809||i>1010?-1:DEX[i-1][3]-1;
