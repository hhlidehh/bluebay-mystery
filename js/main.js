import {fresh,collect,submit,receive} from './core.js'
import {KEY,OLD,load,migrate,persist} from './save.js'
import {$,syncEvidence} from './utils.js'
import {windows} from './wm.js'
import {browser} from './browser.js'
import {mailbox} from './mail.js'
import {reports,dossier} from './endings.js'
import {sonar} from './sonar.js'

const settings=$('settings')
let blocked=false,s
try{s=load()}catch(e){
  blocked=true
  $('fault').textContent='存档读取失败，原数据保留，自动保存已暂停。可导入备份或重置。'+e.message
  settings.showModal()
}
s??=fresh()
function save(){
  if(blocked)return $('saveDot').textContent='存档异常 · 暂停保存'
  try{persist(s);$('saveDot').textContent='已自动保存'}
  catch{$('saveDot').textContent='保存失败，请导出进度'}
}
function reset(){
  if(!confirm('重置本游戏的全部进度？')||!confirm('最后确认，清除本机案件及旧存档？'))return
  try{localStorage.removeItem(OLD);localStorage.removeItem(KEY);location.reload()}
  catch{$('fault').textContent='无法删除本地进度'}
}
$('import').onchange=async e=>{
  const f=e.target.files[0]
  if(!f)return
  try{
    const data=migrate(JSON.parse(await f.text()))
    if(confirm('以所选存档替换当前进度？')){persist(data);location.reload()}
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
const wm=windows({mail:'委托邮箱',browser:'NEXUS 搜索',case:'案件档案',report:'调查报告',sonar:'深海声呐'},()=>instrument?.update())
$('desktop').insertAdjacentHTML('beforeend','<button data-action="settings">本地存档</button>')
const context={s,open:wm.show,visible:wm.visible,changed}
const web=browser(context),box=mailbox(context)
instrument=sonar({...context,web})
function changed(write=true){
  document.querySelector('[data-open="sonar"]').style.display=s.toolUnlocks.includes('das')?'':'none'
  syncEvidence(s)
  dossier(s)
  reports(s)
  instrument.update()
  if(write)save()
}
document.addEventListener('click',e=>{
  const el=e.target.closest('button,[data-page]')
  if(!el)return
  const d=el.dataset
  if(d.collect&&collect(s,el.closest('[data-source]')?.dataset.source,d.collect))changed()
  if(d.submit&&submit(s,d.submit)){
    changed()
    $('result').scrollIntoView()
  }
  if(d.action==='receive'&&receive(s)){
    box.render()
    web.render()
    changed()
    wm.show('mail')
  }
  if(d.action==='settings')settings.showModal()
  if(d.action==='export')download()
  if(d.action==='back')settings.close()
  if(d.action==='reset')reset()
  web.handle(d)
  box.handle(d)
})
changed(false)
