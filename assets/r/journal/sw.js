const resources=["./","air.webp","app.js","app192.png","app512.png","fonts.txt","hokkaido.bin","manifest.webmanifest","snow.webp"]
const expected={"./":"sha256-HkbNyxtDhp7dxOfoE3zTo+tUWeilbtk3myWsbrJYaec=","air.webp":"sha256-3GhKCSgHWFoRFqpmTP4TUbN63waa7mHt2m1yG6EG5UM=","app.js":"sha256-4fMIDY5u3h7+mIuQig3BJBMa8DAIroQwg8MY9se9uAc=","app192.png":"sha256-pbzCq4fHJ7KLcUFaMBkHCnTlRbEFMs08UdnS7Z4BOh8=","app512.png":"sha256-xTkJZC8zmnHhtHbaQAspt+SaaR5B1VfOGtXwWoU3dM4=","fonts.txt":"sha256-cElsNAjbgr1AQK11061HRfMaX6JhFGr8iZX3NnYL2V0=","hokkaido.bin":"sha256-7znlIAwJEn3PBnbV6djBDHfPV0sPWm2grH7MSFWAnr8=","manifest.webmanifest":"sha256-9kdCUZRlFqm9p27YhYGahtv9i8yO1zwrn0+6GfooDrc=","snow.webp":"sha256-J6j2Izuhsqepq8KyD2ptfLCJwqPWNATMOQg7b5vhvwE="}
const name='journey-shelf-'+"0e42683b6aa99432"
async function verified(path){
 const url=new URL(path,self.registration.scope)
 // A fresh shell must never get paired with stale code from the previous release.
 if(path==='./'||path==='app.js')url.searchParams.set('release',name)
 const r=await fetch(url.href,{cache:'no-cache',integrity:expected[path]})
 if(!r.ok)throw Error(path)
 const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer()))
 if('sha256-'+btoa(String.fromCharCode(...digest))!==expected[path])throw Error('stale '+path)
 return r
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name)
 const prior=(await caches.keys()).filter(k=>k.startsWith('journey-shelf-')&&k!==name)
 await Promise.all(resources.map(async path=>{
  for(const k of prior){
   const old=await (await caches.open(k)).match(path)
   if(!old?.ok)continue
   const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',await old.clone().arrayBuffer()))
   if('sha256-'+btoa(String.fromCharCode(...digest))===expected[path]){
    await cache.put(path,old);return
   }
  }
  await cache.put(path,await verified(path))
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
  return cached||verified(path)
 })())
})
