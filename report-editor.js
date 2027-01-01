(function(){
const bt=location.pathname.includes('bantian'), $=id=>document.getElementById(id);
const key='tianfu-editor-v1-'+(bt?'bantian':'hongji');
const defaults=bt?[['保证金',20000],['项目2（待核实）',8000],['电子秤及收银机',6000],['设计费',3000],['项目5（待核实）',5000],['保险等（待核实）',1500],['装修费',80000],['货架及收银台等',40000],['冰柜等设备',30000],['商品',120000],['租赁相关（性质待核）',120000],['物料（待核实）',3000],['宣传单',500],['监控',3690],['烟类相关（待核实）',30000]]:[['开店报价',320000],['转让费',50000],['押金、首租及备用资金估算',60000]];
let state={costs:defaults,discount:bt?63000:0,reserve:bt?30000:0,hidden:[],extra:[]};
try{let saved=JSON.parse(localStorage.getItem(key));if(saved)state={...state,...saved}}catch(e){}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch(e){}}
const s=document.createElement('style');s.textContent=`
.editCosts input,.editTools input,.editTools textarea{font:inherit;border:1px solid #b8cbbd;border-radius:7px;padding:8px;min-width:0;width:100%}
.editCosts table{width:100%;border-collapse:collapse}.editCosts td,.editCosts th{padding:6px;text-align:left;border-bottom:1px solid #dae4dc}.editCosts td:first-child{width:53%}.editCosts button,.editTools button,.moduleRemove{cursor:pointer;border:1px solid #b8cbbd;background:white;border-radius:7px;padding:7px 12px;color:#17664e;font:inherit}
.editTools{padding:14px;border:1px solid #cdded1;border-radius:12px;margin:14px 0;background:#f5f8f5}.editTools label{display:block;margin:7px 0}.moduleRemove{font-size:12px;margin-left:8px}.editCosts .tot{font-weight:700;color:#17664e}.editCosts .scroll{overflow:auto}
`;document.head.append(s);
let target=$('costNew');if(!target)return;
let old=$('cost');if(old)old.style.display='none';
let editor=document.createElement('div');editor.className='editCosts';editor.innerHTML='<h3>启动资金明细</h3><p>项目名称与金额均可修改，支持增加或删除。</p><div class="scroll"><table><thead><tr><th>项目</th><th>金额（元）</th><th>操作</th></tr></thead><tbody id="editCostRows"></tbody></table></div><button id="newCost" type="button">＋ 增加成本项目</button><div class="grid" style="margin-top:12px"><label>优惠金额（元）<input id="editDiscount" type="number" min="0"></label><label>额外周转金（元）<input id="editReserve" type="number" min="0"></label></div><p id="editTotal" class="tot"></p><p>周转金用于资金预算，报价中已包含的项目请勿重复计入。</p>';
target.append(editor);
const fmt=v=>Math.round(v).toLocaleString('zh-CN');
function render(){ $('editCostRows').replaceChildren();state.costs.forEach((r,i)=>{
let tr=document.createElement('tr');let name=document.createElement('input');name.value=r[0];name.setAttribute('aria-label','项目名称');let amt=document.createElement('input');amt.type='number';amt.min='0';amt.value=r[1];amt.setAttribute('aria-label','项目金额');let del=document.createElement('button');del.textContent='删除';del.type='button';
for(let el of [name,amt,del]){let td=document.createElement('td');td.append(el);tr.append(td)}
name.oninput=()=>{state.costs[i][0]=name.value;save()};amt.oninput=()=>{state.costs[i][1]=Math.max(0,+amt.value||0);total();save()};del.onclick=()=>{state.costs.splice(i,1);render();total();save()};$('editCostRows').append(tr);
})}
function total(){let gross=state.costs.reduce((a,r)=>a+Math.max(0,+r[1]||0),0),net=Math.max(0,gross-state.discount),capital=net+state.reserve;
$('editTotal').textContent='报价合计 '+fmt(gross)+' 元 · 优惠后 '+fmt(net)+' 元 · 含周转金 '+fmt(capital)+' 元';
let field=$('cnCapital');if(field){field.value=capital;field.dispatchEvent(new Event('input',{bubbles:true}))}}
$('editDiscount').value=state.discount;$('editReserve').value=state.reserve;
$('editDiscount').oninput=()=>{state.discount=Math.max(0,+$('editDiscount').value||0);total();save()};
$('editReserve').oninput=()=>{state.reserve=Math.max(0,+$('editReserve').value||0);total();save()};
$('newCost').onclick=()=>{state.costs.push(['新增项目',0]);render();total();save()};
render();total();
const ids=['placeNew','traffic','costNew','modelNew','riskNew','endNew'];
const titles=['地点分析','流量分析','启动成本','盈利与回本模拟','竞对与风险','经营总结'];
const panel=document.createElement('details');panel.className='editTools';panel.innerHTML='<summary>管理报告模块</summary><p>可隐藏和恢复模块，也可添加自己的内容。</p><div id="moduleControls"></div><label>新增模块标题<input id="extraTitle" placeholder="输入标题"></label><label>模块内容<textarea id="extraText" rows="4"></textarea></label><button id="extraAdd" type="button">＋ 添加模块</button>';
document.querySelector('.reportNav').after(panel);
let extras=document.createElement('div');$('endNew').after(extras);
function modules(){
ids.forEach(id=>{let el=$(id);if(el)el.style.display=state.hidden.includes(id)?'none':''});
$('moduleControls').replaceChildren();ids.forEach((id,i)=>{let label=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.style.width='auto';c.checked=!state.hidden.includes(id);c.onchange=()=>{state.hidden=c.checked?state.hidden.filter(x=>x!==id):[...state.hidden,id];modules();save()};label.append(c,' '+titles[i]);$('moduleControls').append(label)});
extras.replaceChildren();state.extra.forEach((e,i)=>{let sec=document.createElement('section'),h=document.createElement('input'),body=document.createElement('textarea'),del=document.createElement('button');sec.className='editTools';h.value=e.title;body.value=e.body;body.rows=4;body.style.width='100%';h.oninput=()=>{e.title=h.value;save()};body.oninput=()=>{e.body=body.value;save()};del.textContent='删除模块';del.onclick=()=>{state.extra.splice(i,1);modules();save()};sec.append(h,body,del);extras.append(sec)});
}
ids.forEach(id=>{let el=$(id);if(!el)return;let b=document.createElement('button');b.className='moduleRemove';b.textContent='隐藏模块';b.onclick=()=>{state.hidden.push(id);modules();save()};let h=el.querySelector('h2');if(h)h.append(b)});
$('extraAdd').onclick=()=>{let title=$('extraTitle').value.trim();if(!title)return;state.extra.push({title,body:$('extraText').value});$('extraTitle').value='';$('extraText').value='';modules();save()};
modules();
})();
