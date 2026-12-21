// Service worker: cache-first con aggiornamento in background. Incrementa CACHE a ogni release.
const CACHE='rude-cards-v5';
const ASSETS=['./','index.html','style.css','app.js','strings.js','decks.js','manifest.json','favicon.png','app_icon.png','Icon-192.png','Icon-512.png','Icon-maskable-192.png','Icon-maskable-512.png',];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(CACHE).then(ch=>ch.put(e.request,c))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
