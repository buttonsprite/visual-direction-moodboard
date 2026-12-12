'use strict';
// Same route and same facts, with separate compositions for slide and mobile.
const sans='Arial, "PingFang SC", "Microsoft YaHei", sans-serif';
const serif='Georgia, "Songti SC", SimSun, "Noto Serif CJK SC", serif';
const heavy='Impact, "Arial Black", "PingFang SC", "Microsoft YaHei", sans-serif';
const mono='Menlo, Consolas, monospace';
const black='#101111', paper='#fffdf4', gold='#ffd98a', teal='#003934';
function specimen(id,mobile,cn,prefix) {
  const w=mobile?390:960,h=mobile?620:540;
  const pick=(en,zh)=>cn?zh:en;
  const title=pick('Halfday','半日散步'), walk=pick('Riverside','河岸慢行');
  const go=pick('View route','查看路线');
  const distance=pick('3.2 km','3.2 公里'), time=pick('90 min','90 分钟');
  const stats=time+'    /    '+distance;
  let out='';
  function box(x,y,b,l,c,r=0,line='',weight=0){
    out+='<rect x="'+x+'" y="'+y+'" width="'+b+'" height="'+l+'" fill="'+c+'" rx="'+r+'" stroke="'+(line||'none')+'" stroke-width="'+weight+'"/>';
  }
  function disc(x,y,r,c){out+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
  function path(d,c,line='none',weight=0){
    out+='<path d="'+d+'" fill="'+c+'" stroke="'+line+'" stroke-width="'+weight+'"/>';
  }
  function text(x,y,str,size,fill,font=sans,weight=500,align='start',space=0,extra='') {
    out+='<text xml:space="preserve" x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'" style="font-family:'+font.replaceAll('"',"'")+'" font-weight="'+weight+'" text-anchor="'+align+'" letter-spacing="'+space+'" '+extra+'>'+str+'</text>';
  }
  function image(name,x,y,width,height,fit='xMidYMid slice'){
    out+='<image x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" preserveAspectRatio="'+fit+'" href="directions/'+name+'.jpg"/>';
  }
  function start(transform){out+='<g transform="'+transform+'">'}
  function end(){out+='</g>'}
  const mid='middle',endAt='end';
  if(id==='swiss'){
    const red='#ff3d23';
    box(0,0,w,h,red);
    if(mobile) {
      text(20,41,title,23,black,sans,800,'start',-1);
      text(368,40,'HD / 01',15,black,sans,700,endAt);
      box(20,58,350,3,black);
      text(7,305,'90',272,black,sans,700,'start',-18);
      text(370,303,'min',26,black,sans,700,endAt,-1);
      box(20,330,350,2,black);
      text(18,387,walk,46,black,sans,800,'start',-2);
      text(20,427,distance,22,black,sans,700);
      path('M298 357h70v70h-12v-49l-53 53-9-9 53-53h-49Z',black);
      box(20,531,350,65,black);text(39,573,go,21,paper,sans,700);
      text(345,573,'→',27,paper,sans,600,endAt);
    }else{
      text(40,68,cn?'HALFDAY':'HALFDAY   /   01',24,black,sans,800,'start',-1);
      text(917,68,cn?'01   /   06':'3.2 km',24,black,sans,700,endAt);
      box(40,92,880,5,black);
      text(19,465,'90',414,black,sans,700,'start',-34);
      text(455,465,'min',44,black,sans,700,'start',-2);
      text(593,209,title,cn?79:82,black,sans,800,'start',-3);
      box(596,234,324,3,black);
      text(596,282,walk+(cn?'   /   '+distance:''),cn?28:33,black,sans,700);
      path('M792 357h128v128h-23v-89l-93 93-17-17 93-93h-88Z',black);
    }
  }
  if(id==='iris'){
    box(0,0,w,h,teal);
    const cx=mobile?195:210;
    if(!mobile)image('iris',420,0,540,540);
    else image('iris',0,0,390,376);
    const top=mobile?385:18,bottom=mobile?606:522;
    box(14,top,cx*2-28,bottom-top,'none',24,'#cfa760',1.7);
    box(21,top+7,cx*2-42,bottom-top-14,'none',20,'#ba8d43',1);
    function flourish(y,scale) {
      start('translate('+cx+' '+y+') scale('+scale+')');
      for(const a of [-1,1]){
        start('scale('+a+' 1)');
        path('M0 6C23 -44 62 32 100 -4Q121 -21 144 -10Q127 -13 104 0C56 32 27 -27 0 6Z',gold);
        path('M14 2 Q30 -10 49 9 Q34 15 14 2 M65 -4 Q93 -26 105 -18Q90 -4 65 -4',gold);
        end()
      }
      path('M0 -26 Q15 -7 0 6 Q-15 -7 0 -26',gold);disc(0,14,3,gold);end()
    }
    if(mobile){
      flourish(399,.55);
      text(cx,444,title,cn?32:36,gold,serif,700,mid,3);
      text(cx,480,walk,21,paper,serif,700,mid,3);
      text(cx,507,stats,16,paper,serif,500,mid,1);
      box(68,529,254,49,gold,25);
      text(cx,560,go,18,teal,serif,700,mid,3);
    }else{
      flourish(129,1);
      text(cx,197,'H A L F D A Y',22,gold,serif,500,mid,3);
      text(cx,286,title,cn?66:71,gold,serif,700,mid,3);
      text(cx,348,walk,30,paper,serif,500,mid,6);
      text(cx,401,stats,20,gold,serif,500,mid,2);
      flourish(457,.53);
    }
  }
  if(id==='pop'){
    const pink='#ff2875', yellow='#fff100';
    box(0,0,w,h,yellow);
    out+='<defs><pattern id="'+prefix+'dot" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3.8" fill="#ff8718"/></pattern></defs>';
    box(0,0,w,h,'url(#'+prefix+'dot)');
    function shout(x,y,value,size,angle){
      start('translate('+x+' '+y+') rotate('+angle+') skewX(-10)');
      for(const [offset,color] of [[9,black],[0,paper]]){
        text(offset,offset,value,size,color,heavy,900,mid,-1,'stroke="#101111" stroke-width="'+Math.round(size*.151)+'" paint-order="stroke" stroke-linejoin="round"');
      }end()
    }
    if(mobile){
      image('pop',0,0,390,390);
      path('M-10 405L419 320V459L-10 480Z',pink,black,6);
      shout(116,78,title,cn?45:49,-8);
      shout(193,442,walk,cn?58:56,-7);
      text(195,515,stats,22,black,sans,900,mid,1);
      box(36,544,327,55,black,2);box(29,537,327,55,'#00dfff',2,black,5);
      text(192,573,go+'  →',22,black,sans,900,mid);
    }else{
      image('pop',420,0,540,540);
      path('M0 52L204 87L337 0L330 88L516 31L451 141L555 139L444 236L527 314L365 303L404 415L265 354L139 418L153 333L0 373Z',pink,black,9);
      shout(248,232,title,cn?96:112,-9);
      start('rotate(-8 226 291)');
      box(81,265,301,65,'#00e1ff',0,black,6);text(231,310,walk,39,black,heavy,900,mid,1);end();
      start('rotate(-6 223 459)');box(41,420,379,69,paper,0,black,6);text(229,465,stats,29,black,sans,900,mid);end()
    }
  }
  if(id==='ink'){
    const ink='#25241e', seal='#ac2f1b';
    box(0,0,w,h,'#f4ebdf');
    const edge=prefix+'mist';
    out+='<defs><linearGradient id="'+edge+'" x2="'+(mobile?'0%':'100%')+'" y2="'+(mobile?'100%':'0%')+'"><stop stop-color="#f4ebdf"/><stop offset="1" stop-color="#f4ebdf" stop-opacity="0"/></linearGradient></defs>';
    if(mobile) {
      image('ink',-85,132,488,488);
      box(0,132,390,96,'url(#'+edge+')');
    }else{
      image('ink',324,-48,636,636);
      box(324,0,134,h,'url(#'+edge+')');
    }
    if(mobile){
      if(cn)Array.from(title).forEach((s,i)=>text(112,100+i*51,s,42,ink,serif,700,mid));
      else text(31,95,title,45,ink,serif,500,'start',0,'font-style="italic"');
      if(cn)Array.from(walk).forEach((s,i)=>text(66,126+i*25,s,18,ink,serif,500,mid));
      else text(33,141,walk,23,ink,serif,500);
      box(56,cn?227:165,19,19,seal,2);
      text(33,398,time,21,ink,serif,700);text(33,430,distance,21,ink,serif,700);
      box(32,562,156,1,ink);
      text(34,589,go,19,ink,serif,700,'start',2);text(350,589,'→',25,ink,serif,500,endAt);
    }else{
      if(cn){
        Array.from(title).forEach((s,i)=>text(243,136+i*85,s,73,ink,serif,700,mid));
        Array.from(walk).forEach((s,i)=>text(141,177+i*42,s,28,ink,serif,500,mid));
        box(127,339,29,30,seal,3);text(141,362,'行',20,paper,serif,700,mid);
      }else{
        text(80,222,title,92,ink,serif,500,'start',-2,'font-style="italic"');
        text(84,275,walk,33,ink,serif,500,'start',5);box(285,250,25,25,seal,2);
      }
      text(81,475,stats,22,ink,serif,500,'start',3)
    }
  }
  if(id==='chrome'){
    const ice='#b4f4ff';
    out+='<defs><linearGradient id="'+prefix+'silver" x1="0%" x2="0%" y1="0%" y2="100%"><stop stop-color="#fff"/><stop offset=".38" stop-color="#c5ccfa"/><stop offset=".5" stop-color="#9281f6"/><stop offset=".53" stop-color="#4a4185"/><stop offset=".72" stop-color="#baedff"/><stop offset="1" stop-color="#eee6ff"/></linearGradient><linearGradient id="'+prefix+'dark"><stop stop-color="#050316"/><stop offset="1" stop-color="#050316" stop-opacity="0"/></linearGradient></defs>';
    box(0,0,w,h,'#050316');
    const silver='url(#'+prefix+'silver)';
    function speed(x,y,size){
      start('translate('+x+' '+y+') skewX(-16) scale(1.09 1)');
      text(0,0,cn?title:'HALFDAY',size,silver,sans,900,'start',-2,'stroke="#d5f7ff" stroke-width="1.6"');
      end()
    }
    if(mobile){
      image('chrome',0,53,390,390);
      text(25,34,'HD  /  01',14,ice,mono,500,'start',2);
      text(366,36,'✦',22,ice,sans,500,endAt);
      speed(24,109,cn?50:48);
      text(22,463,walk,31,'#f0efff',sans,800,'start',-1,'font-style="italic"');
      text(24,501,stats,17,ice,mono,500,'start',1);
      box(23,537,344,56,'#b7e7ff',30,'#fff',2);
      text(195,573,go+'    ↗',20,'#101132',sans,800,mid,1,'font-style="italic"');
    }else{
      image('chrome',405,-5,556,556);
      box(405,0,198,540,'url(#'+prefix+'dark)');
      text(55,74,'H D    /    0 1     +    +    +',22,ice,mono,500);
      speed(39,272,cn?102:95);
      text(55,345,walk,39,'#fff',sans,700,'start',4,'font-style="italic"');
      box(55,423,355,2,ice);
      text(55,472,stats,24,ice,mono,500,'start',2);text(458,475,'✦',34,ice,sans,500);
    }
  }
  if(id==='bauhaus'){
    const cream='#f4e7ca',red='#e94c2b',blue='#1644a4',yellow='#f8bf14';
    box(0,0,w,h,cream);
    function bridge(x,y,k){
      start('translate('+x+' '+y+') scale('+k+')');
      disc(106,111,105,red); path('M211 5H420V215H211Z',yellow);
      path('M210 215L420 5V215Z',black);box(0,216,420,210,blue);
      path('M0 426A210 210 0 0 1 420 426H365A155 155 0 0 0 55 426Z',cream);
      path('M105 426A105 105 0 0 1 315 426H260A50 50 0 0 0 160 426Z',yellow);end()
    }
    if(mobile){
      bridge(0,-5,.929);
      text(18,441,title,cn?42:49,black,sans,800,'start',-2);
      text(20,479,walk,21,black,sans,700);text(20,510,stats,17,black,sans,600);
      box(20,536,350,60,blue);disc(340,566,16,yellow);text(38,575,go,21,paper,sans,700);
    }else{
      bridge(414,-6,1.30);
      text(39,82,'halfday',49,black,sans,700,'start',-2);
      text(39,313,title,cn?81:85,blue,sans,800,'start',-3);
      text(43,373,walk,37,black,sans,700);
      disc(58,472,17,red);text(92,482,stats,25,black,sans,700);
    }
  }
  return '<svg role="img" aria-label="'+[title,walk,stats,mobile?go:''].join(' ')+'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'">'+out+'</svg>';
}
