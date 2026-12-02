const V='cs-app-v4',IMG='cs-img-v1';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./js/core.js','./js/coll-pokemon-data.js','./js/coll-pokemon.js','./js/coll-sport.js','./js/coll-sport-photos.js','./js/coll-animaux.js','./js/coll-fiction.js','./js/conj.js','./js/q-maths.js','./js/q-francais.js','./js/q-sciences.js','./js/q-histgeo.js','./js/app.js'];
const IMGHOSTS=['raw.githubusercontent.com','upload.wikimedia.org','thumb.wikimedia.org','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==IMG).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(IMGHOSTS.includes(u.hostname)){
    e.respondWith(caches.open(IMG).then(async c=>{const hit=await c.match(e.request);if(hit)return hit;
      try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}catch(err){return Response.error()}}));
    return;
  }
  if(u.origin===location.origin){
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r})
      .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
  }
});
