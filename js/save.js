import {restoreWorkspace} from './workspace.js'
import {accounts,mail,pages,evidence,depths} from './content/index.js'
import {fresh,canAccess,list,add,initialTab,measure,progress} from './core.js'
export const KEY='aquarium_save_v4', OLD='aquarium_save'
const legacyPage=name=>Object.values(pages).find(p=>p.legacy===name)?.id
function restoreTabs(s,tabs,activeId,old){
  const valid=[]
  for(const t of list(tabs)){
    if(!Array.isArray(t?.history))continue
    let id=t.id
    if(typeof id!=='string'||!/^tab-\d{1,9}$/.test(id)||valid.some(v=>v.id===id)){
      let n=1
      while(valid.some(v=>v.id==='tab-'+n))n++
      id='tab-'+n
    }
    const tab=initialTab(id)
    if(t.history.length)tab.history=t.history.map(h=>{
      const page=old?legacyPage(h?.id):h?.id
      const scroll=Number.isFinite(h?.scroll)?Math.max(0,h.scroll):0
      if(typeof page==='string' && canAccess(s,page) && Object.hasOwn(pages,page))return {id:page,scroll}
      if(typeof h?.key==='string')return {key:h.key,scroll}
      return {error:'地址失效或访问受限'}
    })
    const pos=old?t.historyPos:t.pos
    tab.pos=Number.isInteger(pos)&&tab.history[pos]?pos:0
    valid.push(tab)
  }
  if(valid.length){
    s.ui.tabs=valid
    s.ui.activeTabId=valid.find(t=>t.id===activeId)?.id||valid[0].id
  }
}
export function migrate(d){
  if(![2,3,4].includes(d?._v))throw Error('无法识别存档版本')
  const old=d._v<4, s=fresh()
  const hasLegacyAccounts=d.accts&&Object.keys(accounts).some(k=>typeof d.accts[k]==='object'&&d.accts[k])
  if(old?![d.clues,d.loggedInAccounts,d.browserTabs].some(Array.isArray)&&!hasLegacyAccounts:
    ![d.evidenceIds,d.accountUnlocks,d.ui?.tabs,d.pageUnlocks,d.readMailIds,d.receivedMailIds,d.toolUnlocks,d.submissions,d.sonarScanRecords].every(Array.isArray))
    throw Error('进度结构不完整')
  for(const key of Object.keys(accounts)){
    if(list(old?d.loggedInAccounts:d.accountUnlocks).includes(key)||(old&&d.accts?.[key]?.loggedIn===true))add(s.accountUnlocks,key)
  }
  if(s.accountUnlocks.includes(d.currentAccount))s.currentAccount=d.currentAccount
  const flags=old?['archive','zones','restricted'].filter(k=>d[k+'Unlocked']===true):list(d.pageUnlocks)
  if(flags.includes('archive')){
    s.pageUnlocks=['archive']
    if(flags.includes('zones'))add(s.pageUnlocks,'zones')
    if(flags.includes('restricted')){
      add(s.pageUnlocks,'restricted')
      for(const id of ['tank','personnel']){
        const seen=old && (list(d.browserTabs).some(t=>list(t?.history).some(h=>h?.id===pages[id].legacy)) ||
          list(d.clues).includes(evidence[pages[id].evidence[0]].text) || (id==='tank'&&d.deepUnlocked?.['9号展缸_深层']===true))
        if(seen||flags.includes(id))add(s.pageUnlocks,id)
      }
    }
  }
  const das=old?d.sonarUnlocked===true || list(d.accts?.investigator?.mails).some(m=>m?.title===mail.das.title):
    d.toolUnlocks.includes('das')&&list(d.receivedMailIds).includes('das')
  if(das){
    s.events.push('grant.das','chapter.tank')
    s.chapter=2
    s.toolUnlocks.push('das')
    s.receivedMailIds.push('das')
    for(const [key,{target,depth}] of Object.entries(depths)){
      if(canAccess(s,key)&&(old?d.deepUnlocked?.[pages[target].legacy]===true:flags.includes(target))){
        add(s.pageUnlocks,target)
        add(s.events,'deep.'+target)
        s.sonarScanRecords.push({id:key,d:depth})
      }
    }
    const records=old?Object.keys(d.sonarScans||{}).map(k=>{
      const match=k.match(/^depth_(.+)_(\d+)$/)
      return match && {id:legacyPage(match[1]),d:Number(match[2])}
    }):d.sonarScanRecords
    for(const r of records){
      if(typeof r?.id!=='string'||!Number.isInteger(r.d))continue
      const hit=measure(s,r.id,r.d)
      if(!hit || (hit.target&&!canAccess(s,hit.target)))continue
      s.sonarScanRecords=s.sonarScanRecords.filter(x=>x.id!==r.id||x.d!==r.d)
      s.sonarScanRecords.push({id:r.id,d:r.d})
    }
  }
  for(const m of Object.values(mail)){
    const read=d.mailReadState?.[m.account]??d.accts?.[m.account]?._read
    if(canAccess(s,m.id)&&(old?list(read).includes(m.index):d.readMailIds.includes(m.id)))add(s.readMailIds,m.id)
  }
  for(const k of list(old?d.clues:d.evidenceIds)){
    const id=old?Object.keys(evidence).find(i=>evidence[i].text===k):k
    if(typeof id!=='string'||!Object.hasOwn(evidence,id))continue
    const source=evidence[id].source
    if(source==='victim'?s.accountUnlocks.includes('victim'):source==='scan'?s.sonarScanRecords.some(r=>measure(s,r.id,r.d)?.target):canAccess(s,source))add(s.evidenceIds,id)
  }
  if(das)add(s.evidenceIds,'grant')
  const u=old?{}:d.ui
  for(const id of list(d.submissions))if(!old&&typeof id==='string'&&progress(s,id).ok)add(s.submissions,id)
  if(s.submissions.includes(u.result))s.ui.result=u.result
  if(s.readMailIds.includes(u.mailId)&&mail[u.mailId].account===s.currentAccount)s.ui.mailId=u.mailId
  for(const key of ['browser','case','sonar','report','mail','files','viewer']){
    const g=u.windowLayout?.[key]
    if(g&&[g.x,g.y,g.w,g.h].every(Number.isFinite)){
      s.ui.windowLayout[key]={x:g.x,y:g.y,w:g.w,h:g.h,snap:['left','right','max'].includes(g.snap)?g.snap:''}
    }
  }
  s.ui.muted=u.muted===true
  if(Number.isFinite(u.volume))s.ui.volume=Math.max(0,Math.min(1,u.volume))
  s.ui.bookmarks=[...new Set(list(u.bookmarks).filter(id=>typeof id==='string'&&Object.hasOwn(pages,id)&&canAccess(s,id)))]
  restoreTabs(s,old?d.browserTabs:u.tabs,old?d.browserTabs?.[d.activeBrowserTab]?.id:u.activeTabId,old)
  restoreWorkspace(s,old?null:d.work)
  return s
}
export function persist(s){
  localStorage.setItem(KEY,JSON.stringify(s))
}
export function load(onWriteError){
  const raw=localStorage.getItem(KEY)??localStorage.getItem(OLD)
  if(raw===null)return null
  const s=migrate(JSON.parse(raw))
  if(localStorage.getItem(KEY)===null){
    const validated=migrate(s)
    try{persist(validated)}catch{onWriteError?.()}
  }
  return s
}
