# Reference gallery

GitHub Pages serves the fixed summer gallery from `main:/docs`. The same HTML file can be opened locally. The gallery does not search, contact a model, collect analytics, or send selections to the author. Hosting requests go to the web host. The original source links and GitHub links open external sites. Language follows the browser or the `lang=en` / `lang=zh` query parameter.

Each board includes its image bytes, captions and public HTTPS source links. The optional gallery builder reads the listed local files without altering them, including embedded metadata. Only use files that are appropriate to share. The template is in `assets/gallery.html`. The project-specific build command is documented in `references/deliverable-templates.md`.

The browser stores picks, notes and a custom brief in localStorage under a content-specific key when available. A changed board uses a different key. Removing a pick hides its note from exports and keeps it for reselection. Clearing site data removes local history. To share, copy a text brief or print the selected works and notes. Clipboard access falls back to manual selection. An agent receives the exported feedback only when the user shares it.

## Work examples

The gallery links to `work.html`. Select UI, PowerPoint or interiors to view a proposed style guide and export it as Markdown in the current language. The UI uses the downloadable CSS. Saved routes are simulated in memory. The five previews come from the editable Chinese presentation. The sample chart contains fictional figures. The room light toggle changes a drawing and does not simulate real lighting. The links to artworks go to The Met.

The link back to the gallery passes `for=ui`, `for=ppt` or `for=room`. This selects a starting brief and output type for that example. Each example has its own local picks, notes and edited brief. The original summer board keeps its existing storage key. The example links use relative paths and work inside the extracted offline examples.

The board's output menu changes the text sent to the clipboard. Choose the brief to share only the selected references and notes. Choose a work type to append a request for a tailored guide. Paste the result into an agent. The static gallery does not call a model. Changing this menu does not change the PDF, saved picks or notes.

## Six directions for one brief

The separate `styles.html` comparison uses the same riverside route in six slide covers and six mobile screen studies. Slide covers are the initial view. The hash `#ui` switches to the mobile studies. The language is Chinese by default, with English via `?lang=en` or the toggle. These are static visual studies. The pictured app controls are illustrative. The existing gallery and work pages keep their original entry points.

A visitor can hide the labels on the comparison wall, toggle grayscale, enlarge a study, compare a selection and mark individual traits. Selection is shared between the two formats. Selecting a trait adds its study. Removing a study excludes its notes and choices from exports but retains them for reselection. Project text, individual notes, traits and picks use browser storage when available. The board names the studies for handoff, even after a blind comparison. Its text and Markdown contain selected preferences and a request for an agent. The separate example guides contain proposed sizes and checks. Print to PDF pairs each selected slide with the mobile study and the visitor’s notes in color. There is no model call or analytics. The reading link opens Mew Design.

The four illustrations are original AI studies. Their [prompts](../directions/prompts.md) are separate from the historical style reference. Two compositions are built from typography and vector shapes. All illustrations, styles and scripts can be embedded into a standalone local copy for offline use.

## Keyword collections

The separate local builder in `scripts/collection.py` embeds a manifest and its local JPEG, PNG or WebP files into `assets/collection.html`. The output is a single Chinese-language page. The collection, images and notes are supplied locally. The builder does not fetch URLs or check reuse rights. Use a unique collection ID for each project. The keyword page has no server, analytics or model call.

For a manifest with shared references, each word can have an `inspiration` list of work IDs. The first task supplies the initial words and the same selection persists across task changes. A sheet shows up to three leading references plus the first matching task example in `order` when available, otherwise another shared reference. Groups with fewer than four images use cards. Expanding lists all works for the word across media with their observations. Image bytes become in-memory blob URLs in this mode. The small previews may trim edges. Opening one shows the full image. A work’s medium can differ from the task and is filterable in the library.

Manifests without shared references keep their task-specific words and groups of up to three previews. Both modes support adding words. A work may have several different observations. A keyword without a specific observation uses the work's general caption. The library searches the embedded metadata and lets people assign a work to any word, including a new one. Recognized aliases keep the original wording. An unknown word offers manual selection and a copyable search request. An agent only receives that request if the user shares it.

Where supported, the browser saves the brief, task, keywords and entries under `moodboard:collection:<collection>` in localStorage. Each entry is keyed by work ID and word. Typing in the detail note selects the work. Removing it hides its note from the board, clipboard, Markdown and print output. Selecting again restores it. The board combines picks from all tasks in this collection. The HTML on disk stays unchanged. Browser or file changes may affect storage access. The clipboard falls back to manual copying. Print uses embedded images and credits. Source links open external sites only on request.

## Browser moodboard

The public entry is [feel/](../feel/index.html). It reads a fixed bilingual collection and local image files, with no AI or search service. Each row starts with three shared references. When a suitable example exists, changing the medium replaces the fourth. See [credits](../feel/credits.md) for image rights. The source index links out to publishers.

The browser uses localStorage key `buttonsprite:feel:1` for selected moods, medium, brief and annotations keyed by mood and image. Removing a pick also removes its note. Language comes from `?lang=en` or `?lang=zh`, falling back to the browser language. A `#board=` fragment contains only published identifiers. Opening it displays a separate board. Keeping all merges it without overwriting existing notes. A PDF or copied text can include private notes. Downloaded Markdown contains source links. There is no account, backend or event tracker.

For an offline check, open `feel/index.html`, pick across two moods, switch media and reload. Compare your board with its share link in a new browser profile. Check that the notes remain in the original profile, then export Markdown and print to PDF. Test a narrow viewport and both languages.
