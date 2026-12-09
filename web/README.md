# Project results page

This is the editable, read-only frontend for the canine CD20 project. It uses React, Recharts, Markdown, and the existing 3Dmol molecular scenes. Project-specific content lives in `src/content/report/`; `src/project-ui.jsx` supplies local chart/table/data components. It does not require the original authoring environment.

```bash
npm ci
npm run dev
```

From the repository root, `python3 scripts/build_site.py` builds three independent pages at `index.html` (design), `numbering/index.html` and `review/index.html` while keeping `teaching.html` and `6vja/` in their existing locations. The source entries share `src/module-nav.html` and `src/modules.css`. The numbering page embeds the released browser tool. The interactive Review lives in `src/review/`. Topic narratives and metric selectors are in `topics.js`; `build_site.py` regenerates chart inputs from the published CSV and figure credits. The English reading view remains in `article.html`; its published PDF, measurements and figure assets live in `public/review/files/`. GitHub Pages serves the repository root.

The source snapshot is `src/data.json`. `scripts/build_site.py` refreshes its query rows from `data/results/display_queries/` before building, so figures use checked-in research data. Three-dimensional scenes and sequence comparisons are in `src/content/assets/`. Larger model calculations run through the Python workflow, separately from page viewing.

When changing scientific inputs or analysis, update the appropriate research outputs first, then the display-query data. The application keeps the seven reference groups, parent-based masks, selected set, model pairing, and repeatability scope explicit.

The molecular viewer notice is in `3Dmol-LICENSE.txt`; npm dependencies retain their individual licenses.
