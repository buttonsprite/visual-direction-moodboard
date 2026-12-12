# 共创情绪板

**[打开情绪板，直接选图 ↗](https://buttonsprite.github.io/visual-direction-moodboard/feel/?lang=zh)**　·　[English](README.md)　·　[安装 Skill](#安装)　·　[离线体验包](https://github.com/buttonsprite/visual-direction-moodboard/releases/download/v0.4.0/visual-direction-moodboard-examples-v0.4.0.zip)

给音乐节做提案，第一张参考图可以是一个还没落地的滑板。

[![跑过街角的人、腾空的滑板、红色舞池和一张波普风试样](docs/feel-zh.jpg)](https://buttonsprite.github.io/visual-direction-moodboard/feel/?lang=zh)

1. **挑几个词。** 比如「潮流」「安静」。先看摄影、建筑、绘画，再按需要穿插 PPT、游戏或 App。点「更多参考」可以去看原作。
2. **只留打动你的部分。** 点右上角的 ＋，在「我的情绪板」写一句「我喜欢快落地的那一刻，鞋和板之间还有一道缝」。
3. **把图发给一起做事的人。** [打开一组示例](https://buttonsprite.github.io/visual-direction-moodboard/feel/?lang=zh#board=0:sport-0,0:gigs-2,1:sea-0)。分享链接只带选图和情绪词。带笔记的版本可存成 PDF，或复制文字和出处给 AI。

网页版有 10 个情绪词、55 张预选参考图。无需登录，选择和笔记保存在当前浏览器。想找新图，点「写下找图需求」，把文字交给能联网看图的 AI。网页本身不调用模型。[图片出处和使用条件](docs/feel/credits.md)

## 选好之后

收集参考可以到这里结束。需要把方向用在工作里，可以先看[同一个项目的六种视觉风格](https://buttonsprite.github.io/visual-direction-moodboard/styles.html?lang=zh)，再看选定风格后，怎样把字号、配色和版式说清楚。也可以[从九幅画里选一个夏天](https://buttonsprite.github.io/visual-direction-moodboard/?lang=zh)。

## 三份可以带走的设计规范

| 工作场景 | 选定风格后，要把什么写清楚 | 换个内容试一次 |
| --- | --- | --- |
| [新产品 UI](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=zh#ui) | 390 px 画布，中文优先用苹方，回退到微软雅黑。页标题 28/36 px，正文 16/26 px。配色用途、留白和按钮状态见 [CSS](docs/samples/halfday.css)。 | 把路线名加长，在窄屏上查看详情、保存和撤销。 |
| [立项 PPT](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=zh#ppt) | 16∶9，微软雅黑配 Arial。封面 56 pt，页标题 34 pt，正文 22 pt。看[五页示例](https://buttonsprite.github.io/visual-direction-moodboard/samples/halfday.pdf)里的对齐、图表和来源。 | [下载可编辑 PPT](https://buttonsprite.github.io/visual-direction-moodboard/samples/halfday.pptx)，换掉第 4 页的模拟数据，再改旁边的结论。 |
| [窗边阅读角](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=zh#room) | 墙面、木材和织物的比例与光泽，白天和夜间的灯光，家具尺寸与替代材料。 | 切换日夜示意，再把样板带到现场，看反光、试通行。 |

每个案例都能下载 Markdown 规范。上面的数值是这三个示例的建议。从案例点「去选图」就能试着改方向。做自己的项目时，先选出想保留的细节，说明哪些必须一致，哪些可以交给下一位创作者。

## 安装

[中文 ZIP](https://github.com/buttonsprite/visual-direction-moodboard/releases/download/v0.4.0/visual-direction-moodboard-zh-v0.4.0.zip) · [English ZIP](https://github.com/buttonsprite/visual-direction-moodboard/releases/download/v0.4.0/visual-direction-moodboard-v0.4.0.zip) · [全部下载](https://github.com/buttonsprite/visual-direction-moodboard/releases/tag/v0.4.0)

选一个语言版本，解压后把 `visual-direction-moodboard` 文件夹放进 Agent 的技能目录。Codex 默认用 `~/.codex/skills/`，设置过 `CODEX_HOME` 时用 `$CODEX_HOME/skills/`。Claude Code 用 `~/.claude/skills/`。升级前先保留自己的改动。重新加载后可以试试这句。

> 用 visual-direction-moodboard 帮我给音乐节提案找参考。想要人群的热闹，也想有夏天傍晚的松弛感。按这两种感觉分别找真实作品，附上出处，先让我选图。

找新参考需要 Agent 能搜索和看图，也可以直接提供你已有的图。在对话里看编号图片就能选。有本地文件和 Python 3.9 以上版本时，还可以[生成离线选图页](zh/references/deliverable-templates.md)。如果 Agent 看不到你在网页上的选择，复制给它即可。

[中文 Skill](zh/SKILL.md) · [一起看图的方法](zh/references/standard-workflow.md) · [之前做过的唱片封面探索](examples/photo-to-cover.md) · [分享案例和反馈](https://github.com/buttonsprite/visual-direction-moodboard/issues)

这是[按钮精的生活实验](https://github.com/buttonsprite)之一。如果以后还想用，欢迎点个 Star 收藏。

代码和 Skill 采用 [MIT 许可](LICENSE.txt)。[演示作品](docs/credits.md)和[历史案例图片](examples/ASSET-CREDITS.md)各自保留原有的授权条件。
