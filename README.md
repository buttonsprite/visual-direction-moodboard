# Visual Direction Moodboard

[中文](README.zh-CN.md) · [Try it in your browser](https://buttonsprite.github.io/visual-direction-moodboard/?lang=en) · [Get the Skill](#install)

**You can know what you like before you know what to call it.**

Imagine making a short film about summer. Is it an afternoon with nowhere to be, the wind through a wheat field, or the moment the lamps come on? Pick a picture. Tell us which part you would keep.

[![Pick a summer reference from paintings by Manet, Van Gogh and Seurat](docs/en.jpg)](https://buttonsprite.github.io/visual-direction-moodboard/?lang=en)

[**Make a board with nine works from The Met →**](https://buttonsprite.github.io/visual-direction-moodboard/?lang=en) No account or installation. Tap **+**, open **My board**, and add a note if you like. Copy your direction or print a PDF. Choices stay in this browser. [Art credits](docs/credits.md).

## What the Skill adds

The demo uses a fixed set of paintings. The Skill asks your AI agent to look for real references for **your** project. You decide what resonates. It returns the pictures, sources, and a short brief in your words. You can give that to a person or a model and leave the details to them.

> I like the feeling that no one in the boat has anywhere else to be. Keep that slow afternoon, even if we film the whole thing in the city.

That can be enough. You can change your mind, pick a detail from another image, or ask for a completely different set.

| Try it for | Start with |
| --- | --- |
| A wedding | “I want it to feel like dinner at a friend's house. Can we look at a few kinds of gatherings?” |
| A room | “I love this kitchen in the morning. Is it the light or the wood?” |
| A photo shoot | “Find portraits of couples who look like they're in the middle of a conversation.” |
| A video | “What could a slow summer look like in a busy city?” |
| A product | “I want my travel app to feel like flipping through a well-used notebook.” |

## Install

[English ZIP](https://github.com/buttonsprite/visual-direction-moodboard/releases/download/v0.2.0/visual-direction-moodboard-v0.2.0.zip) · [中文 ZIP](https://github.com/buttonsprite/visual-direction-moodboard/releases/download/v0.2.0/visual-direction-moodboard-zh-v0.2.0.zip) · [All downloads](https://github.com/buttonsprite/visual-direction-moodboard/releases/tag/v0.2.0)

Unzip the `visual-direction-moodboard` folder into your agent's skills directory. Choose one language. For Codex use `~/.codex/skills/` or `$CODEX_HOME/skills/`. For Claude Code use `~/.claude/skills/`. Keep a copy of local edits if you are upgrading. Reload your agent, then try this:

> Use visual-direction-moodboard. I want a wedding that feels like a long lunch with friends. Find real references and show me a few ways that could feel. Let me pick before we put the board together.

The agent needs search and image access to discover references. It can also use images you supply. With local files and Python 3.9+, it can [make an offline gallery](references/deliverable-templates.md). In chat, numbered images work too. Paste your exported notes back into the conversation if the agent cannot see your picks.

## Explore further

[Skill](SKILL.md) · [Working with references](references/standard-workflow.md) · [Past album-cover exploration](examples/photo-to-cover.md) · [Share a case or report an issue](https://github.com/buttonsprite/visual-direction-moodboard/issues)

Part of [Buttonsprite's life experiments](https://github.com/buttonsprite). If this helps you find a direction, a Star makes the project easier to find again.

The Skill and gallery code are [MIT licensed](LICENSE.txt). [Demo art](docs/credits.md) and [earlier example images](examples/ASSET-CREDITS.md) have their own terms.
