const { chromium } = require('playwright')
const fs = require('node:fs')
const {execFileSync} = require('node:child_process')
const assert = require('node:assert/strict')
const path = require('node:path')

async function run(test, legacy=false) {
  const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
  const browser = await chromium.launch({executablePath: process.env.BROWSER || (fs.existsSync(edge)?edge:undefined)})
  const base = 'http://localhost:49813/game/'
  const errors = []
  const dir = process.env.SCREEN_DIR || 'docs/screens'
  fs.mkdirSync(dir,{recursive:true})
  // Serve only repository assets. Exercise a non-root deployment with no network.
  const server = require('node:http').createServer((req,res)=>{
    const f = req.url.slice('/game/'.length)
    const ext=path.extname(f)
    if (!req.url.startsWith('/game/') || !/^(?:index\.html|(?:js|assets|css)\/[a-zA-Z0-9_./-]+)$/.test(f) || f.includes('..') || (!legacy && !fs.existsSync(f))) {
      res.writeHead(404).end()
      return
    }
    res.setHeader('Content-Type',({'.js':'text/javascript','.html':'text/html','.css':'text/css','.png':'image/png','.mp3':'audio/mpeg'})[ext] || 'text/plain')
    res.end(legacy ? execFileSync('git',['show','75bbb90:'+f],{maxBuffer:4e6}) : fs.readFileSync(f))
  })
  try {
    await new Promise(resolve=>server.listen(49813,'127.0.0.1',resolve))
    const page=await browser.newPage({viewport:{width:1366,height:768}})
    page.setDefaultTimeout(3500)
    page.on('pageerror',e=>errors.push(String(e)))
    page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
    await page.route('**/*',route=>route.request().url().startsWith(base)?route.continue():(errors.push(route.request().url()),route.abort()))
    await page.goto(base+'index.html')
    const shot=name=>page.screenshot({path:dir+'/'+name+'.png',animations:'disabled'})
    await test(page, shot)
    assert.deepEqual(errors,[])
    console.log('Browser OK')
  } finally {
    await browser.close()
    server.close()
  }
}
module.exports=run
if(require.main===module) run(async(p,shot)=>{
  await shot('baseline')
  await p.locator('.icon').first().click()
  await p.locator('.email').first().click()
  assert.match(await p.innerText('#mailContent'),/李清禾/)
  console.log(await p.evaluate(()=>[accounts,websites,hiddenPages,deepPages].map(x=>Object.keys(x))))
  await p.evaluate(()=>{openWindow('browser');navigatePage('分区详情','hidden')})
  assert.match(await p.innerText('#browserBody'),/地下层/)
  await p.evaluate(()=>{addClue('1');addClue('2');makeReport(1)})
  assert.match(await p.innerText('#result'),/证据不足/)
},true)
