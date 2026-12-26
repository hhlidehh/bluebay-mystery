// Only registered rules can run. A save never supplies predicates or effects.
export function dispatch(s,rules,trigger,payload){
  const fired=[]
  for(const rule of rules){
    if(rule.trigger!==trigger || rule.enabled===false || !rule.when(s,payload))continue
    const id=typeof rule.id==='function'?rule.id(payload):rule.id
    if(rule.once!==false && s.events.includes(id))continue
    rule.effect(s,payload)
    if(rule.once!==false)s.events.push(id)
    fired.push(id)
  }
  return fired
}
export const chapterTwo=s=>s.chapter===2
export function applyChapter(root,s,id){
  if(id!=='tank'||!chapterTwo(s))return
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
  while(walker.nextNode())walker.currentNode.nodeValue=walker.currentNode.nodeValue.replaceAll('9','999')
}
