# Reference gallery

GitHub Pages serves the fixed summer gallery from `main:/docs`. The same HTML file can be opened locally. The gallery does not search, contact a model, collect analytics, or send selections to the author. Hosting requests go to the web host. The original source links and GitHub links open external sites. Language follows the browser or the `lang=en` / `lang=zh` query parameter.

Each board includes its image bytes, captions and public HTTPS source links. The optional gallery builder reads the listed local files without altering them, including embedded metadata. Only use files that are appropriate to share. The template is in `assets/gallery.html`. The project-specific build command is documented in `references/deliverable-templates.md`.

The browser stores picks, notes and a custom brief in localStorage under a content-specific key when available. A changed board uses a different key. Removing a pick hides its note from exports and keeps it for reselection. Clearing site data removes local history. To share, copy a text brief or print the selected works and notes. Clipboard access falls back to manual selection. An agent receives the exported feedback only when the user shares it.
