---
'@sveltepress/theme-default': patch
---

Production builds on Windows no longer fail with `failed to load virtual css module …LocaleFallbackNotice.svelte?svelte&type=style&lang.css` followed by `[lightningcss minify] Invalid empty selector` (#485). The theme resolves its locale and version components to file paths itself, and on Windows those paths used backslashes while Vite resolves the components' style imports to forward-slash paths. Because the two ids differed, vite-plugin-svelte could not find the compiled CSS, and the raw `.svelte` source was passed to the CSS minifier. The theme now normalizes these paths the same way Vite does.
