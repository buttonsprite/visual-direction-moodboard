'use strict';
const $ = id => document.getElementById(id);
const repo = 'https://github.com/buttonsprite/visual-direction-moodboard';
const storageKey = 'buttonsprite:feel:1';
const url = new URL(location.href);
let lang = (url.searchParams.get('lang') || navigator.language).startsWith('zh') ? 0 : 1;
const t = (zh,en) => lang ? en : zh;
const esc = str => String(str).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn = (doWhat,label,cls='',arg='',extra='') =>
  '<button class="'+cls+'" data-do="'+doWhat+'" data-key="'+arg+'" '+extra+'>'+label+'</button>';
const ext = (href,label) => '<a target="_blank" rel="noopener noreferrer" href="'+esc(href)+'">'+esc(label)+' ↗</a>';
const pressed = yes => 'aria-pressed="'+!!yes+'"';
const word = i => moods[i].name[lang];
const title = k => art[k][1+lang];
const modes = () => ['PPT','App',t('游戏','Game'),t('自由看图','Just images')];
const mediumIndex = [4,5,6,3];
const expanded = new Set();
let mode = 0, selected = [0,1,2], entries = {}, brief = '', board = false, canStore = true;
try {
  const previous = JSON.parse(localStorage.getItem(storageKey) || '{}');
  for(const [id,note] of Object.entries(previous.entries || {})){
    const [i,k] = id.split(':');
    if(id===i+':'+k && moods[i]?.ids?.includes(k) && typeof note==='string') entries[id]=note;
  }
  if(typeof previous.brief==='string') brief = previous.brief;
  if(Array.isArray(previous.selected) && previous.selected.every(i=>Number.isInteger(i)&&moods[i])) selected=previous.selected;
  if(Number.isInteger(previous.mode)&&mediumIndex[previous.mode]) mode=previous.mode;
} catch { canStore=false; }
function save(){
  try { localStorage.setItem(storageKey,JSON.stringify({entries,selected,mode,brief})); }
  catch { canStore=false; }
  if(!canStore && $('status')) $('status').textContent=t('本地保存不可用，请及时导出。','Storage unavailable. Export before leaving.');
}
function nav(){
  $('name').innerHTML=t('情绪板　<em>Moodboard</em>','Moodboard &nbsp;<em>by Buttonsprite</em>');
  $('nav').innerHTML=btn('find',t('按感觉找图','Explore'),board?'':'on')+
    btn('sources',t('原作索引','Sources'))+
    '<a class="external" href="'+repo+'" target="_blank" rel="noopener">GitHub ↗</a>'+
    btn('language',t('EN','中文'))+
    btn('board',t('我的情绪板','My board')+' <span class="qty">'+Object.keys(entries).length+'</span>','pill dark');
}
function controls(){
  return '<div class="intro"><div class="line">'+
    moods.map((m,i)=>btn('word',word(i),'chip',i,pressed(selected.includes(i)))).join('')+
    btn('ask',t('自己写… ＋','My own… ＋'),'chip soft')+
    '</div><div class="line"><small>'+t('穿插案例','Mix in')+'</small>'+
    modes().map((label,i)=>btn('mode',label,'mode',i,pressed(mode===i))).join('')+
    btn('ask',t('写下找图需求 ↗','Write a brief ↗'),'end under')+'</div></div>';
}
function pick(id,large=false){
  const kept=Object.hasOwn(entries,id);
  const action=kept?t('移出情绪板','Remove from board'):t('加入情绪板','Add to board');
  return btn('pick',large?action:kept?'✓':'+',large?'pill dark':'add',id,pressed(kept)+' aria-label="'+action+' · '+esc(title(id.split(':')[1]))+'"');
}
function tile(i,k){
  const id=i+':'+k;
  return '<div class="tile '+art[k][5]+'">'+btn('detail','<img loading="lazy" alt="'+esc(title(k))+'" src="images/'+art[k][0]+'"><span>'+esc(title(k))+'</span>','view',id)+pick(id)+'</div>';
}
function originals(i){
  const rows=links.filter(x=>i===undefined || x[4].includes(i));
  return '<div class="sources">'+rows.map(([label,tag,author,href])=>
    '<a target="_blank" rel="noopener noreferrer" href="'+esc(lang?href.replace("l=schinese","l=english"):href)+'">'+esc(label[lang])+' ↗<small>'+esc(tag[lang]+' · '+author)+'</small></a>').join('')+'</div>';
}
function section(i,j){
  const m=moods[i],more=expanded.has(i);
  const last=m.ids[mediumIndex[mode]] || m.ids[3];
  const keys=[...m.ids.slice(0,3),last];
  const heading='<div class="word"><b>'+String(j+1).padStart(2,'0')+'</b><h2>'+word(i)+'</h2><i>'+m.name[1-lang]+'</i><small>'+m.hint[lang]+'</small></div>';
  return '<section><div class="heading">'+heading+btn('more',more?t('收起 ↑','Less ↑'):t('更多参考 ↓','More references ↓'),'quiet',i,'aria-expanded="'+more+'"')+
    '</div><div class="mosaic '+(last.startsWith('ui-')?'phone':'')+'">'+keys.map(k=>tile(i,k)).join('')+'</div>'+
    (more?'<div class="grid">'+m.ids.filter(k=>k&&!keys.includes(k)).map(k=>tile(i,k)).join('')+'</div><h3>'+t('去看原作','Explore the original projects')+'</h3>'+originals(i):'')+'</section>';
}
const demo = 'https://buttonsprite.github.io/visual-direction-moodboard/feel/';
function readShared(){
  // Only accept known image + feeling pairs. The fragment contains no free-form input.
  if (!location.hash.startsWith('#board=')) return [];
  const pairs = new Set(location.hash.slice(7).split(','));
  return moods.flatMap((m,i)=>m.ids.filter(Boolean).map(k=>i+':'+k)).filter(id=>pairs.has(id));
}
let shared = readShared();
function share(){
  const link = demo+'?lang='+t('zh','en')+'#board='+Object.keys(entries).join(',');
  show('<h2>'+t('分享选图','Share picks')+'</h2><p class="help">'+t('链接只包含选图和对应的情绪词。你的需求和笔记留在此设备。','Only images and their mood labels are shared. Your brief and notes stay on this device.')+'</p><textarea readonly id="export" rows="3">'+esc(link)+'</textarea>'+btn('clipboard',t('复制链接','Copy link'),'pill dark'));
}
function sharedHTML(){
  return '<div class="tools"><h2>'+t('收到的情绪板','Shared moodboard')+'</h2>'+
    btn('keep',t('收藏整组','Keep all'),'pill dark')+btn('find',t('自己选图','Explore'),'pill')+
    '</div>'+groups(shared).map(([i,ids])=>'<section><h2>'+word(i)+'</h2><div class="grid">'+ids.map(id=>tile(i,id.split(':')[1])).join('')+'</div></section>').join('');
}
function dismissShared(){
  shared=[];
  url.hash='';
  try {history.replaceState(null,'',url)} catch {}
}
window.addEventListener('hashchange',()=>{
  url.hash=location.hash;
  shared=readShared();
  board=false;
  render();
});
function groups(keys=Object.keys(entries)){
  return moods.map((m,i)=>[i,keys.filter(k=>k.startsWith(i+':'))]).filter(g=>g[1].length);
}
function boardHTML(){
  if(!Object.keys(entries).length) return '<div class="tools">'+t('点图片右上角的 ＋，把打动你的细节放在一起。','Tap + on any image to collect it here.')+btn('find',t('去选图','Explore'),'pill dark')+'</div>';
  return '<div class="tools"><h2>'+t('我的情绪板','My board')+'</h2>'+btn('copy',t('复制给 AI','Copy for AI'),'pill dark')+
    btn('share',t('分享选图','Share picks'),'pill')+btn('download',t('下载笔记','Markdown'),'pill')+btn('print',t('打印 / PDF','Print / PDF'),'pill')+
    btn('find',t('继续选图','Keep exploring'),'under end')+'</div><p class="help sub">'+t('笔记保存在这台设备的浏览器里。用打印功能可保存带图的 PDF。','Notes stay in this browser. Use Print to save a PDF with images.')+'</p>'+
    briefBox()+groups().map(([i,ids])=>'<section><div class="heading"><h2>'+word(i)+'</h2></div><div class="grid">'+ids.map(id=>{
      const k=id.split(':')[1],a=art[k];
      return '<div class="item">'+tile(i,k)+ext(a[4],title(k))+'<small>'+esc(a[3])+'</small>'+noteBox(id)+'</div>';
    }).join('')+'</div></section>').join('');
}
function noteBox(id){
  const label=t('喜欢哪个细节？','Which detail matters?');
  return '<textarea data-note="'+id+'" aria-label="'+label+'" placeholder="'+label+'" rows="3">'+esc(entries[id]||'')+'</textarea><div class="print">'+esc(entries[id]||'')+'</div>';
}
function briefBox(){
  return '<label>'+t('想做什么？希望别人有什么感受？','What are you making? How should it feel?')+
    '<textarea data-note="brief" rows="2" placeholder="'+t('例如，音乐节提案。热闹，带点夏天的懒散。','A festival pitch. Electric, with a lazy summer streak.')+'">'+esc(brief)+'</textarea><span class="print">'+esc(brief)+'</span></label>';
}
function render(){
  document.documentElement.lang=t('zh-CN','en');
  document.title=t('先看感觉 · 情绪板','Visual Direction Moodboard');
  nav();
  $('main').innerHTML=shared.length?sharedHTML():board?boardHTML():controls()+(selected.length?selected.map(section).join(''):'<p class="tools">'+t('点一个感觉开始找图。','Pick a feeling to begin.')+'</p>');
  const code=t('zh','en');
  $('footer').innerHTML=ext(repo+'/releases/latest',t('下载 Skill','Download Skill'))+
    '<a href="../styles.html?lang='+code+'">'+t('看六种风格','Compare six styles')+'</a><a href="../work.html?lang='+code+'">'+t('看设计规范','Style guides')+'</a>'+
    ext(repo+'/blob/main/docs/feel/credits.md',t('图片出处与许可','Image credits'))+
    ext(repo+'/issues/new',t('提建议','Feedback'))+'<small id="status" class="end" role="status"></small>';
  if(!canStore) $('status').textContent=t('本地保存不可用，请及时导出。','Storage unavailable. Export before leaving.');
}
const modal=$('modal');
function show(content){
  modal.innerHTML=btn('close','×','close','','aria-label="'+t('关闭','Close')+'"')+content;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
}
function detail(id){
  const [i,k]=id.split(':'),a=art[k];
  show('<div class="detail"><img src="images/'+a[0]+'" alt="'+esc(title(k))+'"><div class="cap"><h3>'+word(i)+' · '+esc(title(k))+'</h3>'+pick(id,true)+'</div><p>'+ext(a[4],a[3])+'</p>'+noteBox(id)+'<div class="line"><small>'+t('写下笔记即自动加入情绪板。','Adding a note saves this image.')+'</small>'+btn('close',t('完成','Done'),'pill end')+'</div></div>');
}
function textForAI(request=false){
  const lines=[t('# 我的情绪板','# My moodboard'),brief,''];
  if(request) lines.push(t('想要的感觉','Feelings')+' · '+selected.map(word).join(' / '),modes()[mode],'');
  for(const [i,ids] of groups()){
    lines.push('## '+word(i));
    for(const id of ids){
      const k=id.split(':')[1],a=art[k];
      lines.push('- '+title(k)+' · '+a[3],'  '+a[4]);
      if(entries[id]) lines.push('  '+entries[id].replaceAll('\n','\n  '));
    }
    lines.push('');
  }
  if(request)lines.push(t('请按感觉分组，跨媒介找真实作品，打开原作确认画面并附出处。只在合适时穿插同类案例。先给我看图，等我选完再继续。','Group real references by feeling. Look across media, verify the images and cite sources. Add examples in my medium only when they fit. Show me the pictures and wait for my picks.'));
  return lines.join('\n');
}
function preview(request){
  show('<h2>'+t('复制给 AI','Copy for AI')+'</h2><textarea id="export" class="preview" rows="12" readonly>'+esc(textForAI(request))+'</textarea>'+btn('clipboard',t('复制','Copy'),'pill dark'));
}
document.addEventListener('input',e=>{
  const id=e.target.dataset.note;
  if(!id) return;
  if(id==='brief') brief=e.target.value;
  else {
    entries[id]=e.target.value;
    if(modal.open){
      nav();
      modal.querySelector('[data-do=pick]').outerHTML=pick(id,true);
    }
  }
  e.target.nextElementSibling.textContent=e.target.value;
  save();
});
modal.addEventListener('close',()=>{modal.innerHTML='';render()});
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-do]');
  if(!b)return;
  const id=b.dataset.key,i=Number(id);
  switch(b.dataset.do){
    case 'language':
      lang=1-lang;
      url.searchParams.set('lang',t('zh','en'));
      try {history.replaceState(null,'',url)} catch {}
      break;
    case 'share':share();return;
    case 'keep':
      for(const key of shared) entries[key] ??= '';
      dismissShared();board=true;window.scrollTo(0,0);break;
    case 'find':case 'board':
      if(shared.length) dismissShared();
      board=b.dataset.do==='board';window.scrollTo(0,0);break;
    case 'word':selected=selected.includes(i)?selected.filter(x=>x!==i):[i,...selected];break;
    case 'mode':mode=i;break;
    case 'more':expanded.has(i)?expanded.delete(i):expanded.add(i);break;
    case 'pick':
      if(Object.hasOwn(entries,id))delete entries[id];else entries[id]='';
      if(modal.open){save();modal.close();return}
      break;
    case 'detail':detail(id);return;
    case 'close':modal.close();return;
    case 'sources':show('<h2>'+t('原作索引','Source index')+'</h2>'+originals());return;
    case 'ask':show('<h2>'+t('写下找图需求','Write a brief')+'</h2>'+briefBox()+
      '<p class="help">'+t('这里有十组现成参考。想找其他感觉，把需求带给能联网看图的 AI。','This demo has ten curated groups. Take your brief to an AI with web and image access for a fresh search.')+'</p>'+btn('request',t('生成找图文字','Prepare request'),'pill dark'));return;
    case 'request':preview(true);return;
    case 'copy':preview(false);return;
    case 'clipboard':
      $('export').select();
      try {await navigator.clipboard.writeText($('export').value);b.textContent=t('已复制','Copied')}
      catch {b.textContent=t('请手动复制所选文字','Copy the selected text manually')}
      return;
    case 'download':{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([textForAI()],{type:'text/markdown;charset=utf-8'}));
      a.download='moodboard.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
      return;
    }
    case 'print':
      await Promise.all([...document.querySelectorAll('.item img')].map(img=>{img.loading='eager';return img.decode().catch(()=>{})}));
      window.print();return;
  }
  save();render();
});
render();
