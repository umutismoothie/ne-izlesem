const CACHE='ne-izlesem-48b4e46d',FILES=["./", "fonts.css", "manifest.webmanifest", "watchlist.json", "top500.json", "icon-192.png", "fonts/antonio-latin-700-normal.woff2", "fonts/antonio-latin-ext-700-normal.woff2", "fonts/golos-text-latin-400-normal.woff2", "fonts/golos-text-latin-500-normal.woff2", "fonts/golos-text-latin-600-normal.woff2", "fonts/golos-text-latin-ext-400-normal.woff2", "fonts/golos-text-latin-ext-500-normal.woff2", "fonts/golos-text-latin-ext-600-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ne-izlesem-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Network first, so a new watchlist.json shows up at once; the cache answers when offline.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // Pages may be cached for minutes by the host: ask for the current one each time the app opens.
  e.respondWith((e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
