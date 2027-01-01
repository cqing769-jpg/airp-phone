// 微信模块 V2：本地模拟界面，兼容第二阶段角色与 API。
const wxKey='airp.wechat.v1';
let wxChats={};try{wxChats=JSON.parse(localStorage.getItem(wxKey)||'{}')||{}}catch{}
const wxExtraKey='airp.wechat.extra.v1';
let wxExtra={moments:[],balance:0,me:'我',avatar:''};
try{wxExtra={...wxExtra,...JSON.parse(localStorage.getItem(wxExtraKey)||'{}')}}catch{}
let wxBusy=false,wxTab=0;
function wxSave(){try{localStorage.setItem(wxKey,JSON.stringify(wxChats));return true}catch{alert('聊天保存失败，浏览器空间可能不足');return false}}
function wxSaveExtra(){try{localStorage.setItem(wxExtraKey,JSON.stringify(wxExtra));return true}catch{alert('保存失败，浏览器空间可能不足');return false}}
function wxName(c){return c.nickname||c.name||'角色'}
function wxAvatar(c){let a=el('span',null,'wx-avatar');if(c.avatar&&/^(https?:\/\/|data:image\/(png|jpeg|webp);base64,)/i.test(c.avatar)){let i=el('img');i.src=c.avatar;i.onerror=()=>{a.replaceChildren(document.createTextNode('👤'))};a.append(i)}else a.textContent='👤';return a}
function wxStyle(){if($('#wx-css'))return;let st=el('style');st.id='wx-css';st.textContent=`
#screen.wx-page{background:#ededed!important;color:#191919!important;backdrop-filter:none!important;padding:0 0 34px!important;display:flex;flex-direction:column;overflow:hidden!important;font-family:system-ui,"PingFang SC",sans-serif;color-scheme:light}
#screen.wx-page[hidden]{display:none!important}
.wx-page .wx-head{height:54px;flex:none;display:flex;align-items:center;justify-content:space-between;padding:0 16px;background:#ededed;border-bottom:1px solid #dedede;font-size:19px;font-weight:650}
.wx-page button{color:#191919;background:transparent;border-radius:0;padding:8px;font:inherit}
.wx-page .wx-content{flex:1;overflow:auto;min-height:0}
.wx-page .wx-nav{display:flex;flex:none;background:#f7f7f7;border-top:1px solid #d5d5d5;padding:5px 0}
.wx-page .wx-nav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px;padding:3px}
.wx-page .wx-nav .active{color:#07a34c}
.wx-page .wx-nav b{font-size:23px;line-height:26px}
.wx-page .wx-row{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#fff;padding:12px 14px;border-bottom:1px solid #e8e8e8;min-height:58px}
.wx-page .wx-avatar{width:44px;height:44px;border-radius:6px;background:#d9e7dc;display:inline-grid;place-items:center;overflow:hidden;flex:none;font-size:23px}
.wx-avatar img{width:100%;height:100%;object-fit:cover}
.wx-page .wx-info{min-width:0;flex:1}
.wx-page .wx-sub{font-size:12px;color:#888;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;margin-top:4px}
.wx-page .wx-empty{color:#888;text-align:center;padding:28px 12px;font-size:14px}
.wx-page .wx-chat{display:flex;flex-direction:column;gap:12px;padding:14px 10px}
.wx-page .wx-msg{display:flex;gap:8px;align-items:flex-start}
.wx-page .wx-msg.mine{flex-direction:row-reverse}
.wx-page .wx-bubble{background:white;border-radius:7px;padding:10px 12px;max-width:76%;white-space:pre-wrap;overflow-wrap:anywhere;color:#151515;line-height:1.5}
.wx-page .mine .wx-bubble{background:#95ec69}
.wx-page .wx-compose{display:flex;align-items:center;gap:7px;padding:8px;background:#f7f7f7;border-top:1px solid #ddd}
.wx-page .wx-compose textarea{background:white;color:#111;flex:1;min-width:0;border:1px solid #ddd;border-radius:6px;resize:vertical;padding:8px}
.wx-page .wx-green{background:#07c160;color:white;border-radius:6px;padding:8px 12px}
.wx-page .wx-card{background:white;padding:15px;margin:10px 0;white-space:pre-wrap;overflow-wrap:anywhere}
.wx-page input,.wx-page textarea{color:#222;background:#fff;border:1px solid #ccc;border-radius:6px;padding:8px;max-width:100%}
`;document.head.append(st)}
function wxShell(title,back,nav=false){wxStyle();let s=screen(title,back);s.classList.add('wx-page');let h=el('div',null,'wx-head');if(back)h.append(btn('‹ 返回',back));else h.append(el('span',''));h.append(el('span',title));let c=el('div',null,'wx-content');s.replaceChildren(h,c);if(nav){let n=el('div',null,'wx-nav');['微信','通讯录','发现','我'].forEach((t,i)=>{let b=btn('',()=>{wxTab=i;wxList()});b.append(el('b',['◉','♙','◇','♧'][i]),el('span',t));if(i===wxTab)b.className='active';n.append(b)});s.append(n)}return {s,h,c}}
function wxRow(c,name,sub,fn){let b=btn('',fn);b.className='wx-row';if(c)b.append(wxAvatar(c));let t=el('div',null,'wx-info');t.append(el('div',name));if(sub)t.append(el('div',sub,'wx-sub'));b.append(t);return b}
function wxList(){let {h,c}=wxShell(['微信','通讯录','发现','我'][wxTab],null,true);
if(wxTab===0){h.append(btn('＋',wxChoose));let found=false;for(let ch of d2.characters){if(!wxChats[ch.id])continue;found=true;let a=wxChats[ch.id];c.append(wxRow(ch,wxName(ch),a.at(-1)?.content||'开始聊天',()=>wxChat(ch.id)))}if(!found)c.append(el('div','暂无聊天，点击右上角 ＋ 添加角色','wx-empty'))}
if(wxTab===1){for(let ch of d2.characters)c.append(wxRow(ch,wxName(ch),'查看聊天',()=>wxChat(ch.id)));if(!d2.characters.length)c.append(wxRow(null,'创建角色','先添加角色资料',characters2))}
if(wxTab===2){c.append(wxRow(null,'🌐 朋友圈','',wxMoments),wxRow(null,'钱包','虚拟余额',wxWallet))}
if(wxTab===3){c.append(wxRow({avatar:wxExtra.avatar},wxExtra.me,'个人资料',wxProfile),wxRow(null,'钱包','虚拟余额',wxWallet),wxRow(null,'设置','系统设置',settings))}
}
function wxChoose(){let {c}=wxShell('选择角色',wxList);if(!d2.characters.length)c.append(wxRow(null,'去创建角色','',characters2));for(let ch of d2.characters)c.append(wxRow(ch,wxName(ch),'',()=>wxOpen(ch)))}
function wxOpen(ch){if(!wxChats[ch.id]){wxChats[ch.id]=ch.first_mes?[{role:'assistant',content:ch.first_mes}]:[];wxSave()}wxChat(ch.id)}
function wxChat(id){let ch=d2.characters.find(x=>x.id===id);if(!ch)return wxList();let {s,c}=wxShell(wxName(ch),wxList);let area=el('div',null,'wx-chat');c.append(area);let input=el('textarea');input.rows=1;input.placeholder='输入消息…';let status=el('div','','wx-sub');
function render(){area.replaceChildren();for(let m of wxChats[id]||[]){let row=el('div',null,'wx-msg'+(m.role==='user'?' mine':''));row.append(wxAvatar(m.role==='user'?{avatar:wxExtra.avatar}:ch),el('div',m.content,'wx-bubble'));area.append(row)}c.scrollTop=c.scrollHeight}
async function reply(){if(wxBusy)return;wxBusy=true;send.disabled=true;retry.disabled=true;status.textContent='正在生成回复…';try{let hist=wxChats[id]||[];let r=await apiRequest2(buildContext2(id,hist).messages);hist.push({role:'assistant',content:r});wxSave();render();status.textContent='';retry.hidden=true}catch(e){status.textContent='回复失败：'+e.message;retry.hidden=false}finally{wxBusy=false;send.disabled=false;retry.disabled=false}}
let send=btn('发送',()=>{let t=input.value.trim();if(!t||wxBusy)return;let hist=wxChats[id]||(wxChats[id]=[]);hist.push({role:'user',content:t});if(!wxSave()){hist.pop();return}input.value='';render();reply()});send.className='wx-green';let retry=btn('重试回复',()=>{if(wxChats[id]?.at(-1)?.role==='user')reply()});retry.hidden=wxChats[id]?.at(-1)?.role!=='user';let bar=el('div',null,'wx-compose');bar.append(input,send);s.append(status,retry,bar);render()}
function wxMoments(){let {h,c}=wxShell('朋友圈',wxList);h.append(btn('＋ 发布',()=>{let {c:p}=wxShell('发布朋友圈',wxMoments);let t=el('textarea');t.rows=5;t.placeholder='分享此刻…';let b=btn('发布',()=>{if(!t.value.trim())return;wxExtra.moments.unshift({name:wxExtra.me,text:t.value.trim(),time:new Date().toLocaleString()});wxSaveExtra();wxMoments()});b.className='wx-green';p.append(t,b)}));for(let m of wxExtra.moments){let card=el('div',null,'wx-card');card.append(el('strong',m.name),el('p',m.text),el('div',m.time,'wx-sub'),btn('删除',()=>{if(confirm('删除这条朋友圈？')){wxExtra.moments=wxExtra.moments.filter(x=>x!==m);wxSaveExtra();wxMoments()}}));c.append(card)}if(!wxExtra.moments.length)c.append(el('div','还没有朋友圈，点击右上角发布','wx-empty'))}
function wxWallet(){let {c}=wxShell('钱包',wxList);let card=el('div',null,'wx-card');card.append(el('p','虚拟余额'),el('h1','¥ '+Number(wxExtra.balance||0).toFixed(2)),el('p','仅用于剧情模拟，不涉及真实资金。'));let i=el('input');i.type='number';i.min='0';i.step='0.01';i.placeholder='输入模拟余额';card.append(i,btn('设置余额',()=>{let v=Number(i.value);if(i.value!==''&&Number.isFinite(v)&&v>=0){wxExtra.balance=v;wxSaveExtra();wxWallet()}}));c.append(card)}
function wxProfile(){let {c}=wxShell('个人资料',wxList);let n=el('input');n.value=wxExtra.me;let a=el('input');a.value=wxExtra.avatar;a.placeholder='头像 HTTPS 链接';c.append(el('label','昵称'),n,el('label','头像链接'),a,btn('保存',()=>{wxExtra.me=n.value.trim()||'我';wxExtra.avatar=a.value.trim();wxSaveExtra();wxList()}))}
reg('wechat','微信','💬',wxList,'#28a75b');
