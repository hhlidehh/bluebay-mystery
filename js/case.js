import {mail,pages,evidence} from './content/index.js'
import {link} from './workspace.js'
import {$,button,esc} from './utils.js'

const category=id=>mail[id]?'邮件':({public:'网页',internal:'内网',deep:'深层'}[pages[id]?.type]||'系统')
const source=id=>mail[id]?.title||pages[id]?.title||(id==='scan'?'深海声呐':'李清禾邮箱')
const dateKey=t=>{
  const m=t.match(/^(\d{4})年(?:(\d+)月)?(?:(\d+)日)?/)
  return m?Number(m[1])*10000+Number(m[2]||0)*100+Number(m[3]||0):Infinity
}
export function dossier({s,save,toast}){
  const work=s.work
  let mode='list',pending
  $('caseBody').innerHTML=`<div class="tools">
    ${button('mode','list','证据')+button('mode','time','时间线')+button('mode','board','证据板')+button('file','notes','调查笔记')}
    <input id="filter" type="search" placeholder="查找证据或来源">
    <select id="kind">${['全部','收藏','网页','内网','邮件','系统','深层'].map(x=>'<option>'+x+'</option>').join('')}</select>
    </div><div id="records"></div>`
  $('filter').oninput=render
  $('kind').onchange=render
  const records=$('records')
  function render(){
    const q=$('filter').value.trim().toLowerCase(),kind=$('kind').value
    const ids=s.evidenceIds.filter(id=>{
      const e=evidence[id]
      return (kind==='全部'||kind===category(e.source)||(kind==='收藏'&&work.stars.includes(id)))&&
        (e.text+source(e.source)+e.time).toLowerCase().includes(q)
    })
    $('caseBody').querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('selected',b.dataset.mode===mode))
    if(mode==='board')return board(ids)
    if(mode==='time')ids.sort((a,b)=>dateKey(evidence[a].time)-dateKey(evidence[b].time))
    let unknown=false
    records.innerHTML=ids.map(id=>{
      const e=evidence[id],star=work.stars.includes(id)
      const split=mode==='time'&&!unknown&&dateKey(e.time)===Infinity
      if(split)unknown=true
      return (split?'<h3>日期不完整 · 按记录顺序</h3>':'')+`<section class="record"><div>
        <small>${category(e.source)}　/　${e.time||'时间未确定'}</small>
        <p>${e.text}</p>${button('locate',e.source,'来源 · '+source(e.source))}</div>
        <div>${button('star',id,star?'★ 已收藏':'☆ 收藏')+button('pin',id,'放入证据板')}</div></section>`
    }).join('')||'<p>没有匹配的证据</p>'
  }
  function pin(id,x,y){
    if(!s.evidenceIds.includes(id))return
    let node=work.nodes.find(n=>n.id===id)
    if(!node){
      const i=work.nodes.length
      node={id,x:18+(i%4)*260,y:18+Math.floor(i/4)*180,note:''}
      work.nodes.push(node)
    }
    if(x!==undefined)position(node,x,y)
    save()
    if(mode!=='board')toast('已放入证据板')
    else render()
  }
  function position(n,x,y){
    n.x=Math.max(0,Math.min(1370,x))
    n.y=Math.max(0,Math.min(1440,y))
  }
  function lines(){
    $('lines').innerHTML=work.edges.map(([a,b])=>{
      const [n,m]=[a,b].map(id=>work.nodes.find(x=>x.id===id))
      return `<line x1="${n.x+110}" y1="${n.y+70}" x2="${m.x+110}" y2="${m.y+70}"/>`
    }).join('')
  }
  function board(ids){
    records.innerHTML=`<p>拖入或点击证据。依次点击两个节点的「连线」，拖动标题调整位置。</p>
      <div id="pool">${ids.map(id=>`<button draggable="true" data-pin="${id}">${evidence[id].text}</button>`).join('')}</div>
      <div id="viewport"><div id="board"><svg id="lines"></svg>
      ${work.nodes.map(n=>`<section class="node" style="left:${n.x}px;top:${n.y}px">
        <b data-handle="${n.id}">${evidence[n.id].text}</b>
        <input placeholder="备注" data-note="${n.id}" value="${esc(n.note)}">
        ${button('link',n.id,pending===n.id?'取消连线':'连线')+button('remove',n.id,'移出')}
      </section>`).join('')}</div></div>
      ${work.edges.map(([a,b],i)=>button('cut',i,'删除连线 · '+evidence[a].text+' ↔ '+evidence[b].text)).join('')}`
    lines()
    $('pool').ondragstart=e=>e.dataTransfer.setData('text/plain',e.target.dataset.pin)
    const canvas=$('board')
    canvas.ondragover=e=>e.preventDefault()
    canvas.ondrop=e=>{
      e.preventDefault()
      const rect=canvas.getBoundingClientRect()
      pin(e.dataTransfer.getData('text/plain'),e.clientX-rect.x-100,e.clientY-rect.y-20)
    }
    canvas.oninput=e=>{
      const node=work.nodes.find(n=>n.id===e.target.dataset.note)
      if(node){node.note=e.target.value;save()}
    }
    canvas.onpointerdown=e=>{
      const bar=e.target,n=work.nodes.find(n=>n.id===bar.dataset.handle)
      if(!n)return
      const x=e.clientX-n.x,y=e.clientY-n.y
      bar.setPointerCapture(e.pointerId)
      bar.onpointermove=p=>{
        position(n,p.clientX-x,p.clientY-y)
        bar.parentElement.style.left=n.x+'px'
        bar.parentElement.style.top=n.y+'px'
        lines()
      }
      bar.onlostpointercapture=()=>{bar.onpointermove=null;save()}
    }
  }
  function handle(d){
    if(d.pin)return pin(d.pin)
    if(d.mode)mode=d.mode
    else if(d.star&&s.evidenceIds.includes(d.star)){
      if(work.stars.includes(d.star))work.stars=work.stars.filter(k=>k!==d.star)
      else work.stars.push(d.star)
    }else if(d.link){
      if(pending){link(work,pending,d.link);pending=null}
      else pending=d.link
    }else if(d.cut!==undefined)work.edges.splice(Number(d.cut),1)
    else if(d.remove){
      pending=null
      work.nodes=work.nodes.filter(n=>n.id!==d.remove)
      work.edges=work.edges.filter(pair=>!pair.includes(d.remove))
    }else return
    render()
    save()
  }
  render()
  return {render,handle}
}
