'use strict';
const el=id=>document.getElementById(id),home=el('home'),login=el('login'),pw=el('passcode')
const books=[{"id":"hokkaido","name":"北海道","label":"HOKKAIDO","cover":"snow.webp"}]
const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0))
const enc=new TextEncoder()
let frame=null,attempt=0,unlink=null,hiddenSince=0,selected=null,installEvent
function reset(){
 attempt++
 if(unlink)unlink()
 unlink=null
 if(frame)frame.remove()
 frame=null;home.hidden=false
 pw.value='';pw.type='password';el('eye').textContent='显示';el('notice').textContent=''
 el('go').textContent='进入行程';el('go').disabled=false
}
// Non-exportable, trip-specific CryptoKeys stay in this browser's IndexedDB.
// Only an authenticated book can create a remembered session.
function vault(action,id,value){
 return new Promise((resolve,reject)=>{
  if(!window.indexedDB){reject(Error('no storage'));return}
  let finished=false,tx
  const timeout=setTimeout(()=>{finished=true;try{tx?.abort()}catch{}reject(Error('timeout'))},3500)
  const finish=(ok,v)=>{clearTimeout(timeout);finished=true;ok?resolve(v):reject(Error('storage'))}
  const open=indexedDB.open('journal.device.v1',1)
  open.onupgradeneeded=()=>open.result.createObjectStore('access')
  open.onerror=open.onblocked=()=>finish(false)
  open.onsuccess=()=>{
   const db=open.result
   if(finished){db.close();return}
   try{
    tx=db.transaction('access',action==='get'||action==='getAllKeys'?'readonly':'readwrite')
    const entries=tx.objectStore('access')
    const op=action==='put'?entries.put(value,id):action==='getAllKeys'?entries.getAllKeys():action==='clear'?entries.clear():action==='delete'?entries.delete(id):entries.get(id)
    tx.oncomplete=()=>finish(true,op.result)
    tx.onabort=()=>finish(false)
   }catch{finish(false)}finally{db.close()}
  }
 })
}
const savedLabels=new Map()
async function labels(){
 try{
  const ids=await vault('getAllKeys')
  el('forget').hidden=!ids.length
  for(const [id,node] of savedLabels)node.textContent=ids.includes(id)?'本机免密':'需密码'
 }catch{}
}
const binding=id=>enc.encode('journal.access.v1/'+id)
async function rememberAccess(id,key,proof,run){
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const sealed=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:binding(id)},key,proof)
 if(run!==attempt)return
 await vault('put',id,{key,iv,sealed})
}
function banner(message){
 const info=el('deviceStatus')
 info.textContent=message;info.hidden=false
 clearTimeout(banner.timer)
 banner.timer=setTimeout(()=>{info.hidden=true},4300)
}
async function forget(id){
 try{
  await vault(id?'delete':'clear',id)
  banner(id?'本机已锁定这趟旅行':'已清除本机所有免密记录')
  await labels()
 }catch{banner('无法清除记录，请在浏览器中清除此网站的数据。')}
}
el('forget').onclick=()=>el('forgetDialog').showModal()
el('forgetAll').onclick=()=>{el('forgetDialog').close();forget()}
async function show(){
 reset()
 selected=books.find(x=>x.id===location.hash.slice(1)&&!removed(x))
 if(!selected){if(login.open)login.close();labels();return}
 const run=attempt,book=selected
 let saved=null
 try{saved=await vault('get',book.id)}catch{}
 if(run!==attempt)return
 if(saved){
  if(await unlock(book,saved))return
  if(run!==attempt)return
 }
 el('title').textContent=book.name
 el('remember').checked=true
 if(!login.open)login.showModal()
 pw.focus()
}
function leave(){
 pendingSettings=""
 if(location.hash)history.replaceState(null,'',location.pathname)
 show()
}
const deletedKey='journal.removed.v1/'
const slots=new Map()
let revealed=null,managing=null,pendingSettings=''
function removed(book){
 try{return !!localStorage.getItem(deletedKey+book.id)}catch{return false}
}
function reveal(slot){
 if(revealed&&revealed!==slot)revealed.classList.remove('revealed')
 revealed=slot
 if(slot)slot.classList.add('revealed')
}
function updateList(){
 const gone=books.filter(removed)
 for(const b of books)slots.get(b.id).hidden=gone.includes(b)
 el('count').textContent=(books.length-gone.length)+' 本手记'
 el('recent').hidden=!gone.length
 el('recent').textContent='最近删除（'+gone.length+'）'
 el('recoverList').replaceChildren()
 for(const b of gone){
  const row=document.createElement('div'),restore=document.createElement('button')
  row.textContent=b.name
  restore.className='tool';restore.textContent='恢复'
  restore.onclick=()=>{
    try{localStorage.removeItem(deletedKey+b.id)}catch{return banner('请允许本机存储后重试。')}
    el('restoreBooks').close();updateList();labels();banner('已恢复到首页')
  }
  row.append(restore);el('recoverList').append(row)
 }
}
function askDelete(book){
 managing=book
 reveal(null);el('manageBook').close()
 el('deleteLabel').textContent=book.name
 el('deleteError').textContent=''
 el('deleteBook').showModal()
}
el('recent').onclick=()=>el('restoreBooks').showModal()
el('cancelDelete').onclick=()=>el('deleteBook').close()
el('askDelete').onclick=()=>askDelete(managing)
el('deleteNow').onclick=async()=>{
 const b=managing
 if(!b)return
 el('deleteNow').disabled=true
 try{
  if(window.indexedDB){
   await vault('delete',b.id)
   await backupStore('delete',b.id)
  }
  localStorage.removeItem('journey.cache.'+b.id)
  localStorage.setItem(deletedKey+b.id,'1')
  el('deleteBook').close()
  updateList();labels();banner('已从本机删除，可在「最近删除」恢复。')
 }catch{el('deleteError').textContent='未完成删除，请检查浏览器的本机存储权限。'}
 finally{el('deleteNow').disabled=false}
}
el('configureBackup').onclick=()=>{
 const b=managing
 el('manageBook').close()
 if(!window.showDirectoryPicker){showUnsupported(b);return}
 pendingSettings=b.id;enter(b)
}
function enter(b){
 if(removed(b))return
 history.pushState(null,'','#'+b.id);show()
}
function decorate(card,book){
 const slot=document.createElement('div'),front=document.createElement('div'),del=document.createElement('button'),more=document.createElement('button')
 slot.className='bookSlot';slots.set(book.id,slot)
 front.className='slideFront'
 del.className='slideDelete';del.tabIndex=-1;del.setAttribute('aria-label','删除'+book.name)
 del.innerHTML='<svg width="23" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15M10 10v7m4-7v7"/></svg>删除'
 del.onclick=()=>askDelete(book)
 more.className='moreBook';more.innerHTML='<svg width="22" height="8" viewBox="0 0 22 8" fill="currentColor"><circle cx="3" cy="4" r="2"/><circle cx="11" cy="4" r="2"/><circle cx="19" cy="4" r="2"/></svg>';more.setAttribute('aria-label','管理'+book.name)
 more.onclick=async()=>{
  reveal(null);managing=book;el('manageTitle').textContent=book.name
  const hint=el('backupHint')
  hint.textContent=window.showDirectoryPicker?'将双人相册自动保存到电脑上的 Drive 同步文件夹。':'查看如何用电脑自动备份两部手机的照片。'
  el('manageBook').showModal()
  if(window.showDirectoryPicker){
   const rec=await backupStore('get',book.id).catch(()=>null)
   if(rec&&managing===book)hint.textContent='此电脑已设置备份。解锁后可查看进度或停止备份。'
  }
 }
 let p=null,suppress=0
 function finish(e,cancel=false){
  if(!p||p.id!==e.pointerId)return
  if(p.horizontal){
   suppress=Date.now()+360
   reveal((cancel?p.start:p.shift)<-40?slot:null)
  }
  front.style.transform='';front.style.transition='';p=null
 }
 front.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return
   if(revealed!==slot)reveal(null)
   p={id:e.pointerId,x:e.clientX,y:e.clientY,start:revealed===slot?-96:0}
 }
 front.onpointermove=e=>{
   if(!p||p.id!==e.pointerId)return
   const dx=e.clientX-p.x,dy=e.clientY-p.y
   if(!p.horizontal){
    if(Math.max(Math.abs(dx),Math.abs(dy))<8)return
    if(Math.abs(dx)<=Math.abs(dy)){p=null;return}
    p.horizontal=true;front.setPointerCapture(e.pointerId);front.style.transition='none'
   }
   p.shift=Math.max(-96,Math.min(0,p.start+dx))
   front.style.transform='translateX('+p.shift+'px)'
 }
 front.onpointerup=e=>finish(e)
 front.onpointercancel=e=>finish(e,true)
 front.onlostpointercapture=e=>finish(e,true)
 front.addEventListener('click',e=>{
  if((e.detail&&Date.now()<suppress)||revealed===slot){
   e.preventDefault();e.stopPropagation()
   if(Date.now()>=suppress)reveal(null)
  }
 },true)
 card.onclick=()=>enter(book)
 front.append(card,more);slot.append(del,front)
 el('cards').insertBefore(slot,el('new'))
}
document.addEventListener('pointerdown',e=>{if(revealed&&!revealed.contains(e.target))reveal(null)},true)
document.addEventListener('keydown',e=>{if(e.key==='Escape')reveal(null)})
window.addEventListener('storage',e=>{
 if(!e.key||e.key.startsWith(deletedKey)){
  if(selected&&removed(selected))leave()
  updateList();labels()
 }
})
for(const book of books){
 const card=document.createElement('button')
 card.className='card'
 card.innerHTML='<span class="cover"><span class="badge"><svg width="16" height="16"><use href="#lock"/></svg><span class="access">需密码</span></span></span><span class="row"><span><b></b><small></small></span><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 5 7 7-7 7"/></svg></i></span>'
 card.querySelector('.cover').style.backgroundImage='url('+book.cover+')'
 card.querySelector('b').textContent=book.name
 card.querySelector('small').textContent=book.label
 savedLabels.set(book.id,card.querySelector('.access'))
 decorate(card,book)
}
updateList()
document.querySelectorAll('.exit').forEach(b=>b.onclick=()=>b.closest('dialog')===login?leave():b.closest('dialog').close())
login.oncancel=e=>{e.preventDefault();leave()}
el('eye').onclick=()=>{const hide=pw.type==='text';pw.type=hide?'password':'text';el('eye').textContent=hide?'显示':'隐藏'}
el('gate').onsubmit=async e=>{
 e.preventDefault()
 if(!selected||frame||el('go').disabled)return
 ++attempt
 await unlock(selected,null)
}
async function unlock(book,saved){
 const run=attempt,keep=el('remember').checked
 el('go').disabled=true;el('go').textContent='正在解锁…';el('notice').textContent=''
 let reason='行程加载失败，请联网后重试。',stage='loading'
 try{
  const material=saved?null:await crypto.subtle.importKey('raw',enc.encode(pw.value.trim()),'PBKDF2',false,['deriveKey','deriveBits'])
  const res=await fetch('./'+book.id+'.bin',{cache:'no-cache',referrerPolicy:'no-referrer'})
  if(!res.ok)throw Error()
  const raw=new Uint8Array(await res.arrayBuffer())
  if(raw.length<1000||run!==attempt)throw Error()
  const salt=new Uint8Array(32);salt.set(raw.subarray(0,16))
  const spec={name:'PBKDF2',hash:'SHA-256',iterations:600000}
  const key=saved?saved.key:await crypto.subtle.deriveKey({...spec,salt},material,{name:'AES-GCM',length:256},false,['decrypt','encrypt'])
  stage='auth'
  reason='密码不正确，请确认是这趟旅行的密码。'
  const zip=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.subarray(16,28)},key,raw.subarray(28))
  reason='无法读取手记，请更新浏览器后重试。'
  const payload=await new Response(new Blob([zip]).stream().pipeThrough(new DecompressionStream('gzip'))).json()
  if(payload.id!==book.id)throw Error()
  const proof=saved?await crypto.subtle.decrypt({name:'AES-GCM',iv:saved.iv,additionalData:binding(book.id)},key,saved.sealed):await crypto.subtle.deriveBits({...spec,salt:enc.encode(payload.context)},material,256)
  stage='opening'
  const token=Array.from(new Uint8Array(proof),b=>b.toString(16).padStart(2,'0')).join('')
  if(run!==attempt)return false
  if(!saved){
   try{
    if(keep)await rememberAccess(book.id,key,proof,run)
    else await vault('delete',book.id)
   }catch{if(keep)banner('当前浏览器无法记住解锁状态，本次仍可使用。')}
  }
  if(run!==attempt)return false
  pw.value='';login.close();home.hidden=true
  frame=document.createElement('iframe')
  frame.title=book.name
  frame.setAttribute('sandbox','allow-scripts allow-popups allow-popups-to-escape-sandbox allow-top-navigation-to-custom-protocols')
  frame.referrerPolicy='no-referrer'
  unlink=connectBook(frame,key,run,null,token,payload.endpoint,book.id)
  frame.srcdoc=payload.html
  document.body.append(frame)
  return true
 }catch{
  if(run===attempt){
   if(saved&&stage==='auth'){
    reason='本机记录已失效，请重新输入密码。'
    await vault('delete',book.id).catch(()=>{})
   }
   if(run===attempt){el('notice').textContent=reason;pw.value='';pw.focus()}
  }
  return false
 }finally{if(run===attempt){el('go').disabled=false;el('go').textContent='进入行程'}}
}
window.addEventListener('message',async e=>{
 if(!frame||e.source!==frame.contentWindow)return
 if(e.data==='close-book')leave()
 if(e.data==='lock-book'){
  const id=selected.id
  const clear=forget(id)
  leave()
  await clear
 }
})
window.addEventListener('popstate',show)
window.addEventListener('hashchange',()=>{if(selected?.id!==location.hash.slice(1))show()})
window.addEventListener('pagehide',()=>{reset();el('files').value=''})
window.addEventListener('pageshow',e=>{if(e.persisted)show()})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){hiddenSince=Date.now();return}
 if(hiddenSince&&Date.now()-hiddenSince>600000&&frame)leave()
 hiddenSince=0
})
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e})
window.addEventListener('appinstalled',()=>el('install').hidden=true)
el('install').onclick=async()=>{if(installEvent){const ev=installEvent;installEvent=null;await ev.prompt()}else el('help').showModal()}
const copy=async(t,b)=>{try{await navigator.clipboard.writeText(t);b.textContent='已复制'}catch{window.prompt('请复制以下内容',t)}}
el('copyLink').onclick=()=>copy(new URL('./',location.href).href,el('copyLink'))
el('new').onclick=()=>{el('compose').showModal();el('feedback').textContent='';el('copy').textContent='复制给 ChatGPT 的需求'}
el('files').onchange=()=>{el('chosen').textContent=el('files').files.length?'已选 '+el('files').files.length+' 份机票，请先遮住个人信息。':'可直接在聊天里附上机票。'}
el('compose').onclose=()=>{el('files').value='';el('files').onchange();el('needs').value=''}
function brief(){
 const needs=el('needs').value.trim()
 if(!needs){el('feedback').textContent='请先写下目的地或旅行偏好。';el('needs').focus();return ''}
 return '请将这趟旅行加入我的「旅行手记」应用，使用独立密码，按北海道模板制作并保留其他行程。根据随附机票核对日期和航班，提供每天的真实地图、交通时间、住宿、餐饮预约、支付、备选、共享反馈、双人账本、相册和回忆明信片。机票上的姓名、订单号、证件和条码不要写入应用。我的需求是'+needs
}
el('copy').onclick=async()=>{const t=brief();if(t){await copy(t,el('copy'));el('feedback').textContent='请粘贴到聊天，并在聊天里另附机票。'}}
el('share').onclick=async()=>{
 const text=brief();if(!text)return
 const files=Array.from(el('files').files)
 const data=files.length?{text,files}:{text}
 if(!navigator.share||!navigator.canShare?.(data)){el('feedback').textContent='此浏览器不支持直接分享，请复制需求并在聊天里附上机票。';return}
 try{await navigator.share(data);el('feedback').textContent='请在 ChatGPT 中确认需求和机票已一同发送。'}catch(e){if(e.name!=='AbortError')el('feedback').textContent='分享未完成，请复制需求并在聊天里附上机票。'}
}
show()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>el('count').textContent='仅在线浏览')
if('serviceWorker' in navigator){
 const existing=!!navigator.serviceWorker.controller
 let newer=false
 const update=()=>{if(newer&&!frame&&!document.querySelector('dialog[open]'))location.reload()}
 navigator.serviceWorker.addEventListener('controllerchange',()=>{newer=existing;update()})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)navigator.serviceWorker.getRegistration().then(r=>r?.update()).catch(()=>{})})
 document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',()=>{if(!selected)update()}))
 window.addEventListener('message',e=>{if(e.data==='close-book')update()})
}

