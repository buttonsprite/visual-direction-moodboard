'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
let lang=(new URLSearchParams(location.search).get('lang')||navigator.language).startsWith('zh')?1:0;
const t=(en,zh)=>lang?zh:en, give=(sel,text)=>$(sel).textContent=text;
const options={ui:['Product UI','产品 UI'],ppt:['PowerPoint','PPT 提案'],room:['Interiors','装修选材']};
let detail=false,saved=false,page=1,night=false,scene='ui';
function tabulate(row){return [row[lang],...row.slice(2)].join(' · ')}
function markdown(g){
 return ['# '+g.title[lang],g.client[lang],g.quote[lang],
  '['+g.source[lang]+'](https://www.metmuseum.org/art/collection/search/'+g.id+')',g.logic[lang],
  '## '+$('#palTitle').textContent,g.palette.map(e=>'- '+e[lang+1]+' #'+e[0]).join('\n'),
  ...(g.scale?['## '+$('#typeTitle').textContent,g.font[lang],g.scale.map(e=>'- '+tabulate(e)).join('\n')]:[]),
  ...g.rules.flatMap(e=>['## '+e[lang],e[lang+2]]),
  '## '+$('#checkTitle').textContent,g.check[lang],g.open[lang],$('#disclosure').textContent].join('\n\n')
}
function save(g){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([markdown(g)],{type:'text/markdown;charset=utf-8'}));
 a.download=scene+'-guide-'+t('en','zh')+'.md';a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
