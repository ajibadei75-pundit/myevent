const V='mebp-v1',SHELL=['/index.html','/manifest.webmanifest','/icon-192.png','/icon-512.png'],CDN=['cdn.jsdelivr.net','cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(k=>k.put('/index.html',c));return x}).catch(()=>caches.match('/index.html')));return}
 if(u.origin!==location.origin&&!CDN.includes(u.hostname))return;
 e.respondWith(caches.match(r).then(c=>{const n=fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(V).then(k=>k.put(r,y))}return x}).catch(()=>c);return c||n}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=e.notification.data?.url||'/';e.waitUntil(clients.matchAll({type:'window'}).then(l=>{for(const c of l)if('focus'in c)return c.navigate?c.navigate(u).then(x=>(x||c).focus()):c.focus();return clients.openWindow(u)}))});
