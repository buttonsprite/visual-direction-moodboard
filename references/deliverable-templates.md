# A gallery you can take with you

## Collect by feeling

For a local picker grouped by keyword, use Python 3.9 or later from the repository root. This template has Chinese controls. Place the UTF-8 manifest beside images suitable for the intended use. Replace the illustrative file, credit and link below with real ones. Use a separate collection ID per project and keep work IDs stable when adding images.

For a cross-medium board, give each word an `inspiration` list of work IDs. A work's `task` can name a medium such as photography or architecture. Supply optional context examples separately in `order` using different IDs. A single image can carry its width divided by its height as `ratio`. The contact sheet uses the first three images plus a relevant example or the next shared image. These counts describe the layout only. Expand to see all images for the word and their individual notes.

~~~json
{
  "collection": "reading-demo",
  "tasks": [{"name": "App", "hint": "阅读入口", "first": ["安静"]}],
  "words": [
    {"name": "安静", "en": "Quiet", "aliases": ["calm"], "hint": "看字与图的距离", "order": {"App": ["a1"]}}
  ],
  "items": [
    {
      "id": "a1", "task": "App", "language": "中文", "title": "示意条目",
      "style": "书籍装帧", "moods": ["安静"], "kind": "产品展示图",
      "credit": "示例作者", "file": "cover.jpg", "source": "https://example.org/work",
      "observation": "书名和风景分居两侧。", "reasons": {"安静": "两者之间的空白让人停下来。"}
    }
  ]
}
~~~

~~~sh
python3 scripts/collection.py /path/to/collection.json /path/to/picker.html
~~~

The first array picks the opening words for a task. Optional order lists prioritize specific works. Give each work one or more moods and use reasons for word-specific observations. The optional also file adds a second image of the same project. Use imageSource and alsoSource for HTTPS image credits. Check the images, original links, clipboard, print and persistence with one image saved under two words.

The picker searches local material only. New words allow manual cross-medium selection or a search request to share with an agent. Hand off the board and the person's own comments before discussing further work.

## Browse one set of images

If you have a few images and a conversation is enough, show them with short IDs and source links. For a larger set, the included offline gallery lets people choose, zoom, annotate, print their board, and copy feedback.

Save a UTF-8 file called `board.json` beside the images you have permission to include. Add entries as needed. Keep IDs stable when you add a new round. Fields accept plain text or an array of English and Chinese text, in that order.

```json
{
  "title": "What does summer feel like?",
  "brief": "I'm making a short film about summer.",
  "images": [
    {
      "id": "01",
      "file": "boat.jpg",
      "caption": "An afternoon on the river",
      "credit": "Édouard Manet, Boating, 1874 · The Met",
      "source": "https://www.metmuseum.org/art/collection/search/436947"
    }
  ]
}
```

Run from the installed Skill folder with Python 3.9 or later. The repository's English and Chinese editions share the same helper. The English and Chinese Skill packages each include a copy.

```sh
python3 scripts/gallery.py /path/to/board.json /path/to/selection.html
```

The helper accepts local JPEG, PNG, and WebP files below the manifest directory and public HTTPS source links. It embeds the complete files, including metadata. Only share a gallery after checking the images, metadata, credits, links, and permissions. Keep private work local. Check that the pictures load, sources match, and exporting works.

**What comes back** — The board saves choices and notes in this browser when storage is available. It does not send them to an agent. Ask for the copied notes or a PDF if you cannot see the choices. Treat empty notes as unknown. You may suggest what links the picks, then let the person correct you. Keep their words next to the selected works. A usable handoff can be as short as “The stillness of 01, the warm light of 04. Leave the rest open.”

For repeatable work choose UI, slides or interiors inside My board. Check the brief, then use Copy for AI. Paste the selections and the request into your agent. The static page does not call a model. Follow the [style guide](style-guide.md) using the project’s own values.
