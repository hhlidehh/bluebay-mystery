export const $=id=>document.getElementById(id)
export const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
export const button=(attr,value,label)=>`<button data-${attr}="${esc(value)}">${label}</button>`
export function syncEvidence(s){
  document.querySelectorAll('[data-collect]').forEach(b=>{
    b.disabled=s.evidenceIds.includes(b.dataset.collect)
    b.textContent=b.disabled?'已保存证据':'保存证据'
  })
}
