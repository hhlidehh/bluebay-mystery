import {accounts,mail} from './content/index.js'
import {canAccess,add,login} from './core.js'
import {$,button,esc,syncEvidence} from './utils.js'

export function mailbox({s,changed}){
  function render(form=false){
    const key=s.currentAccount,m=mail[s.ui.mailId]
    const list=Object.values(mail).filter(x=>canAccess(s,x.id)&&x.account===key)
    $('mailBody').innerHTML=`<aside>${s.accountUnlocks.map(id=>button('account',id,accounts[id].name)).join('')}
    ${button('action','addAccount','添加账户')}</aside>
    ${form?`<form id="login" autocomplete="off"><h3>仅使用游戏内邮箱</h3>
    <input id="email" required placeholder="邮箱地址"><input id="pass" type="password" required placeholder="案件密码">
    <button>登录</button><p id="loginMsg"></p></form>`:
    `<nav>${list.map(x=>button('mail',x.id,(s.readMailIds.includes(x.id)?'':'● ')+x.title)).join('')}</nav>
    <article data-source="${m?.id||''}">${list.includes(m)?esc(m.from)+' → '+accounts[key].mail+m.body:'请选择要阅读的邮件'}</article>`}`
    if(form)$('login').onsubmit=e=>{
      e.preventDefault()
      if(!login(s,$('email').value,$('pass').value))return $('loginMsg').textContent='邮箱地址或密码错误'
      delete s.ui.mailId
      render()
      changed()
    }
    syncEvidence(s)
  }
  function handle(d){
    if(d.action==='addAccount')return render(true)
    if(d.account&&s.accountUnlocks.includes(d.account)){
      s.currentAccount=d.account
      delete s.ui.mailId
    }else if(d.mail&&canAccess(s,d.mail)){
      s.currentAccount=mail[d.mail].account
      add(s.readMailIds,d.mail)
      s.ui.mailId=d.mail
    }else return
    render()
    changed()
  }
  render()
  return {handle,render}
}
