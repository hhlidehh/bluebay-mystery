import {$} from './utils.js'
import {icon} from './wm.js'

export function desktop(){
  const tick=()=>$('clock').textContent=new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})
  tick()
  setInterval(tick,15000)
  for(const el of document.querySelectorAll('.logo'))el.insertAdjacentHTML('afterbegin',icon('brand'))
  $('prefs').insertAdjacentHTML('afterbegin',icon('settings'))
  // Original contour wallpaper. Coordinates are purely decorative.
  const paths=[]
  for(let i=0;i<86;i++){
    const points=[]
    for(let j=0;j<=320;j++){
      const a=j*Math.PI/160,r=54+i*13+Math.sin(a*5+i*.04)*28+Math.cos(a*3-i*.03)*45+Math.sin(a*9)*8
      points.push([Math.round(1190+r*Math.cos(a)*1.12+r*Math.sin(a)*.32),Math.round(385+r*Math.sin(a)*.78)])
    }
    paths.push(`<path d="M${points.join(' ')}Z" opacity="${i%6?'.26':'.65'}"/>`)
  }
  $('contours').innerHTML=paths.join('')
}
let timer
export function toast(text){
  clearTimeout(timer)
  $('toast').hidden=false
  $('toast').textContent=text
  timer=setTimeout(()=>$('toast').hidden=true,4500)
}
