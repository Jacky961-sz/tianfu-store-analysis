(function(){
const bt=location.pathname.includes('bantian'), $=id=>document.getElementById(id);
const key='tianfu-editor-v5-'+(bt?'bantian':'hongji');
const defaults=bt?[['保证金',20000],['项目2（待核实）',8000],['电子秤及收银机',6000],['设计费',3000],['项目5（待核实）',5000],['保险等（待核实）',1500],['装修费',80000],['货架及收银台等',40000],['冰柜等设备',30000],['商品',120000],['租赁相关（性质待核）',120000],['物料（待核实）',3000],['宣传单',500],['监控',3690],['烟类相关（待核实）',30000]]:[['开店报价',320000],['转让费',50000],['押金、首租及备用资金估算',60000]];
let state={costs:defaults,discount:bt?63000:0,reserve:bt?30000:0,deleted:[],extra:[],risks:{},competitors:null,notes:{}};
try{let old=JSON.parse(localStorage.getItem('tianfu-editor-v1-'+(bt?'bantian':'hongji'))||'null');if(old){state.costs=old.costs||defaults;state.discount=old.discount||0;state.reserve=old.reserve||0;state.extra=old.extra||[]}
Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch(e){}};
const fmt=n=>Math.round(n).toLocaleString('zh-CN');
const el=(tag,txt)=>{let x=document.createElement(tag);if(txt!==undefined)x.textContent=txt;return x};
const btn=(txt,fn)=>{let b=el('button',txt);b.type='button';b.onclick=fn;return b};
const css=el('style');css.textContent=`
.moduleHead{display:flex;align-items:center;gap:10px;cursor:pointer;list-style:none}.moduleHead::-webkit-details-marker{display:none}
.moduleHead:before{content:'▾';color:#47755d}.moduleDetails:not([open])>.moduleHead:before{content:'▸'}
.moduleHead h2{flex:1;margin:0}.moduleDetails{width:100%}.xbtn{border:1px solid #bfd1c4;border-radius:8px;background:white;color:#436450;cursor:pointer;padding:4px 10px;font-size:19px}
.shareAmount{display:block;color:#17694d;font-size:12px;margin-top:4px}.partnerItem{border-bottom:1px solid #dce7df}
.v5box{border:1px solid #ccdcd1;background:#f6f9f6;padding:14px;border-radius:12px;margin:14px 0}
.v5box input,.v5box textarea,.v5extra input,.v5extra textarea{font:inherit;border:1px solid #b8cbbd;border-radius:7px;padding:8px;width:100%;box-sizing:border-box}
.v5box button,.v5extra button,.v5action{cursor:pointer;border:1px solid #b8cbbd;border-radius:7px;padding:6px 12px;background:white;color:#17664e;font:inherit}
.editCosts .xbtn{font-size:19px;padding:4px 10px}.v5risk{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #dce7df}.v5risk span{flex:1}.v5risk.done span{text-decoration:line-through;color:#718477}
.v5media{display:flex;flex-wrap:wrap;gap:12px}.v5media figure{margin:8px 0;max-width:300px}.v5media img,.v5media video{width:100%;max-height:220px;object-fit:contain;border-radius:8px}.v5links a{display:inline-block;margin:5px 12px 5px 0}
.v5extra{margin:12px 0}.v5box label{display:block;margin:8px 0}.v5notice{background:#e7f1e9;border-radius:9px;padding:12px;color:#24553c}
@media(max-width:600px){.partnerItem .partnerRow{grid-template-columns:1fr 1fr!important}.partnerItem .partnerRow button{justify-self:end}}
`;document.head.append(css);
// Cost editor
let target=$('costNew'),oldCost=$('cost');if(oldCost)oldCost.style.display='none';
Array.from(target.children).filter(x=>x.tagName==='P').forEach(x=>x.remove());
let box=el('div');box.className='editCosts v5box';box.innerHTML='<h3>启动资金明细</h3><p class="v5notice" id="costHeadline"></p><div style="overflow:auto"><table style="width:100%"><thead><tr><th>项目</th><th>金额（元）</th><th></th></tr></thead><tbody id="costRows5"></tbody></table></div><button id="addCost5">＋ 增加项目</button><div class="grid"><label>优惠金额（元）<input id="discount5" type="number" min="0"></label><label>额外周转金（元）<input id="reserve5" type="number" min="0"></label></div><p id="total5"></p>';
target.append(box);
function total(){let gross=state.costs.reduce((a,r)=>a+Math.max(0,+r[1]||0),0),net=Math.max(0,gross-state.discount),cap=net+state.reserve;
$('costHeadline').textContent='报价合计 '+fmt(gross)+' 元，优惠后 '+fmt(net)+' 元，含额外周转金 '+fmt(cap)+' 元。';
$('total5').textContent='启动资金合计 '+fmt(cap)+' 元。周转金不重复计入月开支。';
let f=$('cnCapital');if(f&&+f.value!==cap){f.value=cap;f.dispatchEvent(new Event('input',{bubbles:true}))}}
function costs(){let body=$('costRows5');body.replaceChildren();state.costs.forEach((r,i)=>{let tr=el('tr'),n=el('input'),v=el('input');n.value=r[0];n.setAttribute('aria-label','项目名称');v.type='number';v.min='0';v.value=r[1];v.setAttribute('aria-label','项目金额');n.oninput=()=>{r[0]=n.value;save()};v.oninput=()=>{r[1]=Math.max(0,+v.value||0);total();save()};
let d=btn('×',()=>{state.costs.splice(i,1);costs();total();save()});d.className='xbtn';[n,v,d].forEach(x=>{let td=el('td');td.append(x);tr.append(td)});body.append(tr)})}
$('discount5').value=state.discount;$('reserve5').value=state.reserve;
[['discount5','discount'],['reserve5','reserve']].forEach(([id,k])=>$(id).oninput=()=>{state[k]=Math.max(0,+$(id).value||0);total();save()});
$('addCost5').onclick=()=>{state.costs.push(['新增项目',0]);costs();total();save()};costs();total();
// Location evidence and local media
let place=$('placeNew'), info=el('div');info.className='v5box';
info.innerHTML=bt?'<h3>周边与轨道核实</h3><p>地图可见合和一巷周边住宅楼、优家公寓、星云雅居及餐饮零售。零食有鸣、美宜佳、中业爱民便利店为地图或示意图标注，实际营业及距离需现场核实。街道级产业园不能直接算作门前客流。</p><p>政府资料确认坂田已有地铁 5、10 号线，另有多条线路规划建设。路人所述 1–3 年通车尚未核实到此铺位对应站点及开通日期，基础测算不计未来地铁增量。</p><div class="v5links"><a href="https://www.lg.gov.cn/xxgk/ztzl/btgjhjq/index.html" target="_blank" rel="noopener">坂田轨道及产业资料</a><a href="https://www.sz.gov.cn/szzt2010/wgkzl/glgk/jgxxgk/gtzy/content/post_12972772.html" target="_blank" rel="noopener">27号线工程公示</a></div>':'<h3>周边核实</h3><p>鸿基路同侧批发城入口和沿街商铺可能带来客流，对面住宅需经过路口，不能视为必经。记录实际出入口及竞争店营业情况。</p>';
let links=el('div');links.className='v5links';let address=bt?'深圳 坂田 合和一巷 润心仁爱大药房':'深圳 龙岗 鸿基路6号 富业商品批发城';
if(bt){
let section=el('div');section.className='v5box';section.append(el('h3','周边点位与客流来源'),el('p','结论：优先验证合和一巷沿街零售与住宅出入口的步行路线。产业和医疗点位有潜在需求，但不能认定其人员必经门口。以下点名来自你提供的高德地图截图，营业状态和实际步行距离需现场复核。'));
let groups=[
['沿街商业与竞争','零食有鸣、美宜佳、环球水果大卖场、兜点零食、友家便利店、美惠便利店','优先核查各店门头、价格及客流方向。零食和便利零售分流较直接，水果店可带来购物人流。'],
['住宅与公寓','中新十巷13号、优家公寓、岗头中心围村、宝鑫公寓、湾区时代青年社区云谷1号店','沿街住宅与公寓有日常补货需求。需实查楼栋出口、门禁及是否经过铺位同侧。中心围村范围较大，不能全部计入。'],
['企业与产业线索','嘉联实业、惠天地木业油漆、瓦尔塔蓄电池、国科电脑监控安防','地图标注为企业或商户，办公人数及出入口未知。工作日午晚间观察员工进出，不能按企业数量推算人数。'],
['医疗与服务','龙岗区第二人民医院岗头社区健康服务中心、立丰药房、润心仁爱大药房','医疗服务可能带来短时饮水及即时消费需求，需核对入口与道路阻隔。'],
['片区级产业与交通','天安云谷、华为坂田园区、岗头站','公开资料可确认片区产业和轨道布局。距本铺的实际步行路径及员工通勤方向尚未核实，暂不计入确定客流。']
];
groups.forEach(([title,names,desc])=>{let card=el('div');card.className='v5box';card.append(el('h3',title),el('p',desc));let list=el('div');list.className='v5links';names.split('、').forEach(name=>{let a=el('a',name+' ↗');a.href='https://uri.amap.com/search?keyword='+encodeURIComponent('深圳 坂田 '+name)+'&city=深圳&view=map';a.target='_blank';a.rel='noopener';list.append(a)});card.append(list);section.append(card)});
let measured=el('div');measured.className='v5box';
measured.append(el('h3','高德实查 · 以药房为中心 1 公里'),el('p','高德网页版周边搜索显示的点位距离。距离对应药房地图标记，不能视作实际步行距离或必经门口。意向铺位与药房门头有偏差时需重新测量。'));
let measuredGroups=[
['商场',[['恒辉百货','193米'],['鑫源盛商业广场','288米'],['星耀里商场','430米'],['江南时代广场','904米'],['华创里购物中心','932米']]],
['住宅公寓',[['优家公寓','＜100米'],['岗头中心围村','134米'],['岗头新围仔','233米'],['泊寓华为基地店公寓（张衡路分店）','265米'],['天安云谷一期','764米'],['禾坪岗村','812米']]],
['办公楼',[['华为研发生产楼','259米'],['元征科技园研发楼','273米'],['名筑大厦','345米'],['汉富科技大厦','402米'],['岗头发展大厦','420米'],['天安云谷2期','633米']]],
['直接竞对',[['兜点零食（中新店）','＜100米'],['零食有鸣（岗头中心市场店）','＜100米'],['零食很忙（广东深圳岗头店）','145米'],['美宜佳（中新路店）','＜100米'],['美宜佳（中心围粤34893店）','＜100米'],['中业爱民便利店（中心八巷店）','＜100米'],['优客便利店','＜100米']]]
];
measuredGroups.forEach(([title,rows])=>{measured.append(el('h3',title));let table=el('table');table.style.width='100%';rows.forEach(([name,dist])=>{let tr=el('tr'),td=el('td'),a=el('a',name);a.href='https://ditu.amap.com/ssr/search?query='+encodeURIComponent('深圳 坂田 '+name)+'&city='+encodeURIComponent('深圳');a.target='_blank';a.rel='noopener';td.append(a);tr.append(td,el('td',dist));table.append(tr)});measured.append(table)});
measured.append(el('p','判断：近距离零食和便利店密集，需优先核查同侧门头、价格和营业状态。百货与住宅可能贡献购物及补货人流，办公楼可能贡献午间和下班需求。商场、办公楼的实际人流及经过本铺的比例仍需现场计数。'));
let mapSource=el('a','高德地图 · 药房周边搜索入口');mapSource.href='https://ditu.amap.com/ssr/search?query='+encodeURIComponent('深圳 坂田 润心仁爱大药房')+'&city='+encodeURIComponent('深圳');mapSource.target='_blank';mapSource.rel='noopener';measured.append(mapSource);section.prepend(measured);
section.append(el('p','建议现场分三条线计数：同侧商业街横向经过、住宅巷口进出、跨道路或河道绕行。每条线分别记录方向、经过人数、进店人数和成交数，避免重复计算。'));
let src=el('div');src.className='v5links';[['高德网页版','https://ditu.amap.com/'],['深圳轨道站点周边规划资料','https://www.szmc.net/SMARTC/upload/file/20240925/1727251696167036498.pdf#page=120'],['坂田街道产业及轨道资料','https://www.lg.gov.cn/xxgk/ztzl/btgjhjq/index.html']].forEach(([t,url])=>{let a=el('a',t);a.href=url;a.target='_blank';a.rel='noopener';src.append(a)});section.append(src);
info.append(section);
}
['住宅区','写字楼','产业园','商场'].forEach(k=>{let a=el('a','地图查找'+k);a.href='https://uri.amap.com/search?keyword='+encodeURIComponent(address+' '+k)+'&city=深圳&view=map';a.target='_blank';a.rel='noopener';links.append(a)});info.append(links);
let notes=el('textarea');notes.rows=3;notes.placeholder='记录附近楼栋、出入口、步行路线与核实结果';notes.value=state.notes.place||'';notes.oninput=()=>{state.notes.place=notes.value;save()};info.append(notes);
let media=el('div');media.className='v5media';let file=el('input');file.type='file';file.accept='image/*,video/*';file.multiple=true;
info.append(el('h3','位置图片与视频'),file,el('p','附件保存在当前浏览器，刷新后可继续查看，其他访问者不会看到。'),media);place.append(info);
let db;try{let req=indexedDB.open('tianfu-location-media',1);req.onupgradeneeded=()=>req.result.createObjectStore('files',{keyPath:'id'});req.onsuccess=()=>{db=req.result;loadMedia()};req.onerror=()=>{file.disabled=true}}catch(e){file.disabled=true}
const prefix=bt?'bantian-':'hongji-';
function writeMedia(method,value){return new Promise((resolve,reject)=>{if(!db)return reject();let tx=db.transaction('files','readwrite');tx.objectStore('files')[method](value);tx.oncomplete=resolve;tx.onerror=reject})}
function loadMedia(){if(!db)return;let req=db.transaction('files').objectStore('files').getAll();req.onsuccess=()=>{media.querySelectorAll('img,video').forEach(n=>URL.revokeObjectURL(n.src));media.replaceChildren();req.result.filter(r=>r.id.startsWith(prefix)).forEach(r=>{let fig=el('figure'),m=el(r.type.startsWith('video/')?'video':'img');m.src=URL.createObjectURL(r.blob);if(m.tagName==='VIDEO')m.controls=true;let caption=el('input');caption.value=r.caption;caption.onchange=()=>{r.caption=caption.value;writeMedia('put',r).catch(()=>{})};fig.append(m,caption,btn('× 删除附件',()=>writeMedia('delete',r.id).then(loadMedia)));media.append(fig)})}}
file.onchange=async()=>{try{for(let f of file.files){await writeMedia('put',{id:prefix+Date.now()+'-'+Math.random(),type:f.type,blob:f,caption:f.name})}loadMedia()}catch(e){alert('附件保存失败，请检查浏览器存储空间。')}file.value=''};
// Separate competitor records and risk checklist
let risk=$('riskNew');Array.from(risk.children).filter(x=>x.tagName!=='H2').forEach(x=>x.remove());
let cb=el('div');cb.className='v5box competitorUI';cb.append(el('h3','竞对情况'));
if(!state.competitors)state.competitors=(bt?['零食有鸣（岗头中心市场店）','兜点零食（中新店）','零食很忙（广东深圳岗头店）','美宜佳（中新路店）','美宜佳（中心围粤34893店）','中业爱民便利店（中心八巷店）']:['零食很忙','美宜佳']).map(name=>({name}));
const presets=['同款售价','门前客流','成交情况','营业时间','商品种类','经营情况'];
state.competitors.forEach(c=>{if(!Array.isArray(c.items)){
let old={price:'同款售价',goods:'商品种类',ops:'经营情况'};
c.items=presets.map(label=>({label,value:''}));
Object.entries(old).forEach(([k,label])=>{if(c[k])c.items.find(x=>x.label===label).value=c[k]});
}});
let uiStyle=el('style');uiStyle.textContent=`
.competitorUI .compTabs{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:12px 0}
.competitorUI .compTab{display:flex;align-items:center;border:1px solid #b8cbbd;border-radius:9px;background:white;overflow:hidden}
.competitorUI .compTab.active{background:#17664e;border-color:#17664e}
.competitorUI .compTab button{border:0;border-radius:0;background:transparent;padding:8px 11px}
.competitorUI .compTab.active button{color:white}
.competitorUI .compTab .closeTab{padding:8px;color:inherit;border-left:1px solid #b8cbbd}
.competitorUI .compTab.active .closeTab{border-color:#699685}
.competitorUI .compPanel{background:white;border:1px solid #c6d8cc;border-radius:12px;padding:14px}
.competitorUI .compField{display:grid;grid-template-columns:minmax(90px,1fr) minmax(140px,3fr) auto;gap:8px;align-items:start;margin:10px 0}
.competitorUI .compField textarea{min-height:42px;resize:vertical}
.competitorUI .compField input,.competitorUI .compField textarea,.competitorUI select{font:inherit;border:1px solid #b8cbbd;border-radius:7px;padding:8px;min-width:0;width:100%;box-sizing:border-box}
.competitorUI .compAdd{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:12px}
.competitorUI .compAdd select{width:auto}
@media(max-width:600px){.competitorUI .compField{grid-template-columns:1fr auto}.competitorUI .compField textarea{grid-column:1;grid-row:2}.competitorUI .compField button{grid-column:2;grid-row:1}}
`;document.head.append(uiStyle);
let tabs=el('div'),panel=el('div'),undo=el('div'),selected=0,lastDeleted=null;
tabs.className='compTabs';tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','竞对店铺');
panel.className='compPanel';panel.setAttribute('role','tabpanel');
cb.append(tabs,panel,undo);
function renderComp(){
tabs.replaceChildren();panel.replaceChildren();panel.hidden=!state.competitors.length;
state.competitors.forEach((c,i)=>{
let wrap=el('div');wrap.className='compTab'+(i===selected?' active':'');
let tab=btn(c.name||'未命名竞对',()=>{selected=i;renderComp()});tab.setAttribute('role','tab');tab.setAttribute('aria-selected',String(i===selected));tab.id='competitorTab'+i;
tab.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();selected=(i+(e.key==='ArrowRight'?1:-1)+state.competitors.length)%state.competitors.length;renderComp();$('competitorTab'+selected)?.focus()}};
let del=btn('×',()=>{lastDeleted={item:state.competitors.splice(i,1)[0],index:i};selected=Math.max(0,Math.min(selected>=i?selected-1:selected,state.competitors.length-1));renderComp();save();showUndo()});del.className='closeTab';del.title='删除该竞对';del.setAttribute('aria-label','删除 '+(c.name||'竞对'));
wrap.append(tab,del);tabs.append(wrap);
});
tabs.append(btn('＋ 增加竞对',()=>{state.competitors.push({name:'新竞对',items:presets.map(label=>({label,value:''}))});selected=state.competitors.length-1;renderComp();save();panel.querySelector('input')?.focus()}));
let c=state.competitors[selected];if(!c)return;
panel.setAttribute('aria-labelledby','competitorTab'+selected);
let l=el('label','店名'),name=el('input');name.value=c.name||'';name.oninput=()=>{c.name=name.value;let tab=$('competitorTab'+selected);if(tab)tab.textContent=c.name||'未命名竞对';save()};l.append(name);panel.append(l);
let rows=el('div');panel.append(rows);
function renderRows(){rows.replaceChildren();c.items.forEach((item,j)=>{
let row=el('div');row.className='compField';
let label=el('input');label.value=item.label;label.setAttribute('aria-label','项目名称');label.oninput=()=>{item.label=label.value;save()};
let value=el('textarea');value.value=item.value||'';value.rows=1;value.placeholder='填写观察结果';value.setAttribute('aria-label',item.label||'项目内容');value.oninput=()=>{item.value=value.value;save()};
let del=btn('×',()=>{c.items.splice(j,1);renderRows();save()});del.title='删除此项目';del.setAttribute('aria-label','删除 '+item.label);
row.append(label,value,del);rows.append(row)
})}
renderRows();let add=el('div');add.className='compAdd';let choice=el('select');choice.setAttribute('aria-label','新增项目类型');
['自定义项目',...presets].forEach(t=>{let o=el('option',t);o.value=t;choice.append(o)});
add.append(choice,btn('＋ 增加项目',()=>{c.items.push({label:choice.value,value:''});renderRows();save()}));panel.append(add);
}
function showUndo(){undo.replaceChildren();if(!lastDeleted)return;undo.append(el('span','已删除竞对 '),btn('撤销',()=>{state.competitors.splice(lastDeleted.index,0,lastDeleted.item);selected=lastDeleted.index;lastDeleted=null;undo.replaceChildren();renderComp();save()}))}
renderComp();risk.append(cb);
let rb=el('div');rb.className='v5box';rb.append(el('h3','风险建议'));
let risks=['核实租期、递增租金及退租条款','核实烟草零售许可及经营主体','按品类核实采购价、售价和损耗','验证普通工作日与周末有效客流','检查低价竞对和促销压力','核实加盟费、供货限制及返利条件','评估库存周转、临期与压货','核实水电、冷柜能耗及设备维修','核实排班、用工成本与休息安排','核实押金退还、优惠兑现及现金储备'];
risks.forEach((r,i)=>{let row=el('div');row.className='v5risk'+(state.risks[i]?' done':'');let c=el('input');c.type='checkbox';c.checked=!!state.risks[i];c.style.width='auto';c.onchange=()=>{state.risks[i]=c.checked;row.classList.toggle('done',c.checked);save()};row.append(c,el('span',r));rb.append(row)});risk.append(rb);
let end=$('endNew'), conclusion=el('div');conclusion.className='v5box';conclusion.append(el('h3','一、综合经营判断'),el('p',bt?'位置靠近住宅与零售街，但竞争密集。先核实门前有效客流、租金和真实毛利；地铁增量暂不计入。':'转角与入口有展示优势，批发城日间冷清及同侧竞争增加不确定性。先验证日常客流和销售转化。'));
let legacy=Array.from(document.querySelectorAll('main > section')).find(s=>s.querySelector('h2')?.textContent.includes('经营判断')&&s!==end);
if(legacy){legacy.querySelector('h2')?.remove();conclusion.append(...Array.from(legacy.childNodes));legacy.remove()}
let live=el('p');conclusion.append(live);
function summaryNumbers(){let sales=+$('cnSales')?.value||0,days=+$('cnDays')?.value||0,margin=+$('cnMargin')?.value||0;let result=$('cnResults')?.textContent||'';live.textContent='当前假设日销 '+fmt(sales)+' 元，月销 '+fmt(sales*days)+' 元，扣损耗后毛利率 '+margin+'%。请结合上方模拟结果判断。'}
document.addEventListener('input',summaryNumbers);summaryNumbers();
let check=el('div');check.className='v5box';check.append(el('h3','二、付款前注意与核查'));let list=el('textarea');list.rows=6;list.value=state.notes.checks||'核对租赁合同和押金退还条件\n核对加盟合同、优惠明细及设备归属\n核实烟草许可及食品经营相关要求\n复测平日与周末客流、核实供应价与毛利\n确认转让费、库存及周转金无重复';list.oninput=()=>{state.notes.checks=list.value;save()};check.append(list);end.append(conclusion,check);
let oldChecks=$('checks');if(oldChecks){oldChecks.querySelector('h2')?.remove();check.append(oldChecks)}
// Collapsible, directly removable modules
let ids=['placeNew','traffic','costNew','modelNew','riskNew','endNew'], titles=['地点分析','流量分析','启动成本','盈利与回本模拟','竞对与风险','经营总结'], nodes={};
let nav=document.querySelector('.reportNav');
function navRefresh(){nav.replaceChildren();ids.forEach((id,i)=>{if(!nodes[id]||!nodes[id].isConnected)return;let a=el('a',(i+1)+' '+titles[i]);a.href='#'+id;a.onclick=()=>{let d=nodes[id].querySelector('details');if(d)d.open=true};nav.append(a)})}
function mount(id,title,num){let s=$(id);if(!s)return;nodes[id]=s;let h=s.querySelector('h2');if(h)h.remove();let d=el('details');d.className='moduleDetails';d.open=true;let head=el('summary');head.className='moduleHead';head.append(el('h2',num+' '+title));let del=btn('×',e=>{e.preventDefault();e.stopPropagation();state.deleted.push(id);s.remove();navRefresh();save()});del.className='xbtn';del.title='删除模块';head.append(del);let content=Array.from(s.childNodes);d.append(head,...content);s.append(d);if(state.deleted.includes(id))s.remove()}
ids.forEach((id,i)=>mount(id,titles[i],String(i+1).padStart(2,'0')));navRefresh();
let extra=el('div');extra.className='v5extra';$('endNew')?.after(extra);if(!extra.isConnected)document.querySelector('main').append(extra);
function extras(){extra.replaceChildren();state.extra.forEach((r,i)=>{let d=el('details');d.className='v5box';d.open=true;let h=el('summary',r.title),name=el('input'),body=el('textarea');name.value=r.title;body.value=r.body;name.oninput=()=>{r.title=name.value;h.textContent=name.value;save()};body.oninput=()=>{r.body=body.value;save()};d.append(h,name,body,btn('× 删除模块',()=>{state.extra.splice(i,1);extras();save()}));extra.append(d)})}
extras();let add=btn('＋ 添加模块',()=>{state.extra.push({title:'自定义模块',body:''});extras();save()});add.className='v5action';extra.after(add);
if(state.deleted.length){let restore=btn('恢复已删除的默认模块',()=>{state.deleted=[];save();location.reload()});restore.className='v5action';add.after(restore)}
})();
