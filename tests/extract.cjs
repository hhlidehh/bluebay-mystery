// One-time import from the pinned, reviewed repository snapshot. Never evaluate save data.
const {execFileSync}=require('node:child_process')
const fs=require('node:fs')
const vm=require('node:vm')
const read=f=>execFileSync('git',['show','75bbb9022162f4de314162423376aeb9fd02a1d6:'+f],{encoding:'utf8'}).replaceAll('\r','')
const [data,web,sonar,end,html]=['js/data.js','js/browser.js','js/sonar.js','js/endings.js','index.html'].map(read)
const raw=vm.runInNewContext([
  data.split('let currentAccount')[0], 'let websites='+data.split('let websites=')[1].split('// ---- 浏览器导航核心')[0],
  web.split('// 内部档案登录验证')[0],sonar.slice(sonar.indexOf('let wavePages'),sonar.indexOf('function sendSonarEmail')),
  'const das='+sonar.split('inv.mails.push(')[1].split(');')[0],
  ';({accounts,websites,hiddenPages,deepPages,wavePages,pageDepthUnlock,das})'
].join('\n'))
const ids='home aquarium ray li ship design forum chen news research project report partners about entry portal staff zoneLogin zones restrictedLogin restricted tank personnel foundation observations blueprint contact last'.split(' ')
const source={...raw.websites,...raw.hiddenPages,...raw.deepPages}
const alias=Object.fromEntries(Object.keys(source).map((k,i)=>[k,ids[i]]))
const pages={},evidence={},accounts={},mail={},endings={},archive=[],depths={}
const eids='rules unknown underground invitation contract specimen closure mimic warning closed missing ship lights address press restart cooperation public portal staff zones tank credentials foundation observations contact last'.split(' ')
const mids='assignment support visit anonymous diary invite expansion maintenance shutdown notice draft das'.split(' ')
const add=(id,text,time,source)=>evidence[id]={id,text,time:time||'',source}
function convert(body,doc){
  doc.evidence=[]
  doc.links=[]
  return body.replace(/<button class="evidenceBtn" data-clue="([^"]+)" data-time="([^"]*)" [^>]+>.*?<\/button>/g,(_,text,time)=>{
    const id=eids.shift()
    add(id,text,time,doc.id)
    doc.evidence.push(id)
    return '<button data-collect="'+id+'">保存证据</button>'
  }).replace(/ onclick="navigatePage\('([^']+)','\w+'\)"/g,(_,key)=>{
    doc.links.push(alias[key])
    return ' data-page="'+alias[key]+'"'
  }).replace(/ onkeydown="[^"]+"/g,'').replace(/ onclick="(\w+)\(\)"/g,' data-action="$1"')
    .replace(/ onclick="\s*showingLogin=true;[^"]+"/,' data-action="addAccount"')
    .replace(/ onclick="sendSonarEmail[^"]+"/,' data-action="receive"')
}
raw.accounts.investigator.mails.push(raw.das)
for(const [key,a] of Object.entries(raw.accounts)){
  accounts[key]={name:a.name,mail:a.mail,password:a.password}
  for(const [i,m] of a.mails.entries()){
    const id=key==='investigator'&&i===2?mids.pop():mids.shift()
    const doc=mail[id]={id,account:key,index:i,title:m.title,from:m.from}
    doc.body=convert(m.body,doc)
  }
}
const themes='search aquarium wiki search company design forum wiki news lab lab lab lab lab'.split(' ')
const gates='public archive archive archive zones archive restricted tank personnel'.split(' ')
for(const [i,[key,p]] of Object.entries(source).entries()){
  const id=alias[key]
  const type=i<14?'public':i<23?'internal':'deep'
  const doc=pages[id]={id,legacy:key,type,title:p.title,url:p.url||'das://archive/'+id,keywords:p.keywords||[],
    theme:themes[i]||type,gate:i<14?'public':gates[i-14]||'deep',wave:raw.wavePages.includes(key)||id==='entry'||type==='deep'}
  doc.body=convert(p.content,doc)
}
for(const [k,d] of Object.entries(raw.pageDepthUnlock)){
  const [[depth,target]]=Object.entries(d)
  depths[alias[k]]={depth:+depth,target:alias[target]}
}
for(const [,condition,args] of web.split('function searchArchive()')[1].matchAll(/if\((key\.includes.+)\)\{\s*result.innerHTML\s*=\s*navCard\((.+)\);/g)){
  const [key,title,body]=vm.runInNewContext('['+args+']')
  archive.push({keywords:[...condition.matchAll(/"([^"]+)"/g)].map(x=>x[1]),to:alias[key],title,body})
}
for(const [i,m] of [...end.matchAll(/result.innerHTML=`(\n<h2>[\s\S]+?)`;/g)].entries()){
  const id=['official','experiment','truth','fragment'][i]
  const doc=endings[id]={id}
  doc.body=convert(m[1],doc)
  if(i<3){
    const slot=html.split('id="endSlot'+(i+1)+'"')[1].split('</button>')[0]
    doc.hint=slot.match(/endingHint">([^<]+)/)[1]
    doc.description=slot.match(/<p [^>]+>([^<]+)/)[1]
    doc.submit=slot.split('>').pop()
  }
}
for(const [id,src,f] of [['login','victim',data],['grant','das',sonar],['echo','scan',sonar],['response','scan',sonar]]){
  const [,text,time]=[...f.matchAll(/addClue\("([^"]+)","([^"]+)"\)/g)][{echo:1,response:2}[id]||0]
  add(id,text,time,src)
}
const output={accounts,mail,pages,archive,depths,evidence,endings}
if(require.main===module){
  fs.mkdirSync('js/content',{recursive:true})
  for(const [k,v] of Object.entries(output)){
    console.log(k,Object.keys(v).length)
    const literal=JSON.stringify(v,null,2).replace(/"body": ("(?:[^"\\]|\\.)*")/g,(_,quoted)=>{
      const body=JSON.parse(quoted)
      if(body.includes('`')||body.includes('${')||body.includes('\\'))return '"body": '+quoted
      return '"body": `'+body.replace(/ $/gm,'\\x20')+'`'
    })
    fs.writeFileSync('js/content/'+k+'.js','export default '+literal+'\n')
  }
  console.table(Object.values(evidence))
}
module.exports=output
