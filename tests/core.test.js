import {catalog,copy,move} from '../js/workspace.js'
import {dispatch} from '../js/events.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import * as c from '../js/core.js'
import * as data from '../js/content/index.js'
import baseline from './extract.cjs'
import {migrate} from '../js/save.js'

test('pinned content, links, access rules and evidence',()=>{
 for(const [k,v] of Object.entries(baseline))assert.deepEqual(data[k],JSON.parse(JSON.stringify(v)),k)
 const docs=[...Object.values(data.pages),...Object.values(data.mail)]
 assert.equal(new Set(docs.map(p=>p.id)).size,40)
 for(const p of docs){
   assert.doesNotMatch(p.body,/ on\w+=|<script/i)
   if(!p.account)assert.ok(['public','archive','restricted','zones','tank','personnel','deep'].includes(p.gate))
   for(const id of p.links)assert.ok(data.pages[id])
   for(const id of p.evidence)assert.equal(data.evidence[id].source,p.id)
 }
 for(const id of Object.values(data.rules).flat(2))assert.ok(data.evidence[id])
 assert.equal(data.archive.length,10)
 assert.equal(new Set(Object.values(data.pages).map(p=>p.url)).size,28)
 for(const [k,v] of Object.entries(data.locks)){
   assert.ok(data.pages[k]&&data.pages[v.target])
   assert.equal(data.pages[v.target].gate,v.gate)
 }
 for(const {to} of data.archive)if(to)assert.equal(data.pages[to].gate,to)
 for(const [k,{target}] of Object.entries(data.depths)){
   assert.ok(data.pages[k].wave)
   assert.equal(data.pages[target].gate,'deep')
 }
 assert.equal(Object.keys(data.evidence).length,31)
})
test('independent five-proof endings, legacy alternatives, public aliases',()=>{
 for(const id of ['official','experiment','truth']){
   const s=c.fresh()
   const docs={official:['aquarium','li','ship','news','forum'],experiment:['chen','ship','li','aquarium','maintenance'],truth:['visit','diary','maintenance','shutdown']}
   if(id!=='official')c.login(s,data.accounts.director.mail,'ADM1965')
   if(id==='truth')c.login(s,data.accounts.victim.mail,'ray2008')
   for(const k of docs[id]){
     assert.ok(c.collect(s,k,(data.pages[k]||data.mail[k]).evidence[0]))
   }
   assert.equal(s.evidenceIds.length,5)
   assert.ok(c.submit(s,id))
   assert.equal(c.receive(s),id!=='official')
   if(id==='experiment')assert.ok(!c.submit(s,'truth'))
   if(id==='truth')assert.ok(!c.submit(s,'experiment'))
 }
 assert.ok(c.search(' RaY BAY Aquarium ').includes(data.pages.aquarium))
 assert.ok(c.resolve(c.fresh(),'https://outside.invalid').error)
 assert.equal(c.resolve(c.fresh(),'dsLoP 项目报告').id,'report')
})
test('event predicates, once and default-off test fixtures',()=>{
 const s=c.fresh()
 const fixture={id:'unit',trigger:'test',when:(_,v)=>v===1,effect:x=>x.notes='ok'}
 const rules=[fixture,{...fixture,id:'off',enabled:false}]
 assert.deepEqual(dispatch(s,rules,'test',0),[])
 assert.deepEqual(dispatch(s,rules,'test',1),['unit'])
 assert.deepEqual(dispatch(s,rules,'test',1),[])
 assert.deepEqual(migrate(s).events,[])
})
test('all directions and exactly five proofs',()=>{
 const s=c.fresh()
 assert.ok(!c.receive(s)&&!c.submit(s,'experiment'))
 assert.ok(!c.login(s,'qinghe_li@165.com','no'))
 c.login(s,'qinghe_li@165.com','ray2008')
 c.login(s,data.accounts.director.mail,'ADM1965')
 for(const id of ['visit','diary','invite'])assert.ok(c.collect(s,id,data.mail[id].evidence[0]))
 assert.ok(!c.collect(s,'visit','rules')&&!c.submit(s,'official'))
 c.collect(s,'maintenance','specimen')
 assert.ok(c.submit(s,'official')&&!c.receive(s)&&!c.submit(s,'experiment')&&c.submit(s,'truth'))
 c.collect(s,'ship','ship')
 assert.ok(c.submit(s,'experiment')&&c.receive(s)&&!c.receive(s))
 assert.deepEqual(migrate(s).submissions,s.submissions)
 assert.deepEqual(migrate(s).events,['grant.das','chapter.tank'])
})
test('file references and board validation',()=>{
 const s=c.fresh()
 s.work.seen=['blueprint','tank','aquarium']
 s.work.copies=[{source:'map',parent:'desktop'}]
 s.work.nodes=[{id:'rules',note:'spoiler'}]
 s.work.edges=[['rules','ship']]
 const restored=migrate(s)
 assert.deepEqual(catalog(restored).map(f=>f.id),['notes','aquarium'])
 assert.ok(!copy(restored,'map')&&!move(restored,'aquarium','trash'))
 assert.ok(copy(restored,'aquarium'))
 assert.ok(move(restored,'copy-1','trash'))
 assert.ok(move(restored,'copy-1','restore'))
 assert.equal(restored.work.copies[0].parent,'case')
 assert.deepEqual(restored.work.edges,[])
})
test('gates, scan and history',()=>{
 const s=c.fresh()
 for(const p of Object.values(data.pages)){
   if(p.gate!=='public'){
     assert.ok(!c.navigate(s,{id:p.id})&&!c.resolve(s,p.url).id)
     assert.ok(!c.search(p.legacy).includes(p))
   }
 }
 assert.ok(!c.unlock(s,'zoneLogin','BZ2008'))
 assert.ok(c.unlock(s,'entry','0421'))
 assert.ok(c.unlock(s,'zoneLogin','BZ2008'))
 assert.ok(c.unlock(s,'restrictedLogin','BZ2011'))
 assert.ok(!c.canAccess(s,'tank'))
 c.lookup(s,'九号')
 assert.ok(!c.scan(s,'tank',999))
 s.toolUnlocks.push('das')
 for(const v of ['',-1,'9x',99999,'999.8',2008,9000])assert.ok(!c.scan(s,'tank',v)?.target)
 assert.equal(s.evidenceIds.length,1)
 for(const [id,{target,depth}] of Object.entries(data.depths)){
   assert.equal(c.scan(s,id,depth).target,target)
   assert.ok(c.navigate(s,{id:target}))
   c.scan(s,id,depth)
 }
 assert.equal(s.sonarScanRecords.length,7)
 assert.equal(s.evidenceIds.length,3)
 c.tabAction(s,'new')
 c.tabAction(s,'new')
 c.tabAction(s,'close','tab-1')
 assert.equal(c.active(s).id,'tab-3')
})
for(const _v of [2,3])test('migration v'+_v,()=>{
 const d={_v,clues:['bad',data.evidence.rules.text,data.evidence.rules.text],accts:{victim:{loggedIn:true,password:'bad',mails:[{body:'bad'}],_read:[0,500]}},sonarUnlocked:true,deepUnlocked:{'蓝湾水族馆_深层':true},browserTabs:[{history:[{id:'分区详情'},{id:'蓝湾水族馆_深层'}],historyPos:1}]}
 const s=migrate(d)
 assert.ok(!JSON.stringify(s).includes('bad'))
 assert.deepEqual(s.readMailIds,['visit'])
 assert.deepEqual(s.evidenceIds,['rules','grant'])
 assert.equal(c.current(s).id,'foundation')
 assert.ok(c.active(s).history[0].error)
 assert.throws(()=>migrate({_v:4}))
})
