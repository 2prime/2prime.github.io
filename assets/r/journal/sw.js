const resources=["./","air.webp","app.js","app192.png","app512.png","fonts.txt","hokkaido.bin","manifest.webmanifest","snow.webp"]
const name='journey-shelf-'+"bb3336c742d838b0"
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name)
 await Promise.all(resources.map(async path=>{
  const r=await fetch(path,{cache:'reload'})
  if(!r.ok)throw Error(path)
  await cache.put(path,r)
 }))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('journey-shelf-')&&k!==name)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
 let path=url.pathname.slice(new URL(self.registration.scope).pathname.length)
 if(!path||path==='index.html')path='./'
 if(!resources.includes(path))return
 event.respondWith((async()=>{
  const cached=await (await caches.open(name)).match(path)
  if(cached)return cached
  return fetch(event.request)
 })())
})
