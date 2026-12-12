# 共创情绪板

[English](README.md) · [直接选图](https://buttonsprite.github.io/visual-direction-moodboard/?lang=zh) · [下载 Skill](#安装)

**说不清喜欢什么风格的时候，先看几张图。**

假如要拍一条关于夏天的短片，你想起的是在船上耗掉的一整个下午，风吹过麦田，还是天还没黑，街边的灯就亮了？

[![点开选图，看看马奈、梵高和修拉笔下的三种夏天](docs/zh.jpg)](https://buttonsprite.github.io/visual-direction-moodboard/?lang=zh)

[**用大都会艺术博物馆的九幅画，做一张自己的情绪板 →**](https://buttonsprite.github.io/visual-direction-moodboard/?lang=zh) 不用登录或安装。点 ＋ 选图，打开「我的情绪板」，可以写下喜欢的细节、复制给创作者，或打印为 PDF。选择只保存在当前浏览器。[作品出处](docs/credits.md)

## 只要选出你想留下的感觉

网页里是固定的九幅画。装好 Skill 后，AI 会根据你的需求去找真实作品。你可以挑图，可以只喜欢某个细节，也可以说「都不太对，再找找」。

比如看到第一张，你可能会说：

> 我喜欢船上这两个人好像一下午都没别的事。就算全片都在城里拍，我也想留下这种不着急的感觉。

把选中的图、出处和这几句话交给摄影师、设计师或另一个模型，就可以开始创作了。要用什么镜头、什么颜色、怎么排版，留给接手的人或模型发挥。

| 想做什么 | 可以这样开口 |
| --- | --- |
| 婚礼 | 想像在朋友家吃顿饭。先陪我看看不同的聚会是什么感觉。 |
| 装修 | 很喜欢这间厨房的早晨，说不清是木头好看，还是光好看。 |
| 摄影 | 想拍两个人聊到一半，刚好有人按下快门的那种照片。 |
| 视频 | 想在一座特别忙的城市里，拍一个很慢的夏天。 |
| 产品 | 想让旅行 App 有点像翻一本用了好几年的手账。 |

## 安装

[中文 ZIP](https://github.com/buttonsprite/visual-direction-moodboard/releases/download/v0.2.0/visual-direction-moodboard-zh-v0.2.0.zip) · [English ZIP](https://github.com/buttonsprite/visual-direction-moodboard/releases/download/v0.2.0/visual-direction-moodboard-v0.2.0.zip) · [全部下载](https://github.com/buttonsprite/visual-direction-moodboard/releases/tag/v0.2.0)

选一个语言版本，解压后把 `visual-direction-moodboard` 文件夹放进 Agent 的技能目录。Codex 默认用 `~/.codex/skills/`，设置过 `CODEX_HOME` 时用 `$CODEX_HOME/skills/`。Claude Code 用 `~/.claude/skills/`。升级前先保留自己的改动。重新加载后可以试试这句。

> 用 visual-direction-moodboard 陪我找婚礼的感觉。我想像跟朋友吃一顿很长的午饭。先帮我找些真实的图，看看这句话可以有几种理解，等我选完再整理。

找新参考需要 Agent 能搜索和看图，也可以直接提供你已有的图。在对话里看编号图片就能选。有本地文件和 Python 3.9 以上版本时，还可以[生成离线选图页](zh/references/deliverable-templates.md)。如果 Agent 看不到你在网页上的选择，复制给它即可。

[中文 Skill](zh/SKILL.md) · [一起看图的方法](zh/references/standard-workflow.md) · [之前做过的唱片封面探索](examples/photo-to-cover.md) · [分享案例和反馈](https://github.com/buttonsprite/visual-direction-moodboard/issues)

这是[按钮精的生活实验](https://github.com/buttonsprite)之一。如果以后还想用，欢迎点个 Star 收藏。

代码和 Skill 采用 [MIT 许可](LICENSE.txt)。[演示作品](docs/credits.md)和[历史案例图片](examples/ASSET-CREDITS.md)各自保留原有的授权条件。
