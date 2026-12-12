'use strict';
// Labels describe these studies, not fixed definitions of the movements.
// The two numeric columns describe the Chinese mobile and presentation examples.
const studies=[
  {
    id:'swiss',weights:['700 · 800 · 700 · 700', '700 · 800 · 700 · 800'],name:['Swiss Style','瑞士风格'],colors:['#FF3D23','#101111','#FFFDF4'],
    parts:[
      ['Let time lead. Align the route name against the big number on an asymmetric grid.','先让人读到时长。大数字占一侧，路线名沿另一条轴线排。'],
      ['Use a tight, bold grotesk with lining figures.','紧排粗黑体，数字等高，单位缩小。'],
      ['Vermilion field, black type, white reserved for action text.','朱红铺底，黑字传递信息，白字只给主按钮。'],
      ['Build the image from a numeral, a rule and a directional arrow.','用数字、分隔线和箭头组成主图，省去场景插画。']
    ],
    fonts:'Arial Bold · PingFang SC / Microsoft YaHei',ui:'90 → 272/284 · 46/54 · 22/30 · 21/28',deck:'90 → 414/420 · 79/92 · 28/40 · 24/32',
    checks:[['Keep a 20 px margin. At three digits, shrink the numeral before moving the unit.','左右各 20 px。把 90 换成 120，缩小数字，保住单位和路线名。'],['Keep a 40 pt margin. With a longer route, wrap inside the right column.','两侧 40 pt。路线名变长只在右栏换行，时长和路线的先后关系保持不变。']]
  },
  {
    id:'iris',weights:['700 · 700 · 500 · 700', '700 · 500 · 500'],name:['Art Nouveau','新艺术运动'],colors:['#003934','#FFD98A','#FFFDF4','#BA8D43'],
    parts:[
      ['Nest the title in an ornamental cartouche. Reflect the arch of the bridge in the frame.','用曲线框住居中的标题。画里的拱桥和边框相互呼应。'],
      ['Space out a high-contrast serif like a title in a book.','用笔画粗细分明的宋体，拉开字距，像书的扉页。'],
      ['Deep teal panels with warm gold accents and ivory type.','深孔雀绿做底，暖金画轮廓，象牙白写路线。'],
      ['Let irises and curling stems grow into the frame.','让鸢尾花茎沿画框生长，花瓣和水纹一起转弯。']
    ],
    fonts:'Georgia · Songti SC / SimSun',ui:'32/42 · 21/30 · 16/24 · 18/26',deck:'66/84 · 30/44 · 20/30',
    checks:[['Leave 28 px around type. Keep the text panel clear when changing flowers.','文字离框至少 28 px。换花材时保留完整的标题区和按钮。'],['Frame the left 420 pt. Let the right square hold the illustration.','左侧 420 pt 放标题框，右侧方幅放整张画。新插画的枝叶不能压住文字。']]
  },
  {
    id:'pop',weights:['900 · 900 · 900 · 900', '900 · 900 · 900'],name:['Pop Art','波普艺术'],colors:['#FFF100','#101111','#FF2875','#00DFFF'],
    parts:[
      ['Tilt the headline into a burst. Let the shoe break the edge.','标题斜插进爆炸形，鞋底冲出画框。'],
      ['Use bold compressed letters with black outlines and offset shadows.','字形粗而紧，黑边加硬投影，像漫画里的拟声词。'],
      ['Use lemon yellow and hot pink for energy. Cyan singles out the action.','柠檬黄配亮粉，青色标记能点的地方，黑色描边。'],
      ['Enlarge an everyday object with halftone dots and speed lines.','放大一只日常的鞋，用印刷网点和速度线表现踩水瞬间。']
    ],
    fonts:'Impact · PingFang SC Heavy / Microsoft YaHei Bold',ui:'45/56 · 58/70 · 22/30 · 22/30',deck:'96/118 · 39/54 · 29/40',
    checks:[['Keep the action level with a 55 px panel. Check text over the dots at phone size.','按钮保持水平，底板高 55 px。缩小后仍要分清标题描边和网点。'],['Keep numbers in a separate solid box. A new subject must leave the type readable.','数字用单独的实色底板。换主角后，缩到四分之一确认标题轮廓仍完整。']]
  },
  {
    id:'ink',weights:['700 · 500 · 700 · 700', '700 · 500 · 500'],name:['Ink Wash','中国水墨'],colors:['#F4EBDF','#25241E','#AC2F1B'],
    parts:[
      ['Keep open water between the type and the pine. Offset two vertical columns in Chinese.','题字与松树之间保留整片水面。中文排成错落的两列。'],
      ['Use a Song typeface with generous leading. English reads horizontally.','宋体题字放宽行距，竖排从右向左读，英文改横排。'],
      ['Paper, diluted ink and a single vermilion seal.','纸白和浓淡墨色之间，只留一处朱红印记。'],
      ['Use distant washes, a dry brush in the foreground and a tiny boat for scale.','远山用淡墨晕开，近松用干笔。小舟交代空间尺度。']
    ],
    fonts:'Songti SC / SimSun · Georgia',ui:'42/51 · 18/25 · 21/32 · 19/28',deck:'73/85 · 28/42 · 22/32',
    checks:[['Keep the action at least 44 px high. Move long lines away from dark ink.','底部保留至少 44 px 的操作区。长文案若靠近浓墨，移到留白处。'],['Keep the left third open. Test a longer title without covering the boat.','左侧约三分之一留给题字。换成长标题时分列，保留小舟和水面。']]
  },
  {
    id:'chrome',weights:['900 · 800 · 500 · 800', '900 · 700 · 500'],name:['Y2K','千禧美学'],colors:['#050316','#B4F4FF','#9281F6','#F0EFFF'],
    parts:[
      ['Float one object above a horizon. Echo its direction in the title.','让主物悬在地平线上方，标题沿物体前进的方向倾斜。'],
      ['Slant a heavy sans serif. Set data upright in a monospaced face.','粗黑体标题向前倾，数字用直立的等宽体。'],
      ['Midnight blue with icy cyan lettering and violet highlights.','午夜蓝铺底，冰青写信息，紫色和银白留给高光。'],
      ['Render the shoe as liquid chrome with a single orbital trail.','把同一只鞋处理成液态铬，轮廓带冷光，外面绕一道轨迹。']
    ],
    fonts:'Arial Black · PingFang SC / Microsoft YaHei · Menlo / Consolas',ui:'50/62 · 31/40 · 17/24 · 20/28',deck:'102/118 · 39/52 · 24/34',
    checks:[['Use a 56 px action. Put the facts on a dark strip, clear of the highlights.','按钮高 56 px。数据落在纯深色上，避开鞋面的反光。'],['Keep 55 pt outer margins for facts. Give numbers a flat fill on a projector.','数据离外缘至少 55 pt。投影时数字用纯色，标题可改用银白填充。']]
  },
  {
    id:'bauhaus',weights:['800 · 700 · 600 · 700', '800 · 700 · 700'],name:['Bauhaus','包豪斯'],colors:['#F4E7CA','#1644A4','#E94C2B','#F8BF14'],
    parts:[
      ['Divide a square into a sun, a slope and a bridge. Keep the type outside it.','把方形画幅分成太阳、斜坡和拱桥三块。文字落在图形之外。'],
      ['Use simple bold sans serif type with a lowercase wordmark.','无衬线粗体搭配小写字标。标题左齐，数字按组排列。'],
      ['Warm paper with flat red, blue and yellow fields.','暖纸色留白，大块红黄蓝纯色区分图形。'],
      ['Turn the river landscape into circles, triangles and nested arches.','用圆、三角和层层半圆抽象出河岸与桥。']
    ],
    fonts:'Arial Bold · PingFang SC / Microsoft YaHei',ui:'42/52 · 21/30 · 17/24 · 21/28',deck:'81/98 · 37/48 · 25/34',
    checks:[['Use 20 px margins below the square. Keep the grid intact with a different landmark.','方图下左右各 20 px。换成另一座地标时，仍能用几何块拼出轮廓。'],['Use a 420 pt text column. Keep the main geometric motif legible at thumbnail size.','正文区约 420 pt。新图形缩到缩略图后仍能分辨轮廓。']]
  }
];
