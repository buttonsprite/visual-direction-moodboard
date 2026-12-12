'use strict';
const $=s=>document.querySelector(s);
const q=new URLSearchParams(location.search);
let cn=(q.get('lang')||'zh').startsWith('zh'),mobile=location.hash==='#ui',blind=false,monoView=false,only=false,current=0;
const t=(en,zh)=>cn?zh:en;
const num=i=>String(i+1).padStart(2,'0');
const facets=()=>cn?['构图','字形','用色','画法']:['Layout','Type','Color','Image'];
const name=i=>blind?num(i):studies[i].name[+cn];
const dataKey='halfday-styles-01';
let durable=true;
const pins=studies.map(()=>({selected:false,facets:[],note:''}));
try{
  const last=JSON.parse(localStorage.getItem(dataKey)||'null');
  if(last){
    pins.forEach((p,i)=>{
      const stored=last[studies[i].id];
      if(stored&&Array.isArray(stored.facets)&&typeof stored.note==='string'){
        p.selected=stored.selected===true;p.facets=stored.facets.filter(k=>Number.isInteger(k)&&k>=0&&k<4);p.note=stored.note;
      }
    });
    if(typeof last.brief==='string')$('#brief').value=last.brief;
  }
}catch{durable=false}
const chosen=()=>studies.map((_,i)=>i).filter(i=>pins[i].selected);
function stash(){
  const project={brief:$('#brief').value};
  studies.forEach((s,i)=>project[s.id]=pins[i]);
  try{localStorage.setItem(dataKey,JSON.stringify(project))}catch{durable=false}
  $('#manual').hidden=true;
  $('#status').textContent='';
}
function button(label,fn,pressed,css){
  const b=document.createElement('button');b.textContent=label;b.onclick=fn;
  if(css)b.className=css;
  if(pressed!==undefined)b.setAttribute('aria-pressed',String(pressed));
  return b;
}
function tabs(target){
  $(target).replaceChildren(...[t('Pitch deck','PPT 封面'),t('Mobile UI','产品 UI')].map((s,j)=>button(s,()=>{
    mobile=!!j; location.hash=mobile?'ui':'ppt';paint();if($('#focus').open)detail();
  },mobile===!!j)));
}
function art(i,phone,key){return specimen(studies[i].id,phone,cn,key+i)}
function paint(){
  document.documentElement.lang=t('en','zh-CN');
  document.title=t('Halfday · Six art directions','半日散步 · 六种视觉方向');
  $('h1').textContent=t('One walk, six art directions','同一条路线，你会选哪一版？');
  $('#intro').textContent=t('Halfday · Tap an image to inspect it. Select + to compare.','半日散步 · 点图看细节，点 ＋ 比较喜欢的方向。');
  $('#language').textContent=t('中文','English');
  $('#open').textContent=t('My board','我的选择')+'  '+chosen().length;
  $('#credit').textContent=t('Original concept studies with four AI illustrations. Cover numbers and font sizes are examples.','六个方向均为概念样稿，四幅插画由 AI 生成。样稿数值只供本项目参考。');
  $('#reference').textContent=t('Further reading · Mew Design ↗','风格参考 · Mew Design ↗');
  document.body.classList.toggle('mono',monoView);document.body.classList.toggle('blind',blind);
  if(!chosen().length)only=false;
  for(const [sel,label,pressed] of [['#names',t('Hide names','隐藏名称'),blind],['#gray',t('Grayscale','灰度'),monoView],['#only',t('Picks only','只看已选'),only]]){
    $(sel).textContent=label;$(sel).setAttribute('aria-pressed',String(pressed));
  }
  $('#only').disabled=!chosen().length;
  tabs('#view');
  const list=only?chosen():studies.map((s,i)=>i);
  const wall=$('#wall');wall.replaceChildren();wall.className=(mobile?'mobile ':'')+(list.length===2?'two':list.length===1?'one':'');
  list.forEach(i=>{
    const item=document.createElement('article'),bar=document.createElement('div');bar.className='legend';
    const thumb=button('',()=>inspect(i),undefined,'pic');
    thumb.innerHTML=art(i,mobile,'wall');
    thumb.setAttribute('aria-label',t('Inspect ','放大 ')+name(i));
    const label=button('',()=>inspect(i),undefined,'label');
    label.innerHTML='<small>'+num(i)+'</small>'+(blind?'':name(i));
    const p=pins[i],add=button(p.selected?'✓':'+',()=>{
      p.selected=!p.selected;stash();paint();
      document.getElementById('add'+i)?.focus({preventScroll:true})
    },p.selected,'add');
    add.id='add'+i;add.setAttribute('aria-label',(p.selected?t('Remove ','移除 '):t('Compare ','加入比较 '))+name(i));
    bar.append(label,add);item.append(thumb,bar);wall.append(item)
  });
  document.querySelectorAll('.close').forEach(b=>{b.setAttribute('aria-label',t('Close','关闭'));b.onclick=()=>b.closest('dialog').close()})
}
function heading(i){return num(i)+'  '+studies[i].name[+cn]}
function rules(i,phone){
  const s=studies[i],scale=phone?s.ui:s.deck;
  const roles=phone?t('App name · Route · Facts · Button','产品名 · 路线名 · 数据 · 按钮'):t('Title · Route · Facts','主标题 · 路线名 · 数据');
  const unit=phone?'px':'pt';
  const note=i===0?t('The time is a display numeral. ','时长作为大数字单列。'):'';
  return [s.parts.map((a,k)=>facets()[k]+'　'+a[+cn]).join('\n'),
    t('Palette','色值')+'　'+s.colors.join('   '),
    t('Type and fallbacks','字体及回退')+'　'+s.fonts,
    (phone?'390 × 620 px':'960 × 540 pt')+'　'+t('Chinese study, size / leading','中文示例，字号 / 行距')+' ('+unit+')',
    note+(i===0&&phone?t('Route · Distance · Button','路线名 · 距离 · 按钮'):i===0&&!phone?t('Title · Route and distance · Index','主标题 · 路线与距离 · 编号'):roles)+'\n'+scale,
    t('Weights in the same order','对应字重')+'　'+s.weights[+!phone],
    t('Try new content','换个内容试一次')+'　'+s.checks[+!phone][+cn]]
}
function saveFile(str,file){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([str+'\n'],{type:'text/markdown;charset=utf-8'}));
  a.download=file+'.md';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function facetsFor(i,container,fn){
  const p=pins[i];
  container.replaceChildren(...facets().map((f,k)=>button(f,()=>{
    p.facets=p.facets.includes(k)?p.facets.filter(a=>a!==k):p.facets.concat(k);
    if(p.facets.length)p.selected=true;
    stash();paint();fn();container.children[k]?.focus({preventScroll:true})
  },p.facets.includes(k))));
}
function detail(){
  const i=current,s=studies[i],p=pins[i],expanded=$('#rules').open;
  tabs('#media');
  $('#position').textContent=num(i)+' / 06';
  $('#prev').setAttribute('aria-label',t('Previous','上一版'));$('#next').setAttribute('aria-label',t('Next','下一版'));
  $('#large').className='pic'+(mobile?' mobile':'');$('#large').innerHTML=art(i,mobile,'focus');
  $('#direction').textContent=blind?t('Study ','方案 ')+num(i):heading(i);
  $('#reason').textContent=p.facets.length?p.facets.map(k=>s.parts[k][+cn]).join(' '):s.parts[0][+cn]+t(' Pick any detail to keep.',' 点选想保留的部分。');
  facetsFor(i,$('#chips'),detail);
  $('#pick').textContent=p.selected?t('✓  Review my board','✓  已加入，查看我的选择'):t('+  Add to board','＋  加入我的选择');
  $('#pick').onclick=()=>{
    if(p.selected){$('#focus').close();showNotes()}
    else{p.selected=true;stash();paint();detail()}
  };
  $('#rules summary').textContent=mobile?t('UI guide','查看 UI 规范'):t('Slide guide','查看 PPT 规范');
  const r=rules(i,mobile);
  $('#guide').innerHTML='<div class="colors">'+s.colors.map(c=>'<div><i style="background:'+c+'"></i>'+c+'</div>').join('')+'</div>'+r.filter((_,k)=>k!==1).map(a=>'<p>'+a.replaceAll('\n','<br>')+'</p>').join('');
  $('#rules').open=expanded;
  $('#get').textContent=t('Download example guide','下载示例规范');
  $('#get').onclick=()=>saveFile(['# Halfday · '+heading(i)+' · '+(mobile?'UI':'PPT'),t('Illustrative values for this study. Adjust them to your brief.','以下是样稿建议值，可随实际项目调整。'),...r].join('\n\n'),'halfday-'+s.id+'-'+(mobile?'ui':'ppt')+'-'+t('en','zh'));
}
function inspect(i){
  current=i;$('#rules').open=false;detail();$('#focus').showModal();$('#focus').scrollTop=0
}
function turn(delta){
  let a=only?chosen():studies.map((_,i)=>i);
  current=a[(a.indexOf(current)+delta+a.length)%a.length];detail();$('#focus').scrollTop=0
}
function showNotes(){
  $('#mine').textContent=t('My board','我的选择')+'  '+chosen().length;
  $('#project').textContent=t('What are you making?','你要做什么？');
  $('#brief').placeholder=t('e.g. A product pitch for a riverside walking app','例如，为一款城市散步 App 做立项提案');
  $('#pins').replaceChildren();$('#manual').hidden=true;
  $('#status').textContent=durable?t('Saved in this browser. Copy the brief to your AI agent.','选择保存在本浏览器。复制后粘贴给 AI 即可。'):t('Copy your notes before leaving.','浏览器无法保存，离开前请复制。');
  $('#out').hidden=!chosen().length;
  if(!chosen().length)$('#pins').textContent=t('Use + below an image to add a study.','先点图片下方的 ＋，把想比较的方向加进来。');
  for(const i of chosen()){
    const p=pins[i],row=document.createElement('div');row.className='entry';
    row.innerHTML='<div class="pic">'+art(i,mobile,'note')+'</div><div><div class="bar"><strong></strong></div><div class="choices"></div><textarea rows="2" maxlength="1000"></textarea></div>';
    row.querySelector('strong').textContent=blind?name(i):heading(i);
    row.querySelector('.pic').classList.toggle('mobile',mobile);
    row.querySelector('.bar').append(button(t('Remove','移除'),()=>{p.selected=false;stash();paint();showNotes()}));
    const input=row.querySelector('textarea');input.placeholder=t('Keep only…  /  Avoid…','只喜欢……，不想要……');input.value=p.note;
    input.setAttribute('aria-label',heading(i)+t(' notes',' 批注'));
    input.oninput=()=>{p.note=input.value;stash()};
    const group=row.querySelector('.choices');
    const update=()=>facetsFor(i,group,update);update();
    $('#pins').append(row)
  }
  $('#send').textContent=t('What should the AI return?','请 AI 交付什么？');
  Array.from($('#target').options).forEach((o,k)=>o.textContent=[t('Direction only','只整理风格方向'),t('Product UI guide','产品 UI 规范'),t('PowerPoint guide','PPT 规范'),t('UI and slide guides','分别整理 UI 和 PPT 规范')][k]);
  $('#print').textContent=t('Print / PDF','图文 PDF');$('#copy').textContent=t('Copy for AI','复制给 AI');$('#save').textContent=t('Save Markdown','下载选择记录');$('#compare').textContent=t('Compare picks →','并排比较 →');
  if(!$('#notes').open)$('#notes').showModal()
}
function briefText(){
  const request=$('#target').value;
  const lines=[$('#brief').value.trim()||t('Help me choose a direction for Halfday, a riverside walking app.','帮我给「半日散步」这款河岸散步产品定风格。'),
    t('These are references. Give my notes priority. Unselected traits are open.','以下是参考。以我的批注为准，没选的特征可以自由发挥。')];
  for(const i of chosen()){
    const p=pins[i],s=studies[i];lines.push('## '+heading(i));
    if(p.note.trim())lines.push(t('My note','我的原话')+'　'+p.note.trim());
    if(!p.facets.length&&!p.note.trim())lines.push(t('For comparison. My preferred detail is still open.','暂时保留作比较，具体喜欢哪一点还没定。'));
    for(const k of p.facets)lines.push(t('Keep','保留')+' · '+facets()[k]+'　'+s.parts[k][+cn]);
  }
  if(chosen().length>1)lines.push(t('If these conflict, show me distinct interpretations first. Do not assume they should all be mixed.','如果方向冲突，先用同一内容做明显不同的对照让我选。不要默认把所有风格混在一起。'));
  if(request==='idea')lines.push(t('Describe the direction in a few lines. Leave production open.','只整理几句能转交的方向说明，细节留给创作者。'));
  else {
    if(request!=='deck')lines.push(t('UI guide with viewport, type and fallback, sizes, weights, leading, color roles, grid, imagery and component states.','UI 规范写清设备、字体与回退、字号、字重、行高、色彩用途、栅格、图像和组件状态。'));
    if(request!=='ui')lines.push(t('Slide guide with aspect ratio, type and fallback, sizes in pt, weights, leading, layouts, images and charts.','PPT 规范写清比例、字体与回退、各级字号（pt）、字重、行距、页型、图片和图表。'));
    lines.push(t('Separate proposed defaults from my choices. Include one way to check a new page.','分开写我确认的选择和你提出的建议值。说明换一页内容后怎么验收。'));
  }
  return lines.join('\n\n')
}
function printBoard(){
  const root=$('#printed');root.replaceChildren();
  chosen().forEach(i=>{
    const s=studies[i],p=pins[i];
    const sheet=document.createElement('section');
    const add=(tag,content)=>{const el=document.createElement(tag);el.textContent=content;sheet.append(el)};
    add('h2',heading(i));
    add('p',$('#brief').value.trim()||t('Halfday · Riverside walk','半日散步 · 河岸慢行'));
    const images=document.createElement('div');images.className='proof';
    images.innerHTML=art(i,false,'deckprint')+art(i,true,'phoneprint');sheet.append(images);
    if(p.note.trim())add('p',t('My note','我的原话')+'　'+p.note.trim());
    for(const k of p.facets)add('p',t('Keep','保留')+' · '+facets()[k]+'　'+s.parts[k][+cn]);
    if(!p.note.trim()&&!p.facets.length)add('p',t('For comparison only.','保留作比较，具体喜欢哪一点还没定。'));
    add('p',$('#target').selectedOptions[0].textContent+'　·　Buttonsprite');
    root.append(sheet);
  });
}
$('#print').onclick=async()=>{
  printBoard();
  const imgs=Array.from($('#printed').querySelectorAll('image'));
  await Promise.all(imgs.map(el=>{const im=new Image();im.src=el.getAttribute('href');return im.decode().catch(()=>{})}));
  window.print();
};
$('#copy').onclick=async()=>{
  const value=briefText();
  try{await navigator.clipboard.writeText(value);$('#status').textContent=t('Copied','已复制，可以粘贴给 AI。')}
  catch{const field=$('#manual');field.hidden=false;field.value=value;field.focus();field.select();$('#status').textContent=t('Copy the selected text below.','请手动复制选中的文字。')}
};
$('#brief').oninput=stash;$('#target').onchange=stash;
$('#save').onclick=()=>saveFile(briefText(),'halfday-board');
$('#compare').onclick=()=>{only=true;paint();$('#notes').close()};
$('#prev').onclick=()=>turn(-1);$('#next').onclick=()=>turn(1);
$('#focus').onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}};
$('#names').onclick=()=>{blind=!blind;paint()};$('#gray').onclick=()=>{monoView=!monoView;paint()};
$('#language').onclick=()=>{cn=!cn;paint()};$('#only').onclick=()=>{only=!only;paint()};
$('#open').onclick=showNotes;
window.onhashchange=()=>{mobile=location.hash==='#ui';paint();if($('#focus').open)detail()};
paint();
