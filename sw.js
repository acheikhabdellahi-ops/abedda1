/* Hors connexion : répond depuis le téléphone, puis met à jour en arrière-plan. */
const C='leouin-v5',F=['./','index.html','contenu.js','contenu-3as.js','contenu-4as.js','animations.js','livres.js','couv-m3.jpg','couv-m4.jpg','couv-p3.jpg','couv-p4.jpg','katex.js','katex.css','manifest.json','logo.png','prof.jpg','cachet.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('leouin-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(q,{ignoreSearch:true});
  if(hit&&q.url.endsWith('.bin'))return hit; /* livres : gardés sur le téléphone */
  const net=fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(q,r.clone());return r});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
