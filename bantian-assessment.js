(function(){
if(!location.pathname.includes('bantian'))return;
const $=id=>document.getElementById(id);
const el=(tag,text)=>{let n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n};
const fmt=n=>Math.round(n).toLocaleString('zh-CN');
const style=el('style');style.textContent=`
.assessment{border:1px solid #c8dace;border-radius:12px;background:#f5f9f5;padding:16px;margin:15px 0}
.assessment h3{margin:0 0 10px;color:#185c42}.assessment h4{margin:14px 0 5px}
.assessment p{line-height:1.65;margin:7px 0}.assessment table{width:100%;border-collapse:collapse}
.assessment td,.assessment th{border-bottom:1px solid #d4e2d8;padding:8px;text-align:left}
.assessment .verdict{border-left:4px solid #bd8027;padding:10px 14px;background:#fff5df;border-radius:5px}
.assessment input{font:inherit;border:1px solid #b8cbbd;border-radius:7px;padding:7px;max-width:150px}
.assessment .small{font-size:13px;color:#516c5b}
`;document.head.append(style);
function block(parent,title){let b=el('div');b.className='assessment';b.append(el('h3',title));(parent.querySelector(':scope > .moduleDetails')||parent).append(b);return b}
function para(b,t){b.append(el('p',t))}
function table(b,headers,rows){let t=el('table'),h=el('tr');headers.forEach(v=>h.append(el('th',v)));t.append(h);rows.forEach(row=>{let r=el('tr');row.forEach(v=>r.append(el('td',v)));t.append(r)});b.append(t);return t}
let summary=$('summary');if(summary){
let b=el('div');b.className='assessment';b.append(el('h3','坂田铺位 · 综合分析报告'));
let verdict=el('div','初步判断：暂缓付款，优先核实同侧有效客流与竞争店。住宅和办公资源较集中，适合测试便利消费需求，近距离零食与便利店竞争也很强。');verdict.className='verdict';b.append(verdict);
para(b,'重点观察优家公寓、岗头中心围村的实际出口，以及恒辉百货周边的步行路线。华为研发生产楼、元征科技园研发楼等可作为工作日客流线索，暂不按员工人数推算营业额。');
let h=summary.querySelector('h2');if(h)h.after(b);else summary.prepend(b);
}
let place=$('placeNew');if(place){let b=block(place,'位置判断与客流分层');
table(b,['客流来源','地图证据','经营判断'],[
['住宅补货','优家公寓＜100米、岗头中心围村134米、岗头新围仔233米','优先验证。看门禁出口、回家方向和现有购物习惯。'],
['商业购物','恒辉百货193米、鑫源盛商业广场288米、星耀里商场430米','可能形成购物往返，先查出入口与过街障碍。'],
['办公通勤','华为研发生产楼259米、元征科技园研发楼273米、名筑大厦345米、汉富科技大厦402米','午餐与下班时段可能有需求，园区食堂、内部商店和其他出口会分流。'],
['竞争分流','零食有鸣、兜点零食、美宜佳两家、中业爱民均显示＜100米，零食很忙145米','直接竞对密集。优先确认是否同侧、是否营业、价格与客群。']
]);
para(b,'距离来自高德以润心仁爱大药房为中心的周边搜索，地图标记距离不等于步行路线。实际铺位门口位置、河道和道路对动线的影响需现场核实。');
let metro=el('p','轨道交通方面，深圳交通运输局已公布27号线一期施工进展，终点为岗头西站。具体出入口、开通时间及到本铺的步行路线仍需核实，基础收益不计地铁增量。 ');let a=el('a','官方施工资料');a.href='https://jtys.sz.gov.cn/gkmlpt/content/12/12663/post_12663974.html';a.target='_blank';a.rel='noopener';metro.append(a);b.append(metro);
}
let traffic=$('traffic');if(traffic){let b=block(traffic,'流量判断与成交门槛');
para(b,'现有表格记录16:45–23:00共3,016人，18:30–18:45峰值311人。记录时段仅6.25小时，日期、计数线、重复经过及进店成交尚待核实。不能直接推算全天营业额。');
let l=el('label','假设客单价（元） '),ticket=el('input');ticket.type='number';ticket.min='1';ticket.value='18';l.append(ticket);b.append(l);
let out=el('div');b.append(out);
function flow(){out.replaceChildren();let v=Math.max(1,+ticket.value||1),target=+( $('cnSales')?.value||0);
para(out,'按当前日销目标 '+fmt(target)+' 元，约需 '+fmt(Math.ceil(target/v))+' 单/天。以下转化率为经过门前到成交的假设。');
table(out,['成交比例','所需有效经过人次/天'],[5,8,10].map(r=>[r+'%',fmt(Math.ceil(target/v/(r/100)))]));
para(out,'经过3,016人次若有5%成交、客单'+fmt(v)+'元，该观察时段模拟销售约'+fmt(3016*.05*v)+'元。不能将其当成实际销售额。');}
ticket.oninput=flow;document.addEventListener('input',e=>{if(e.target.id==='cnSales')flow()});flow();
para(b,'补测两个普通工作日和一个周末，分别记录早间、午间、下班及晚间。按同侧横向、住宅巷口、跨路三个方向计数，同时记录进店、成交、客单价。观察竞店时区分过路人数和实际结账人数。');
}
let model=$('modelNew');if(model){let b=block(model,'盈利门槛解读');let result=el('div');b.append(result);
function calc(){result.replaceChildren();let n=id=>Math.max(0,+($(id)?.value||0)),days=Math.max(1,n('cnDays')),m=Math.min(100,n('cnMargin'))/100;
let wages=Array.from(document.querySelectorAll('#partnersNew [data-k="wage"]')).reduce((a,x)=>a+Math.max(0,+x.value||0),0);
let fixed=n('cnRent')+n('cnStaff')+n('cnOther')+wages,dep=n('cnDep'),capital=n('cnCapital');
para(result,'当前假设每月营业'+days+'天，扣损耗后毛利率'+fmt(m*100)+'%，月现金固定开支含合伙人工资共'+fmt(fixed)+'元，月折旧'+fmt(dep)+'元。');
if(!m){para(result,'毛利率为零，无法通过增加销售实现保本。');return}
table(result,['目标','日销门槛','月销门槛'],[['现金保本',fixed],['含折旧保本',fixed+dep],['月利润2万元',fixed+dep+20000],['月利润3万元',fixed+dep+30000]].map(([t,v])=>[t,fmt(Math.ceil(v/m/days))+'元',fmt(Math.ceil(v/m))+'元']));
let sales=n('cnSales'),cash=sales*days*m-fixed,profit=cash-dep;
para(result,'当前日销'+fmt(sales)+'元时，月现金结余'+fmt(cash)+'元，扣折旧后利润'+fmt(profit)+'元。'+(cash>0?'静态回本约'+(capital/cash).toFixed(1)+'个月。':'当前现金结余不足，无法静态回本。'));
para(result,'上述为全店利润，已先扣参与经营的合伙人工资。实际分红按协议与出资比例计算。未计税费、利息、额外库存占用与退出残值。');
}
document.addEventListener('input',calc);document.addEventListener('click',()=>setTimeout(calc,0));calc();
}
let end=$('endNew');if(end){let b=block(end,'付款前的验证顺序');
table(b,['顺序','要核实的内容','通过条件'],[
['1 · 动线','确认铺位门头、住宅出口及对面过街路径','取得同侧分方向实测人数'],
['2 · 竞对','核实零食有鸣、兜点、零食很忙、美宜佳及天福周边门店','比较同款售价、客流、成交与营业时间'],
['3 · 毛利','按零食、烟酒、水饮、日用品分别核算采购价、售价、损耗','按销售占比加权，核实返利与烟草许可'],
['4 · 成本','确认租金押付、优惠、装修、设备归属、库存及转让条款','取得书面清单，排除重复计费'],
['5 · 人员','明确每位合伙人出资、参与经营和排班','测算工资、分红及休息替班后仍可承受'],
['6 · 决策','用实测客单价和保守成交率重算日销','连续普通日数据支持目标后再考虑付款']
]);
para(b,'建议以保守情景作为付款依据。若仅在高毛利或高转化假设下盈利，先谈租金与退出条件，或继续比较其他铺位。');
}
})();
