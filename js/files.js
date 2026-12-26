import {mail,pages} from './content/index.js'
import {catalog,copy,dirs,destination,move} from './workspace.js'
import {$,button,esc} from './utils.js'
import {icon} from './wm.js'
const viewers=new Map()
export function registerViewer(type,renderer){viewers.set(type,renderer)}
registerViewer('text',({s,save},area)=>{
  area.innerHTML='<textarea id="memo" placeholder="输入个人调查笔记，自动保存在本机"></textarea>'
  $('memo').value=s.work.notes
  $('memo').oninput=()=>{s.work.notes=$('memo').value;save()}
})
registerViewer('document',({s},area,doc)=>{
  const ref=mail[doc.source]||pages[doc.source]
  area.innerHTML=(mail[doc.source]?'<h2>'+esc(ref.title)+'</h2><p>'+esc(ref.from)+'</p><hr>':'')+ref.body
  area.querySelectorAll('button,input,.hint').forEach(el=>el.remove())
  for(const el of area.querySelectorAll('[data-page]')){
    el.removeAttribute('data-page')
    el.style.cursor='default'
  }
  if(ref.id==='tank'&&s.toolUnlocks.includes('das')){
    const walker=document.createTreeWalker(area,NodeFilter.SHOW_TEXT)
    while(walker.nextNode())walker.currentNode.nodeValue=walker.currentNode.nodeValue.replaceAll('9','999')
  }
})
registerViewer('audio',(_,area,doc)=>{
  if(doc.asset!=='assets/waves.mp3')return
  const audio=document.createElement('audio')
  audio.controls=true
  audio.src=doc.asset
  area.replaceChildren(audio)
})
registerViewer('image',(_,area)=>{
  area.innerHTML=`<div class="tools"><button data-zoom="fit">适应窗口</button><button data-zoom="one">原图</button>
   <button data-zoom="out">−</button><button data-zoom="in">＋</button><output id="ratio"></output></div>
   <div id="pan"><img draggable="false" alt="B区地下结构测绘图" src="assets/raybay_barea_blueprint.png"></div>`
  const pan=$('pan'),img=pan.firstElementChild
  let scale=1,fit=true
  function zoom(mode){
    if(!img.naturalWidth||!pan.clientWidth)return
    fit=mode==='fit'
    scale=fit?Math.min(pan.clientWidth/img.naturalWidth,pan.clientHeight/img.naturalHeight):
      mode==='one'?1:Math.max(.04,Math.min(6,scale*(mode==='in'?1.3:1/1.3)))
    img.style.width=img.naturalWidth*scale+'px'
    $('ratio').value=Math.round(scale*100)+'%'
  }
  img.onload=()=>zoom('fit')
  const observer=new ResizeObserver(()=>{if(fit&&pan.isConnected)zoom('fit')})
  observer.observe(pan)
  area.querySelector('.tools').onclick=e=>{if(e.target.dataset.zoom)zoom(e.target.dataset.zoom)}
  pan.onpointerdown=e=>{
    const x=e.clientX+pan.scrollLeft,y=e.clientY+pan.scrollTop
    pan.setPointerCapture(e.pointerId)
    pan.onpointermove=p=>pan.scrollTo(x-p.clientX,y-p.clientY)
    pan.onlostpointercapture=()=>pan.onpointermove=null
  }
  return ()=>observer.disconnect()
})

export function files(ctx,locate){
  const {s,save,open,toast}=ctx
  let folder='root',sort='name',dispose
  const types={document:'文档',text:'笔记',image:'图片',audio:'音频'}
  const area=$('filesBody')
  area.innerHTML=`<div class="tools"><button data-folder="root" id="up">返回</button><b id="path"></b>
    <input type="search" id="fileQuery" placeholder="搜索文件"><select id="sort"><option value="name">按名称</option><option value="type">按类型</option></select></div>
    <div id="shelf"></div>`
  $('fileQuery').oninput=render
  $('sort').onchange=e=>{sort=e.target.value;render()}
  function render(){
    const all=catalog(s),q=$('fileQuery').value.trim().toLowerCase()
    $('path').textContent=dirs[folder]||'本机'
    $('up').disabled=folder==='root'&&!q
    const list=all.filter(f=>(folder==='root'?q:f.parent===folder)&&f.title.toLowerCase().includes(q))
    list.sort((a,b)=>(sort==='type'?a.type.localeCompare(b.type):0)||a.title.localeCompare(b.title,'zh'))
    $('shelf').innerHTML=(folder==='root'&&!q?Object.entries(dirs).map(([k,label])=>
      `<button class="folder" data-folder="${k}">${icon('files')}　${label}　<small>${all.filter(f=>f.parent===k).length}</small></button>`).join(''):
      list.map(f=>`<div class="fileRow">${button('file',f.id,esc(f.title))}
      <small>${dirs[f.parent]} · ${types[f.type]} · ${f.copy?'副本':'原件'}</small>
      ${f.copy?(f.parent==='trash'?button('move',f.id,'恢复'):
       `<select aria-label="移动到" data-move="${f.id}"><option value="">移动到</option>${Object.entries(dirs).filter(([k])=>k!==f.parent).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select>`):
       f.source?button('copy',f.id,'存至案件档案'):''}</div>`).join('')||'<p>没有文件</p>')
    document.querySelectorAll('#desktop [data-file]').forEach(b=>b.remove())
    for(const f of all.filter(f=>f.parent==='desktop')){
      $('desktop').insertAdjacentHTML('beforeend',`<button class="icon" data-file="${f.id}" title="${esc(f.title)}">${icon('viewer')}<span>${esc(f.title)}</span></button>`)
    }
  }
  area.onchange=e=>{
    if(e.target.dataset.move&&move(s,e.target.dataset.move,e.target.value)){save();render()}
  }
  function view(id){
    const doc=catalog(s).find(f=>f.id===id)
    if(!doc||!viewers.has(doc.type))return
    dispose?.()
    open('viewer')
    $('viewerBody').innerHTML=`<div class="tools"><b>${esc(doc.title)}</b>${doc.source?button('locate',doc.source,'定位原件'):''}</div><article id="view" class="${doc.type}"></article>`
    dispose=viewers.get(doc.type)(ctx,$('view'),doc)
  }
  function handle(d){
    if(d.folder&&(d.folder==='root'||destination(d.folder))){
      folder=d.folder
      $('fileQuery').value=''
      render()
    }
    if(d.file)view(d.file)
    if(d.locate)locate(d.locate)
    if(d.move&&move(s,d.move,'restore')){render();save()}
    if(d.copy&&copy(s,d.copy,d.copy==='map'?'downloads':'case')){
      toast(d.copy==='map'?'已保存到下载':'副本已存入案件档案')
      render()
      save()
    }
  }
  render()
  return {render,handle,view}
}
