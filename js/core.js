import {dispatch} from './events.js'
import {accounts,mail,pages,archive,depths,locks,rules} from './content/index.js'

export const list=x=>Array.isArray(x)?x:[]
export const add=(array,id)=>!array.includes(id) && !!array.push(id)
export const norm=x=>String(x).toLowerCase().replace(/\s+/g,'')
export const initialTab=(id='tab-1')=>({id,history:[{id:'home'}],pos:0})
export function fresh(){
  return {_v:4,events:[],chapter:1,work:{notes:'',seen:[],copies:[],nodes:[],edges:[],stars:[]},accountUnlocks:['investigator'],currentAccount:'investigator',readMailIds:[],receivedMailIds:[],
    evidenceIds:[],pageUnlocks:[],toolUnlocks:[],sonarScanRecords:[],submissions:[],
    ui:{tabs:[initialTab()],activeTabId:'tab-1',bookmarks:[],windowLayout:{},muted:false,volume:0.3}}
}
export function canAccess(s,id){
  if(typeof id!=='string')return false
  if(Object.hasOwn(mail,id)){
    return s.accountUnlocks.includes(mail[id].account) && (id!=='das'||s.receivedMailIds.includes(id))
  }
  if(!Object.hasOwn(pages,id))return false
  const {gate}=pages[id], allowed=k=>s.pageUnlocks.includes(k)
  if(gate==='public')return true
  if(gate==='deep'){
    const source=Object.keys(depths).find(k=>depths[k].target===id)
    return s.toolUnlocks.includes('das') && allowed(id) && canAccess(s,source)
  }
  return allowed('archive') && allowed(gate) &&
    (!['tank','personnel'].includes(gate)||allowed('restricted'))
}
export function collect(s,source,id){
  return canAccess(s,source) && (pages[source]||mail[source]).evidence.includes(id) && add(s.evidenceIds,id)
}
export function login(s,address,password){
  const key=Object.keys(accounts).find(k=>accounts[k].password && accounts[k].mail===address.trim() && accounts[k].password===password)
  if(!key)return false
  add(s.accountUnlocks,key)
  if(key==='victim')add(s.evidenceIds,'login')
  s.currentAccount=key
  return true
}
export function unlock(s,id,password){
  const lock=locks[id]
  if(!canAccess(s,id)||!lock||lock.pass!==password)return false
  add(s.pageUnlocks,lock.gate)
  if(id==='entry')collect(s,'portal','portal')
  return lock.target
}
export function lookup(s,key){
  if(!canAccess(s,'restricted')||!norm(key))return
  const item=archive.find(a=>a.keywords.some(k=>norm(key).includes(norm(k))))
  if(item?.to)add(s.pageUnlocks,item.to)
  return item
}
// Optional reasoning aids can evaluate the same groups without mutating case progress.
export const matches=(ids,groups)=>groups.filter(group=>group.some(k=>ids.includes(k))).length
export function progress(s,id){
  if(typeof id!=='string'||!Object.hasOwn(rules,id))return {ok:false}
  const count=s.evidenceIds.length
  const total=rules[id].length
  const found=matches(s.evidenceIds,rules[id])
  return {count,total,found,ok:count>=5 && total===found}
}
export function submit(s,id){
  if(!progress(s,id).ok)return false
  add(s.submissions,id)
  s.ui.result=id
  return true
}
const events=[
  {id:'grant.das',trigger:'receive',
    when:s=>s.submissions.some(id=>['experiment','truth'].includes(id)&&progress(s,id).ok),
    effect(s){
      add(s.receivedMailIds,'das')
      add(s.evidenceIds,'grant')
      add(s.toolUnlocks,'das')
    }},
  {id:'chapter.tank',trigger:'receive',
    when:s=>s.toolUnlocks.includes('das'),effect:s=>{s.chapter=2}},
  {id:hit=>'deep.'+hit.target,trigger:'scan',
    when:(s,hit)=>!!hit.target && depths[hit.id]?.target===hit.target,
    effect(s,hit){
      add(s.pageUnlocks,hit.target)
      add(s.evidenceIds,'echo')
      add(s.evidenceIds,'response')
    }}
]
export function receive(s){
  return dispatch(s,events,'receive').includes('grant.das')
}
export function measure(s,id,value){
  const d=Number(value)
  if(!s.toolUnlocks.includes('das') || !canAccess(s,id) || !pages[id]?.wave || pages[id].type==='deep' ||
    !/^\d+$/.test(String(value).trim())||d<1||d>9999)return null
  const target=depths[id]?.depth===d?depths[id].target:null
  return {id,d,target}
}
export function scan(s,id,value){
  const hit=measure(s,id,value)
  if(!hit)return null
  dispatch(s,events,'scan',hit)
  s.sonarScanRecords=s.sonarScanRecords.filter(x=>x.id!==id||x.d!==hit.d)
  s.sonarScanRecords.push({id,d:hit.d})
  return hit
}
export function search(key){
  const q=norm(key)
  return Object.values(pages).filter(p=>q && p.type==='public' && [p.legacy,...p.keywords].some(w=>norm(w).includes(q)||q.includes(norm(w))))
}
export function resolve(s,value){
  const q=norm(value)
  const p=Object.values(pages).find(p=>norm(p.url)===q||norm(p.legacy)===q)
  if(p)return canAccess(s,p.id)?{id:p.id}:{error:'访问受限'}
  if(/^[a-z][\w+.-]*:|^(?:www\.|[\w-]+\.[a-z]{2,}([/?]|$))/i.test(q))return {error:'地址不在本地网络中'}
  return {key:value.trim()}
}
export const active=s=>s.ui.tabs.find(t=>t.id===s.ui.activeTabId)
export const current=s=>active(s).history[active(s).pos]
export function navigate(s,entry){
  const t=active(s)
  if(entry.id){
    if(!Object.hasOwn(pages,entry.id)||!canAccess(s,entry.id))return false
    const dest=locks[entry.id]?.target
    if(dest && canAccess(s,dest))entry={id:dest}
  }
  t.history.splice(++t.pos,Infinity,entry)
  return true
}
export function tabAction(s,op,key){
  const u=s.ui,t=active(s)
  const i=u.tabs.findIndex(tab=>tab.id===key)
  if(op==='new'){
    const id='tab-'+(1+Math.max(0,...u.tabs.map(t=>Number(t.id.slice(4)))))
    u.tabs.push(initialTab(id))
    u.activeTabId=id
  }else if(op==='close' && i>=0){
    u.tabs.splice(i,1)
    if(!u.tabs.length)return tabAction(s,'new')
    if(t.id===key)u.activeTabId=(u.tabs[i]||u.tabs[i-1]).id
  }else if(op==='switch' && i>=0)u.activeTabId=key
  else if(op==='step' && t.history[t.pos+key])t.pos+=key
}
