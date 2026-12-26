import {desktop,toast} from './desktop.js'
import {fresh,collect,submit,receive} from './core.js'
import {KEY,OLD,load,migrate,persist} from './save.js'
import {$,syncEvidence} from './utils.js'
import {windows} from './wm.js'
import {browser} from './browser.js'
import {mailbox} from './mail.js'
import {dossier} from './case.js'
import {files} from './files.js'
import {mail} from './content/index.js'
import {reports} from './endings.js'
import {sonar} from './sonar.js'

const settings=$('settings')
let blocked=false,leaving=false,s
try{s=load(()=>{$('saveDot').textContent='迁移写入失败，请导出进度'})}catch(e){
  blocked=true
  $('fault').textContent='存档读取失败，原数据保留，自动保存已暂停。可导入备份或重置。'+e.message
  try{$('recover').hidden=!localStorage.getItem(OLD)||!localStorage.getItem(KEY)}catch{}
  settings.showModal()
}
const continuing=!!s
s??=fresh()
desktop()
const boot=$('boot')
if(continuing){
  const start=boot.querySelector('[data-action=start]')
  start.dataset.action='continue'
  start.textContent='继续调查'
  start.insertAdjacentHTML('afterend','<button data-action="reset">新建调查</button>')
}
boot.oncancel=e=>e.preventDefault()
if(!blocked)boot.showModal()
function save(){
  if(leaving)return
  if(blocked)return $('saveDot').textContent='存档异常 · 暂停保存'
  try{persist(s);$('saveDot').textContent='已自动保存'}
  catch{$('saveDot').textContent='保存失败，请导出进度'}
}
function reset(){
  if(!confirm('重置本游戏的全部进度？')||!confirm('最后确认，清除本机案件及旧存档？'))return
  try{localStorage.removeItem(OLD);localStorage.removeItem(KEY);leaving=true;location.reload()}
  catch{$('fault').textContent='无法删除本地进度'}
}
$('import').onchange=async e=>{
  const f=e.target.files[0]
  if(!f)return
  try{
    const data=migrate(JSON.parse(await f.text()))
    if(confirm('以所选存档替换当前进度？')){persist(data);leaving=true;location.reload()}
  }catch{$('fault').textContent='导入失败，请检查版本、文件格式或存储空间。'}
  e.target.value=''
}
function download(){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}))
  a.download='nexus.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
let instrument
const wm=windows({mail:'委托邮箱',browser:'NEXUS 搜索',case:'案件档案',report:'调查报告',sonar:'深海声呐',files:'文件管理',viewer:'查看器'},()=>instrument?.update(),s.ui.windowLayout,save,id=>id!=='sonar'||s.toolUnlocks.includes('das'))
const context={s,open:wm.show,visible:wm.visible,changed,save,toast}
const web=browser(context),box=mailbox(context)
instrument=sonar({...context,web})
const records=dossier(context)
const storage=files(context,id=>{
  if(id==='scan')wm.show('sonar')
  else if(id==='victim'||Object.hasOwn(mail,id)){
    wm.show('mail')
    box.handle(id==='victim'?{account:id}:{mail:id})
  }else web.goto({id})
})
$('viewerBody').innerHTML='<p>从文件管理打开文档，或在这里记录调查笔记。</p><button data-file="notes">调查笔记</button>'
function changed(write=true){
  wm.refresh()
  box.badge()
  $('sound').textContent=$('muteButton').textContent=s.ui.muted?'取消静音':'静音'
  $('level').value=s.ui.volume*100
  syncEvidence(s)
  records.render()
  storage.render()
  reports(s)
  instrument.update()
  if(write)save()
}
document.addEventListener('click',e=>{
  const el=e.target.closest('button,[data-page]')
  if(!el)return
  const d=el.dataset
  if(d.collect&&collect(s,el.closest('[data-source]')?.dataset.source,d.collect))changed()
  if(d.submit){
    if(submit(s,d.submit)){
      changed()
      $('result').scrollIntoView()
    }else toast('调查失败 · 证据不足。报告被退回。')
  }
  if(d.action==='receive'&&receive(s)){
    box.render()
    web.render()
    changed()
    toast('新邮件已送达 · 林默的收件箱')
    wm.show('mail')
  }
  if(d.action==='start'||d.action==='continue'){
    boot.close()
    wm.show('mail')
    if(!continuing)toast('先阅读委托和技术协助邮件，再用 NEXUS 搜索，记得保存证据。')
    changed()
    web.render()
  }
  if(d.action==='layout'){wm.reset();settings.close()}
  if(d.action==='mute'){s.ui.muted=!s.ui.muted;changed()}
  if(d.action==='settings')settings.showModal()
  if(d.action==='export')download()
  if(d.action==='recover'){
    try{
      const backup=migrate(JSON.parse(localStorage.getItem(OLD)))
      if(confirm('用保留的旧版进度覆盖损坏的新档？')){
        persist(backup)
        leaving=true
        location.reload()
      }
    }catch{$('fault').textContent='旧版进度无法恢复，请导入备份或重置。'}
  }
  if(d.action==='back')settings.close()
  if(d.action==='reset')reset()
  records.handle(d)
  storage.handle(d)
  web.handle(d)
  box.handle(d)
})
$('level').oninput=()=>{s.ui.volume=Number($('level').value)/100;changed()}
changed(false)