// A user-picked local directory, scoped to this browser profile and trip.
// No Google credentials or directory information are sent to the sync server.
function backupStore(action,book,value){
 return new Promise((resolve,reject)=>{
  const r=indexedDB.open('journal.folder.v1',1)
  r.onerror=()=>reject(r.error)
  r.onupgradeneeded=()=>r.result.createObjectStore('folders')
  r.onsuccess=()=>{
   const db=r.result
   try{
    const tx=db.transaction('folders',action==='get'?'readonly':'readwrite')
    const table=tx.objectStore('folders')
    const op=action==='put'?table.put(value,book):table[action](book)
    tx.oncomplete=()=>{db.close();resolve(op.result)}
    tx.onabort=()=>{db.close();reject(tx.error)}
   }catch(e){db.close();reject(e)}
  }
 })
}
function showUnsupported(book){
 el('driveTrip').textContent=book.name+' · Google Drive 桌面版'
 el('driveSupported').hidden=true;el('driveUnsupported').hidden=false
 el('driveCopy').textContent='复制应用地址'
 el('driveCopy').onclick=()=>copy(new URL('./',location.href).href,el('driveCopy'))
 el('driveSettings').showModal()
}
function albumBackup(book,media,active){
 const trip=books.find(b=>b.id===book)
 const popup=el('driveSettings'),pulse=el('backupPulse'),status=el('driveStatus')
 const choose=el('driveChoose'),resume=el('driveResume'),retry=el('driveRetry'),stop=el('driveStop')
 const prefs={mode:'readwrite'}
 let rec=null,controller=null,finished=false,timer,after=0,hideTimer,checking=false,repeat=false,epoch=0
 const queue=new Set()
 const alive=()=>!finished&&active()
 const valid=rev=>alive()&&rev===epoch
 function signal(message,temporary=false){
  if(!alive())return
  clearTimeout(hideTimer)
  pulse.hidden=!message||popup.open
  pulse.textContent=message
  if(temporary)hideTimer=setTimeout(()=>{if(alive())pulse.hidden=true},4200)
 }
 function display(message,reauthorize=false){
  if(!alive())return
  status.textContent=message
  choose.textContent=rec?'更换同步文件夹':'选择同步文件夹并开启'
  resume.hidden=!reauthorize
  retry.hidden=!rec||reauthorize
  stop.hidden=!rec
 }
 function settings(){
  if(!alive())return
  if(!window.showDirectoryPicker){showUnsupported(trip);return}
  pulse.hidden=true
  el('driveTrip').textContent=trip.name+' · Google Drive 桌面版'
  el('driveSupported').hidden=false;el('driveUnsupported').hidden=true
  if(!popup.open)popup.showModal()
 }
 function resetScan(){
  epoch++;controller?.abort();queue.clear();after=0;signal('')
 }
 async function api(req,rev){
  const t=setTimeout(()=>{if(valid(rev))controller.abort()},90000)
  try{
   const result=await media(req,controller.signal)
   if(!valid(rev)||result.error)throw Error('unavailable')
   return result.value
  }finally{clearTimeout(t)}
 }
 async function scan(){
  if(!alive()||!rec)return
  if(checking){repeat=true;return}
  checking=true
  const rev=epoch,dir=rec.handle
  controller=new AbortController()
  let count=0,failed=0
  try{
   if(await dir.queryPermission(prefs)!=='granted'){
    if(valid(rev)){
     display('浏览器需要再次确认文件夹访问权限。',true)
     signal('照片备份已暂停，点此授权')
    }
    return
   }
   if(!valid(rev))return
   while(valid(rev)){
    const rows=await api({op:'list',after},rev)
    for(const row of rows){
     if(row.entry?.kind==='snap'&&/^[0-9a-f-]{36}$/.test(row.uid))queue.add(row.uid)
     else queue.delete(row.uid)
     after=row.seq
    }
    if(rows.length<30)break
   }
   for(const uid of [...queue]){
    if(!valid(rev))return
    try{
     // Stable immutable media IDs allow resumption even after a browser restart.
     const fileName='journey_'+book+'_'+uid+'.jpg'
     const existing=await dir.getFileHandle(fileName).catch(e=>{if(e.name!=='NotFoundError')throw e})
     if(existing&&(await existing.getFile()).size>0){queue.delete(uid);continue}
     if(!valid(rev))return
     display('正在写入「'+dir.name+'」，还剩 '+queue.size+' 张。')
     signal('备份照片 · 剩余 '+queue.size+' 张')
     const data=await api({op:'get',uid},rev)
     if(!valid(rev))return
     const out=existing||await dir.getFileHandle(fileName,{create:true})
     if(!valid(rev)||(await out.getFile()).size)continue
     const file=await out.createWritable()
     try{
      if(!valid(rev)){await file.abort();return}
      await file.write(data)
      if(!valid(rev)){await file.abort();return}
      await file.close()
     }catch(e){await file.abort().catch(()=>{});throw e}
     if(!valid(rev))return
     queue.delete(uid);count++
    }catch{failed++;if(controller.signal.aborted||!valid(rev))break}
   }
   if(!valid(rev))return
   if(failed){
    display('还有 '+queue.size+' 张未写入，请检查网络、文件夹与可用空间。旅行打开时会自动重试。')
    signal('照片备份待重试 · '+queue.size+' 张')
   }else{
    display('已开启 · '+dir.name+'。'+(count?'本次写入 '+count+' 张。':'没有待写入的照片。')+'上次检查 '+new Date().toLocaleTimeString('zh-CN'))
    signal(count?count+' 张照片已写入同步文件夹':'',true)
   }
  }catch{
   if(valid(rev)){display('暂时无法备份，恢复连接后将重试。');signal('照片备份暂停 · 点此检查')}
  }finally{
   checking=false
   if(repeat&&alive()){repeat=false;void scan()}
  }
 }
 function changed(){
  if(!alive()||!rec||document.hidden)return
  void scan()
 }
 async function restore(){
  const rev=epoch
  try{
   const stored=await backupStore('get',book)
   if(!valid(rev))return
   resetScan();rec=stored
   if(rec){display('正在检查同步文件夹…');void scan()}
   else display('此电脑尚未开启自动备份。')
  }catch{if(valid(rev))display('无法读取本机设置，请允许此网站使用本机存储。')}
 }
 function notify(){try{localStorage.setItem('journal.folder.change.'+book,crypto.randomUUID())}catch{}}
 function onStorage(e){if(e.key==='journal.folder.change.'+book)void restore()}
 pulse.onclick=settings
 choose.onclick=async()=>{
  const rev=epoch
  try{
   const handle=await window.showDirectoryPicker(prefs)
   if(!valid(rev))return
   if(await handle.queryPermission(prefs)!=='granted')throw Error()
   if(!valid(rev))return
   const value={handle}
   await backupStore('put',book,value)
   if(!valid(rev))return
   resetScan();rec=value;notify();display('正在检查共享相册…');void scan()
  }catch(e){if(valid(rev)&&e.name!=='AbortError')display('未能保存文件夹权限。请选择可写的本地同步文件夹。')}
 }
 resume.onclick=async()=>{
  const rev=epoch
  try{if(rec&&await rec.handle.requestPermission(prefs)==='granted'&&valid(rev))void scan()}
  catch{if(valid(rev))display('请重新选择同步文件夹。',true)}
 }
 retry.onclick=()=>{resetScan();display('正在检查共享相册…');void scan()}
 stop.onclick=async()=>{
  resetScan();rec=null
  try{await backupStore('delete',book);notify();display('已停止自动备份。已写入的文件会保留。')}
  catch{display('未能删除文件夹设置，请清除此网站的本机数据。')}
 }
 display('正在读取设置…')
 if(window.showDirectoryPicker){
  void restore()
  timer=setInterval(changed,30000)
  window.addEventListener('online',changed)
  window.addEventListener('storage',onStorage)
  document.addEventListener('visibilitychange',changed)
 }
 if(pendingSettings===book){pendingSettings='';settings()}
 return {settings,changed,close(){
  finished=true;epoch++;controller?.abort();clearInterval(timer);clearTimeout(hideTimer)
  window.removeEventListener('online',changed);window.removeEventListener('storage',onStorage)
  document.removeEventListener('visibilitychange',changed)
  pulse.hidden=true;popup.close()
  choose.onclick=resume.onclick=retry.onclick=stop.onclick=pulse.onclick=null
  status.textContent=''
 }}
}

