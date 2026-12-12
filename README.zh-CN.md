# 共创情绪板

[English](README.md) · [试用产品 UI](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=zh#ui) · [翻看立项 PPT](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=zh#ppt) · [下载 Skill](#安装)

**「我喜欢画里这两个人，一下午都不着急。」做一款散步 App 时，这句话能帮我们决定什么？**

「半日散步」的首页先给一条路线、一个主要动作。到了立项会上，沿用纸色和深青色，一页只讲一个判断。两边有同一种从容，手机上要点的按钮和投影上要读的字，各有各的尺寸。

[![半日散步的产品界面与立项 PPT，使用同一幅马奈的画和两套字号](docs/work-zh.jpg)](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=zh#ui)

## 三份可以带走的设计规范

| 工作场景 | 选定风格后，要把什么写清楚 | 换个内容试一次 |
| --- | --- | --- |
| [新产品 UI](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=zh#ui) | 390 px 画布，中文优先用苹方，回退到微软雅黑。页标题 28/36 px，正文 16/26 px。配色用途、留白和按钮状态见 [CSS](docs/samples/halfday.css)。 | 把路线名加长，在窄屏上查看详情、保存和撤销。 |
| [立项 PPT](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=zh#ppt) | 16∶9，微软雅黑配 Arial。封面 56 pt，页标题 34 pt，正文 22 pt。看[五页示例](https://buttonsprite.github.io/visual-direction-moodboard/samples/halfday.pdf)里的对齐、图表和来源。 | [下载可编辑 PPT](https://buttonsprite.github.io/visual-direction-moodboard/samples/halfday.pptx)，换掉第 4 页的模拟数据，再改旁边的结论。 |
| [窗边阅读角](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=zh#room) | 墙面、木材和织物的比例与光泽，白天和夜间的灯光，家具尺寸与替代材料。 | 切换日夜示意，再把样板带到现场，看反光、试通行。 |

每个案例都能下载 Markdown 规范。上面的数值是这三个示例的建议。从案例点「去选图」就能试着改方向。做自己的项目时，先选出想保留的细节，说明哪些必须一致，哪些可以交给下一位创作者。

## 用自己的想法试试

[从大都会艺术博物馆的九幅画里选图](https://buttonsprite.github.io/visual-direction-moodboard/?lang=zh)。点 ＋，打开「我的情绪板」，把需求改成自己的项目，写下喜欢的细节。可以只复制方向说明，也可以选择 UI、PPT 或装修规范，复制给 AI 继续做。选择保存在当前浏览器，网页使用固定案例，不调用模型。[作品出处](docs/credits.md)

装好 Skill 后，可以让 AI 针对你的项目找真实作品，等你选完，再按[设计规范指南](zh/references/style-guide.md)整理。只想给婚礼、摄影或视频定调时，带走参考图、出处和几句原话就够了。

## 安装

[中文 ZIP](https://github.com/buttonsprite/visual-direction-moodboard/releases/download/v0.3.0/visual-direction-moodboard-zh-v0.3.0.zip) · [English ZIP](https://github.com/buttonsprite/visual-direction-moodboard/releases/download/v0.3.0/visual-direction-moodboard-v0.3.0.zip) · [全部下载](https://github.com/buttonsprite/visual-direction-moodboard/releases/tag/v0.3.0)

选一个语言版本，解压后把 `visual-direction-moodboard` 文件夹放进 Agent 的技能目录。Codex 默认用 `~/.codex/skills/`，设置过 `CODEX_HOME` 时用 `$CODEX_HOME/skills/`。Claude Code 用 `~/.claude/skills/`。升级前先保留自己的改动。重新加载后可以试试这句。

> 用 visual-direction-moodboard 帮我为一款周末散步 App 找几种视觉方向。先看真实参考，等我选。选好后，分别给手机界面和立项 PPT 写规范。标出我选了什么、哪些是你的建议，以及下一页怎样检查。

找新参考需要 Agent 能搜索和看图，也可以直接提供你已有的图。在对话里看编号图片就能选。有本地文件和 Python 3.9 以上版本时，还可以[生成离线选图页](zh/references/deliverable-templates.md)。如果 Agent 看不到你在网页上的选择，复制给它即可。

[中文 Skill](zh/SKILL.md) · [一起看图的方法](zh/references/standard-workflow.md) · [之前做过的唱片封面探索](examples/photo-to-cover.md) · [分享案例和反馈](https://github.com/buttonsprite/visual-direction-moodboard/issues)

这是[按钮精的生活实验](https://github.com/buttonsprite)之一。如果以后还想用，欢迎点个 Star 收藏。

代码和 Skill 采用 [MIT 许可](LICENSE.txt)。[演示作品](docs/credits.md)和[历史案例图片](examples/ASSET-CREDITS.md)各自保留原有的授权条件。
