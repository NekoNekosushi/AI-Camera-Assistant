async function launch(tab){
 let target=''
 try{target=await chrome.tabs.sendMessage(tab.id,{op:'identify'})}catch{}
 await chrome.windows.create({type:'popup',width:660,height:780,url:chrome.runtime.getURL('camera.html')+'?tab='+tab.id+'#'+(target||'')})
}
chrome.action.onClicked.addListener(launch)
chrome.runtime.onMessage.addListener((m,s)=>{if(m.op==='open'&&s.tab)launch(s.tab)})
