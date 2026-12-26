import {pages,depths} from './content/index.js'
import {current,measure,scan,canAccess} from './core.js'
import {waves} from './audio.js'
import {$,button,syncEvidence} from './utils.js'

// Deterministic display traces only. No audio is synthesized.
function trace(hit,tx=false){
  const samples=[]
  const depth=hit?.d||0
  const center=tx?65:190+(depth%281)
  const amp=tx?25:hit?.target?23:0
  for(let x=0;x<=600;x++){
    const noise=tx?0:hit?Math.sin(x*1.16+depth)*Math.cos(x*.45)*2:0
    const pulse=amp*Math.exp(-(((x-center)/22)**2))*Math.sin(x*.7)
    samples.push(x+','+((tx?36:108)+noise+pulse).toFixed(2))
  }
  return 'M'+samples.join(' ')
}
function signal(r){
  return r.target?'有效回波':Object.values(depths).some(k=>k.depth===r.d)?'无关联回波':'无回波'
}
export function sonar({s,changed,visible,web}){
  const audio=waves()
  const input=()=>$('depth')
  const source=()=>visible('browser')?current(s).id:null
  const valid=id=>measure(s,id,1)!==null
  const records=s.sonarScanRecords
  let pending=null,selected=null,reference=null
  $('sonarBody').innerHTML=`<header class="dasHeader"><b>DAS　/　深海声呐</b><small id="online"></small></header>
  <div class="dasSource"><small>当前信号源</small><strong id="source"></strong></div>
  <form id="scan">
    <label>深度 · m<input id="depth" inputmode="numeric" autocomplete="off" placeholder="1–9999 整数"></label>
    <button class="primary" id="send">发射扫描</button><button type="button" id="assist" title="显示原版辅助答案">深度帮助</button>
  </form>
  <progress id="progress" value="0" max="100"></progress>
  <div id="scope">
    <svg viewBox="0 0 600 144" preserveAspectRatio="none" aria-label="发射与接收波形仿真">
      <path id="tx" d="${trace(null,true)}"/><path id="rx" d="${trace(null)}"/><path id="ref"/>
    </svg><small>TX · 发射</small><small>RX · 接收</small>
  </div>
  <div id="comparison"></div>
  <div id="echo" role="status">输入深度，扫描当前网页。波形为视觉仿真。</div>
  <section><h3>扫描记录</h3><div id="log"></div></section>
  <details id="preview" hidden><summary>阅读深层档案</summary><article id="deepText"></article></details>`
  function paint(){
    $('rx').setAttribute('d',trace(selected))
    $('ref').setAttribute('d',reference?trace(reference):'')
    $('comparison').innerHTML=reference?'对比 · '+pages[reference.id].legacy+' / '+reference.d+' m '+button('clear','true','取消对比'):''
  }
  function history(){
    $('log').innerHTML=s.sonarScanRecords.map((r,i)=>{
      const hit=measure(s,r.id,r.d)
      return `<div>${button('history',i,recordLabel(r)+'　'+signal(hit))}${button('compare',i,'对比')}</div>`
    }).reverse().join('')||'<small>暂无扫描记录</small>'
  }
  function recordLabel(r){return pages[r.id].legacy+' / '+r.d+' m'}
  function display(r){
    selected=r
    input().value=r.d
    const ok=r.target&&canAccess(s,r.target)
    $('echo').innerHTML=`<b>${recordLabel(r)} · ${signal(r)}</b>`+(ok?button('page',r.target,'打开 · '+pages[r.target].title):
      signal(r)==='无关联回波'?'　该深度与当前网页没有声学关联。请尝试在对应的网页中扫描。':'　该深度没有检测到任何异常。')
    $('preview').hidden=!ok
    $('preview').open=false
    $('deepText').dataset.source=ok?r.target:''
    $('deepText').innerHTML=ok?pages[r.target].body:''
    syncEvidence(s)
    paint()
  }
  function stop(message){
    pending=null
    $('progress').value=0
    $('send').disabled=false
    $('preview').hidden=true
    $('echo').textContent=message
    selected=null
    paint()
  }
  function update(){
    const id=source(),p=pages[id]
    const available=valid(id)
    $('source').textContent=p?.title||'请先在浏览器打开网页'
    $('online').textContent=available?'信号已接入':'无可扫描信号'
    $('online').classList.toggle('live',available)
    $('assist').disabled=!available||!depths[id]
    if(pending&&(id!==pending.id||!visible('sonar')))stop('信号或窗口已切换，扫描取消。')
    audio(p?.wave&&!s.ui.muted&&!document.hidden?s.ui.volume:0,s.ui.muted)
  }
  document.addEventListener('visibilitychange',update)
  window.addEventListener('pageshow',update)
  $('assist').onclick=()=>{
    const id=source()
    if(valid(id)&&depths[id]&&confirm('原版辅助会直接显示本页对应深度。确定查看？')){
      input().value=depths[id].depth
      input().focus()
    }
  }
  $('scan').onsubmit=e=>{
    e.preventDefault()
    if(pending)return
    const id=source()
    if(!valid(id))return stop('请先在浏览器中打开有声学异常的表网页。')
    const hit=measure(s,id,input().value)
    if(!hit)return stop('请输入 1 至 9999 米的整数。')
    stop('扫描中…')
    pending=hit
    $('send').disabled=true
    const start=performance.now()
    function step(time){
      if(pending!==hit)return
      if(source()!==hit.id||!visible('sonar'))return stop('扫描取消。')
      $('progress').value=Math.min(100,(time-start)/6)
      if($('progress').value<100)return requestAnimationFrame(step)
      pending=null
      $('send').disabled=false
      const result=scan(s,id,hit.d)
      if(result.target)web.render()
      display(result)
      history()
      changed()
    }
    requestAnimationFrame(step)
  }
  $('sonarBody').addEventListener('click',e=>{
    const d=e.target.closest('button')?.dataset
    if(!d||pending)return
    if(d.clear){reference=null;paint();return}
    const r=s.sonarScanRecords[d.history??d.compare]
    if(!r)return
    const hit=measure(s,r.id,r.d)
    if(d.compare){reference=hit;paint()}
    else display(hit)
  })
  history()
  const last=records.at(-1)
  if(last)display(measure(s,last.id,last.d))
  return {update}
}