function connectBook(target,key,session,slot,token,endpoint,book){
 const id='private.book.'+slot,aad=new TextEncoder().encode(id)
 async function readLocal(){
   if(!slot)return []
   const saved=localStorage.getItem(id)
   if(!saved||localStorage.getItem(id+".hidden"))return []
   const raw=bytes(saved)
   const opened=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12),additionalData:aad},key,raw.slice(12))
   const value=await new Response(new Blob([opened]).stream().pipeThrough(new DecompressionStream('gzip'))).json()
   if(!Array.isArray(value)||value.some((v,i)=>v.rev!==i+1))throw Error()
   return value
 }
 const cacheKey='journey.cache.'+book, associated=new TextEncoder().encode(cacheKey)
 let history=[]
 async function remember(values){
  if(!book||!values.length)return
  const iv=crypto.getRandomValues(new Uint8Array(12))
  const zipped=await new Response(new Blob([JSON.stringify(values)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()
  const result=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:associated},key,zipped))
  let str=String.fromCharCode(...iv)
  for(let i=0;i<result.length;i+=8192)str+=String.fromCharCode(...result.subarray(i,i+8192))
  if(values.length===history.length)localStorage.setItem(cacheKey,btoa(str))
 }
 async function readCache(){
  if(!book)return []
  const src=localStorage.getItem(cacheKey)
  if(!src)return []
  const buf=bytes(src)
  const opened=await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12),additionalData:associated},key,buf.slice(12))
  return new Response(new Blob([opened]).stream().pipeThrough(new DecompressionStream('gzip'))).json()
 }
 let dialog
 function offer(msg){
  if(!Array.isArray(msg.files)||!msg.files.length||msg.files.length>30)throw Error()
  const files=msg.files.map(({data,name})=>{
   if(!(data instanceof Blob)||!/^image\/(jpeg|webp|png|heic|heif)$/i.test(data.type))throw Error()
   return new File([data],String(name).replace(/[\\/:*?"<>|]/g,'_'),{type:data.type})
  })
  dialog?.close()
  const box=dialog=document.createElement('dialog'),urls=[]
  const add=(tag,label,cls='')=>{const el=document.createElement(tag);el.textContent=label;el.className=cls;box.append(el);return el}
  add('h2','保存 '+files.length+' 张照片')
  add('p','点分享，在系统菜单里选择 Google Drive，再选择目标文件夹并确认上传。'+(book==='hokkaido'?'可以选择「旅行手记 · 北海道」。':'')+(msg.original?'原图可能包含拍摄位置。':''))
  const status=add('small','')
  const share=add('button','分享至 Google Drive 或其他应用','solid')
  if(navigator.share&&navigator.canShare?.({files})){
   share.onclick=async()=>{try{await navigator.share({files});status.textContent='请在目标应用中确认是否保存成功。'}catch(e){status.textContent=e.name==='AbortError'?'已取消分享。':'请改用下方的单张保存。'}}
  }else{share.hidden=true;share.style.display='none';status.textContent='当前浏览器不支持直接分享这组图片，可先下载，再从 Google Drive 上传。'}
  if(window.showDirectoryPicker){
   const folder=add('button','保存到电脑上的 Drive 同步文件夹','pick')
   folder.onclick=async()=>{
    let n=0
    try{
     const handle=await window.showDirectoryPicker({mode:'readwrite'})
     for(const file of files){
      const out=await handle.getFileHandle(crypto.randomUUID().slice(0,8)+'_'+file.name,{create:true})
      const w=await out.createWritable()
      await w.write(file);await w.close();n++
     }
     status.textContent=n+' 张已写入所选文件夹，请在 Drive 中检查同步。'
    }catch{status.textContent='已写入 '+n+' 张。其余图片可单独下载。'}
   }
  }
  if(backup){
   const config=add('button','设置照片自动备份','soft')
   config.onclick=()=>{box.close();backup.settings()}
  }
  add('small','点图片下载，或长按图片保存。')
  const grid=add('div','')
  grid.style.cssText='display:grid;grid-template-columns:repeat('+Math.min(3,files.length)+',1fr);gap:6px'
  for(const f of files){
    const a=document.createElement('a'),img=new Image(),url=URL.createObjectURL(f)
    urls.push(url);a.href=url;a.download=f.name;img.src=url;img.alt=f.name;img.style.cssText='width:100%;border-radius:8px;max-height:43vh;object-fit:contain'
    a.append(img);grid.append(a)
  }
  add('button','完成','soft').onclick=()=>box.close()
  box.onclose=()=>{urls.forEach(u=>URL.revokeObjectURL(u));box.remove();if(dialog===box)dialog=null}
  document.body.append(box);box.showModal()
 }
 async function media(msg,signal){
  const url=new URL(endpoint);url.pathname='/api/media'
  const headers={'Authorization':'Bearer '+token}
  const enc=new TextEncoder()
  function alg(uid,label,iv){return {name:'AES-GCM',iv,additionalData:enc.encode(['travel-v1',book,label,uid].join('/'))}}
  async function seal(uid,label,data){
   const iv=crypto.getRandomValues(new Uint8Array(12))
   return new Blob([iv,await crypto.subtle.encrypt(alg(uid,label,iv),key,data)])
  }
  const open=(uid,label,buf)=>crypto.subtle.decrypt(alg(uid,label,buf.slice(0,12)),key,buf.slice(12))
  const {op,uid,seq,entry,photo}=msg
  let body
  if(op==='put'||op==='remove'){
   body=new FormData()
   body.set('uid',uid);body.set('seq',String(seq))
   let cipher=''
   if(op==='put'){
    const buf=new Uint8Array(await (await seal(uid,'item',enc.encode(JSON.stringify(entry)))).arrayBuffer())
    for(let j=0;j<buf.length;j+=8192)cipher+=String.fromCharCode(...buf.subarray(j,j+8192))
    if(photo)body.set('photo',await seal(uid,'photo',await photo.arrayBuffer()),'file')
   }
   body.set('body',btoa(cipher))
  }else if(op==='get')url.searchParams.set('uid',uid)
  else if(op==='list')url.searchParams.set('after',msg.after||0)
  else throw Error()
  const res=await fetch(url.href,{headers,method:body?'POST':'GET',body,signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'})
  if(!res.ok)return {error:({409:'同行人已修改这条记录，请刷新后重新编辑。',413:'图片过大，请换一张较小的照片。',404:'照片已移除。',401:'请重新解锁。'})[res.status]||'同步失败，请稍后重试。'}
  if(op==='get')return {value:new Blob([await open(uid,'photo',new Uint8Array(await res.arrayBuffer()))],{type:'image/jpeg'})}
  const data=await res.json()
  if(body)return {value:data}
  return {value:await Promise.all(data.map(async r=>({uid:r.uid,seq:r.seq,entry:r.body?JSON.parse(new TextDecoder().decode(await open(r.uid,'item',bytes(r.body)))):null})))}
 }
 const backup=book?albumBackup(book,media,()=>frame===target&&attempt===session):null
 async function receive(event){
  if(frame!==target||attempt!==session||event.source!==target.contentWindow)return
  const msg=event.data
  if(!msg||!msg.id||!['local','hideLocal','load','save','media','exportFiles'].includes(msg.action))return
  const reply=(value,error)=>{if(session===attempt&&frame===target)target.contentWindow.postMessage({receipt:msg.id,value,error},'*')}
  const control=new AbortController(),timer=setTimeout(()=>control.abort(),msg.action==="media"?90000:15000)
  try{
   if(msg.action==='exportFiles'){offer(msg);return reply(true)}
   if(msg.action==='media'){
    const r=await media(msg,control.signal)
    if(msg.photo&&!r.error)backup?.changed()
    return reply(r.value,r.error)
   }
   if(msg.action==='local')return reply(await readLocal())
   if(msg.action==='hideLocal'){if(slot)localStorage.setItem(id+".hidden","1");return reply(true)}
   const save=msg.action==='save'
   const headers={'Authorization':'Bearer '+token}
   if(save)headers['Content-Type']='application/json'
   const res=await fetch(endpoint+(save?'':(endpoint.includes('?')?'&':'?')+'after='+Number(msg.after)),{method:save?'POST':'GET',headers,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',redirect:'error',signal:control.signal,body:save?JSON.stringify({...msg.entry,base:msg.base}):undefined})
   if(!res.ok){
    const why={401:"请重新解锁后同步。",409:"同行人刚更新了行程，请按最新版本重新编辑。",400:"请检查填写内容和时间。",413:"本次修改内容过长，请缩短备注。"}
    return reply(null,why[res.status]||"暂时无法同步，请稍后重试。")
   }
   const value=await res.json()
   if(book){
     const up=save?[value]:value
     if(Array.isArray(up)&&up.length){
       history=history.concat(up.filter(r=>r.rev>history.length))
       remember(history).catch(()=>{})
     }
   }
   reply(value)
  }catch{if(book&&msg.action==='load'){try{if(!history.length)history=await readCache();return reply({cached:history})}catch{}}reply(null,"未收到同步确认，请检查网络和版本记录后再试。")}finally{clearTimeout(timer)}
 }
 window.addEventListener('message',receive)
 return ()=>{backup?.close();dialog?.close();window.removeEventListener('message',receive)}
}
