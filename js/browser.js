import {pages,depths,locks} from './content/index.js'
import {canAccess,resolve,navigate,lookup,active,current,tabAction,search,unlock} from './core.js'
import {$,esc,button,syncEvidence} from './utils.js'

export function browser({s,changed,open}){
  const u=s.ui
  const title=h=>esc(pages[h.id]?.title??h.error??('搜索 · '+h.key))
  $('browserBody').innerHTML=`<div class="tabBar" id="tabs"></div>
  <div class="browserToolbar">
    <button id="prev" data-nav="prev" title="后退">←</button><button id="next" data-nav="next" title="前进">→</button>
    <button data-nav="refresh" title="刷新">↻</button>
    <input id="addr" aria-label="虚拟地址或关键词" placeholder="输入网址或搜索关键词">
    <button data-nav="go">前往</button>
  </div><article id="web"></article>`
  const web=$('web')
  function render(){
    const t=active(s),h=current(s)
    const page=canAccess(s,h.id)?pages[h.id]:null
    $('tabs').innerHTML=u.tabs.map(tab=>`<span class="tabItem ${tab===t?'active':''}">${button('switch',tab.id,title(tab.history[tab.pos]))}${button('close',tab.id,'×')}</span>`).join('')+button('nav','new','＋')
    $('addr').value=page?.url??h.key??''
    $('prev').disabled=t.pos===0
    $('next').disabled=t.pos===t.history.length-1
    web.className=page?.theme||'search'
    web.dataset.source=page?.id||''
    if(page){
      web.innerHTML=page.body
      if(page.id==='tank'&&s.toolUnlocks.includes('das')){
        const walker=document.createTreeWalker(web,NodeFilter.SHOW_TEXT)
        while(walker.nextNode())walker.currentNode.nodeValue=walker.currentNode.nodeValue.replaceAll('9','999')
      }
      const deep=depths[h.id]?.target
      if(deep&&canAccess(s,deep))web.insertAdjacentHTML('beforeend',button('page',deep,'声呐已解锁 · '+pages[deep].title))
      web.querySelectorAll('[data-page]:not(button)').forEach(el=>{el.tabIndex=0;el.role='link'})
      syncEvidence(s)
    }else if(h.key){
      web.innerHTML=`<h2>搜索 · ${esc(h.key)}</h2>`+(search(h.key).map(p=>button('page',p.id,p.title+'<br>'+p.url)).join('')||'该关键词暂无相关结果。')
    }else web.textContent=h.error||'访问受限'
    web.scrollTop=h.scroll||0
  }
  function goto(entry){
    if(!navigate(s,entry))navigate(s,{error:'访问受限'})
    open('browser')
    render()
    changed()
  }
  $('browserBody').onkeydown=e=>{
    if(e.key!=='Enter'||e.isComposing)return
    if(e.target.id==='addr')go()
    else if(e.target.tagName==='INPUT')web.querySelector('[data-action]')?.click()
    else if(e.target.role==='link')e.target.click()
  }
  const go=()=>{if($('addr').value.trim())goto(resolve(s,$('addr').value))}
  function handle(d){
    if(d.page)return goto({id:d.page})
    if(d.nav==='go')return go()
    if(d.nav||d.switch||d.close){
      if(d.close)tabAction(s,'close',d.close)
      if(d.switch)tabAction(s,'switch',d.switch)
      if(d.nav==='new')tabAction(s,'new')
      if(['prev','next'].includes(d.nav))tabAction(s,'step',d.nav==='prev'?-1:1)
      render()
      changed()
    }
    if(d.action==='searchArchive'){
      const r=lookup(s,$('archiveSearch').value)
      const text=r && `<b>${r.title}</b><br>${r.body}`
      $('archiveResult').innerHTML=r?.to?button('page',r.to,text):text||'该关键词暂无相关结果。'
      changed()
    }else if(d.action?.startsWith('login')){
      const id=current(s).id
      const target=unlock(s,id,$(locks[id].input).value)
      if(target)goto({id:target})
      else web.querySelector('.hint').textContent='验证失败，请检查访问码。'
    }
  }
  render()
  return {handle,render,goto}
}
