import {accounts,mail} from './content/index.js'
import {canAccess,add,login,norm} from './core.js'
import {$,button,esc,syncEvidence} from './utils.js'

export function mailbox({s,changed,toast}){
  const body=$('mailBody')
  const available=()=>Object.values(mail).filter(m=>canAccess(s,m.id))
  const unread=m=>!s.readMailIds.includes(m.id)
  function badge(){
    $('shortcut-mail').classList.toggle('unread',available().some(unread))
  }
  function render(form=false){
    const key=s.currentAccount,m=mail[s.ui.mailId]
    const list=available().filter(x=>x.account===key)
    const reading=!form&&list.includes(m)
    const query=$('mailQuery')?.value||''
    body.classList.toggle('reading',reading)
    body.innerHTML=`<aside><small>账户</small>${s.accountUnlocks.map(id=>`<button data-account="${id}" class="${id===key&&!form?'selected':''}"><b>${accounts[id].name}</b>　${available().filter(x=>x.account===id&&unread(x)).length||''}<small>${accounts[id].mail}</small></button>`).join('')}
    ${button('action','addAccount','＋ 添加账户')}</aside>
    ${form?`<form id="login" autocomplete="off"><h2>添加邮箱账户</h2>
    <p>仅使用案件中的虚构邮箱和密码。</p>
    <label>邮箱地址<input id="email" required></label>
    <label>密码<input id="pass" type="password" autocomplete="new-password" required></label>
    <button class="primary">登录</button><p role="alert" id="loginMsg"></p></form>`:
    `<nav><h3>收件箱　${list.filter(unread).length} 未读</h3><input type="search" id="mailQuery" placeholder="搜索主题或正文"><div id="inbox"></div></nav>
    <article data-source="${reading?m.id:''}">${reading?`<header>
    ${button('account',key,'返回列表')}${button('copy',m.id,'保存副本到案件档案')}<h2>${m.title}</h2>
    发件人　${esc(m.from)}<br>${['diary','draft','shutdown','notice'].includes(m.id)?'所属账户':'收件人'}　${accounts[key].mail}
    ${['invite','expansion'].includes(m.id)?'<br>时　间　'+m.body.match(/时间：([^<]+)/)[1]:''}</header>${m.body}`:'<p class="empty">选择一封邮件以阅读</p>'}</article>`}`
    if(form){
      $('email').focus()
      $('login').onsubmit=e=>{
        e.preventDefault()
        if(!login(s,$('email').value,$('pass').value))return $('loginMsg').textContent='邮箱地址或密码错误'
        delete s.ui.mailId
        toast('已登录 · '+accounts[s.currentAccount].name)
        render()
        changed()
      }
    }else{
      const input=$('mailQuery')
      input.value=query
      input.oninput=()=>{
        $('inbox').innerHTML=list.filter(x=>norm(x.title+x.body.replace(/<[^>]*>/g,'')).includes(norm(input.value))).map(x=>
          `<button data-mail="${x.id}" class="${x===m?'selected':''}">${unread(x)?'<i>●</i> ':''}${x.title}<small>${esc(x.from)}</small></button>`).join('')||'<p>没有匹配的邮件</p>'
      }
      input.oninput()
    }
    syncEvidence(s)
  }
  function handle(d){
    if(d.action==='addAccount')return render(true)
    if(d.account&&s.accountUnlocks.includes(d.account)){
      if($('mailQuery')&&d.account!==s.currentAccount)$('mailQuery').value=''
      s.currentAccount=d.account
      delete s.ui.mailId
    }else if(d.mail&&Object.hasOwn(mail,d.mail)&&canAccess(s,d.mail)){
      s.currentAccount=mail[d.mail].account
      add(s.readMailIds,d.mail)
      s.ui.mailId=d.mail
    }else return
    render()
    changed()
  }
  render()
  return {handle,render,badge}
}
