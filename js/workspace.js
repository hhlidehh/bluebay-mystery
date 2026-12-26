import {pages,mail,evidence} from './content/index.js'
import {list,add,canAccess} from './core.js'
export const dirs={desktop:'桌面',docs:'文档',downloads:'下载',case:'案件档案',trash:'回收站'}
export const destination=id=>typeof id==='string'&&Object.hasOwn(dirs,id)
export function original(s,id){
  if(typeof id!=='string')return
  if(id==='notes')return {id,type:'text',title:'调查笔记',parent:'docs'}
  if(id==='map'&&s.work.seen.includes('blueprint')&&canAccess(s,'blueprint'))
    return {id,type:'image',title:'B区地下结构测绘图.png',parent:'docs',source:'blueprint'}
  if(!canAccess(s,id))return
  const source=mail[id]||pages[id]
  if(mail[id]?!s.readMailIds.includes(id):!s.work.seen.includes(id))return
  return {id,type:'document',title:source.title,parent:'docs',source:id}
}
export function catalog(s){
  const originals=['notes','map',...s.readMailIds,...s.work.seen].map(id=>original(s,id)).filter(Boolean)
  return originals.concat(s.work.copies.flatMap(c=>{
    const doc=original(s,c.source)
    return doc?[{...doc,...c,copy:true}]:[]
  }))
}
export function copy(s,id,parent='case'){
  if(!original(s,id)||id==='notes'||!destination(parent)||parent==='trash')return false
  const n=s.work.copies.length+1
  s.work.copies.push({id:'copy-'+n,source:id,parent})
  return true
}
export function move(s,id,parent){
  const file=s.work.copies.find(c=>c.id===id)
  if(!file||!original(s,file.source))return false
  if(parent==='restore')parent=file.previous||'case'
  if(!destination(parent)||file.parent===parent)return false
  if(parent==='trash')file.previous=file.parent
  file.parent=parent
  return true
}
export function restoreWorkspace(s,w){
  const work=s.work
  const text=x=>typeof x==='string'?x:''
  work.notes=text(w?.notes)
  for(const id of [...list(w?.seen),...s.ui.tabs.flatMap(t=>t.history.map(h=>h.id)),...s.evidenceIds.map(k=>evidence[k].source)]){
    if(typeof id==='string'&&Object.hasOwn(pages,id)&&canAccess(s,id)&&!['entry','zoneLogin','restrictedLogin','restricted','home'].includes(id))add(work.seen,id)
  }
  for(const f of list(w?.copies)){
    if(!destination(f?.parent)||!copy(s,f.source,f.parent==='trash'?'case':f.parent))continue
    if(f.parent==='trash'){
      const file=work.copies.at(-1)
      file.parent='trash'
      file.previous=destination(f.previous)&&f.previous!=='trash'?f.previous:'case'
    }
  }
  for(const id of list(w?.stars))if(s.evidenceIds.includes(id))add(work.stars,id)
  const coord=(v,max)=>Number.isFinite(v)?Math.max(0,Math.min(v,max)):0
  const has=id=>work.nodes.some(n=>n.id===id)
  for(const n of list(w?.nodes)){
    if(s.evidenceIds.includes(n?.id)&&!has(n.id))work.nodes.push({id:n.id,x:coord(n.x,1370),y:coord(n.y,1440),note:text(n.note)})
  }
  for(const pair of list(w?.edges)){
    if(Array.isArray(pair)&&pair.length===2&&pair.every(has))link(work,...pair)
  }
}
export function link(work,a,b){
  if(a===b||![a,b].every(id=>work.nodes.some(n=>n.id===id)))return false
  if(work.edges.some(e=>e.includes(a)&&e.includes(b)))return false
  work.edges.push([a,b])
  return true
}
