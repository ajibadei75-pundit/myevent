const V='mebp-v14',SHELL=['/index.html','/offline.html','/manifest.webmanifest','/assets/css/app.css','/assets/js/app.js','/icons/icon-192.png','/icons/icon-512.png'],CDN=['cdn.jsdelivr.net','cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(k=>k.put('/index.html',c));return x}).catch(()=>caches.match('/index.html').then(r=>r||caches.match('/offline.html'))));return}
 if(u.origin!==location.origin&&!CDN.includes(u.hostname))return;
 e.respondWith(caches.match(r).then(c=>{const n=fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(V).then(k=>k.put(r,y))}return x}).catch(()=>c);return c||n}))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{d={body:e.data?e.data.text():''}}
 e.waitUntil(Promise.all([self.registration.showNotification(d.title||'My Event by Pundit',{body:d.body,icon:'/icons/icon-192.png',badge:'/icons/badge-96.png',tag:'attn',renotify:true,data:{url:d.url||'/admin'}}),(d.badge!=null&&self.navigator.setAppBadge)?self.navigator.setAppBadge(d.badge).catch(()=>{}):Promise.resolve()]))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=e.notification.data?.url||'/';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l)if('focus'in c)return c.navigate?c.navigate(u).then(x=>(x||c).focus()):c.focus();return clients.openWindow(u)}))});
