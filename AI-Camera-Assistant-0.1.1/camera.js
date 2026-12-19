const $=s=>document.querySelector(s), v=$('video'), c=$('canvas'),ctx=c.getContext('2d'),devices=$('#devices')
const say=t=>$('p').textContent=t
const tab=Number(new URLSearchParams(location.search).get('tab')),key=location.hash.slice(1)
let original,stream,anchor,backup
function mode(m){
 for(const id of ['start','edit','live'])$('#'+id).hidden=id!==m
 v.hidden=m!=='live'; c.hidden=m!=='edit';devices.disabled=m==='edit'
 $('#attach').disabled=!key
}
function stop(){
 stream?.getTracks().forEach(t=>t.stop());v.srcObject=null
}
async function openCamera(){
 stop();mode('start');$('#start').disabled=devices.disabled=true
 say('请允许摄像头访问。无需麦克风权限。')
 try{
 const id=devices.value
 stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1920},height:{ideal:1080},...(id?{deviceId:{exact:id}}:{})},audio:false})
 v.srcObject=stream;await v.play()
 const all=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='videoinput')
 devices.replaceChildren(...all.map((d,i)=>new Option(d.label||'摄像头 '+(i+1),d.deviceId)))
 devices.value=stream.getVideoTracks()[0].getSettings().deviceId
 mode('live');say('将标签正对镜头，等文字清晰后拍照。')
 }catch(e){stop();devices.replaceChildren(new Option('默认摄像头',''));say('无法打开镜头，请检查权限或关闭占用摄像头的应用。 '+e.name)}
 finally{$('#start').disabled=devices.disabled=false}
}
$('#start').onclick=$('#again').onclick=devices.onchange=openCamera
$('#stop').onclick=()=>{stop();mode('start');say('摄像头已关闭')}
window.onpagehide=stop
function show(im){c.width=im.width;c.height=im.height;ctx.putImageData(im,0,0);hint()}
function pixels(){return ctx.getImageData(0,0,c.width,c.height)}
function hint(){say(c.width+' × '+c.height+' · 拖动框选即可裁剪。'+(key?'请确认原对话再附加。':'请复制图片后按 Ctrl+V 粘贴。'))}
$('#snap').onclick=()=>{
 c.width=v.videoWidth;c.height=v.videoHeight;ctx.drawImage(v,0,0);stop()
 original=pixels();mode('edit');hint()
}
$('#reset').onclick=()=>show(original)
$('#rotate').onclick=()=>{
 const tmp=document.createElement('canvas');tmp.width=c.width;tmp.height=c.height;tmp.getContext('2d').drawImage(c,0,0)
 c.width=tmp.height;c.height=tmp.width;ctx.save();ctx.translate(c.width,0);ctx.rotate(Math.PI/2);ctx.drawImage(tmp,0,0);ctx.restore();hint()
}
function point(e){
 const r=c.getBoundingClientRect()
 return [Math.round(c.width*Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))),Math.round(c.height*Math.max(0,Math.min(1,(e.clientY-r.top)/r.height)))]
}
c.onpointerdown=e=>{if(!e.isPrimary)return;c.setPointerCapture(e.pointerId);anchor=point(e);backup=pixels()}
function box(e){const [x,y]=point(e),[a,b]=anchor;return [Math.min(a,x),Math.min(b,y),Math.abs(a-x),Math.abs(b-y)]}
c.onpointermove=e=>{if(anchor&&e.isPrimary){ctx.putImageData(backup,0,0);ctx.strokeStyle='#52ffd7';ctx.lineWidth=Math.max(2,c.width/350);ctx.strokeRect(...box(e))}}
c.onpointerup=e=>{if(!anchor||!e.isPrimary)return;const r=box(e);anchor=null;ctx.putImageData(backup,0,0);if(r[2]>12&&r[3]>12)show(ctx.getImageData(...r));backup=null}
c.onpointercancel=()=>{if(anchor)show(backup);anchor=backup=null}
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.write([new ClipboardItem({'image/png':new Promise(resolve=>c.toBlob(resolve))})]);say('已复制，回到输入框按 Ctrl+V。')}
 catch{say('复制失败，请右键点击图片并选择复制图像。')}
}
$('#attach').onclick=async()=>{
 const button=$('#attach')
 button.disabled=true
 say('正在等待原对话显示附件…')
 try{
 const ok=await chrome.tabs.sendMessage(tab,{op:'attach',key,image:c.toDataURL('image/jpeg',.95)})
 const via=ok?.path==='file'?'文件上传':'拖放'
 say(!ok?'原对话已切换或输入框不可用，请回到目标对话重新打开相机。':ok.seen?'检测到附件变化，请检查缩略图后发送。':via+'未确认成功。先检查缩略图，若没有，请复制图片后粘贴。')
 if(ok?.seen){
   const t=await chrome.tabs.get(tab)
   if(t.active)await chrome.windows.update(t.windowId,{focused:true})
 }
 }catch{say('请检查原对话，若没有附件，请刷新网页并重新打开相机。')}
 finally{button.disabled=!key}
}
say(key?'照片将附加到打开本窗口的对话。':'复制模式 · 在 ChatGPT 页面打开本扩展可使用附加功能。')
