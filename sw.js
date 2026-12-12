// Guarda la app en el teléfono para que abra sin internet
const CACHE='el-cholo-v1';
const SDK='https://www.gstatic.com/firebasejs/10.12.2/';
const FILES=['./','index.html','manifest.json','icon.png',SDK+'firebase-app-compat.js',SDK+'firebase-auth-compat.js',SDK+'firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // La página: primero internet (para recibir actualizaciones), si no hay, la copia guardada
 if(r.mode==='navigate'&&u.origin===location.origin){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
 // Firebase y archivos propios: la copia guardada, si no, internet
 if(u.href.startsWith(SDK)||(u.origin===location.origin&&/\.(png|json)$/.test(u.pathname))){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})))}
});
