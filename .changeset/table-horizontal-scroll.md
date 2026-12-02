---
'@sveltepress/theme-default': patch
---

Fix wide Markdown tables being cut off in narrow content columns. Markdown tables are now wrapped in a `<div class="svp-table-scroll" tabindex="0">` that scrolls horizontally, and inline code inside them no longer breaks mid-token. Custom CSS that targets a table as a direct child (for example `.content > table`) no longer matches; use `.svp-table-scroll > table`. Raw HTML tables are unchanged.
