# Visual Direction Moodboard

**[Make a moodboard in your browser ↗](https://buttonsprite.github.io/visual-direction-moodboard/feel/?lang=en)** · [中文](README.zh-CN.md) · [Install the Skill](#install) · [Offline examples](https://github.com/buttonsprite/visual-direction-moodboard/releases/download/v0.4.0/visual-direction-moodboard-examples-v0.4.0.zip)

The first reference for your festival pitch might be a skateboard suspended in midair.

[![A runner, an airborne skateboard, a red dance floor and a pop art slide study, grouped by feeling](docs/feel-en.jpg)](https://buttonsprite.github.io/visual-direction-moodboard/feel/?lang=en)

1. **Pick a feeling.** Explore photos, architecture and paintings. Mix in slides, games or app screens. Open **More references** to visit the original projects.
2. **Save the detail that caught your eye.** Tap **+** and leave a note in **My board**. “I love the split second when the shoes and the board are still apart.”
3. **Share your picks.** [Open a sample board](https://buttonsprite.github.io/visual-direction-moodboard/feel/?lang=en#board=0:sport-0,0:gigs-2,1:sea-0). A share link carries only the images and mood labels. To include notes, print to PDF or copy the text and sources into your AI chat.

Explore 10 feelings and 55 curated images without signing in. Picks and notes stay in your browser. To find new material, use **Write a brief** and take it to an agent with web and image access. The demo makes no model calls. [Image credits and terms](docs/feel/credits.md)

## After choosing

You can stop at the board. For a project that needs a consistent visual language, [compare six directions for the same brief](https://buttonsprite.github.io/visual-direction-moodboard/styles.html?lang=en), then explore the guides below. Or [pick a summer from nine paintings](https://buttonsprite.github.io/visual-direction-moodboard/?lang=en).

## Three style guides to try

| Project | What the guide covers | Test it on something new |
| --- | --- | --- |
| [Mobile UI](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=en#ui) | A 390 px viewport. Arial with Chinese fallbacks. Title 28/36 px, body 16/26 px. Color roles, spacing and button states in [CSS](docs/samples/halfday.css). | Try a longer route name on a narrow screen. Open the route, save it and undo. |
| [PowerPoint](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=en#ppt) | A 16∶9 pitch in Microsoft YaHei and Arial. Cover 56 pt, slide title 34 pt, body 22 pt. [See the five layouts in Chinese](https://buttonsprite.github.io/visual-direction-moodboard/samples/halfday.pdf). | [Get the editable deck](https://buttonsprite.github.io/visual-direction-moodboard/samples/halfday.pptx). Replace the fictional chart data on slide 4 and rewrite the takeaway. |
| [Reading corner](https://buttonsprite.github.io/visual-direction-moodboard/work.html?lang=en#room) | How to distribute color, compare wood and fabric, test lighting and choose substitutes. | Switch between day and night sketches. Check real samples for glare and measure clearance on site. |

Each example includes a downloadable Markdown guide. Click **Pick references** to explore another direction for that project. The numbers belong to these examples. Decide which details matter for your project and what the next person or model can change.

## Install

[English ZIP](https://github.com/buttonsprite/visual-direction-moodboard/releases/download/v0.4.0/visual-direction-moodboard-v0.4.0.zip) · [中文 ZIP](https://github.com/buttonsprite/visual-direction-moodboard/releases/download/v0.4.0/visual-direction-moodboard-zh-v0.4.0.zip) · [All downloads](https://github.com/buttonsprite/visual-direction-moodboard/releases/tag/v0.4.0)

Unzip the `visual-direction-moodboard` folder into your agent's skills directory. Choose one language. For Codex use `~/.codex/skills/` or `$CODEX_HOME/skills/`. For Claude Code use `~/.claude/skills/`. Keep a copy of local edits if you are upgrading. Reload your agent and try the following request.

> Use visual-direction-moodboard to find real references for a music festival pitch. I want the energy of a crowd and the ease of a summer evening. Group the images by feeling, link to the originals and let me pick first.

The agent needs search and image access to discover references. It can also use images you supply. With local files and Python 3.9+, it can [make an offline gallery](references/deliverable-templates.md). In chat, numbered images work too. Paste your exported notes back into the conversation if the agent cannot see your picks.

## Explore further

[Skill](SKILL.md) · [Working with references](references/standard-workflow.md) · [Past album-cover exploration](examples/photo-to-cover.md) · [Share a case or report an issue](https://github.com/buttonsprite/visual-direction-moodboard/issues)

Part of [Buttonsprite's life experiments](https://github.com/buttonsprite). If this helps you find a direction, a Star makes the project easier to find again.

The Skill and gallery code are [MIT licensed](LICENSE.txt). [Demo art](docs/credits.md) and [earlier example images](examples/ASSET-CREDITS.md) have their own terms.
