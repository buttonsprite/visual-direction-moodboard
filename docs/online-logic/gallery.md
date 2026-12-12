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
