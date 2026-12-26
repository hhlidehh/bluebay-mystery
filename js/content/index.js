import accounts from './accounts.js'
import mail from './mail.js'
import pages from './pages.js'
import evidence from './evidence.js'
import depths from './depths.js'
import archive from './archive.js'
import endings from './endings.js'

export const locks = {
  entry:{pass:'0421',target:'portal',gate:'archive',input:'archivePass'},
  zoneLogin:{pass:'BZ2008',target:'zones',gate:'zones',input:'zonePass'},
  restrictedLogin:{pass:'BZ2011',target:'restricted',gate:'restricted',input:'restrictPass'}
}
const tank=['tank','specimen']
const warnings=['invitation','closure','warning']
export const rules={
  official:[],
  experiment:[['ship','contract'],tank,[...warnings,'address','credentials','restart']],
  truth:[['rules'],tank,['underground'],warnings]
}
function freeze(obj){
  if(obj && typeof obj==='object'){
    Object.freeze(obj)
    Object.values(obj).forEach(freeze)
  }
}
freeze({accounts,mail,pages,evidence,depths,archive,endings,locks,rules})
export {accounts,mail,pages,evidence,depths,archive,endings}
