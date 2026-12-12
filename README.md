# Visual Direction Moodboard

[中文](README.zh-CN.md) · [Try the mobile UI](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=en#ui) · [Browse the pitch deck](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=en#ppt) · [Get the Skill](#install)

**“I like how nobody in the boat seems to be in a hurry.” What would that mean for a walking app?**

In Halfday it means one walk and one main action on the first screen. The pitch keeps the warm paper and deep teal, with one idea per slide. The type changes when the screen moves across the room.

[![Halfday mobile UI and pitch deck with the same Manet painting and different type scales](docs/work-en.jpg)](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=en#ui)

## Three style guides to try

| Project | What the guide covers | Test it on something new |
| --- | --- | --- |
| [Mobile UI](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=en#ui) | A 390 px viewport. Arial with Chinese fallbacks. Title 28/36 px, body 16/26 px. Color roles, spacing and button states in [CSS](docs/samples/halfday.css). | Try a longer route name on a narrow screen. Open the route, save it and undo. |
| [PowerPoint](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=en#ppt) | A 16∶9 pitch in Microsoft YaHei and Arial. Cover 56 pt, slide title 34 pt, body 22 pt. [See the five layouts in Chinese](https://buttonsprite.github.io/visual-direction-moodboard/samples/halfday.pdf). | [Get the editable deck](https://buttonsprite.github.io/visual-direction-moodboard/samples/halfday.pptx). Replace the fictional chart data on slide 4 and rewrite the takeaway. |
| [Reading corner](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=en#room) | How to distribute color, compare wood and fabric, test lighting and choose substitutes. | Switch between day and night sketches. Check real samples for glare and measure clearance on site. |

Each example includes a downloadable Markdown guide. Click **Pick references** to explore another direction for that project. The numbers belong to these examples. Decide which details matter for your project and what the next person or model can change.

## Try your own brief

[Pick from nine works at The Met](https://buttonsprite.github.io/visual-direction-moodboard/?lang=en). Tap **+**, open **My board**, change the brief and note the details you like. Copy your direction alone or include a request for a UI, slide or interior guide. Paste it into your AI agent. The page uses fixed examples and makes no model calls. Picks stay in your browser. [Art credits](docs/credits.md).

The Skill helps an agent find real references for your particular project. After you choose, it can write a [style guide](references/style-guide.md). For a wedding, photo shoot or video, the pictures, sources and your own words may be all you need.

## Install

[English ZIP](https://github.com/buttonsprite/visual-direction-moodboard/releases/download/v0.3.0/visual-direction-moodboard-v0.3.0.zip) · [中文 ZIP](https://github.com/buttonsprite/visual-direction-moodboard/releases/download/v0.3.0/visual-direction-moodboard-zh-v0.3.0.zip) · [All downloads](https://github.com/buttonsprite/visual-direction-moodboard/releases/tag/v0.3.0)

Unzip the `visual-direction-moodboard` folder into your agent's skills directory. Choose one language. For Codex use `~/.codex/skills/` or `$CODEX_HOME/skills/`. For Claude Code use `~/.claude/skills/`. Keep a copy of local edits if you are upgrading. Reload your agent and try the following request.

> Use visual-direction-moodboard to find real references for a weekend walking app. Let me choose. Then write guides for the mobile UI and pitch deck. Separate my picks from your suggestions and show me how to check the next screen or slide.

The agent needs search and image access to discover references. It can also use images you supply. With local files and Python 3.9+, it can [make an offline gallery](references/deliverable-templates.md). In chat, numbered images work too. Paste your exported notes back into the conversation if the agent cannot see your picks.

## Explore further

[Skill](SKILL.md) · [Working with references](references/standard-workflow.md) · [Past album-cover exploration](examples/photo-to-cover.md) · [Share a case or report an issue](https://github.com/buttonsprite/visual-direction-moodboard/issues)

Part of [Buttonsprite's life experiments](https://github.com/buttonsprite). If this helps you find a direction, a Star makes the project easier to find again.

The Skill and gallery code are [MIT licensed](LICENSE.txt). [Demo art](docs/credits.md) and [earlier example images](examples/ASSET-CREDITS.md) have their own terms.
