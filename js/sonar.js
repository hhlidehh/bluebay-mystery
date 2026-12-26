import {pages} from './content/index.js'
import {current,scan} from './core.js'
import {$,button} from './utils.js'
export function sonar({s,changed,visible,web}){
  const audio=new Audio('assets/waves.mp3')
  audio.loop=true
  $('sonarBody').innerHTML=`<p id="source"></p><form id="scan">
    <input id="depth" placeholder="深度 1–9999 米"><button>扫描</button></form><div id="echo"></div>`
  function update(){
    const p=pages[current(s).id]
    const wave=p?.wave&&visible('browser')
    $('source').textContent=wave?p.title:'请打开有声学异常的网页'
    audio.volume=s.ui.volume
    if(wave&&!s.ui.muted)audio.play().catch(()=>{})
    else audio.pause()
  }
  $('scan').onsubmit=e=>{
    e.preventDefault()
    const r=visible('browser')&&scan(s,current(s).id,$('depth').value)
    $('echo').innerHTML=!r?'请检查信号源及深度':r.target?button('page',r.target,pages[r.target].title):'无有效回波'
    if(r?.target)web.render()
    changed()
  }
  return {update}
}
