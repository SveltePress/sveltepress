---
'@sveltepress/theme-default': patch
---

Folded expansion panels, such as the "View code" panel under a live code demo, are now folded in the server-rendered HTML too. Before, they were folded only once the page hydrated. So every live demo first showed its full source, and then the page shrank. When a link with a `#hash` was opened, the browser was still smoothly scrolling to the heading as the page shrank, so it scrolled past the heading. Without JavaScript the panels stay open, as before.
