const CACHE='lebethe-album-v1';
const ASSETS=['/','/styles.css','/album.js','/pwa.js','/manifest.webmanifest','/assets/icon-180.png','/assets/icon-192.png','/assets/icon-512.png',...Array.from({length:10},(_,i)=>'/photos/chapter-'+String(i+1).padStart(2,'0')+'.jpeg')];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('lebethe-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;if(event.request.mode==='navigate'){event.respondWith(fetch(event.request).catch(()=>caches.match('/')));return;}event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request)));});
