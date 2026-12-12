// Rumbleground offline cache: pages and code from the network first, art and models from the cache first (refreshed in the background)
const C='rg-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin||u.pathname.startsWith('/__/'))return;
 const code=r.mode==='navigate'||/\.(html|js|json)$/.test(u.pathname)&&!u.pathname.startsWith('/basis/');
 if(code){e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(async k=>{for(const q of await k.keys())if(new URL(q.url).pathname===u.pathname&&q.url!==r.url)await k.delete(q);await k.put(r,c)})}return res}).catch(()=>caches.match(r,{ignoreSearch:r.mode==='navigate'})));return}
 e.respondWith(caches.open(C).then(k=>k.match(r).then(hit=>{const net=fetch(r).then(res=>{res.ok&&k.put(r,res.clone());return res});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net})))});
