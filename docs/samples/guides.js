/* The numbers describe these examples only. The original paintings are linked below. */
const guides={
 ui:{
  title:['Halfday · Mobile UI','半日散步 · 产品 UI'],
  client:['A route planner for a free afternoon. Start with a view and a walking time.','一款帮人决定周末去哪走走的新产品。先看风景和时长，再决定要不要出门。'],
  quote:['“I like how nobody in the boat seems to be in a hurry.”','「喜欢船上这两个人一下午都不着急的感觉。」'],
  source:['Manet · Boating','马奈《划船》'],id:436947,
  logic:['That pause becomes one image and one primary action. The picture can change between routes.','把“不着急”落实到信息层级。先展示一条路线，保留一个主要动作。换城市时可以换图。'],
  palette:[['FBF8EF','Canvas','底色'],['173B3D','Text','正文'],['105960','Action','主动作'],['AA4023','Alert','提醒'],['DBE8E2','Saved','已保存'],['526760','Note','说明']],
  font:['Arial → PingFang SC → Microsoft YaHei → sans-serif. CSS px, size / line height.','Arial → 苹方 → 微软雅黑 → 系统无衬线。字号与行高均为 CSS px。'],
  scale:[['Page title','页标题','28 / 36','700'],['Section','分组标题','20 / 28','700'],['Body','正文','16 / 26','400'],['Button','按钮','16 / 24','700'],['Note','说明','14 / 22','400']],
  rules:[
   ['Spacing','栅格与间距','390 px reference width, 20 px margins, a 4 px base unit. Use 8 px between text roles, 16 px between blocks and 24 px between sections. Cap the reading column at 480 px.','以 390 px 为基准，左右各 20 px，基础间距 4 px。文字层级之间留 8 px，区块内 16 px，分组之间 24 px。宽屏阅读列最多 480 px。'],
   ['Image & icon','图像和图标','Use a 16∶9 view with 12 px corners. Keep the face or landmark in frame. Use 20 px outline icons with 1.5 px strokes, always paired with action text.','主图 16∶9，圆角 12 px，保留人物或地标。图标采用 20 px 线框、1.5 px 线宽，主要动作配文字。'],
   ['Primary action','按钮状态','Minimum height 48 px, radius 12 px. White on teal, pressed #0C383D. Add a 3 px focus outline. A saved action gets a soft fill and a text label. Disable during save. On failure, explain and offer retry.','主按钮至少高 48 px，圆角 12 px，深青底白字，按下变 #0C383D。键盘焦点描边 3 px。保存中禁用，成功用浅底和文字确认，失败写明原因并提供重试。'],
   ['Long content','长文案与动效','Wrap longer titles and let the action move down. Keep the time visible. Switch instantly between saved and unsaved. Avoid autoplay.','长标题自然换行，按钮随内容下移，时长不能被挤掉。收藏状态即时切换，不自动播放。']
  ],
  check:['Switch from the route to its details. At 320 px, can you read the duration, save, undo and return without horizontal scrolling?','从推荐页进入详情。切到 320 px 宽度，检查时长、保存、撤销和返回能否完整使用，页面不能左右滚动。'],
  open:['The photo, destination and order of stops can change. Confirm route accuracy separately.','路线图、地点和站点顺序由内容决定。示例路线为虚构，真实路线需另行实测。']
 },
 ppt:{
  title:['Halfday · Product pitch','半日散步 · 立项提案'],
  client:['Bring the product to a review meeting. The decision is whether to prototype a single route.','把同一个产品带到立项会。让听众在五页里看懂为什么先试一条路线。'],
  quote:['“Keep the breathing room, but let the takeaway lead.”','「保留河边的松弛感，开会时要一眼看到结论。」'],
  source:['Seurat · Study for La Grande Jatte','修拉《大碗岛的星期天下午》习作'],id:437658,
  logic:['Keep the paper and teal palette. Trade tap targets for large headlines and directly labeled charts.','沿用纸色和深青色，把手机上的操作层级改成投影时能读清的标题、关键数字和图表。'],
  palette:[['FBF8EF','Paper','纸色'],['173B3D','Text','正文'],['105960','Theme','主题'],['AA4023','Focus','重点'],['9CBAB5','Series','对照'],['526760','Note','注释']],
  font:['Microsoft YaHei for Chinese, Arial for numerals. Substitute PingFang SC or Hiragino Sans GB and recheck breaks. Size / line height in pt.','中文用微软雅黑，数字用 Arial。缺字时整套替换为苹方或冬青黑体，再检查换行。字号和行距均为 pt。'],
  scale:[['Cover & close','封面与收尾','56 / 72','700'],['Key number','关键数字','48 / 64','700'],['Headline','页标题','34 / 46','700'],['Body','正文','22 / 34','400 / 700'],['Label','数据标签','16 / 24','400 / 700'],['Source','来源','14 / 20','400']],
  rules:[
   ['Slide grid','画布和对齐','16∶9, 960 × 540 pt. 48 pt side margins, an 864 pt content column. For a process, use three 272 pt columns with 24 pt gutters. Keep the headline at y=80 pt on body slides.','16∶9，960 × 540 pt。两侧各 48 pt，内容区 864 pt。流程页分三列，每列 272 pt，列间 24 pt。内页标题框从顶部 80 pt 开始。'],
   ['Five layouts','五种版式','Cover with a half-bleed image. Then a claim and an image, a three-step process, an evidence chart, and a single next decision. Duplicate the matching slide.','封面图占右半幅。图文页左图右文，流程页并列三步，数据页左图表右结论，决策页用深底收尾。新增一页时复制对应页型。'],
   ['Evidence','数据表达','Start comparison bars at zero. Use #9CBAB5 and #6E9B99 for context. Accent one series or point and label values directly. Beneath the rule at y=479 pt, name the period, sample, unit and source.','比较柱从零开始，对照色用 #9CBAB5 和 #6E9B99，仅重点数据用砖红。直接标数字。在 479 pt 分隔线下方注明周期、样本、单位与来源。'],
   ['Pacing','图文密度','One takeaway per page. Split a crowded slide before shrinking text. Use a still cut. Keep photo credits attached to each image.','每页一个判断。标题超过一行或正文需要缩小时，先删减或拆页。直接切页，图片旁保留出处。']
  ],
  check:['Duplicate slide 4, edit the chart data and update the headline and callout together. Check it in slideshow mode and in the exported PDF.','复制第 4 页，编辑原生图表数据，同时改旁边的分子、分母和结论。放映和导出 PDF 各检查一次。'],
  open:['The proposed story and artwork can change. The deck is in Chinese. All numbers are fictional.','叙事顺序和插图可换。下载的是中文示例，数字均为演示数据，需替换。']
 },
 room:{
  title:['A reading corner · Finishes','窗边阅读角 · 软装选材'],
  client:['Two square metres by the window. Keep the old chair and make room to read after dark.','假设窗边有两平方米，想保留旧椅子，白天能看书，晚上也愿意坐一会儿。'],
  quote:['“It’s the light on the cloth I like. I don’t need that same table.”','「喜欢的是布上那层柔和的光，桌子不一定要一样。」'],
  source:['Cézanne · Still Life with Apples','塞尚《苹果与一盆樱草》'],id:435882,
  logic:['Separate matte surfaces from color. Choose a low-sheen finish before choosing a shade of green.','先把反光控制住，再选颜色。暖白留给墙，浅木落在桌面，绿色只放在可换的织物上。'],
  palette:[['EFE7D6','Plaster','暖白墙'],['C9AC83','Oak','橡木'],['D8CEB9','Linen','亚麻'],['54674F','Cushion','靠垫'],['484239','Metal','灯具']],
  rules:[
   ['Distribution','色彩和面积','Try 65% warm neutrals, 25% light timber, 10% green or dark accents by visible area. Screen values are for discussion only.','按视觉面积先试 65% 暖白与米色、25% 浅木、10% 绿色与深色。屏幕色值只作沟通，采购以现场实物为准。'],
   ['Samples','材质和表面','Compare matte wall paint on an A3 board, two light wood samples and a 30 × 30 cm washed linen swatch. Look for glare at seated height.','墙面先做 A3 哑光小样。比两块低光泽浅木和一块 30 × 30 cm 水洗亚麻。坐下来检查窗光是否在桌面形成刺眼反射。'],
   ['Light','灯光和时间','Check morning and late afternoon daylight. At night trial a shaded 3000 K reading lamp. Move it until there is no page glare or hand shadow.','上午和傍晚各看一次自然光。夜间试带遮光罩的 3000 K 阅读灯，调整位置直到书页没有明显眩光或手影。'],
   ['Scale','家具和动线','Measure window sill, chair, door swing and clear passage. Mark the footprint of a 38 cm side table with tape. If the passage feels tight, try a narrower one.','先量窗台、原椅、门扇开启范围和过道净宽。用纸胶带试摆直径 38 cm 边几。挡路就缩小桌面，不按示意图直接订货。'],
   ['Substitution','材料替换','If oak is unavailable, try matte ash. If linen scratches, compare cotton-linen in the same light. Match sheen and hand feel before matching color.','缺橡木时比较哑光白蜡木，亚麻扎手时试棉麻。替换时先比光泽和触感，再比色差。']
  ],
  check:['Sit and read under both lighting conditions. Compare the alternate material beside the real chair before ordering.','带木样和布样到现场。白天与晚上各坐下读一会儿，检查反光、开门、取书和通行，再决定是否接受替代材料。'],
  open:['Exact dimensions, product codes and cost await measurement and quotes. This is a styling study.','家具尺寸、物料编号和预算等现场实测与报价后再定。示意图仅用于软装沟通。']
 }
};
