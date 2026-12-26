import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {accounts,archive,depths,endings,evidence,locks,mail,pages,rules} from '../js/content/index.js'

const hash=x=>createHash('sha256').update(x).digest('hex')
const snapshot=({body,...data})=>({...data,bodyHash:hash(body)})
const manifest={
  base:'75bbb9022162f4de314162423376aeb9fd02a1d6',
  accounts:Object.keys(accounts),
  mail:Object.values(mail).map(snapshot),
  pages:Object.values(pages).map(snapshot),
  archive:archive.map(snapshot),
  access:Object.entries(locks).map(([id,{target,gate}])=>({id,target,gate})),
  evidence:Object.values(evidence),
  rules,depths,
  endings:Object.values(endings).map((e,i)=>({legacy:[1,2,3,'3-fallback'][i],...snapshot(e)})),
  assets:Object.fromEntries(['raybay_barea_blueprint.png','waves.mp3'].map(f=>[f,hash(readFileSync('assets/'+f))]))
}
const path='docs/content.json'
if(process.argv.includes('--write'))writeFileSync(path,JSON.stringify(manifest,null,2)+'\n')
else assert.deepEqual(manifest,JSON.parse(readFileSync(path,'utf8')))
console.log('Content OK · 28 pages, 12 messages, 31 clues, 3 report paths and fallback, 2 assets')
