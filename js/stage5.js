// 第五阶段：修复角色卡入口，新增档案馆
(function(){
const original=characters2;
function cards(){
 original();
 const s=$('#screen');
 // 第二阶段的旧入口只支持 JSON；保留备份导入，但不让 PNG 进入旧解析器。
 const old=[...s.querySelectorAll('input[type=file]')].find(i=>i.previousElementSibling?.textContent==='导入 JSON 角色卡 / 角色备份');
 if(old){old.previousElementSibling.textContent='导入 JSON 角色卡 / 角色备份（仅 JSON）';}
}
// 关键修复：注册表原先保存的是第二阶段函数，而非第四阶段包装函数。
reg('characters','角色','👤',cards,'#7472b3');
const key='airp.archive5';let entries=[];try{entries=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(entries))entries=[]}catch{entries=[]}
function saveA(next){try{localStorage.setItem(key,JSON.stringify(next));entries=next;return true}catch{alert('保存失败：浏览器存储空间不足');return false}}
const types=['人设','番外','服装','XP','生日','关系','其他'];
function archive(){let s=screen('档案馆');s.append(el('p','本地档案 · 仅保存在当前浏览器','muted'),btn('＋ 新建档案',()=>edit(null)),btn('导出备份',()=>download('airp-archive.json',{entries})));let f=el('input');f.type='file';f.accept='.json,application/json';s.append(el('label','导入档案备份'),f);f.onchange=async()=>{try{let x=JSON.parse(await f.files[0].text());if(!Array.isArray(x.entries)||!x.entries.every(e=>e&&typeof e.title==='string'&&typeof e.body==='string'))throw Error('格式不正确');if(confirm('将备份追加到现有档案？')){if(saveA([...entries,...x.entries.map(e=>({...e,id:uid2()}))]))archive()}}catch(e){alert('导入失败：'+e.message)}f.value=''};let q=input2(s,'搜索档案');let area=el('div');s.append(area);function render(){area.replaceChildren();for(let e of entries.filter(e=>(e.title+' '+e.body+' '+e.type).includes(q.value))){let p=el('div',null,'panel');p.append(el('strong',e.title),el('p',e.type,'muted'),btn('查看 / 编辑',()=>edit(e)));area.append(p)}if(!entries.length)area.append(el('p','暂无档案，点击新建开始记录。','muted'))}q.oninput=render;render()}
function edit(e){let s=screen('编辑档案',archive),t=input2(s,'标题',e?.title),sel=el('select');for(let type of types){let o=el('option',type);o.value=type;sel.append(o)}sel.value=e?.type||types[0];s.append(el('label','分类'),sel);let b=input2(s,'档案内容',e?.body,true);s.append(btn('保存',()=>{if(!t.value.trim())return alert('请填写标题');let n={id:e?.id||uid2(),title:t.value.trim(),type:sel.value,body:b.value};let next=e?entries.map(x=>x.id===e.id?n:x):[...entries,n];if(saveA(next))archive()}));if(e)s.append(btn('删除',()=>{if(confirm('删除这条档案？')&&saveA(entries.filter(x=>x.id!==e.id)))archive()}))}
reg('archive','档案馆','▤',archive,'#8c6ea7');
})();
