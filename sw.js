/* Offline play. Online, everyone always gets the newest files; the saved copy is only used with no connection.
   The list of game files comes from games.js, so a new game works offline as soon as it is listed there. */
importScripts('games.js');
const C='shelf-v1',FONTS=['https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&family=Young+Serif&display=swap',...GAMES.flatMap(g=>g.fonts||[])];
const FILES=['./','games.js','bar.js','icon.svg','icon-180.png','icon-512.png','site.webmanifest',...GAMES.flatMap(g=>[g.cover,...g.files])];
/* a stored redirect cannot answer a page load, so keep a clean copy */
const clean=async r=>r.redirected?new Response(await r.blob(),{status:200,headers:{'content-type':r.headers.get('content-type')||''}}):r;
const store=async()=>{const c=await caches.open(C);
 const got=await Promise.all(FILES.map(async f=>{const u=new URL(f,registration.scope).href,r=await fetch(u,{cache:'no-cache'});if(!r.ok)throw Error(f);return[u,await clean(r)]}));
 for(const[u,r]of got)await c.put(u,r);
 for(const F of FONTS)try{const r=await fetch(F),t=await r.clone().text();await c.put(F,r);await Promise.all([...new Set([...t.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))].map(async u=>{if(!await c.match(u))await c.put(u,await fetch(u))}))}catch(e){}};
self.addEventListener('install',e=>e.waitUntil(store().then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('shelf-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('message',e=>{if(e.data==='refresh')e.waitUntil(store().catch(()=>{}))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(q.method!=='GET'||!(u.origin===location.origin||font))return;
 e.respondWith((async()=>{const c=await caches.open(C);
  const saved=async()=>await c.match(q.url,{ignoreSearch:!font,ignoreVary:true})||await c.match(u.origin+u.pathname.replace(/\/$/,'')+'/index.html',{ignoreVary:true})||(u.pathname.endsWith('/index.html')&&await c.match(u.origin+u.pathname.slice(0,-10),{ignoreVary:true}));
  if(font){const s=await saved();if(s)return s}
  const net=fetch(q);
  /* a very weak signal should not leave a blank page */
  const slow=new Promise(r=>setTimeout(r,4000)).then(async()=>await saved()||net);
  try{return await Promise.race([net,slow])}catch(x){return await saved()||Response.error()}})())});
