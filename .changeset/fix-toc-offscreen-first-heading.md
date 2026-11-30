---
'@sveltepress/theme-default': patch
---

The "On this page" table of contents no longer highlights the first heading while that heading is still out of view. On a page whose introduction pushes the first heading below the fold, the first entry used to be highlighted on load. When no section was in the viewport, the TOC fell back to the first entry. Now nothing is highlighted until a heading scrolls into view. A section also starts counting as visible when its heading enters the viewport, not when the anchor placed above the heading (to clear the navbar on `#hash` jumps) does.
