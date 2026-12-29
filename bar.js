/* The strip along the top of every game: one way back to the shelf. Each game is its own page. */
(()=>{if(window.top!==window.self)return;
const H=48,d=document,s=d.createElement('style'),n=d.createElement('nav');
s.textContent=`:root{--bar:${H}px}html{height:auto!important;padding-top:${H}px;scroll-padding-top:${H}px}body{height:calc(100vh - ${H}px)!important;height:calc(100dvh - ${H}px)!important}
#allgames{position:fixed;left:0;right:0;top:0;height:${H}px;z-index:8;display:flex;align-items:center;gap:12px;padding:0 10px;background:#4a1d3a;color:#fff6e6;font:600 15px/1.2 Figtree,system-ui,sans-serif}
#allgames a{display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:0 14px;border-radius:9px;background:#ffffff24;color:inherit;text-decoration:none;font-weight:700;font-size:16px;flex:none}#allgames a:focus-visible{outline:3px solid #f2a33c;outline-offset:2px}
#allgames span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`;
n.id='allgames';n.innerHTML='<a href="../../"><svg width="9" height="15" viewBox="0 0 9 15" aria-hidden="true"><path d="M8 1L2 7.500 8 14" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>All games</a><span></span>';n.lastChild.textContent=d.title;
d.head.append(s);d.documentElement.insertBefore(n,d.body)})();
