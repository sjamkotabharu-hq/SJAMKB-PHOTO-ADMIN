const cacheName='sjam-'+self.registration.scope+'-1'
const urls=['./','./index.html','./style.css','./script.js','./manifest.json','./192.png','./512.png'].map(p=>new URL(p,self.registration.scope).href)
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(urls)))
self.onfetch=e=>{
 if(e.request.method==='GET'&&urls.includes(e.request.url))
 e.respondWith(fetch(e.request).catch(()=>caches.open(cacheName).then(c=>c.match(e.request))))
}
