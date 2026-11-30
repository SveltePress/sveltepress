---
'@sveltepress/theme-default': patch
---

The "On this page" table of contents now highlights every heading that is visible when the page first loads, instead of only the first one until the page is scrolled (#487). SvelteKit runs `afterNavigate` once after hydration, and the TOC used that callback to reset the highlight to the first heading, overwriting the range it had just computed on mount. The callback now recomputes the visible range.
