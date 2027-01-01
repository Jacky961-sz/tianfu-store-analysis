(function(){
const bt=location.pathname.includes('bantian');
const main=document.querySelector('main'), model=document.querySelector('#model');
const style=document.createElement('style');style.textContent=`
body{scroll-behavior:smooth} .oldmodel{display:none!important}
.reportNav{display:flex;gap:10px;flex-wrap:wrap;padding:14px 0}.reportNav a,.homeLink{border:1px solid #a5c3b2;border-radius:9px;padding:7px 12px;background:#fff;color:#17664e;text-decoration:none}
.partnerRow{display:grid;grid-template-columns:1fr 85px 110px 100px 42px;gap:8px;align-items:center;margin:9px 0}.partnerRow input,.calcNew input{width:100%;min-width:0;padding:8px;border:1px solid #b8cbbd;border-radius:7px;font:inherit}.calcNew label{display:block;font-size:14px}.calcNew .grid{gap:12px}.calcNew button{padding:7px 12px;cursor:pointer}.calcNew table{width:100%;border-collapse:collapse}.calcNew td,.calcNew th{padding:8px;text-align:left;border-bottom:1px solid #d9e5dc}.calcNew .metric{font-size:26px;font-weight:700;color:#126d50}.calcNew .card{padding:14px;background:#f5f8f5;border-radius:10px}.calcNew .bar{height:12px;background:#e0e9e1;border-radius:5px;overflow:hidden}.calcNew .bar i{display:block;height:100%;background:#328365}.calcNew .bad{color:#b43e32}
@media(max-width:600px){.partnerRow{grid-template-columns:1fr 65px 85px 75px 32px;gap:3px}.partnerRow input{padding:4px}.calcNew table{font-size:12px}}
`;document.head.append(style);
let head=document.querySelector('header');if(head){let a=document.createElement('a');a.href='index.html';a.className='homeLink';a.textContent='← 返回两份报告';head.prepend(a)}
const oldNav=document.querySelector('nav');if(oldNav)oldNav.style.display='none';
const nav=document.createElement('div');nav.className='reportNav';nav.innerHTML=[['placeNew','地点分析'],['traffic','流量分析'],['costNew','启动成本'],['modelNew','盈利与回本模拟'],['riskNew','竞对与风险'],['endNew','经营总结']].map(([id,t],i)=>'<a href="#'+id+'">'+(i+1)+' '+t+'</a>').join('');
main.prepend(nav);
const make=(id,title,content)=>{let s=document.createElement('section');s.id=id;s.innerHTML='<h2>'+title+'</h2>'+content;return s};
let summary=document.querySelector('#summary');
if(!summary){summary=make('summary','结论先行','<p>建议先核实常态客流、毛利与合同，再决定付款。</p>');main.prepend(summary)}
else if(bt){summary.querySelector('h2').textContent='结论先行'}
else {let h=summary.querySelector('h2');if(h)h.textContent='结论先行'}
const place=make('placeNew','01 地点分析',bt?'<p>深圳龙岗区岗头社区合和一巷15号，润心仁爱大药房附近。用户示意红框为意向铺位，精确门头位置以现场为准。</p><p>合和一巷周边有住宅楼及餐饮。地图标注零食有鸣、美宜佳、中业爱民便利店，用户示意另有兜点零食。竞争店的营业状态和步行距离待核实。河道与道路会限制跨侧客流。</p><p>地铁规划及通车时间尚未核实，基础收益不计入未来地铁客流。</p>':'<p>深圳龙岗鸿基路荟鲜果园铺位，靠近富业商品批发城入口。转角展示面有利于识别，门前有效行人比例待实测。</p><p>同侧零食很忙、对面美宜佳分流。对面住宅跨路购物的比例未知。批发城下午偏冷清，晚间活动可能抬高客流。</p>');
summary.after(place);
let facts=document.querySelector('#facts');if(facts)place.append(facts);
let traffic=document.querySelector('#traffic');if(traffic){let h=traffic.querySelector('h2');if(h)h.textContent='02 流量分析';place.after(traffic)}
let cost=make('costNew','03 启动成本',bt?'<p>手写报价合计 470,690 元，优惠 63,000 元，优惠后 407,690 元。项目字迹、租赁款性质、优惠适用范围需书面确认。周转金另计。</p>':'<p>已知开店报价32万元，转让费5万元，合计37万元。押金、首租和周转金另核实，避免重复计入。</p>');
traffic.after(cost);
let oldCost=document.querySelector('#cost');if(oldCost)cost.append(oldCost);
model.classList.add('oldmodel');
let calc=make('modelNew','04 盈利与回本模拟',`<div class="calcNew">
<p>所有经营参数均为可编辑假设。毛利率按扣除进货成本及损耗后计算。工资先作为经营支出扣除，剩余利润按出资比例分配。</p>
<div class="grid">
<label>日均销售额（元）<input id="cnSales" type="number" min="0" value="6000"></label>
<label>每月营业天数<input id="cnDays" type="number" min="1" value="30"></label>
<label>扣损耗后毛利率（%）<input id="cnMargin" type="number" min="0" max="100" value="${bt?20:18}"></label>
<label>月租（元）<input id="cnRent" type="number" min="0" value="${bt?10000:8500}"></label>
<label>外聘人工及用工成本（元/月）<input id="cnStaff" type="number" min="0" value="5500"></label>
<label>水电及其他月开支（元）<input id="cnOther" type="number" min="0" value="4500"></label>
<label>月折旧（元）<input id="cnDep" type="number" min="0" value="${bt?3000:6000}"></label>
<label>启动资金合计（元）<input id="cnCapital" type="number" min="0" value="${bt?407690:430000}"></label>
</div><h3 style="margin-top:20px">合伙人出资与经营</h3>
<p>按出资比例分红。参与经营者每月工资 4,000 元，可逐人修改。未参与者工资为零。</p>
<div class="partnerRow"><b>合伙人</b><b>出资 %</b><b>参与经营</b><b>月工资</b><span></span></div><div id="partnersNew"></div>
<button id="addPartner" type="button">＋ 增加合伙人</button><p id="shareWarning"></p>
<div class="grid" id="cnResults" style="margin-top:16px"></div><div id="cnSplit"></div><p id="cnTargets"></p>
<h3>营业额情景对照</h3><p>可修改日销，月销自动换算。利润已扣工资及折旧。</p><div id="cnCases"></div><button id="addCase" type="button">＋ 增加情景</button>
<p>静态回本用扣除合伙人工资后的现金结余计算，不重复扣折旧。未计税费、借款利息、库存变化及退出残值。启动资金中押金与周转金需核实。</p>
</div>`);
cost.after(calc);
let risk=make('riskNew','05 竞对与风险',bt?'<p>零食有鸣与兜点零食侧重价格竞争，美宜佳覆盖日常即买需求。低价饮料可能带来客流，也会压低毛利。核实实际售价、采购价和返利。</p><p>烟草零售需核实经营主体及当地许可条件。未取得许可的情景应剔除烟草销售。租赁、装修与库存占用资金较大。</p>':'<p>同侧零食很忙和对面美宜佳分流。核实烟草许可、批发城有效客流及普通日流水。活动客流可能无法持续。</p>');
calc.after(risk);
const end=make('endNew','06 经营总结','<p>先核实报价、租约、真实毛利和客流转化，再决定是否付款。模型结果随输入变化，不能保证收益。</p><p><a href="#modelNew">返回盈利模拟</a> · <a href="index.html">返回报告选择</a></p>');
risk.after(end);let checks=document.querySelector('#checks');if(checks)end.append(checks);
const $=id=>document.getElementById(id), num=id=>Math.max(0,+$(id).value||0), fmt=v=>Math.round(v).toLocaleString('zh-CN');
const partners=[{name:'合伙人甲',share:50,active:true,wage:4000},{name:'合伙人乙',share:50,active:true,wage:4000}];
const cases=[3000,4000,5000,6000,8000,10000,12000];
const modelKey='tianfu-model-v5-'+(bt?'bantian':'hongji');
const fields=['cnSales','cnDays','cnMargin','cnRent','cnStaff','cnOther','cnDep'];
try{let saved=JSON.parse(localStorage.getItem(modelKey)||'null');if(saved){fields.forEach(id=>{if(saved.fields&&saved.fields[id]!==undefined)$(id).value=saved.fields[id]});if(Array.isArray(saved.partners)&&saved.partners.length){partners.splice(0,partners.length,...saved.partners)}if(Array.isArray(saved.cases))cases.splice(0,cases.length,...saved.cases)}}catch(e){}
function saveModel(){try{localStorage.setItem(modelKey,JSON.stringify({fields:Object.fromEntries(fields.map(id=>[id,$(id).value])),partners,cases}))}catch(e){}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderPartners(){
 $('partnersNew').innerHTML=partners.map((p,i)=>'<div class="partnerItem"><div class="partnerRow" style="grid-template-columns:minmax(90px,1fr) minmax(100px,1fr) 85px 95px 34px"><input aria-label="姓名" data-i="'+i+'" data-k="name" value="'+esc(p.name)+'"><div><input aria-label="出资比例" type="number" min="0" max="100" data-i="'+i+'" data-k="share" value="'+p.share+'"><small class="shareAmount" id="shareAmt'+i+'"></small></div><label><input style="width:auto" type="checkbox" data-i="'+i+'" data-k="active" '+(p.active?'checked':'')+'> 参与</label><span>'+(p.active?'<input aria-label="月工资" type="number" min="0" data-i="'+i+'" data-k="wage" value="'+p.wage+'">':'—')+'</span><button data-remove="'+i+'" type="button">×</button></div></div>').join('');
}
function renderCases(){
 $('cnCases').innerHTML=cases.map((s,i)=>'<div class="partnerRow" style="grid-template-columns:100px 1fr 125px 34px"><input aria-label="日销" type="number" min="0" data-case="'+i+'" value="'+s+'"><div class="bar"><i id="bar'+i+'"></i></div><b id="case'+i+'"></b><button data-case-remove="'+i+'" type="button">×</button></div>').join('');
}
function update(){
 let days=Math.max(1,num('cnDays')),margin=Math.min(100,num('cnMargin'))/100,sales=num('cnSales')*days,fixed=num('cnRent')+num('cnStaff')+num('cnOther'),dep=num('cnDep'),wages=partners.reduce((a,p)=>a+(p.active?Math.max(0,+p.wage||0):0),0),cash=sales*margin-fixed-wages,profit=cash-dep,share=partners.reduce((a,p)=>a+p.share,0),valid=Math.abs(share-100)<0.01;
 partners.forEach((p,i)=>{let el=$('shareAmt'+i);if(el)el.textContent='出资金额 '+fmt(num('cnCapital')*p.share/100)+' 元'});
 $('shareWarning').textContent='出资比例合计 '+share.toFixed(2)+'%'+(valid?'':'，请调整至100%。');
 $('shareWarning').className=valid?'':'bad';
 let metric=(a,b)=>'<div class="card"><div>'+a+'</div><div class="metric">'+b+'</div></div>';
 $('cnResults').innerHTML=metric('月销售额',fmt(sales)+'元')+metric('合伙人工资合计',fmt(wages)+'元')+metric('扣工资后现金结余',fmt(cash)+'元')+metric('扣工资及折旧后利润',fmt(profit)+'元')+metric('静态回本',cash>0?(num('cnCapital')/cash).toFixed(1)+'个月':'暂不能回本');
 $('cnSplit').innerHTML='<h3>每月合伙人收入</h3><p>工资按参与经营情况扣除，剩余正利润按出资比例分配。亏损份额仅供协议讨论。</p><div style="overflow:auto"><table><tr><th>合伙人</th><th>工资</th><th>利润分成</th><th>工资＋分成</th><th>亏损份额</th></tr>'+partners.map(p=>{let w=p.active?p.wage:0,part=Math.max(0,profit)*p.share/100,loss=Math.max(0,-profit)*p.share/100;return '<tr><td>'+esc(p.name)+'</td><td>'+fmt(w)+'</td><td>'+(valid?fmt(part):'待确认')+'</td><td>'+(valid?fmt(w+part):'待确认')+'</td><td>'+(valid?fmt(loss):'待确认')+'</td></tr>'}).join('')+'</table></div>';
 let be=v=>margin>0?fmt(v/margin/days)+'元/天，月销 '+fmt(v/margin)+'元':'无法达到';
 $('cnTargets').innerHTML='<b>现金保本（含工资）</b> '+be(fixed+wages)+'<br><b>含折旧保本</b> '+be(fixed+wages+dep)+'<br><b>全店月利润2万</b> '+be(fixed+wages+dep+20000)+'<br><b>全店月利润3万</b> '+be(fixed+wages+dep+30000);
 let profits=cases.map(s=>s*days*margin-fixed-wages-dep),max=Math.max(1,...profits.map(Math.abs));
 profits.forEach((p,i)=>{let el=$('case'+i);if(!el)return;el.textContent='月销 '+fmt(cases[i]*days)+' · 利润 '+fmt(p);el.className=p<0?'bad':'';$('bar'+i).style.width=Math.abs(p)/max*100+'%';$('bar'+i).style.background=p<0?'#b45b4f':'#328365'});
}
function balance(i,value){
 value=Math.max(0,Math.min(100,value));let rest=100-value,others=partners.map((p,j)=>j).filter(j=>j!==i);partners[i].share=others.length?value:100;
 let total=others.reduce((a,j)=>a+partners[j].share,0),used=0;
 others.forEach((j,k)=>{let n=k===others.length-1?Math.round((rest-used)*100)/100:Math.round((total?rest*partners[j].share/total:rest/others.length)*100)/100;partners[j].share=n;used+=n});
 $('partnersNew').querySelectorAll('[data-k="share"]').forEach(t=>{if(+t.dataset.i!==i)t.value=partners[+t.dataset.i].share});
}
renderPartners();renderCases();update();
calc.addEventListener('input',saveModel);calc.addEventListener('click',()=>setTimeout(saveModel,0));
calc.addEventListener('input',e=>{let t=e.target;if(t.dataset.k){let i=+t.dataset.i,p=partners[i];if(t.dataset.k==='share')balance(i,+t.value||0);else if(t.dataset.k==='active'){p.active=t.checked;renderPartners()}else if(t.dataset.k==='wage')p.wage=Math.max(0,+t.value||0);else p.name=t.value}if(t.dataset.case!==undefined)cases[+t.dataset.case]=Math.max(0,+t.value||0);update()});
$('addPartner').onclick=()=>{partners.push({name:'合伙人'+(partners.length+1),share:0,active:false,wage:4000});renderPartners();update()};
$('partnersNew').onclick=e=>{if(e.target.dataset.remove!==undefined&&partners.length>1){partners.splice(+e.target.dataset.remove,1);let sum=partners.reduce((a,p)=>a+p.share,0),used=0;partners.forEach((p,i)=>{p.share=i===partners.length-1?Math.round((100-used)*100)/100:Math.round((sum?p.share/sum*100:100/partners.length)*100)/100;used+=p.share});renderPartners();update()}};
$('addCase').onclick=()=>{cases.push(15000);renderCases();update()};
$('cnCases').onclick=e=>{if(e.target.dataset.caseRemove!==undefined){cases.splice(+e.target.dataset.caseRemove,1);renderCases();update()}};
})();

