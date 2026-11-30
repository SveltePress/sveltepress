---
'@sveltepress/theme-default': patch
---

The "On this page" table of contents now highlights every section in view as soon as a page loads (#487). Before, only the first heading was highlighted until you scrolled, even when several sections fit on screen or the page had no scrollbar. After each navigation, including the first page load, the highlight used to be reset to the first section and was only corrected by the next scroll event. Now it is computed from where the page actually is.
