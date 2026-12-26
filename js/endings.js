import {rules,endings,evidence} from './content/index.js'
import {progress} from './core.js'
import {$,button} from './utils.js'
export function reports(s){
  const n=s.evidenceIds.length
  $('reportBody').innerHTML=`<p>随着调查深入，不同的结案方向将逐渐浮现。收集更多证据以解锁新的结案选择。</p>
  <h3>已掌握证据 ${n} / 5</h3>`+Object.keys(rules).map((id,i)=>{
    const r=progress(s,id),e=endings[id]
    if(r.found<r.total||n<2)return `<p>方向 0${i+1}　待调查 · ${i?'关键条件 '+r.found+' / '+r.total:'初步判断 '+Math.min(n,2)+' / 2'}</p>`
    return `<section class="endingSlot"><b>${e.hint}</b><p>${e.description}</p>
    <button data-submit="${id}" ${r.ok?'':'disabled'}>${e.submit}</button></section>`
  }).join('')+`<article id="result">${endings[s.ui.result]?.body||''}</article>`
  const receive=$('result').querySelector('button')
  if(receive&&s.toolUnlocks.includes('das'))receive.replaceWith('已接收授权邮件')
}
export function dossier(s){
  $('caseBody').innerHTML='<h3>已发现证据</h3>'+s.evidenceIds.map(id=>'<p>'+evidence[id].text+'</p>').join('')+
  '<h3>事件时间线</h3>'+s.evidenceIds.map(id=>evidence[id].time).filter(Boolean).join('<br>')
}
