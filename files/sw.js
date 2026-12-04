/* EVORA service worker: offline cache + pengingat harian */
const V='evora-v1',SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V&&x!='evora-state'&&x!='evora-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(/googleapis\.com|gstatic\.com/.test(u.hostname)){
    e.respondWith(caches.open('evora-fonts').then(c=>c.match(r).then(m=>{const f=fetch(r).then(n=>{c.put(r,n.clone());return n}).catch(()=>m);return m||f})));return}
  if(u.origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>{
    const f=fetch(r).then(n=>{if(n&&n.ok){const cp=n.clone();caches.open(V).then(c=>c.put(r,cp))}return n}).catch(()=>null);
    if(m){e.waitUntil(f);return m}
    return f.then(n=>n||caches.match('index.html'))}))});
const sUrl=()=>new URL('state.json',self.registration.scope);
async function daily(){
  const c=await caches.open('evora-state'),r=await c.match(sUrl());if(!r)return;const s=await r.json();if(!s.on)return;
  const n=new Date(),p=x=>String(x).padStart(2,'0'),today=n.getFullYear()+'-'+p(n.getMonth()+1)+'-'+p(n.getDate()),t=p(n.getHours())+':'+p(n.getMinutes());
  if(t<s.time||s.last===today||s.notified===today)return;
  s.notified=today;await c.put(sUrl(),new Response(JSON.stringify(s)));
  await self.registration.showNotification(s.title,{body:s.msgs[Math.floor(Math.random()*s.msgs.length)],icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:'evora-daily'})}
self.addEventListener('periodicsync',e=>{if(e.tag==='evora-daily')e.waitUntil(daily())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return clients.openWindow('./')}))});
