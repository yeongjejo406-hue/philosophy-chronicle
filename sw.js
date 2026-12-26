const V='mureum-4b84ccc182',F=["./", "app.css", "app.js", "data.js", "fonts/arab.woff2", "fonts/deva.woff2", "fonts/greek.woff2", "fonts/hahmlet-600.woff2", "fonts/han.woff2", "fonts/math.woff2", "fonts/plex-400.woff2", "fonts/plex-600.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/mask-512.png", "manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mureum-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
