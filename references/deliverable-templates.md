# A gallery you can take with you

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
