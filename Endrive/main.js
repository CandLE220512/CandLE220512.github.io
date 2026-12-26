const $=id=>document.getElementById(id)
const ko={
  title:'파일 다운로드',mode:'테마 전환',license:'오픈소스 라이선스',show:'비밀번호 표시',hide:'비밀번호 숨기기',
  home:'공유 파일 받기',paste:'전달받은 Endrive 공유 링크를 입력하세요.',link:'Endrive 공유 링크',open:'링크 열기',badLink:'올바른 Endrive 공유 링크를 입력하세요.',
  connecting:'파일을 확인하고 있어요',waiting:'공유자의 기기에 연결하고 있습니다.',
  locked:'비밀번호로 보호된 파일',key:'공유자가 알려 준 비밀번호를 입력하세요.',password:'공유 비밀번호',unlock:'파일 확인',wrong:'비밀번호가 맞지 않습니다. 다시 입력하세요.',checking:'확인 중…',
  share:'공유 파일',get:'다운로드',downloading:'다운로드 중',saving:'저장 중',cancel:'다운로드 취소',
  done:'전송 완료',saved:'브라우저 다운로드 목록에서 파일을 확인하세요.',cancelled:'다운로드 취소됨',cancelText:'다시 시작하면 처음부터 다운로드합니다.',
  failed:'파일을 받을 수 없습니다',offline:'공유자의 PC가 오프라인이거나 공유가 종료되었습니다. 공유자에게 확인해 주세요.',network:'연결 서버에 접속할 수 없습니다. 네트워크나 방화벽 설정을 확인한 후 다시 시도하세요.',invalid:'링크가 잘못되었거나 파일 정보가 올바르지 않습니다.',
  expiry:'유효기한',initialExpiry:'발급 당시 유효기한',forever:'무기한',elapsed:'유효기한 지남',left:'남음',
  expired:'유효기한이 만료되었습니다. 공유자에게 새 링크를 요청하세요.',stopped:'공유자가 파일 공유를 중지했습니다. 새 링크를 요청하세요.',
  past:'링크 발급 당시의 유효기한이 지났습니다. 기간을 연장했다면 공유자가 온라인일 때 다시 시도하세요.',
  localOffline:'이 기기가 오프라인입니다. 인터넷에 연결한 후 다시 시도하세요.',
  reasons:{expired:'만료된 공유 링크',past:'유효기한이 지난 링크',stopped:'공유 종료',localOffline:'인터넷 연결 끊김',offline:'공유자와 연결할 수 없습니다',network:'연결 실패',timeout:'연결 시간 초과',interrupted:'다운로드 중단',save:'저장 실패',invalid:'잘못된 공유 정보',unsupported:'지원되지 않는 브라우저'},
  save:'저장할 공간과 브라우저 다운로드 설정을 확인하세요.',unsupported:'이 브라우저에서는 파일을 저장할 수 없습니다. 최신 Chrome 또는 Edge에서 열어 주세요.',
  timeout:'연결이 지연되고 있습니다. 공유자에게 온라인 상태를 확인해 주세요.',interrupted:'전송이 중단됐습니다. 공유자가 온라인일 때 다시 시도하세요.',
  retry:'다시 시도',startOver:'다운로드 다시 시작',other:'다른 링크 열기',fallback:'FilePizza에서 열기',
  noLogin:'Telegram이나 Endrive 계정 없이 받을 수 있습니다.',safe:'신뢰하는 사람이 보낸 파일만 다운로드하세요.',stay:'다운로드가 끝날 때까지 이 창을 열어 두세요.',
  active:'공유자가 온라인일 때만 받을 수 있습니다.',file:'파일',bytes:'바이트'
}
const en={
  title:'File download',mode:'Switch theme',license:'Open source licenses',show:'Show password',hide:'Hide password',
  home:'Receive a file',paste:'Paste the Endrive link that was shared with you.',link:'Endrive share link',open:'Open link',badLink:'Enter a valid Endrive share link.',
  connecting:'Checking the file',waiting:'Connecting to the sender’s device.',
  locked:'Password-protected file',key:'Enter the password the sender gave you.',password:'Share password',unlock:'Unlock file',wrong:'Incorrect password. Try again.',checking:'Checking…',
  share:'Shared file',get:'Download',downloading:'Downloading',saving:'Saving',cancel:'Cancel download',
  done:'Transfer complete',saved:'Check the downloads list in your browser.',cancelled:'Download cancelled',cancelText:'Restarting will download the file from the beginning.',
  failed:'Unable to download',offline:'The sender may be offline or may have stopped sharing. Please check with them.',network:'Could not reach the connection service. Check your network or firewall and try again.',invalid:'This link or the file information is invalid.',
  expiry:'Expires',initialExpiry:'Original expiry',forever:'No time limit',elapsed:'Expiry reached',left:'remaining',
  expired:'This share has expired. Ask the sender for a new link.',stopped:'The sender stopped sharing this file. Ask for a new link.',
  past:'The original expiry has passed. If the sender extended the share, try again when they are online.',
  localOffline:'This device is offline. Reconnect to the internet and try again.',
  reasons:{expired:'Link expired',past:'Original expiry reached',stopped:'Sharing ended',localOffline:'No internet connection',offline:'Sender unavailable',network:'Connection failed',timeout:'Connection timed out',interrupted:'Download interrupted',save:'Could not save file',invalid:'Invalid share',unsupported:'Unsupported browser'},
  save:'Check your free space and browser download settings.',unsupported:'This browser cannot save the file. Use an up-to-date version of Chrome or Edge.',
  timeout:'Connection timed out. Check that the sender is online.',interrupted:'The transfer stopped. Try again when the sender is online.',
  retry:'Try again',startOver:'Restart download',other:'Open another link',fallback:'Open in FilePizza',
  noLogin:'No Telegram or Endrive account required.',safe:'Only download files from people you trust.',stay:'Keep this page open until the download finishes.',
  active:'The sender must stay online to share this file.',file:'file',bytes:'bytes'
}
const icons={
  password:'<rect x="232" y="139" width="16" height="12" rx="3"/><path d="M235 138v-3a5 5 0 0 1 10 0v3m-5 5v3"/>',
  done:'<path d="m231 141 6 6 12-13"/>',
  error:'<path d="M240 131v12m0 6v1"/>',
  ready:'<path d="M240 131v14m-6-6 6 6 6-6m-14 11h16"/>',
  home:'<path d="m237 140 5-5a5 5 0 0 1 7 7l-3 3m-3-3-5 5a5 5 0 0 1-7-7l3-3"/>'
}
let t=navigator.language.toLowerCase().startsWith('ko')?ko:en
let phase, issue, client, activeLink, file, attempt=0, progress=0, rate=0, lastTime=0, lastBytes=0, pending=false
const field=$('field'), panel=document.querySelector('.panel')
const format=n=>new Intl.NumberFormat(t===ko?'ko-KR':'en-US',{maximumFractionDigits:2}).format(n)
function size(n){
  const level=n>0?Math.min(4,Math.floor(Math.log10(n)/3)):0
  return format(n/1000**level)+' '+[t.bytes,'KB','MB','GB','TB'][level]
}
let deadline, confirmed=false, clockOffset=0, tick
function parse(hash){
  const result=/^#v=1&p=([a-zA-Z0-9][a-zA-Z0-9_-]{15,127})&s=([a-z0-9]{8})(?:&e=(0|[1-9]\d{12}))?$/.exec(hash)
  return result&&{peer:result[1],slug:result[2],hint:result[3]===undefined?undefined:Number(result[3])}
}
function secondsLeft(){
  return Math.max(0,Math.ceil((deadline-Date.now()-clockOffset)/1000))
}
function showCountdown(){
  const seconds=secondsLeft()
  const days=Math.floor(seconds/86400)
  const time=[Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
  const prefix=days?days+(t===ko?'일 ':'d '):''
  $('remaining').textContent=seconds?prefix+time+' '+t.left:t.elapsed
  $('validity').toggleAttribute('data-urgent',seconds<=300)
  if(!seconds)clearInterval(tick)
}
function showValidity(){
  clearInterval(tick)
  const box=$('validity')
  box.hidden=deadline===undefined||['home','done'].includes(phase)||
    (phase==='error'&&!['past','expired','offline','interrupted'].includes(issue))
  if(box.hidden)return
  $('expiryLabel').textContent=confirmed?t.expiry:t.initialExpiry
  const date=new Date(deadline)
  $('expiryTime').dateTime=deadline?date.toISOString():''
  $('expiryTime').textContent=deadline?date.toLocaleString(t===ko?'ko-KR':'en-US',{
    year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',timeZoneName:'short'
  }):t.forever
  $('remaining').hidden=!deadline||!confirmed
  if(!$('remaining').hidden){
    showCountdown()
    if(secondsLeft())tick=setInterval(showCountdown,1000)
  }
}
function reasonFor(reason){
  if(['expired','stopped'].includes(reason))return reason
  if(!navigator.onLine)return 'localOffline'
  if(['offline','interrupted'].includes(reason)&&deadline&&secondsLeft()===0){
    return confirmed?'expired':'past'
  }
  return reason
}
function updateProgress(){
  if(!file)return
  const pct=Math.min(100,Math.floor(progress/file.size*1000)/10)
  $('bar').value=pct
  $('percent').textContent=format(pct)+'%'
  $('progressText').textContent=progress>=file.size?t.saving:t.downloading
  $('count').textContent=size(progress)+' / '+size(file.size)
  $('speed').textContent=rate>0?size(rate)+'/s':''
}
function render(next=phase,error=issue){
  const changed=next!==phase
  if(changed){field.value='';pending=false}
  phase=next;issue=error
  const downloading=phase==='transfer',locked=phase==='password',home=phase==='home'
  const ext=file?.name.match(/\.([a-zA-Z0-9]{1,8})$/)?.[1]?.toUpperCase()
  const details=file?(ext?ext+' · ':'')+size(file.size):''
  const states={
    home:[t.home,t.paste,t.open,t.noLogin],
    connecting:[t.connecting,t.waiting,'',t.active],
    password:[t.locked,t.key,pending?t.checking:t.unlock,t.safe],
    ready:[file?.name,details,t.get,t.safe],
    transfer:[file?.name,details,'',t.stay],
    done:[t.done,file?.name+' · '+(file?size(file.size):''),t.other,t.saved],
    cancelled:[t.cancelled,t.cancelText,t.startOver,t.active],
    error:[t.reasons[error]||t.failed,t[error]||t.network,activeLink&&!['expired','stopped'].includes(error)?t.retry:t.other,t.active]
  }
  const [title,description,primary,note]=states[next]
  panel.dataset.state=next
  document.documentElement.lang=t===ko?'ko':'en'
  document.title='Endrive · '+t.title
  $('lang').querySelector('span').textContent=t===ko?'English':'한국어'
  $('mode').setAttribute('aria-label',t.mode)
  $('license').textContent=t.license
  $('title').textContent=title
  $('description').textContent=description
  $('note').textContent=note
  showValidity()
  $('badge').innerHTML=icons[next]||icons.ready
  $('seal').style.display=next==='connecting'?'none':''
  $('form').hidden=!primary
  $('submit').textContent=primary
  $('submit').disabled=pending
  $('loading').hidden=next!=='connecting'
  $('entry').hidden=!home&&!locked
  if(changed)field.type=locked?'password':'text'
  field.placeholder=locked?t.password:t.link
  field.setAttribute('aria-label',field.placeholder)
  field.maxLength=locked?128:2048
  field.disabled=(!home&&!locked)||pending
  $('eye').hidden=!locked
  $('eye').setAttribute('aria-label',field.type==='password'?t.show:t.hide)
  $('slash').toggleAttribute('hidden',field.type==='password')
  $('error').hidden=!((home||locked)&&error)
  $('error').textContent=$('error').hidden?'':t[error]
  field.setAttribute('aria-invalid',String(!$('error').hidden))
  $('transfer').hidden=!downloading
  $('bar').setAttribute('aria-label',t.downloading)
  if(downloading)updateProgress()
  $('cancel').textContent=t.cancel
  $('alternative').hidden=!(activeLink&&next==='error'&&['network','unsupported','save','timeout','interrupted','offline'].includes(error))
  $('alternative').textContent=t.fallback
  if(activeLink)$('alternative').href='https://file.pizza/download/'+activeLink.slug
  else $('alternative').removeAttribute('href')
}
function detach(){
  attempt++
  const old=client
  client=null
  old?.close()
}
function receive(event){
  switch(event.type){
    case 'expiry':
      confirmed=true
      deadline=event.expiresAt
      clockOffset=event.now-Date.now()
      showValidity()
      break
    case 'password':case 'wrong-password':
      pending=false;field.value=''
      render('password',event.type==='wrong-password'?'wrong':null)
      field.focus({preventScroll:true});break
    case 'ready':
      file={name:event.name,size:event.size}
      render('ready',null);break
    case 'progress':{
      progress=event.received
      const now=performance.now()
      if(now-lastTime>=600||progress===file.size){
        if(now>lastTime)rate=(progress-lastBytes)*1000/(now-lastTime)
        lastTime=now;lastBytes=progress
        updateProgress()
      }
      break
    }
    case 'done':case 'cancelled':case 'error':
      render(event.type,event.type==='error'?reasonFor(event.reason):null)
      detach();break
  }
}
async function open(){
  detach()
  const current=attempt
  file=null;activeLink=parse(location.hash)
  // An edited share can stay valid after its original deadline.
  confirmed=false;deadline=activeLink?.hint;clockOffset=0
  if(!location.hash)return render('home',null)
  if(!activeLink)return render('error','invalid')
  if(!navigator.onLine)return render('error','localOffline')
  render('connecting',null)
  try{
    const {connect}=await import('./receiver.js')
    if(current!==attempt)return
    client=connect(activeLink.peer,event=>{if(current===attempt)receive(event)})
  }catch{if(current===attempt)render('error',reasonFor('network'))}
}
$('form').addEventListener('submit',event=>{
  event.preventDefault()
  if(pending)return
  if(phase==='home'){
    let url
    try{url=new URL(field.value.trim())}catch{}
    if(!url||url.origin!==location.origin||url.pathname!==location.pathname||url.search||url.username||url.password||!parse(url.hash)){
      return render('home','badLink')
    }
    location.hash=url.hash
  }else if(phase==='password'){
    const value=field.value
    if(!value)return
    field.value='';pending=true;render('password',null);client.unlock(value)
  }else if(phase==='ready'){
    progress=rate=lastBytes=0;lastTime=performance.now()
    render('transfer',null)
    client.download()
  }else if(phase==='done'||!activeLink||['expired','stopped'].includes(issue)){
    history.replaceState(null,'',location.pathname);open()
  }else{open()}
})
$('cancel').onclick=()=>{detach();render('cancelled',null)}
$('eye').onclick=()=>{field.type=field.type==='password'?'text':'password';render();field.focus()}
$('lang').onclick=()=>{t=t===ko?en:ko;render()}
field.oninput=()=>{if(issue)render(phase,null)}
const root=document.documentElement
root.dataset.mode=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'
$('mode').onclick=()=>{root.dataset.mode=root.dataset.mode==='dark'?'light':'dark'}
window.addEventListener('hashchange',open)
window.addEventListener('offline',()=>{
  if(['connecting','password','ready'].includes(phase)){
    detach()
    render('error','localOffline')
  }
})
window.addEventListener('pagehide',detach)
window.addEventListener('pageshow',e=>{if(e.persisted)open()})
open()
