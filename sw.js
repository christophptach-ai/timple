// Bei jeder Änderung an der App die Nummer erhöhen
const CACHE='timple-v2';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
// Nur eigene alte Caches löschen: andere Apps unter derselben github.io-Adresse teilen sich den Speicher
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('timple-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
// Erst Netz (damit Updates ankommen), sonst Cache
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}))))});
