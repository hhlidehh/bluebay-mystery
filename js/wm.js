import {$} from './utils.js'
const paths={
 mail:'M2 5h20v14H2z M2 6l10 8L22 6',
 browser:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2',
 case:'M3 6h18v15H3z M8 6V3h8v3M3 11h18M10 11v2h4v-2',
 report:'M5 2h10l5 5v15H5z M15 2v6h5M9 12h7M9 16h5',
 sonar:'M12 2a10 10 0 1 0 10 10M12 7a5 5 0 1 0 5 5M12 12l9-9M5 12h2M12 17v2',
 files:'M2 4h8l3 3h9v13H2z M2 10h20',
 viewer:'M4 3h16v18H4z M4 16l5-5 4 4 3-3 4 4 M14 7h1v1h-1z',
 settings:'M2 7h5m4 0h11M2 17h12m4 0h4M7 5h4v4H7z M14 15h4v4h-4z',
 brand:'M3 20V4l12 16V4M9 4l12 16V4'
}
export const icon=id=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[id]}"/></svg>`
export function windows(labels,change,layout,save,allowed){
  const order=[],ids=Object.keys(labels),stage=$('stage'),windows=new Map()
  const visible=id=>order.includes(id)
  const clamp=(n,a,b)=>Math.min(Math.max(n,a),b)
  const narrow=()=>stage.clientWidth<740
  function geometry(id){
    const w=stage.clientWidth,h=stage.clientHeight
    const i=ids.indexOf(id),width=Math.min(id==='sonar'?600:1100,w*.79)
    return {x:id==='sonar'?w-width-16:Math.max(90,(w-width)/2)+i*18,y:h*.06+i*16,w:width,h:Math.min(800,h*.85)}
  }
  function place(id){
    const w=stage.clientWidth,h=stage.clientHeight
    const g=layout[id]||geometry(id),win=windows.get(id)
    let {x,y,w:width,h:height}=g
    if(narrow()||g.snap==='max'){x=y=0;width=w;height=h}
    else if(g.snap){width=w/2;height=h;x=g.snap==='left'?0:w/2;y=0}
    width=clamp(width,Math.min(360,w),w)
    height=clamp(height,Math.min(245,h),h)
    Object.assign(win.style,{left:clamp(x,0,w-width)+'px',top:clamp(y,0,h-height)+'px',width:width+'px',height:height+'px'})
    win.dataset.size=g.snap||'normal'
    win.querySelector('[data-wm=max]').title=g.snap?'还原':'最大化'
  }
  function refresh(){
    for(const id of ids){
      const win=windows.get(id),active=order.at(-1)===id
      win.classList.toggle('activeWindow',active)
      win.style.zIndex=1+order.indexOf(id)
      win.inert=narrow()&&!active
      const task=$('task-'+id)
      task.hidden=!allowed(id)
      task.classList.toggle('running',win.dataset.state!=='close')
      task.classList.toggle('active',active)
      $('shortcut-'+id).hidden=!allowed(id)
    }
    change()
  }
  function show(id,mode='open'){
    if(!windows.has(id)||!allowed(id))return
    const win=windows.get(id)
    if(mode==='max'){
      const g=layout[id]??=geometry(id)
      g.snap=g.snap?'':'max'
      save()
      mode='open'
    }
    if(visible(id))order.splice(order.indexOf(id),1)
    win.dataset.state=mode
    win.hidden=mode!=='open'
    if(!win.hidden)order.push(id)
    place(id)
    refresh()
    if(mode!=='open' && win.contains(document.activeElement))windows.get(order.at(-1))?.focus()
  }
  function drag(e,id,resize){
    if(narrow()||e.target.closest('button')||e.button!==0)return
    const bar=e.currentTarget,win=windows.get(id)
    const start={x:win.offsetLeft,y:win.offsetTop,w:win.offsetWidth,h:win.offsetHeight}
    const old=layout[id]
    bar.setPointerCapture(e.pointerId)
    let moved=false
    bar.onpointermove=p=>{
      const dx=p.clientX-e.clientX,dy=p.clientY-e.clientY
      if(Math.abs(dx)+Math.abs(dy)<4&&!moved)return
      moved=true
      if(resize){
        layout[id]={...start,w:clamp(start.w+dx,360,stage.clientWidth-start.x),h:clamp(start.h+dy,245,stage.clientHeight-start.y)}
      }else{
        const width=old?.snap?old.w:start.w
        layout[id]={x:old?.snap?p.clientX-width/2:start.x+dx,y:start.y+dy,w:width,h:old?.snap?old.h:start.h}
      }
      place(id)
    }
    bar.onpointerup=bar.onpointercancel=bar.onlostpointercapture=p=>{
      bar.onpointermove=bar.onpointerup=bar.onpointercancel=bar.onlostpointercapture=null
      if(!moved)return
      if(p.type!=='pointerup'){
        if(old)layout[id]=old
        else delete layout[id]
      }else if(!resize){
        layout[id].x=win.offsetLeft
        layout[id].y=win.offsetTop
        layout[id].snap=p.clientX<14?'left':p.clientX>innerWidth-14?'right':p.clientY<stage.offsetTop+8?'max':''
      }
      place(id)
      save()
    }
  }
  for(const [id,label] of Object.entries(labels)){
    const text=icon(id)+'<span>'+label+'</span>'
    $('desktop').insertAdjacentHTML('beforeend',`<button class="icon" id="shortcut-${id}" data-open="${id}">${text}</button>`)
    $('dock').insertAdjacentHTML('beforeend',`<button id="task-${id}" title="${label}" data-open="${id}">${text}</button>`)
    stage.insertAdjacentHTML('beforeend',`<section class="window" tabindex="-1" aria-label="${label}" id="${id}" data-state="close" hidden>
      <div class="windowTitleBar">${text}<div class="controls">
        <button data-wm="min" title="最小化">−</button><button data-wm="max" title="最大化">□</button><button data-wm="close" title="关闭">×</button>
      </div></div><div class="windowBody" id="${id}Body"></div><div class="resize"></div></section>`)
    const win=$(id),bar=win.firstElementChild
    windows.set(id,win)
    win.onpointerdown=win.onfocusin=()=>{if(visible(id)&&order.at(-1)!==id)show(id)}
    bar.onpointerdown=e=>drag(e,id,false)
    bar.ondblclick=e=>{if(!narrow()&&!e.target.closest('button'))show(id,'max')}
    win.lastElementChild.onpointerdown=e=>drag(e,id,true)
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button')
    if(!b)return
    const {open,wm}=b.dataset
    if(open)show(open,b.closest('#dock')&&order.at(-1)===open?'min':'open')
    if(wm)show(b.closest('.window').id,wm)
  })
  window.addEventListener('resize',()=>{ids.forEach(place);refresh()})
  refresh()
  return {show,visible,refresh,reset(){
    ids.forEach(id=>{delete layout[id];place(id)})
    save()
  }}
}
