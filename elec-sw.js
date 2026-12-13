/* Service worker du plan électrique (portée : elec*) — mode hors ligne.
   Toujours le RÉSEAU d'abord (donc jamais d'ancienne version quand il y a du réseau) ;
   la copie gardée ne sert QUE si le réseau ne répond pas (combles, chantier). */
const CACHE='novimmo-elec-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // API Firebase (données, connexion) : jamais en cache, le SDK gère lui-même le hors ligne
  if(/firestore\.googleapis\.com|identitytoolkit|securetoken|googleapis\.com\/v1/.test(u.href))return;
  const page=u.origin===location.origin&&/\/elec\.html$/.test(u.pathname);
  const cle=page?new Request(u.origin+u.pathname):r;
  e.respondWith(fetch(r).then(res=>{
    if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(cle,cp)).catch(()=>{});}
    return res;
  }).catch(()=>caches.match(cle).then(m=>m||caches.match(r,{ignoreSearch:true}))));
});
