// усе потрібне лежить на телефоні; нова версія ставиться у фоні й вмикається з наступного відкриття
const V='zal-6c2f0603f5',CORE=['./','body3d.js','technique.js','body.json','pwa.js','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
const CSS='https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&family=Nunito:wght@400;600;700;800&display=swap';
// Safari не приймає відповідь із позначкою переспрямування, тому зберігаємо чисту копію
const plain=async r=>r.redirected?new Response(await r.blob(),{status:200,headers:{'Content-Type':r.headers.get('Content-Type')||'text/html; charset=utf-8'}}):r;
async function fonts(c){try{const r=await fetch(CSS,{mode:'cors'});if(!r.ok)return;const t=await r.clone().text();await c.put(CSS,r);
  const L=t.split('/*').filter(b=>/^ (cyrillic|latin) \*\//.test(b)).flatMap(b=>b.match(/https:\/\/fonts\.gstatic\.com\/[^)"']+/g)||[]);await Promise.all([...new Set(L)].map(async u=>{try{const f=await fetch(u,{mode:'cors'});if(f.ok)await c.put(u,f)}catch{}}))}catch{}}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(V);await Promise.all(CORE.map(async u=>{const r=await fetch(u,{cache:'reload'});if(!r.ok)throw Error(u+' '+r.status);await c.put(u,await plain(r))}));await Promise.race([fonts(c),new Promise(r=>setTimeout(r,8000))]);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('zal-')&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;const own=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!own&&!font)return;
  e.respondWith((async()=>{const c=await caches.open(V),h=await c.match(q.mode==='navigate'?'./':q,{ignoreSearch:own,ignoreVary:true});if(h)return plain(h);const r=await fetch(q);if(font&&r.ok)c.put(q,r.clone());return r})())});
