export function windows(labels,change){
 const order=[]
 const visible=id=>order.includes(id)
 const windowFor=id=>document.getElementById(id)
 function show(id,mode='open'){
   if(!Object.hasOwn(labels,id))return
   const w=windowFor(id)
   if(visible(id))order.splice(order.indexOf(id),1)
   w.style.display=mode==='open'?'block':'none'
   w.dataset.state=mode
   if(mode==='open')order.push(id)
   for(const k in labels){
     const el=windowFor(k)
     el.style.zIndex=100+order.indexOf(k)
     el.classList.toggle('activeWindow',order.at(-1)===k)
   }
   document.querySelector('#dock').innerHTML=Object.keys(labels).filter(k=>document.querySelector('#desktop [data-open="'+k+'"]').style.display!=='none').map(k=>`<button data-open="${k}">${labels[k]}</button>`).join('')
   change()
 }
 for(const [id,label] of Object.entries(labels)){
   document.querySelector('#desktop').insertAdjacentHTML('beforeend',`<button class="icon" data-open="${id}">${label}</button>`)
   document.querySelector('#stage').insertAdjacentHTML('beforeend',`<section class="window" id="${id}" data-state="close">
   <div class="windowTitleBar">${label}<div><button data-wm="min">−</button><button data-wm="close">×</button></div></div>
   <div class="windowBody" id="${id}Body"></div></section>`)
   const w=windowFor(id)
   w.onpointerdown=()=>show(id)
   w.firstElementChild.onpointerdown=e=>{
     if(e.target.tagName==='BUTTON')return
     const bar=e.currentTarget,x=e.clientX-w.offsetLeft,y=e.clientY-w.offsetTop
     bar.setPointerCapture(e.pointerId)
     bar.onpointermove=p=>{
       w.style.left=Math.min(innerWidth-w.offsetWidth,Math.max(0,p.clientX-x))+'px'
       w.style.top=Math.min(innerHeight-w.offsetHeight,Math.max(50,p.clientY-y))+'px'
     }
     bar.onlostpointercapture=()=>bar.onpointermove=null
   }
 }
 document.addEventListener('click',e=>{
   const b=e.target.closest('button')
   if(b?.dataset.open)show(b.dataset.open)
   if(b?.dataset.wm)show(b.closest('section').id,b.dataset.wm)
 })
 return {show,visible}
}
