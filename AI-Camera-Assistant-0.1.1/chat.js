const key=crypto.randomUUID()
let route=location.href, generation=0
function token(){
 if(location.href!==route){generation++;route=location.href}
 return key+'-'+generation
}
const editor=()=>[...document.querySelectorAll('#prompt-textarea, form .ProseMirror[contenteditable=true], form textarea')].find(e=>e.getClientRects().length)
chrome.runtime.onMessage.addListener((m,s,reply)=>{
 if(m.op==='identify'){reply(token());return}
 if(m.op!=='attach'||m.key!==token()||!editor()?.getClientRects().length){reply(false);return}
 const bytes=Uint8Array.from(atob(m.image.split(',')[1]),c=>c.charCodeAt(0))
 const dt=new DataTransfer()
 dt.items.add(new File([bytes],'camera-'+Date.now()+'.jpg',{type:'image/jpeg'}))
 const el=editor()
 const root=el.closest('form')||el.closest('[data-type="unified-composer"]')||el.parentElement
 const eligible=f=>!f.disabled&&!f.hasAttribute('webkitdirectory')&&(!f.accept||/image\/(jpeg|\*)|\.jpe?g|\*\/\*/i.test(f.accept))
 const files=[...root.querySelectorAll('input[type=file]')].filter(eligible)
 const known=document.querySelector('input#upload-files[type=file]')
 const input=files.find(f=>f.id==='upload-files')||files.find(f=>f.multiple)||files[0]||
 (known&&eligible(known)&&!known.closest('form')?known:null)
 const markers='img:not([aria-hidden=true]), [data-testid*="remove-file"], [data-testid*="attachment"], button[aria-label*="Remove file"],button[aria-label*="移除文件"]'
 const before=new Set(root.querySelectorAll(markers))
 let path='drop'
 try{
   if(input){
     input.files=dt.files
     path='file'
     for(const type of ['input','change'])input.dispatchEvent(new Event(type,{bubbles:true,composed:true}))
   }else{
     el.focus()
     for(const type of ['dragenter','dragover','drop'])el.dispatchEvent(new DragEvent(type,{dataTransfer:dt,bubbles:true,cancelable:true,composed:true}))
   }
 }catch{reply(false);return}
 const started=Date.now()
 const timer=setInterval(()=>{
   const seen=[...root.querySelectorAll(markers)].some(n=>!before.has(n))
   if(seen||Date.now()-started>4000||token()!==m.key){
     clearInterval(timer)
     reply({seen:seen&&token()===m.key,path})
   }
 },150)
 return true
})
const btn=document.createElement('button')
btn.type='button'
btn.title='拍照并附加到本对话'
btn.textContent='📷 拍照'
btn.style.cssText='border:1px solid #8b9b9b77;border-radius:24px;padding:6px 10px;font:13px system-ui;cursor:pointer;white-space:nowrap;color:inherit;background:transparent'
btn.onclick=e=>{e.preventDefault();chrome.runtime.sendMessage({op:'open'})}
function mount(){
 token()
 const plus=document.querySelector('#composer-plus-btn,button[data-testid="composer-plus-btn"]')
 if(plus&&!btn.isConnected)plus.after(btn)
}
mount()
setInterval(mount,1200)
