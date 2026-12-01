const CACHE="biz-v2";
const FILES=["./","index.html","fonts.css","manifest.webmanifest","lib/xlsx.full.min.js","lib/motion.js","lib/supabase.js","icon-192.png","icon-512.png","apple-touch-icon.png",
"fonts/plex-arabic-400.woff2","fonts/plex-arabic-500.woff2","fonts/plex-arabic-600.woff2","fonts/plex-latin-400.woff2","fonts/plex-latin-500.woff2","fonts/plex-latin-600.woff2",
"fonts/readex-arabic-500.woff2","fonts/readex-arabic-600.woff2","fonts/readex-arabic-700.woff2","fonts/readex-latin-500.woff2","fonts/readex-latin-600.woff2","fonts/readex-latin-700.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  // network first for the page so updates arrive; cache first for everything else
  if(e.request.mode==="navigate"){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put("index.html",c));return r}).catch(()=>caches.match("index.html")));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