function ui(){
 $('#stage').innerHTML='<div class="halfday"><div class="bar"><span>HALFDAY</span><button id="back"></button></div><h2></h2><p class="meta sub"></p><img class="lead" alt=""><section></section><button class="action"></button></div>';
 const back=$('#back'), button=$('.halfday .action');
 give('#back',detail?t('← Back','← 返回'):t('Weekend','周末推荐'));if(!detail)back.replaceWith(document.createTextNode(back.textContent));else back.onclick=()=>{detail=false;ui();$('.action').focus()};
 give('.halfday h2',detail?t('A walk by the river','河岸慢行'):t('An afternoon to spare','空出半天，去河边走走'));
 give('.sub',t('90 min  ·  3.2 km  ·  From the jetty','90 分钟  ·  3.2 公里  ·  码头出发'));
 $('.lead').src='samples/m'+(detail?437658:436947)+'.jpg';$('.lead').alt=detail?t('People by the river','河边的游人'):t('Two people on a boat','划船的两个人');
 if(!detail){
  $('.halfday section').innerHTML='<h3>'+t('Along the water','河岸慢行')+'</h3><p style="margin-top:8px">'+t('Follow the water past the little bridge. Leave some time for the shade of the trees.','从旧码头出发，沿水走过小桥。在树荫下多坐一会儿也来得及。')+'</p>'
 }else{
  const stops=[['Old jetty','旧码头'],['Footbridge','河边小桥'],['Lawn in the shade','树下的草地']];
  $('.halfday section').innerHTML='<ul>'+stops.map((e,i)=>'<li><span>'+['14:00','14:40','15:10'][i]+'</span>'+e[lang]+'</li>').join('')+'</ul>';
  button.setAttribute('aria-pressed',String(saved));
 }
 button.textContent=!detail?t('See the walk  →','查看路线  →'):saved?t('✓ Saved · Undo','✓ 已保存 · 撤销'):t('Save for the weekend','保存到周末');
 button.onclick=()=>{if(detail)saved=!saved;else detail=true;ui();$('.action').focus()}
}
function ppt(){
 $('#stage').innerHTML='<img id="slide" src="samples/page-'+page+'.png"><div class="ctrl"></div>';
 const names=[['Cover','封面'],['Direction','图文'],['Process','流程'],['Evidence','数据'],['Decision','决策']];
 $('#slide').alt=names[page-1][lang]+t(' · Chinese sample','页');
 names.forEach((n,i)=>{
  const b=document.createElement('button');b.textContent=i+1;b.title=n[lang];b.setAttribute('aria-label',n[lang]);b.setAttribute('aria-pressed',String(page===i+1));b.onclick=()=>{page=i+1;ppt();all('.ctrl button')[i].focus({preventScroll:true})};$('.ctrl').append(b)
 })
}
function room(){
 const stage=$('#stage');stage.replaceChildren($('#roomScene').content.cloneNode(true));
 const btn=document.createElement('button');btn.className='ctrl';
 const label=()=>{btn.textContent=night?t('Show daylight ↗','切回日光示意 ↗'):t('Try evening light ↗','切换到夜间示意 ↗');$('#room').classList.toggle('dark',night);$('#room').setAttribute('aria-label',t('Window reading corner','窗边阅读角示意'))};
 label();btn.onclick=()=>{night=!night;label()};stage.append(btn);
}
function render(){
 scene=Object.hasOwn(options,location.hash.slice(1))?location.hash.slice(1):'ui';
 const g=guides[scene];document.documentElement.lang=t('en','zh-CN');document.title=g.title[lang]+' · Buttonsprite';
 give('h1',t('From moodboard to style guide','从情绪板到设计规范'));
 give('#language',t('中文','English'));give('#summer',t('Pick references','去选图'));$('#summer').href='index.html?lang='+t('en','zh')+'&for='+scene;
 all('.tabs button').forEach((e,i)=>{e.innerHTML='<small>0'+(i+1)+'</small>'+options[e.dataset.id][lang];e.setAttribute('aria-pressed',String(scene===e.dataset.id));e.onclick=()=>{location.hash=e.dataset.id;window.scrollTo(0,0)}});
 $('#stage').className=scene;({ui,ppt,room})[scene]();
 give('#title',g.title[lang]);give('#intro',g.client[lang]);give('#trace strong',g.quote[lang]);give('#trace p',g.logic[lang]);
 $('#trace a').href='https://www.metmuseum.org/art/collection/search/'+g.id;give('#trace a',g.source[lang]+' ↗');
 give('#palTitle',t('Color roles','颜色用在哪里'));
 $('#palette').innerHTML=g.palette.map(e=>'<div class="swatch"><i style="background:#'+e[0]+'"></i>'+e[lang+1]+'<code>#'+e[0]+'</code></div>').join('');
 $('#type').hidden=!g.scale;
 if(g.scale){
  give('#typeTitle',t('Typography','字体与字号'));give('#font',g.font[lang]);
  $('thead').innerHTML='<tr><th>'+t('Role','用途')+'</th><th>'+t('Size / line','字号 / 行距')+' ('+(scene==='ui'?'px':'pt')+')</th><th>'+t('Weight','字重')+'</th></tr>';
  $('tbody').innerHTML=g.scale.map(e=>'<tr><td>'+e[lang]+'</td><td>'+e[2]+'</td><td>'+e[3]+'</td></tr>').join('')
 }
 give('#ruleTitle',scene==='room'?t('Materials and lighting','选材与灯光'):t('Applying the guide','排版与使用'));
 $('dl').innerHTML=g.rules.map(r=>'<div><dt>'+r[lang]+'</dt><dd>'+r[lang+2]+'</dd></div>').join('');
 give('#checkTitle',t('Try it on the next one','换个内容试一次'));give('#check',g.check[lang]);give('#flex',g.open[lang]);
 give('#note',({ui:[ 'Try the route and save it. This example resets on reload.','点「查看路线」试试详情页和保存状态。刷新后恢复初始状态。'],ppt:['Browse the five slides. The chart and text in the deck are editable.','点数字翻页。PPT 内的文字与图表都可编辑，数据为虚构示例。'],room:['Concept sketch only. Confirm the materials and light on site.','这里展示的是氛围草图。颜色和光照以现场打样为准。']})[scene][lang]);
 const urls={ui:[['halfday.css','Get CSS','下载 CSS']],ppt:[['halfday.pptx','Editable PPTX','下载可编辑 PPT'],['halfday.pdf','PDF','查看 PDF']],room:[]};
 $('.links').innerHTML=urls[scene].map(r=>'<a href="samples/'+r[0]+'" '+(r[0].endsWith('.pdf')?'target="_blank" rel="noopener"':'download')+'>'+r[lang+1]+'</a>').join('');
 const b=document.createElement('button');b.textContent=t('Download guide (.md)','下载规范（.md）');b.onclick=()=>save(g);$('.links').append(b);
 give('#disclosure',t('Illustrative brief and proposed values. Artwork from The Met Open Access.','示例需求和建议值，按项目调整。画作来自大都会艺术博物馆开放馆藏。'));
 give('#github',t('Get the Skill on GitHub ↗','获取开源 Skill ↗'))
}
$('#language').onclick=()=>{lang=1-lang;render()};
window.onhashchange=render;render();
