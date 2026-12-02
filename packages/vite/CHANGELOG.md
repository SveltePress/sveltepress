# @sveltepress/vite

## 1.10.1

### Patch Changes

- [`13d1df6`](https://github.com/SveltePress/sveltepress/commit/13d1df66b8ef3bce804e650721e117c7f8dcd928) Thanks [@Blackman99](https://github.com/Blackman99)! - Bump the page artifact schema to `page-module-v5` so cached page artifacts are recompiled and pick up the default theme's table scroll container. The first `sveltepress versions build` after upgrading recompiles every page.

## 1.10.0

### Minor Changes

- [`e937932`](https://github.com/Blackman99/sveltepress/commit/e9379323177c53ddda259bab168df630ea635db9) Thanks [@Blackman99](https://github.com/Blackman99)! - Support SvelteKit 3 alongside SvelteKit 2 (`2.65.1`+).
  - On SvelteKit 3, which no longer reads `svelte.config.js`, `sveltepress()` always forwards `svelteKitOptions` with the `.md` extension, and explains how to move a leftover `svelte.config.js` into `svelteKitOptions`.
  - The themes no longer use `base` from `$app/paths` (removed in SvelteKit 3) or `$app/environment` (deprecated).
  - Pagefind indexing runs after the SvelteKit 3 adapter has written the site.
  - SvelteKit 3 builds no longer warn `SOURCEMAP_BROKEN` for every page or `transform_index_html_unsupported` for UnoCSS.
  - Version management tracks `#lib/` imports like `$lib/` ones.
  - The blog theme replaces an unmodified tags index scaffolded by an earlier version, which imported `base` from `$app/paths`.
  - New projects created with `@sveltepress/create` use SvelteKit 3, with the SvelteKit config in `svelteKitOptions`.
  - The Default Theme `pwa` option warns on SvelteKit 3, because `@vite-pwa/sveltekit` does not support it yet.

## 1.9.0

### Minor Changes

- [`5a0e4c6`](https://github.com/Blackman99/sveltepress/commit/5a0e4c65085c682f53bf69f6b9b696020f582495) Thanks [@Blackman99](https://github.com/Blackman99)! - Run Vite on current locale trees only during `versions build`, then overlay frozen `/v/` HTML that shares the current `_app` assets. Current-site Pagefind skips historical version prefixes.

### Patch Changes

- [`f2bbe76`](https://github.com/Blackman99/sveltepress/commit/f2bbe76734b57aea6c7be6fa0e412c4534e0c81a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`68d4fbd`](https://github.com/Blackman99/sveltepress/commit/68d4fbd2768d9a7e99f4cb99eb973d558c3d50b9) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`9bbd531`](https://github.com/Blackman99/sveltepress/commit/9bbd5314b8b424caaf1435428f0adf73aaf23fc2) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`efc1f15`](https://github.com/Blackman99/sveltepress/commit/efc1f15222d84a7f49a193a6255067d8cc879472) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`d30c548`](https://github.com/Blackman99/sveltepress/commit/d30c548e152739587941667204f1712ea6868504) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`f687400`](https://github.com/Blackman99/sveltepress/commit/f687400a5deba988b90665944b1be3457853f787) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`cb37ec3`](https://github.com/Blackman99/sveltepress/commit/cb37ec3853f6a6ac4b7ed2ce0fd9644a010902ae) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`80d1da0`](https://github.com/Blackman99/sveltepress/commit/80d1da0ca9b2985421d7f8ee5febef872b2b2b5b) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`a80c8d5`](https://github.com/Blackman99/sveltepress/commit/a80c8d599131987db30d06de9f98518d4d7fe529) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`dce6419`](https://github.com/Blackman99/sveltepress/commit/dce64192054ea9f272ec2fa969032aa0dc0bb4d3) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`6bf55ce`](https://github.com/Blackman99/sveltepress/commit/6bf55ce04e2db8d50f3c004379faa8afeaa1414e) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`f3ab25b`](https://github.com/Blackman99/sveltepress/commit/f3ab25be2d823463335d698a7f14136ea4c97089) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`d4cbdce`](https://github.com/Blackman99/sveltepress/commit/d4cbdceaf6ebab2611c825a6f90cc134e3b3a6ef) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`b476038`](https://github.com/Blackman99/sveltepress/commit/b47603843e2f28e3b5d8ec764658e12e4a863d04) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`284bea5`](https://github.com/Blackman99/sveltepress/commit/284bea5c47fb3e839be16c302536d6c0a0542ef2) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`e4c9baf`](https://github.com/Blackman99/sveltepress/commit/e4c9baf04729d602e4614eff65cfc25c4519883d) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`289f276`](https://github.com/Blackman99/sveltepress/commit/289f276e7601f9602db9b418a342fcf1a2967eb7) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`ed03181`](https://github.com/Blackman99/sveltepress/commit/ed031811cccfee97ab2d18f82a9b092b5d6531c1) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`117d1be`](https://github.com/Blackman99/sveltepress/commit/117d1bed41c6478fb754e3c9724a9932607610e3) Thanks [@Blackman99](https://github.com/Blackman99)! - Fix race condition where terminating the Pagefind service immediately after writing files could leave `pagefind-entry.json` truncated or empty on disk.

## 1.8.3

### Patch Changes

- [`7730870`](https://github.com/Blackman99/sveltepress/commit/773087085b90d48f8bf539267878dd30658912f7) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`91980ad`](https://github.com/Blackman99/sveltepress/commit/91980ad819e874bb8fad47aedb0957febd491528) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.8.2

### Patch Changes

- [`ca478f5`](https://github.com/Blackman99/sveltepress/commit/ca478f59d766d887df4cd706bd53631f2f114a4c) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.8.1

### Patch Changes

- [`da3899c`](https://github.com/Blackman99/sveltepress/commit/da3899cad7ac3962ee7a6b2f80661e901ae462cf) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`8aa6cea`](https://github.com/Blackman99/sveltepress/commit/8aa6cead36697d120fe6d9f2034a00bf296a866f) Thanks [@Blackman99](https://github.com/Blackman99)! - Keep the documentation version and heading when switching languages, and include every locale's version history in a default `versions build`

- [`fa66877`](https://github.com/Blackman99/sveltepress/commit/fa668777de53e9812370cac9f24103d6feeafef3) Thanks [@Blackman99](https://github.com/Blackman99)! - Keep localized historical sidebar links and highlight on the matching translated page

- [`f47493a`](https://github.com/Blackman99/sveltepress/commit/f47493aaea7f17cafb9b2a654a9817052ae39933) Thanks [@Blackman99](https://github.com/Blackman99)! - Keep locale versioning on the default-locale manifest and any newly configured prefix, without special-casing individual languages

- [`e4425ca`](https://github.com/Blackman99/sveltepress/commit/e4425cad5176b8e07dcfce7faed9716ddf9b3a8e) Thanks [@Blackman99](https://github.com/Blackman99)! - Keep the active locale on current-version links from historical pages when the frozen snapshot does not contain that route

## 1.8.0

### Minor Changes

- [#434](https://github.com/SveltePress/sveltepress/pull/434) [`571299b`](https://github.com/Blackman99/sveltepress/commit/571299b408b932be6232fbd70d33089cd9c43cfc) Thanks [@Blackman99](https://github.com/Blackman99)! - Add opt-in framework-level multi-locale support. `sveltepress({ locales })` declares locales with per-locale theme options and URL prefixes; the core plugin resolves the active locale per route, exposes it through the `virtual:sveltepress/locale` module, provides `createLocaleHandle` in `@sveltepress/vite/hooks` for server-side `<html lang>` SSR injection, generates per-locale `llms.txt`, and emits a combined hreflang sitemap that also lists every eligible historical version route per locale. Version management becomes locale-aware: each locale owns its manifest, version routes compose with the locale prefix, and the CLI's `versions` commands accept a `--locale` selector. The Default Theme renders a language switcher that preserves the current page when a translation exists with tiered fallback for versioned pages, supports subpath deployments (`paths.base`), resolves navigation and edit links within the active locale, keeps the document language in sync, and localizes its i18n strings per locale. Sites without a `locales` option keep today's exact behavior.

- [#434](https://github.com/SveltePress/sveltepress/pull/434) [`abcaec3`](https://github.com/Blackman99/sveltepress/commit/abcaec37b2f748489e19b554e0a46bba8ed4777e) Thanks [@Blackman99](https://github.com/Blackman99)! - Support frozen historical documentation version search with Pagefind:
  - `@sveltepress/vite`: Add `syncHistoricalPagefind` to generate and persist dedicated Pagefind search assets into immutable version delta storage upon version release; automatically copies existing frozen search assets on subsequent builds without re-indexing.
  - `@sveltepress/theme-default`: Enable `LocalSearch` on historical versions, dynamically scoping the Pagefind assets and base path to the active version and locale (e.g. `/v/<id>/pagefind/` or `/<locale>/v/<id>/pagefind/`).

- [#434](https://github.com/SveltePress/sveltepress/pull/434) [`f12fe5d`](https://github.com/Blackman99/sveltepress/commit/f12fe5db9ee104bafb5c6af83d6560da27b86c22) Thanks [@Blackman99](https://github.com/Blackman99)! - Add built-in, zero-config Pagefind Local Search:
  - `@sveltepress/vite`: Automated post-build static HTML indexing via Pagefind; outputs search bundles into `/pagefind/` with multi-language and CJK support; exports `indexSiteWithPagefind` and provides `pagefind` option in Vite plugin to customize or disable indexing.
  - `@sveltepress/theme-default`: Native Svelte 5 `LocalSearch.svelte` modal component with UnoCSS styling, dark/light mode sync, keyboard navigation (`Cmd+K` / `Ctrl+K`, arrows, Enter, Escape), active locale filtering, and dev mode notice; wired as the out-of-the-box default in Navbar with fallback precedence for custom `search` and explicit `docsearch`.

### Patch Changes

- [`66d594c`](https://github.com/Blackman99/sveltepress/commit/66d594c2bb7a12a2b2f6bdb8f1477b5b8e142cca) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`b4b63fa`](https://github.com/Blackman99/sveltepress/commit/b4b63fa6838438d97ef3192d5c6756bfe35c8124) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`cd7ead9`](https://github.com/Blackman99/sveltepress/commit/cd7ead946398aa4731a910c195ecd48819c97754) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`72e1b1c`](https://github.com/Blackman99/sveltepress/commit/72e1b1c582b76fe50bc4aa1def8b131128a4666b) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: resolve Svelte 5 state_referenced_locally warnings in theme components, suppress a11y tabindex warnings on highlighted pre blocks, and ensure dev server transforms live current source pages

## 1.7.0

### Minor Changes

- [`38c2225`](https://github.com/Blackman99/sveltepress/commit/38c2225ddc00882146324d3eba5d0c1e298e85b8) Thanks [@Blackman99](https://github.com/Blackman99)! - Add content-addressed incremental document version builds. Historical releases are stored as immutable source deltas and reusable page artifacts, while the stable SveltePress shell composes current and historical routes without recompiling unchanged pages.

- [`89eb53b`](https://github.com/Blackman99/sveltepress/commit/89eb53ba387ac2907df7ee08871ae06e5cfdb798) Thanks [@Blackman99](https://github.com/Blackman99)! - Add a literal code-block preparation mode so Markdown live-code source panels receive only Markdown syntax highlighting while transforms apply only to the rendered preview.

- [`54c9a77`](https://github.com/Blackman99/sveltepress/commit/54c9a77afe645a06ce65170c7aade3d53094b8a7) Thanks [@Blackman99](https://github.com/Blackman99)! - Allow multiple focus commands in one code block so separated focused lines and ranges remain visible while the rest of the block is dimmed.

### Patch Changes

- [`098f952`](https://github.com/Blackman99/sveltepress/commit/098f9527d0dd1af101be8030be684df16765b387) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`b103daa`](https://github.com/Blackman99/sveltepress/commit/b103daa1b560eb9a8a731bd3b47b404bbece4bee) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`37c4784`](https://github.com/Blackman99/sveltepress/commit/37c4784116cbac743a304296947ac0bdc561be4b) Thanks [@Blackman99](https://github.com/Blackman99)! - Automatically associate `:::since` markers with contained headings or the nearest preceding heading in the same Markdown container, including multiple markers for one heading, and invalidate cached page artifacts so version badges render in production builds.

- [`77f2d01`](https://github.com/Blackman99/sveltepress/commit/77f2d01b3492bfc334a6b117dcb79dc87e420813) Thanks [@Blackman99](https://github.com/Blackman99)! - Embed generated LiveCode modules in reusable page artifacts so incremental version builds can restore pages without a separate live-code cache.

## 1.6.2

### Patch Changes

- [`90c8178`](https://github.com/Blackman99/sveltepress/commit/90c8178a3c2bc56abd5ca0cf707f343717290cbf) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.6.1

### Patch Changes

- [`4136508`](https://github.com/Blackman99/sveltepress/commit/413650848152edacb3b8192422c8ec46c36d167e) Thanks [@Blackman99](https://github.com/Blackman99)! - Keep the version runtime browser-safe, and render lifecycle states as compact badges without wrapping date-based version labels.

## 1.6.0

### Minor Changes

- [`134f459`](https://github.com/Blackman99/sveltepress/commit/134f459af671a3d442eea498309b040843ca8f01) Thanks [@Blackman99](https://github.com/Blackman99)! - Add build-time documentation change catalogs, frozen historical change metadata, strict `:::since` markers, current-version badges, and the `VersionChanges` overview component.

## 1.5.0

### Minor Changes

- [`40901e2`](https://github.com/Blackman99/sveltepress/commit/40901e2be134ff2177de19f2ee86286ea8f41b02) Thanks [@Blackman99](https://github.com/Blackman99)! - Add framework-level document version management with atomic CLI snapshots, manifest validation, version-aware routes and outputs, frozen historical navigation, lifecycle UI, isolated search, canonical metadata, and PWA caching boundaries.

### Patch Changes

- [`df237f9`](https://github.com/Blackman99/sveltepress/commit/df237f9a2e14d93e86d161da7b9889260da7a2fa) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`ff0f7b0`](https://github.com/Blackman99/sveltepress/commit/ff0f7b0ba842011b61ecdb557e440430faffa6e8) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`aeff447`](https://github.com/Blackman99/sveltepress/commit/aeff447e94204e29ad41c43bf06bcbcd69634008) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`75a3083`](https://github.com/Blackman99/sveltepress/commit/75a3083a36724eccc5e69649299d9fb3d66bd124) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`a628b2b`](https://github.com/Blackman99/sveltepress/commit/a628b2b133ab23642b30b49c7f60e725ff5eda58) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`c0f6f68`](https://github.com/Blackman99/sveltepress/commit/c0f6f68300114b2fe76d979db59dd103e04b388e) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`056c49e`](https://github.com/Blackman99/sveltepress/commit/056c49eb3b7a56d323e281222062e8c58d72e7f5) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`fd99609`](https://github.com/Blackman99/sveltepress/commit/fd99609a500503590f440060e06705cc088e914e) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`09f2b11`](https://github.com/Blackman99/sveltepress/commit/09f2b11aa8aecfab4ef5d374836f07d9d19b2cc7) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.4.1

### Patch Changes

- [`22c376c`](https://github.com/Blackman99/sveltepress/commit/22c376cacab894494c347ac2eb5e7460d6aa85f2) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.4.0

### Minor Changes

- [`351b8c5`](https://github.com/Blackman99/sveltepress/commit/351b8c5339f52ea17fe71bcfc03e61c7c8bb9d88) Thanks [@Blackman99](https://github.com/Blackman99)! - Second design pass: code block system, bounded shell layout, homepage redesign

  **Code blocks**
  - Dark code surfaces now come from the theme's zinc ramp (`#1f1f23`) instead of the highlighter theme's own background — token colors are kept, so code no longer sits on a clashing navy panel
  - Long code blocks (>30 lines by default) start collapsed with a gradient fade and an "Expand code" bar; configurable via `highlighter.codeCollapseLines` (0 disables) and `i18n.expandCode` (`@sveltepress/vite` gains `collapseAfterLines`/`expandLabel` in `WrapCodeBlockOptions`)
  - Language label restyled as a subtle uppercase chip; line numbers, diff (emerald/rose) and highlight bands re-tuned to the theme palette; live-code fold bar slimmed with default label "View code"
  - Modern monospace fallback stack after the bundled Dank Mono

  **Bounded shell layout**
  - The docs frame is now capped at 1440px: sidebar column pinned to `min(25vw, 288px)`, TOC to `min(22vw, 256px)`, with panels still painting to the viewport edge — ultrawide screens gain whitespace instead of 480px sidebars
  - Navbar inner content bounded to the same shell; the search pill no longer teleports between home and docs pages

  **Homepage**
  - New default hero visual when no `heroImage` is set: a "+page.md → rendered page" split of two glass panes telling the content-centered story
  - The site title is a real `h1`; visible dual-radial rose/amber atmosphere behind the hero; `heroImage` gets a glass panel treatment in dark mode
  - Feature cards wrap with a centered last row (no more bottom-right hole for 5 cards)
  - One gradient family across the theme: buttons use deep rose → amber (`#e11d48 → #b45309`) with white text

  **Foundation & mobile**
  - Color hierarchy split: headings zinc-900/zinc-100, body zinc-700/zinc-300; remaining slate/blue-tinted neutrals migrated to zinc in both modes
  - `color-scheme` declared for both modes (native scrollbars/controls match the theme)
  - Mobile navbar shows the brand mark; DocSearch button borders themed in both modes
  - Fixed the DocSearch button disappearing after toggling dark mode: the search widget now mounts once and syncs `data-theme` instead of being torn down and re-initialized on every theme change
  - Fixed the DocSearch modal keeping its initial palette after a manual theme switch (docsearch v4's `theme` option pins `data-theme` back on every open — no longer passed)
  - Fixed the DocSearch modal rendering underneath the sidebar/navbar: docsearch v4 mounts the modal inline in the navbar container (v3 portaled to `<body>`), trapping it in the header's stacking context — the modal is now lifted to `<body>` when it opens
  - Prev/next arrows are clean single chevrons (the old icons also had invalid `strokeWidth` attributes); "Last update at" drops seconds; copy-button class typo fixed (`svp-code-bock--copy-code` → `svp-code-block--copy-code`)

## 1.3.15

### Patch Changes

- [`a993349`](https://github.com/Blackman99/sveltepress/commit/a993349add9f26f9d3eae9271123afcaafaed0e1) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.3.14

### Patch Changes

- [`cee89e5`](https://github.com/Blackman99/sveltepress/commit/cee89e5d26296e78ce80efe37dd84fb1605a5a8d) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`acdbdee`](https://github.com/Blackman99/sveltepress/commit/acdbdee4eaf32f00db5df603ccc06e6ddfa2f8eb) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`5e0fd6c`](https://github.com/Blackman99/sveltepress/commit/5e0fd6c4e103fe2f5a48a0d30ea7b2ab9d839e4f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`40e3f71`](https://github.com/Blackman99/sveltepress/commit/40e3f71cb37073598268542ece479f757e190846) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`18ceb0c`](https://github.com/Blackman99/sveltepress/commit/18ceb0c0cbf7873ab63d6cffa70a2dad0787ce50) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`287d952`](https://github.com/Blackman99/sveltepress/commit/287d952608b895076afaecb23e91d63a0a1aeb25) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`edaa64e`](https://github.com/Blackman99/sveltepress/commit/edaa64e68d90419f4c38766187a5f84e43180840) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`996a84d`](https://github.com/Blackman99/sveltepress/commit/996a84d2ef43c8004cdfd95b1089a2d5559f9ae9) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`9ebc6c7`](https://github.com/Blackman99/sveltepress/commit/9ebc6c786e5e9c188839e5b1d41eed82a495a135) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`3d44e9a`](https://github.com/Blackman99/sveltepress/commit/3d44e9ac5fa83bb743035575154846c220a12516) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`8391e5f`](https://github.com/Blackman99/sveltepress/commit/8391e5ff7c86bfd5434135e24e002b63d80e7d16) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`ab8641f`](https://github.com/Blackman99/sveltepress/commit/ab8641f620289393a82f36f771f6372b370402a9) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`1d9bf22`](https://github.com/Blackman99/sveltepress/commit/1d9bf22254ab09b6c49bac22caddb61e82ad59d3) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`86caccd`](https://github.com/Blackman99/sveltepress/commit/86caccde4de83bd1d881ec1d2a1d316223e19d75) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`e4d8471`](https://github.com/Blackman99/sveltepress/commit/e4d84710a1af724da04666dcfe87ba7de80b5696) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`4761d09`](https://github.com/Blackman99/sveltepress/commit/4761d098702c4280adf1ecb3c159d3b83a476366) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`a33b9bf`](https://github.com/Blackman99/sveltepress/commit/a33b9bf808aaa826a308c0a06b883fcf84f15175) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`41f5ebb`](https://github.com/Blackman99/sveltepress/commit/41f5ebbeec08b84677a7c15ad4718aa3c0d9ea6b) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`32cc710`](https://github.com/Blackman99/sveltepress/commit/32cc710339e716d8df1fe6af937966863b289d0a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`e0250cf`](https://github.com/Blackman99/sveltepress/commit/e0250cf87afa59d2896bce89216059d501e1c2b1) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`d1ebe7f`](https://github.com/Blackman99/sveltepress/commit/d1ebe7f47d539eb8dcbdbcb76cac7c425e1543b0) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`baf29f8`](https://github.com/Blackman99/sveltepress/commit/baf29f8272a13a6bab3b9c20f8fa709263253beb) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`270aba9`](https://github.com/Blackman99/sveltepress/commit/270aba93b0da83293132ec0f85926135d6d551cf) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`9eaa81d`](https://github.com/Blackman99/sveltepress/commit/9eaa81d23c5c2e08df32758f795f4e814c104d16) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`cf45110`](https://github.com/Blackman99/sveltepress/commit/cf45110d237e25db6e705e18f251a11c68dbc8dd) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.3.13

### Patch Changes

- [`b9aab12`](https://github.com/Blackman99/sveltepress/commit/b9aab12a44028226fbf4095ec6ff7513af15c9ed) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`0062364`](https://github.com/Blackman99/sveltepress/commit/0062364d7d0ca17a5a306d908c90298462a47e78) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`b77bcdf`](https://github.com/Blackman99/sveltepress/commit/b77bcdfb92aca6b6b30f555d9c8ae9b23bf91300) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`d84959f`](https://github.com/Blackman99/sveltepress/commit/d84959fe3e3ddd41c1580473c3e10c3d46a34920) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`88f2b83`](https://github.com/Blackman99/sveltepress/commit/88f2b837e3394d3191300ec4da8b2e515356ea98) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`5f749da`](https://github.com/Blackman99/sveltepress/commit/5f749da9b25392e05f946aedbcfc967785cbd1cb) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`611c161`](https://github.com/Blackman99/sveltepress/commit/611c1612d74264fe16691143604d9e3faf0056c8) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`0f8a78e`](https://github.com/Blackman99/sveltepress/commit/0f8a78ea7156aeb7aeffb9381cdb2ace06aac478) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`ddf26c6`](https://github.com/Blackman99/sveltepress/commit/ddf26c69f77ad0e51b5fc2af889f26953aa2643c) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`0f826d2`](https://github.com/Blackman99/sveltepress/commit/0f826d21ff39553821f5d0d215fd75feef405391) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`7f8c7d4`](https://github.com/Blackman99/sveltepress/commit/7f8c7d4b50d07388219f12f9ca6ead40ac4b9e7a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`b0f0670`](https://github.com/Blackman99/sveltepress/commit/b0f0670101f76b52928c32d1eb2546f9340c28fa) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`ee9e7dc`](https://github.com/Blackman99/sveltepress/commit/ee9e7dced9b33a307af0fa7a5664430ca6e5c1a8) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`83cdcdb`](https://github.com/Blackman99/sveltepress/commit/83cdcdbb31a398cfe3ac6bffb1ddf5952b8f92c7) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`72a016c`](https://github.com/Blackman99/sveltepress/commit/72a016ca9a9ba16ef807798c8922a84962603d80) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`17bae3b`](https://github.com/Blackman99/sveltepress/commit/17bae3b7ac46c8e631f762b1b04df37558b24df0) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`9c6d3c3`](https://github.com/Blackman99/sveltepress/commit/9c6d3c3dd3de72657097197bca89a9af0385efce) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`4b14f9d`](https://github.com/Blackman99/sveltepress/commit/4b14f9d84bb971a42c30b7b06193c8ad459b455e) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`4f8accc`](https://github.com/Blackman99/sveltepress/commit/4f8accc82631ff38d65862c9f2d9e43e627814c9) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`a3d5509`](https://github.com/Blackman99/sveltepress/commit/a3d550903e9cef98948db0a41e7c0f5f28a07d0f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`887ab13`](https://github.com/Blackman99/sveltepress/commit/887ab138bd09f069237390067e3f3e2b1f455a74) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`c3dd66e`](https://github.com/Blackman99/sveltepress/commit/c3dd66e8c156e9ce192fb0214baf631055db607b) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`ad6f55f`](https://github.com/Blackman99/sveltepress/commit/ad6f55f3ea923c6be1321df45dba828f6d5651d2) Thanks [@Blackman99](https://github.com/Blackman99)! - Fix dev server crashing with `Expected token }` on the newer SvelteKit layout. `sveltepress()` now accepts a `svelteKitOptions` option to forward inline SvelteKit config (`compilerOptions`, `adapter`, ...) — previously the only place for that config was a standalone `sveltekit()` plugin, and keeping both it and `sveltepress()` compiled every Svelte file twice. A clear error is now thrown when a duplicate `sveltekit()` plugin is detected (#408).

## 1.3.12

### Patch Changes

- [`35dc104`](https://github.com/Blackman99/sveltepress/commit/35dc104f8e97310b73620727edcc6d6854868033) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`72a33e7`](https://github.com/Blackman99/sveltepress/commit/72a33e7c5ecf224f52f65876ffc58459b820b741) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`423ac78`](https://github.com/Blackman99/sveltepress/commit/423ac78366a796e47bb64d462d8d1d05f1fdbaab) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`ade2925`](https://github.com/Blackman99/sveltepress/commit/ade29251f6512ac320d3f3eb4e8da800a30d6a74) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`8d13b1a`](https://github.com/Blackman99/sveltepress/commit/8d13b1a0bee6ea5b1938ad5c02046c37bf2bd5f5) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`d8554cc`](https://github.com/Blackman99/sveltepress/commit/d8554ccede0572bb959b9ace6ac7ccc0ffe0b5db) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`87961b3`](https://github.com/Blackman99/sveltepress/commit/87961b3eec10fb4a0148c4675a4d77f39ac869eb) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`b3da6e9`](https://github.com/Blackman99/sveltepress/commit/b3da6e9648574adbf03ac9ac03e790ebdfa3e2a3) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`704f970`](https://github.com/Blackman99/sveltepress/commit/704f97010b2c6a4816ab0013a03b16f0dbac4e59) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`3caf6aa`](https://github.com/Blackman99/sveltepress/commit/3caf6aa9c87280e76ce7ee1039f988cfcb4b4679) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`94bdb7d`](https://github.com/Blackman99/sveltepress/commit/94bdb7dc06f088f833f50e2407063dfa9cef761b) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`a796d44`](https://github.com/Blackman99/sveltepress/commit/a796d44f3b7a4f912c5951bc1067e23ebadb2894) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`f0e02ea`](https://github.com/Blackman99/sveltepress/commit/f0e02ea4a72b096afa1c5434a8479304017294c1) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`c6e0338`](https://github.com/Blackman99/sveltepress/commit/c6e03387552a09f4640819682a94851ac529e7e4) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`55ad74b`](https://github.com/Blackman99/sveltepress/commit/55ad74bc60d3a1ec1db0b612287e1c5996dbe2f2) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`e07a834`](https://github.com/Blackman99/sveltepress/commit/e07a8347611f6630e72e37846eb85cd765f9d14d) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`e503e7f`](https://github.com/Blackman99/sveltepress/commit/e503e7fbb3f9a2e929b6a1f8d1b7b052fb359a4d) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`00b853a`](https://github.com/Blackman99/sveltepress/commit/00b853a5a49be0e791a4cce074307da44dcbd42f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`09f8601`](https://github.com/Blackman99/sveltepress/commit/09f8601df03d496bc526f9fc16f3e5dcaa95e0ea) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`72e8b8f`](https://github.com/Blackman99/sveltepress/commit/72e8b8f83eac9391ad615204f2509335ba09c433) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`84cfca0`](https://github.com/Blackman99/sveltepress/commit/84cfca00149ea63969059bce14317ea548f4d87b) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`749212d`](https://github.com/Blackman99/sveltepress/commit/749212dc47e74bc0cb85bdd80c2383323b53fe4e) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`45739bb`](https://github.com/Blackman99/sveltepress/commit/45739bb10b36317f9c6a11648a672895efae29ea) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`5320ea1`](https://github.com/Blackman99/sveltepress/commit/5320ea1c72109642233486849577e9fcb943e723) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`774cd63`](https://github.com/Blackman99/sveltepress/commit/774cd63cdc1561ac45a2bed6a4fc16a38a932f09) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`71bffe5`](https://github.com/Blackman99/sveltepress/commit/71bffe54120b9d6def76bfc91b2e2fbe60f82a1a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`713eabe`](https://github.com/Blackman99/sveltepress/commit/713eabe162cd6b6d54841cbf359f26f9a1a93888) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`e2b15d9`](https://github.com/Blackman99/sveltepress/commit/e2b15d90d5aace05bbd3474f438ff77099ffd35d) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`09804b2`](https://github.com/Blackman99/sveltepress/commit/09804b268e8947e3b8cbfd78dba83be2f4d0a63e) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`7e7b318`](https://github.com/Blackman99/sveltepress/commit/7e7b318d435ce5b0ac12cb786790b5e1119abcf0) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`54ed424`](https://github.com/Blackman99/sveltepress/commit/54ed42467d3ea1e342223b422d43da32ccc359e0) Thanks [@Blackman99](https://github.com/Blackman99)! - Require SvelteKit 2.65.1 or newer so static builds use the upstream fix for absolute preload dependency paths.

- [`8797bb2`](https://github.com/Blackman99/sveltepress/commit/8797bb297f55f14d2c6f00717bb1acef060f7b5f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`8b4373c`](https://github.com/Blackman99/sveltepress/commit/8b4373cb08fa5a0b13f66653202dceb430d2d4be) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`8fbbc00`](https://github.com/Blackman99/sveltepress/commit/8fbbc0064ae0acf38c6aaadb137895c747c993a9) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`432a472`](https://github.com/Blackman99/sveltepress/commit/432a4725f90079b332503b5ff2d5635fe7681e7d) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`cfb0971`](https://github.com/Blackman99/sveltepress/commit/cfb09715b9ba100aea858d12def34a4ae4e9a7be) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`c0ab344`](https://github.com/Blackman99/sveltepress/commit/c0ab34444c4f73717875d9bbfd83b439153eae01) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`506dd16`](https://github.com/Blackman99/sveltepress/commit/506dd165e83b87eb5877d0cb06acb8da1f7e72ad) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`e31d811`](https://github.com/Blackman99/sveltepress/commit/e31d81112bff8ad48118f3b1e3d27689d898911c) Thanks [@Blackman99](https://github.com/Blackman99)! - Upgrade the SvelteKit Vite toolchain to Vite 8 and `@sveltejs/vite-plugin-svelte` 7.

## 1.3.11

### Patch Changes

- [`43a9f0d`](https://github.com/Blackman99/sveltepress/commit/43a9f0dfcfb012d3d1feee2fbae6e8d55a3660cd) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`65eec59`](https://github.com/Blackman99/sveltepress/commit/65eec59ae2cd280b1141fb0f915611bc87dd3fa3) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`716bf25`](https://github.com/Blackman99/sveltepress/commit/716bf25501ef1e5277e36aa174ea9b574990e6a4) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`8dfdc20`](https://github.com/Blackman99/sveltepress/commit/8dfdc2035b524b19a08a8fff3120f73e17e6c586) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`31fd7aa`](https://github.com/Blackman99/sveltepress/commit/31fd7aa2c9858e738c1eb06db49b586d0f95b6ae) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`2c6a6cb`](https://github.com/Blackman99/sveltepress/commit/2c6a6cb7d5aa3e0ee66840ecb3e5ca6e99ac5b92) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`415f1d2`](https://github.com/Blackman99/sveltepress/commit/415f1d263223b6c8ecfc3947e1e3b5dfe770273c) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`2a03fdb`](https://github.com/Blackman99/sveltepress/commit/2a03fdb41c9f906c879a1e852ae0feac699d8cd1) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.3.10

### Patch Changes

- [`a2951cc`](https://github.com/Blackman99/sveltepress/commit/a2951cc96906215334eeafcbe7238b5700c2433a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`3319077`](https://github.com/Blackman99/sveltepress/commit/3319077b9211e90289e7e1a8ea9231dda9a099f9) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`fb2e8f3`](https://github.com/Blackman99/sveltepress/commit/fb2e8f3e6337614db98305350af1bb28ae79d20a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`6a37a9d`](https://github.com/Blackman99/sveltepress/commit/6a37a9dfe481aab39e13e1c822c26331bae3f6ca) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`6f79b22`](https://github.com/Blackman99/sveltepress/commit/6f79b22550631d2186e9cfea1e481a4b4937db0d) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`60c1b75`](https://github.com/Blackman99/sveltepress/commit/60c1b75eca801113c4096c6584f1266ae9fccfbb) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`1461f0d`](https://github.com/Blackman99/sveltepress/commit/1461f0d4f3073326b3e30a0ddc9d574c25fddf4f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`e34559e`](https://github.com/Blackman99/sveltepress/commit/e34559eb78b0000ec1f1432a5edffadaa2f92534) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`d8a8c1e`](https://github.com/Blackman99/sveltepress/commit/d8a8c1e47a6aa109b693a265126dc3fbf0408b9a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`7044632`](https://github.com/Blackman99/sveltepress/commit/704463224f3f7e58c7d2aa15c1d420238bdd070a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`adbe413`](https://github.com/Blackman99/sveltepress/commit/adbe4130187e3a1cf306b6529d5fa14fd9080bbb) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`eadb518`](https://github.com/Blackman99/sveltepress/commit/eadb518f9d8de81924c7a960be7e3747b53d8a99) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`e9c4a9c`](https://github.com/Blackman99/sveltepress/commit/e9c4a9cca70c7e96807d0d39e95f55df592ad38e) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`944e14c`](https://github.com/Blackman99/sveltepress/commit/944e14c99e32dae4da07ebb0afe6fdf529fe3624) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`7dd8d29`](https://github.com/Blackman99/sveltepress/commit/7dd8d2994b9e2b63403304f5314588858d6fa88a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`df81811`](https://github.com/Blackman99/sveltepress/commit/df81811db9acf53de5bf4fdb29aff052ec784670) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`fdb6c31`](https://github.com/Blackman99/sveltepress/commit/fdb6c31c4e7532431fd01b94a42f2ebfc908f900) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.3.9

### Patch Changes

- [`f914314`](https://github.com/Blackman99/sveltepress/commit/f914314dc9aa018af4342bba3f6cbd26f3d3b778) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`560d345`](https://github.com/Blackman99/sveltepress/commit/560d345adab971af0180c2ea5058f5ecc41a25b5) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`e12d382`](https://github.com/Blackman99/sveltepress/commit/e12d382c2d387b9549dce8d1aac267fd8a815127) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`3bcdedd`](https://github.com/Blackman99/sveltepress/commit/3bcdedd88f062b3def62521624ffabef956a1842) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`d8d4ea0`](https://github.com/Blackman99/sveltepress/commit/d8d4ea02e014c23dde0cf5c90c0ba72dbebcc6f6) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.3.8

### Patch Changes

- [`63b6e0f`](https://github.com/Blackman99/sveltepress/commit/63b6e0f69aef95ac1e268d608e59d0eea6720150) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.3.7

### Patch Changes

- [`4eadb2d`](https://github.com/Blackman99/sveltepress/commit/4eadb2d87ad5b07a2ebf081890503c7e2d95ed2f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`4ab0ca0`](https://github.com/Blackman99/sveltepress/commit/4ab0ca05781ff0c68beeb841817f5369ad554635) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`c7823d4`](https://github.com/Blackman99/sveltepress/commit/c7823d4b470efb0822147c9324ea389f8f019c4e) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`ff05eb5`](https://github.com/Blackman99/sveltepress/commit/ff05eb540e1c52e052fef69658e079dfaaeac2b6) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`b8d4c39`](https://github.com/Blackman99/sveltepress/commit/b8d4c392f6ed0da5a01512184170b535741ff831) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`3ece206`](https://github.com/Blackman99/sveltepress/commit/3ece206544f9dadb00a43d01887d7d45e04907c6) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`2317fd0`](https://github.com/Blackman99/sveltepress/commit/2317fd026dabadfcd754305e5d8a8a70172bc514) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`89f33ff`](https://github.com/Blackman99/sveltepress/commit/89f33ff91063dd6f4882bd3c81815965b1411dd7) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`a250982`](https://github.com/Blackman99/sveltepress/commit/a25098285e6f691d0cf0dd8301f79f13b73d7cc9) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`af8b8ba`](https://github.com/Blackman99/sveltepress/commit/af8b8bae313826d654ca25a5a616ee04bf927429) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`95fc8e0`](https://github.com/Blackman99/sveltepress/commit/95fc8e01ed67011618d61fdf8bea42f664d1fd04) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`6de6e32`](https://github.com/Blackman99/sveltepress/commit/6de6e32de4af13189541d16ae2f54ae1742a947f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`fc8ed72`](https://github.com/Blackman99/sveltepress/commit/fc8ed7203bfe10ab600e2f84c360205fe1be834a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`7d39a86`](https://github.com/Blackman99/sveltepress/commit/7d39a86e43c022b1af72283582b8636d4746796f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`0493624`](https://github.com/Blackman99/sveltepress/commit/0493624fd114fa2ad5795cf33b7c5d3a8199364f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`80831d7`](https://github.com/Blackman99/sveltepress/commit/80831d7eff047fd258e69946bc0d8214eee67e24) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`050ce2e`](https://github.com/Blackman99/sveltepress/commit/050ce2e57dafffce7a9e57dc36567402940a9b74) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`b80f9a3`](https://github.com/Blackman99/sveltepress/commit/b80f9a3b911eb6113785ac85deac3330e84e0846) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`707c91f`](https://github.com/Blackman99/sveltepress/commit/707c91f0e3edf47ad06123d3fc5cdb6bdf3515bf) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`47d564a`](https://github.com/Blackman99/sveltepress/commit/47d564a1b4f6b9d468fbf6e89aa1d8c767306ee9) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`aebed87`](https://github.com/Blackman99/sveltepress/commit/aebed877e0028cec4e9d6ac58d8c5f46b1e2ec6a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`0d790f0`](https://github.com/Blackman99/sveltepress/commit/0d790f0c26031dd9c3730e8bf7f8b55edf1096f8) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`1dca2f7`](https://github.com/Blackman99/sveltepress/commit/1dca2f7a8956b43559357f41bfab09ef32934cdd) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`9c68580`](https://github.com/Blackman99/sveltepress/commit/9c685803dd501da1c13f93abd7ca1be8ef0aea0f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`95d3335`](https://github.com/Blackman99/sveltepress/commit/95d3335987de5956c4d7ce42cd3abe75d544d7f0) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`35db0cf`](https://github.com/Blackman99/sveltepress/commit/35db0cf66f2a0eba56a0f54d234c651c38e90e07) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`ddbe48e`](https://github.com/Blackman99/sveltepress/commit/ddbe48ea35665f3d13d9c755a132ad383c88e54a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`351ced1`](https://github.com/Blackman99/sveltepress/commit/351ced10878bc5ceea486b0c000159cf30e7084d) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`81a39ce`](https://github.com/Blackman99/sveltepress/commit/81a39ce2b52ae0048f650b23e6c3bae918797929) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`332f066`](https://github.com/Blackman99/sveltepress/commit/332f06662cf120a482031225b806763c88d17835) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`01fae3a`](https://github.com/Blackman99/sveltepress/commit/01fae3aed1c94a179c7ff4ad0d6d8ceeb3b30b85) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`80e2e80`](https://github.com/Blackman99/sveltepress/commit/80e2e8019c57fc34478af2ddce5b0e087c739e34) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`03a2e9f`](https://github.com/Blackman99/sveltepress/commit/03a2e9f27922d18044988e32753aa4e021c33075) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`920ab84`](https://github.com/Blackman99/sveltepress/commit/920ab848c3cd9709d786e2dfd1de49e3b1dc7da8) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`8895432`](https://github.com/Blackman99/sveltepress/commit/8895432d61f1d9110cd2cf0da61a1f5f5f5dc4e1) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`7436a6e`](https://github.com/Blackman99/sveltepress/commit/7436a6e3d4ab3c086a4349c067a9b0c1508f5fca) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`f16c9c9`](https://github.com/Blackman99/sveltepress/commit/f16c9c91c937befc78ca860cdc59a6506338e95b) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`0734989`](https://github.com/Blackman99/sveltepress/commit/07349893af483191da4daacf0cd1a615f6668133) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.3.6

### Patch Changes

- [`2b80c47`](https://github.com/SveltePress/sveltepress/commit/2b80c475cda1f1d7ec091742ea14da3521e6f630) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`24d04ca`](https://github.com/SveltePress/sveltepress/commit/24d04ca931a45cd37ea0bf297de54020161d1edf) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`aa4a9b0`](https://github.com/SveltePress/sveltepress/commit/aa4a9b0c1d1902cbf8c2816a8d771bfdb08033a5) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`e80bf7f`](https://github.com/SveltePress/sveltepress/commit/e80bf7fda614997b7cafc9ccbc08cbfa9466111b) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`1345207`](https://github.com/SveltePress/sveltepress/commit/1345207c7c02db294a5b30c7fb1a148515679d49) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.3.5

### Patch Changes

- [`a3b2e77`](https://github.com/SveltePress/sveltepress/commit/a3b2e777d98cf9b693e977de76b7c6ee126b8b0f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`66c5813`](https://github.com/SveltePress/sveltepress/commit/66c581379e1de05a738ca89691e419581708d907) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`d367cb0`](https://github.com/SveltePress/sveltepress/commit/d367cb0d3abbe7d67a9845cc0d6280bd7c8d9d62) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`d6fc2a9`](https://github.com/SveltePress/sveltepress/commit/d6fc2a9bcb927256b18c17d1380048d390762168) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`d51724e`](https://github.com/SveltePress/sveltepress/commit/d51724e0daae8ce19c3c49055c3e0c7148a7bcf4) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`d33f152`](https://github.com/SveltePress/sveltepress/commit/d33f152204d5dc0017566f17c10d6c247db1f0cd) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`5465a2a`](https://github.com/SveltePress/sveltepress/commit/5465a2ab14ed6d4d3b56d4bb198b67daa6605560) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`d6db215`](https://github.com/SveltePress/sveltepress/commit/d6db2155bc85f4f93016411ad23a198bfed71be2) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`8e14c19`](https://github.com/SveltePress/sveltepress/commit/8e14c191aa0da4649d1c68fc201b899f03865520) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`abb1f98`](https://github.com/SveltePress/sveltepress/commit/abb1f98ba0714f4ce38e624356408335d5e087bc) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`cfe10b6`](https://github.com/SveltePress/sveltepress/commit/cfe10b6add888fee74a0532898cad540c8844b0a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`cb9b237`](https://github.com/SveltePress/sveltepress/commit/cb9b237841281d4b59ffcf760693989511d2934d) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`125ca99`](https://github.com/SveltePress/sveltepress/commit/125ca991d3fca19a4717811721a598c073333199) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`4c71051`](https://github.com/SveltePress/sveltepress/commit/4c7105137042c11b3cac96bb7ab6b6166b303761) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`4c334ad`](https://github.com/SveltePress/sveltepress/commit/4c334ade9a8c5ec6d72be5f02d4f4f6ff3edc17d) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`63d0635`](https://github.com/SveltePress/sveltepress/commit/63d06351b38d6c7892ca848498e13576f5a6feb5) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`3ef3447`](https://github.com/SveltePress/sveltepress/commit/3ef3447ae1bae82e7551a994deb9752fd9fc0616) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`7b7dafe`](https://github.com/SveltePress/sveltepress/commit/7b7dafed795b20b9a452936591e642a5d4065611) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`27cd59c`](https://github.com/SveltePress/sveltepress/commit/27cd59cd99c090ca2b03dc875c76edf679c79f74) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.3.4

### Patch Changes

- [`2ac67be`](https://github.com/SveltePress/sveltepress/commit/2ac67be47020afff456db18b1e94c50b9f4f6e73) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [#366](https://github.com/SveltePress/sveltepress/pull/366) [`28b385f`](https://github.com/SveltePress/sveltepress/commit/28b385fcb0934a5b1023b3eddc6676e0ba548080) Thanks [@sacrosanctic](https://github.com/sacrosanctic)! - feat: support markdown image syntax #363

- [`fae6f9b`](https://github.com/SveltePress/sveltepress/commit/fae6f9bcc3cc417d8dd78a6a81d3795b74157986) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`78b82c5`](https://github.com/SveltePress/sveltepress/commit/78b82c5cca44fc1c2bd9f55d08bb9d267c5a2370) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`635ef67`](https://github.com/SveltePress/sveltepress/commit/635ef676824a0e4e1f5504d54952620ca795ff45) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.3.3

### Patch Changes

- [`b1b6b93`](https://github.com/SveltePress/sveltepress/commit/b1b6b9325211b522cfb299422b5b343e94627b50) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`8061c21`](https://github.com/SveltePress/sveltepress/commit/8061c215c5606d367b63337be76aa0b687d4d5b3) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`c3a84fa`](https://github.com/SveltePress/sveltepress/commit/c3a84fa5c76159e46cda0491d0d6b5daa668b754) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #357

- [`de27ca5`](https://github.com/SveltePress/sveltepress/commit/de27ca53869cf2d916d801dcc4967c98ed7d843d) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`6770023`](https://github.com/SveltePress/sveltepress/commit/6770023d8da3d463a4ba419ff7ad318daafba0c4) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`5bc5fab`](https://github.com/SveltePress/sveltepress/commit/5bc5fab446a1ab16478e0b659b4692891cd839a8) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`ad0e5b0`](https://github.com/SveltePress/sveltepress/commit/ad0e5b07c5970b241d1138801cc03e49545c174f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`dcd2d77`](https://github.com/SveltePress/sveltepress/commit/dcd2d77959f6d44adf1ceb3de882e0086ddb47d2) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`c35c4cf`](https://github.com/SveltePress/sveltepress/commit/c35c4cf0bef8fb6280cdc5f130d17e841ca1654f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.3.2

### Patch Changes

- [`4a00ad6`](https://github.com/SveltePress/sveltepress/commit/4a00ad6e43db0a67b29f2b6ef06158c5a3f3b6aa) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`06aec66`](https://github.com/SveltePress/sveltepress/commit/06aec66d5c3bc61ea845c8654dc6fa91bacc138e) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`7c55f3d`](https://github.com/SveltePress/sveltepress/commit/7c55f3dd6e1a1d7bf4713aeb103e43109001fe3b) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`7e35631`](https://github.com/SveltePress/sveltepress/commit/7e35631555a6e67270dae5f0c71612068be97b55) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`b65ec6d`](https://github.com/SveltePress/sveltepress/commit/b65ec6d7111417a8d1a59e2a090b4e787a2ea330) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`7adf3b6`](https://github.com/SveltePress/sveltepress/commit/7adf3b6e192b8d6e0915c86dea45e7cdc6ab2180) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: unexpected first child interception

- [`6ce1f64`](https://github.com/SveltePress/sveltepress/commit/6ce1f64c1179644e49b741bd83d8d0548d8a774d) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for controling the final order of all remark/rehype plugins

- [`87172c6`](https://github.com/SveltePress/sveltepress/commit/87172c6ca712df9807e2f91fe9492b838b59089b) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`f3e0bde`](https://github.com/SveltePress/sveltepress/commit/f3e0bde453cf293d30dd8f63b140481ac1b19de8) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add frontmatter control for disable page layout content

## 1.3.1

### Patch Changes

- [`f7b051f`](https://github.com/SveltePress/sveltepress/commit/f7b051f93638c8f1eab2d327efb10e3859569474) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: history dark mode error"

## 1.3.0

### Minor Changes

- [`a357204`](https://github.com/SveltePress/sveltepress/commit/a35720449761c51ef714268f8a37eaeaf19819f2) Thanks [@Blackman99](https://github.com/Blackman99)! - #341

- [`aa05217`](https://github.com/SveltePress/sveltepress/commit/aa0521737a40f5bbd4caa102bd60bffdcfdb6a18) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: sync deps

## 1.2.2

### Patch Changes

- [`6ff577f`](https://github.com/SveltePress/sveltepress/commit/6ff577f905e145b84c9a24e07946038d724035f5) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: #331

## 1.2.1

### Patch Changes

- [#322](https://github.com/SveltePress/sveltepress/pull/322) [`d34eb65`](https://github.com/SveltePress/sveltepress/commit/d34eb65fbdcbd7c6308461fe0f2534dd8bb4f4d8) Thanks [@baokeyu123](https://github.com/baokeyu123)! - fix: with base logic

## 1.2.0

### Minor Changes

- [#319](https://github.com/SveltePress/sveltepress/pull/319) [`b77bb66`](https://github.com/SveltePress/sveltepress/commit/b77bb66b74ba73d2419231e1075e9b6a7988f532) Thanks [@Hejtmus](https://github.com/Hejtmus)! - feat: auto add base path for links and logo image sources (#159)

- [`f101555`](https://github.com/SveltePress/sveltepress/commit/f101555922d9dc7515ea3e5ad10bdadf139125bf) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add runtime CodeBlock component

### Patch Changes

- [`6ce80a6`](https://github.com/SveltePress/sveltepress/commit/6ce80a66ac84eff6cbba1bc46dcdabe04ffb75d7) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: link resolve

## 1.1.5

### Patch Changes

- [`089273f`](https://github.com/SveltePress/sveltepress/commit/089273f5239e1b5a31240fdbc09c8b7a36b059cd) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #316

## 1.1.4

### Patch Changes

- [`5a9c33d`](https://github.com/SveltePress/sveltepress/commit/5a9c33dfae7e1bd0122049a2555c3f5d171dfe54) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #312

## 1.1.3

### Patch Changes

- [`39d725f`](https://github.com/SveltePress/sveltepress/commit/39d725ff281a9b6ea4c7a61ec9254309cba4eb7f) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: vite package type

## 1.1.2

### Patch Changes

- [`7108bb7`](https://github.com/SveltePress/sveltepress/commit/7108bb79384823a95b93139ca1d0485f6c9d71eb) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: publish script

## 1.1.1

### Patch Changes

- [`eb98ca7`](https://github.com/SveltePress/sveltepress/commit/eb98ca7d5da326f1487d4354729fd21e5cf12b58) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: frontmatter should respect user defined in +page.svelte files"

- [`eb98ca7`](https://github.com/SveltePress/sveltepress/commit/eb98ca7d5da326f1487d4354729fd21e5cf12b58) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: command in md

- [`eb98ca7`](https://github.com/SveltePress/sveltepress/commit/eb98ca7d5da326f1487d4354729fd21e5cf12b58) Thanks [@Blackman99](https://github.com/Blackman99)! - docs: update links"

## 1.1.0

### Minor Changes

- [`bbb3e4f`](https://github.com/SveltePress/sveltepress/commit/bbb3e4fa857f2d0c9e8b03828f1313b1dda66cb3) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: refactor

## 1.0.0

### Major Changes

- [#292](https://github.com/SveltePress/sveltepress/pull/292) [`4727cc5`](https://github.com/SveltePress/sveltepress/commit/4727cc54d85623783e3c4a8c23a797473b504d02) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: migrate svelte to v5

## 0.35.0

### Minor Changes

- [`fe78373`](https://github.com/SveltePress/sveltepress/commit/fe78373ebe3c6593a675c0bc89a66f6c8eb59da2) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize twoslash for svelte

## 0.34.1

### Patch Changes

- [`8a5d1eb`](https://github.com/SveltePress/sveltepress/commit/8a5d1eb154f7b0a91573319d78e3ac228b7f35c8) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize shiki

## 0.34.0

### Minor Changes

- [`975e128`](https://github.com/SveltePress/sveltepress/commit/975e12816d1a7560f7768bb0248062a75d310ddb) - fix: TabPanel & Feature component behaviour

- [`975e128`](https://github.com/SveltePress/sveltepress/commit/975e12816d1a7560f7768bb0248062a75d310ddb) - feat: use unocess safelist reimplement prebuild iconify icons

- [`975e128`](https://github.com/SveltePress/sveltepress/commit/975e12816d1a7560f7768bb0248062a75d310ddb) - chore: update deps

- [`975e128`](https://github.com/SveltePress/sveltepress/commit/975e12816d1a7560f7768bb0248062a75d310ddb) - chore: remove @iconfiy/json package. Use @iconify-json/[collection] packages instead

## 0.33.2

### Patch Changes

- [`94af3b4`](https://github.com/SveltePress/sveltepress/commit/94af3b4ae6f7be2f0b916048ac5fc14c529b29b7) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: moving twoslash style import into twoslash package

- [`94af3b4`](https://github.com/SveltePress/sveltepress/commit/94af3b4ae6f7be2f0b916048ac5fc14c529b29b7) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add frontmatter to manually control sidebar and header

## 0.33.1

### Patch Changes

- [`21fda3d`](https://github.com/SveltePress/sveltepress/commit/21fda3daebbf250c24618c135fd82bb630f33875) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: make twoslash required exlict option by user

## 0.33.0

### Minor Changes

- [#263](https://github.com/SveltePress/sveltepress/pull/263) [`88b5058`](https://github.com/SveltePress/sveltepress/commit/88b5058c806ea268b412679aa60e1524107d879f) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for twoslash in svelte

### Patch Changes

- [`feef5e9`](https://github.com/SveltePress/sveltepress/commit/feef5e9e6fb0d9979ec5a4bac59395fbf09cf603) Thanks [@Blackman99](https://github.com/Blackman99)! - refactor: extract twoslash relative things into twoslash package

- [#263](https://github.com/SveltePress/sveltepress/pull/263) [`88b5058`](https://github.com/SveltePress/sveltepress/commit/88b5058c806ea268b412679aa60e1524107d879f) Thanks [@Blackman99](https://github.com/Blackman99)! - docs: use Tabs/TabPanel to optimize svelte in markdown section docs

- docs: update twoslash in svelte

- [`21cd863`](https://github.com/SveltePress/sveltepress/commit/21cd863ce92786ea1820a292e247371c30aef2bd) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: only import ts code snippet would need to add @noError leading line

- fix: page toc

## 0.32.1

### Patch Changes

- [`3be117c`](https://github.com/SveltePress/sveltepress/commit/3be117c342d59b409377e3e93caa15a31e802afe) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`aa4a9a2`](https://github.com/SveltePress/sveltepress/commit/aa4a9a2cacc40f65eca4e074817cb97dc7812fbb) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: floatingClass should have a default undefined value

- [`aa4a9a2`](https://github.com/SveltePress/sveltepress/commit/aa4a9a2cacc40f65eca4e074817cb97dc7812fbb) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add context module and pass the isDark store #243

## 0.32.0

### Minor Changes

- [`0c205b5`](https://github.com/SveltePress/sveltepress/commit/0c205b52eaa27665c49ffe53e93f1048433ef4d3) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add twoslash support

- [#232](https://github.com/SveltePress/sveltepress/pull/232) [`156e505`](https://github.com/SveltePress/sveltepress/commit/156e505cc7b99dcf0cf1149e27757f664bcf45c1) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add twoslash svelte floating renderer

### Patch Changes

- [#234](https://github.com/SveltePress/sveltepress/pull/234) [`111652a`](https://github.com/SveltePress/sveltepress/commit/111652a259e9a2fab7523b93428afda656a3b109) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: link external condition #233

## 0.31.6

### Patch Changes

- [`5b6546f`](https://github.com/SveltePress/sveltepress/commit/5b6546fb0878f50564c2961b5c2a397e1aaba3b5) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: use shiki built-in light/dark theme support

## 0.31.5

### Patch Changes

- [`af69ac0`](https://github.com/SveltePress/sveltepress/commit/af69ac0a09074c18f57a07312a3b7d638fbd85bc) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: customize hilighter theme broken #227

## 0.31.4

### Patch Changes

- [#222](https://github.com/SveltePress/sveltepress/pull/222) [`e1357e4`](https://github.com/SveltePress/sveltepress/commit/e1357e428212309efe1f24c181bb432b5780a022) Thanks [@renovate](https://github.com/apps/renovate)! - chore: update shiki to 1.0

## 0.31.3

### Patch Changes

- [`c64a842`](https://github.com/SveltePress/sveltepress/commit/c64a84202399f29cc85c3c910e922f6453ac23e8) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: vitePreprocess import position

## 0.31.2

### Patch Changes

- [`07cc659`](https://github.com/SveltePress/sveltepress/commit/07cc6590895e40ede2f9cc96f33127c3ff8ad8e6) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 0.31.1

### Patch Changes

- [`b33a409`](https://github.com/SveltePress/sveltepress/commit/b33a40940c9dd2a1ff20de877e9f1f2e22805cdc) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: vitePreprocess import

- [`c5b0c70`](https://github.com/SveltePress/sveltepress/commit/c5b0c709fc0c921d84032baa28603453bac7df77) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`bbc58e5`](https://github.com/SveltePress/sveltepress/commit/bbc58e5e18883a4ffa6b1b9fe59fd570550d7661) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: vitest snapshots

## 0.31.0

### Minor Changes

- [`5fe4feb`](https://github.com/SveltePress/sveltepress/commit/5fe4feb286decc62d243147eebbf863ef2665ca8) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

### Patch Changes

- [`d586a22`](https://github.com/SveltePress/sveltepress/commit/d586a2253e20b2ccad72737f2bda91a51f55ee74) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: ActionButton link should be with base

## 0.30.1

### Patch Changes

- [`086f070`](https://github.com/SveltePress/sveltepress/commit/086f07062928a8b14b866b61b64939dde0a241a0) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: page switcher should contain base path

## 0.30.0

### Minor Changes

- [`cf7f2f2`](https://github.com/SveltePress/sveltepress/commit/cf7f2f2fbdb639dc0e3ba45a5dc05aeb775f6b8b) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for nested sidebar

## 0.29.1

### Patch Changes

- [`edf9ac8`](https://github.com/SveltePress/sveltepress/commit/edf9ac8b55956d26e89c769d49aaf55acf6b81f8) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: remove display-xxx usage in new version of unocss

## 0.29.0

### Minor Changes

- [`0ed98f4`](https://github.com/SveltePress/sveltepress/commit/0ed98f4becf301da1ba9e9b8f348440b26543d9f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`23f59b3`](https://github.com/SveltePress/sveltepress/commit/23f59b30821bc0c8a97bd0a302c3536284d38827) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: ts not supported in +page.svelte

### Patch Changes

- [`fa9330d`](https://github.com/SveltePress/sveltepress/commit/fa9330de2a09da539e92371b7f9bf9677d43abd8) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 0.28.0

### Minor Changes

- [`385e76c`](https://github.com/SveltePress/sveltepress/commit/385e76c04d18fc0f7bbcab6cdfca6ddc24bfdf49) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

### Patch Changes

- [`40b6663`](https://github.com/SveltePress/sveltepress/commit/40b666395da977f2805057f614c6e3879cbb6cb1) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 0.27.1

### Patch Changes

- [`0c79689`](https://github.com/SveltePress/sveltepress/commit/0c79689ee7d4f29b57d60f39437ddf68760c67bc) Thanks [@Blackman99](https://github.com/Blackman99)! - chore(deps): update deps

## 0.27.0

### Minor Changes

- [`c5238d2`](https://github.com/SveltePress/sveltepress/commit/c5238d2abdcb4b08b3604840c1d8c9c1f10cd6df) Thanks [@Blackman99](https://github.com/Blackman99)! - docs: add markdown writing guide

- [`b4f7059`](https://github.com/SveltePress/sveltepress/commit/b4f70592fc79826ca8950af84672cebc8541ec68) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: make footnote label work in md live code

- [`36608c7`](https://github.com/SveltePress/sveltepress/commit/36608c77f45d283c0a90b2102f14d00b709bb204) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for footnote

- [`adcf360`](https://github.com/SveltePress/sveltepress/commit/adcf360e43a130df3d4e26c57506fa717824c030) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for emojis

## 0.26.1

### Patch Changes

- [`677c1f5`](https://github.com/SveltePress/sveltepress/commit/677c1f57756578f7d4a31e8225ce16c58bb5e7b7) Thanks [@Blackman99](https://github.com/Blackman99)! - perf: optimize navbar and sidebar load

## 0.26.0

### Minor Changes

- [`c0adb3b`](https://github.com/SveltePress/sveltepress/commit/c0adb3b0a8525bc2f167c1afd8f0e3ef80107268) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for special heading

- [`973dee2`](https://github.com/SveltePress/sveltepress/commit/973dee28e8698d6187ac59532b6306e5f052d8dd) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for complex heading content

- [`973dee2`](https://github.com/SveltePress/sveltepress/commit/973dee28e8698d6187ac59532b6306e5f052d8dd) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: disable leaf and text directives

### Patch Changes

- [`0c95b4e`](https://github.com/SveltePress/sveltepress/commit/0c95b4e98bc9c688afab280d1776a630e70674de) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 0.25.1

### Patch Changes

- [`2b91144`](https://github.com/SveltePress/sveltepress/commit/2b911444904c817ea9910a655ffe96109fd7df08) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: disable a11y by new shiki

- [`2b91144`](https://github.com/SveltePress/sveltepress/commit/2b911444904c817ea9910a655ffe96109fd7df08) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 0.25.0

### Minor Changes

- [`470316c`](https://github.com/SveltePress/sveltepress/commit/470316c2fc497f584e2e963fad9231a86b1c989a) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: core vite plugin should only handle +page/+layout files

## 0.24.1

### Patch Changes

- [`4496cf7`](https://github.com/SveltePress/sveltepress/commit/4496cf745e55166a6521889cc4881b9c7cf6c014) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`4496cf7`](https://github.com/SveltePress/sveltepress/commit/4496cf745e55166a6521889cc4881b9c7cf6c014) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update eslint

- [`4496cf7`](https://github.com/SveltePress/sveltepress/commit/4496cf745e55166a6521889cc4881b9c7cf6c014) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: vFile

## 0.24.0

### Minor Changes

- [`afa6270`](https://github.com/SveltePress/sveltepress/commit/afa6270b0c01e39e588f0685bcd43ac814912b55) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: upgrade svelte to version 4

- [`afa6270`](https://github.com/SveltePress/sveltepress/commit/afa6270b0c01e39e588f0685bcd43ac814912b55) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: ally warning

- [`a6db351`](https://github.com/SveltePress/sveltepress/commit/a6db351cc59adbcbdf8730254034a79ecb4cbb14) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: use new eslint rules

## 0.23.0

### Minor Changes

- [`6e31ff6`](https://github.com/SveltePress/sveltepress/commit/6e31ff64fbaab0546cda1334ea391f012a223620) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for async svelte live code block

## 0.22.0

### Minor Changes

- [`7411de1`](https://github.com/SveltePress/sveltepress/commit/7411de1e7eaaec9a1c4b39906e52e520a55e51e1) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 0.21.0

### Minor Changes

- [`20f2387`](https://github.com/SveltePress/sveltepress/commit/20f2387a4cb677bb72039467f3453a7667146955) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: missing support for svelte syntax

## 0.20.0

### Minor Changes

- [`bb036b7`](https://github.com/SveltePress/sveltepress/commit/bb036b77e5c1138ccaf018ecaf7b647b1fbd90dd) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: iconfiy icons pre-build

## 0.19.0

### Minor Changes

- [`6a2def1`](https://github.com/SveltePress/sveltepress/commit/6a2def113a48a70a04aa509fcac6925c7660e370) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for customize icon nav item

- [`456f9fe`](https://github.com/SveltePress/sveltepress/commit/456f9fecffa325de6aafcca6e7f9a615e54e6102) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for customize highlighter langs and themes

## 0.18.0

### Minor Changes

- [`0442d54`](https://github.com/SveltePress/sveltepress/commit/0442d54800212f5440d9237fa3344267fd0b2811) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: update sveltekit and vite version to fix file not found in vite manifest bug

## 0.17.2

### Patch Changes

- [`3bacebe`](https://github.com/SveltePress/sveltepress/commit/3bacebeb1543c1e455b8c866e9ed2bd45323fb64) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update sveltekit version

## 0.17.1

### Patch Changes

- [`42cd907`](https://github.com/SveltePress/sveltepress/commit/42cd9074654315aa8ad5c4804364dda805b099d0) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update sveltekit

## 0.17.0

### Minor Changes

- [`93cd37b`](https://github.com/SveltePress/sveltepress/commit/93cd37b501d1e404266c27ca554c4b2fa479604e) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for mardown live code

## 0.16.0

### Minor Changes

- [`7b1a226`](https://github.com/SveltePress/sveltepress/commit/7b1a226290a9e79a41795ea5c4e2bffe40feca0a) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for use custom remark and rehype plugins

## 0.15.3

### Patch Changes

- [`7578aa5`](https://github.com/SveltePress/sveltepress/commit/7578aa543ef9789a33552c25fb5d0af464ae09c9) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add gfm support

- [`e9e3bc8`](https://github.com/SveltePress/sveltepress/commit/e9e3bc89080c21c3eeea52646dd072451b8ebb8f) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: pass missing code block meta field

## 0.15.2

### Patch Changes

- [`13fa0cc`](https://github.com/SveltePress/sveltepress/commit/13fa0cc1c078f575e961ab763e33edf833e1b315) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: replace mdsvex

## 0.15.1

### Patch Changes

- [`7660569`](https://github.com/SveltePress/sveltepress/commit/766056985e3ba5d21e357989fc1b8ac681157cb0) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: use unbuild for bundle

## 0.15.0

### Minor Changes

- [`d64336a`](https://github.com/SveltePress/sveltepress/commit/d64336a4d154811881361e89b1c06b383839215f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

### Patch Changes

- [`c7653bb`](https://github.com/SveltePress/sveltepress/commit/c7653bb64ff1b29e75a1ec38818e009d91dbd30b) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: narrow down cache size

- [`bf193f1`](https://github.com/SveltePress/sveltepress/commit/bf193f1af155aa640a2bd43a332e9dfd84fa8574) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: remove useless unocss dep

## 0.14.4

### Patch Changes

- [`f284ec2`](https://github.com/SveltePress/sveltepress/commit/f284ec23e08b27d47658fa7399e5c663df846c59) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update eslint config

- [`6ceddf5`](https://github.com/SveltePress/sveltepress/commit/6ceddf5e4b99928bd0bc0e5edb8e9c47425d0bf6) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove pass siteConfig as prop to pageLayout since can directly get from virtual module

- [`c34c630`](https://github.com/SveltePress/sveltepress/commit/c34c63075ba2e3bc428345a1683f71b7348e1fb3) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update sveltekit and lru-cache dep

## 0.14.3

### Patch Changes

- [`e88724c`](https://github.com/SveltePress/sveltepress/commit/e88724cf910de6163ee458182dd18ba1a1848223) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for param route markdown pages

- [`01eb62a`](https://github.com/SveltePress/sveltepress/commit/01eb62a7137f12b43017f5944a20ba4584b883b7) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: page re

## 0.14.2

### Patch Changes

- [`c9fec13`](https://github.com/SveltePress/sveltepress/commit/c9fec136a18d3fae6b485485df8d1277e4ab70fd) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove eslitn from single package

## 0.14.1

### Patch Changes

- [`600e13c`](https://github.com/SveltePress/sveltepress/commit/600e13c6db6bd6916191a7eaf23e6ce4805677ed) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update dependencies

## 0.14.0

### Minor Changes

- [`ffedeca`](https://github.com/SveltePress/sveltepress/commit/ffedeca550dcc6fc61f2a41c7b45cdc237f1d64f) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for using svelte:head svelte:body svelte:window tag in md

## 0.13.0

### Minor Changes

- [`6af5256`](https://github.com/SveltePress/sveltepress/commit/6af52569107184d362784c8e6b36ca19e17268a2) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: upgrade packages

## 0.12.0

### Minor Changes

- [`e76caf5`](https://github.com/SveltePress/sveltepress/commit/e76caf513806bbe18add6c2694bba6fc39869239) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for theme customize plugins order

## 0.11.2

### Patch Changes

- [`5722401`](https://github.com/SveltePress/sveltepress/commit/57224012ed973b1d71257c24b4c7a64446c9dc60) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: camelCase filename to kebab-case

## 0.11.1

### Patch Changes

- [`55c75cd`](https://github.com/SveltePress/sveltepress/commit/55c75cdd57f7e186ab3e16642c6674ae57aa3868) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: change ts,js filename convention to kebab-case

## 0.11.0

### Minor Changes

- [`5946085`](https://github.com/SveltePress/sveltepress/commit/59460857fe7f3bcd5e5820569704f5603896930a) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: move to sveltepress npm scope

## 0.10.0

### Minor Changes

- [`437d2ce`](https://github.com/Blackman99/sveltepress/commit/437d2ce6e3bb14c0e6220e37ab1e2f7e95156a4e) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: layout

## 0.9.2

### Patch Changes

- [`e75e4c5`](https://github.com/Blackman99/sveltepress/commit/e75e4c50f10fb382c542a444355c05d30947d526) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: root layout regex

- [`3ead782`](https://github.com/Blackman99/sveltepress/commit/3ead78271e1af6e95bb287a56015b919d7690d0a) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove clientImports option. Since theme writer can directly import anthing in the GlobalLayout.svelte

## 0.9.1

### Patch Changes

- [`6ba79f6`](https://github.com/Blackman99/sveltepress/commit/6ba79f6c7a49ebc7bf6776267e2058f3d6775f0b) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: move navbar to page layout to have a beter SEO and first screen rendering

## 0.9.0

### Minor Changes

- [`b26f784`](https://github.com/Blackman99/sveltepress/commit/b26f784a1de8131482ae42ec1ba2101a8e9c1191) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove unocss attributify preset to avoid FOUC

## 0.8.2

### Patch Changes

- [`3b7008b`](https://github.com/Blackman99/sveltepress/commit/3b7008b2080aa6afb4b909a758d801ffe0c4eea7) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add home page address to every package

## 0.8.1

### Patch Changes

- [`01b5d23`](https://github.com/Blackman99/sveltepress/commit/01b5d23db46dc3f367d7687ba2101d6a045557e3) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: better types support

## 0.8.0

### Minor Changes

- [`d956836`](https://github.com/Blackman99/sveltepress/commit/d9568365fc6b7fb8f3ed06617ee0f8e51d1e844c) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for specify import range in code import

## 0.7.1

### Patch Changes

- [`3013a8a`](https://github.com/Blackman99/sveltepress/commit/3013a8a209c0f28cf89b4486e9f21cb4063aeafa) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: page layout wrapper should hoist all script tag to top

- [`7d97374`](https://github.com/Blackman99/sveltepress/commit/7d973748c8da64c21ae2d07c49a719f88451e121) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add copy code block button

## 0.7.0

### Minor Changes

- [`2f90aa6`](https://github.com/Blackman99/sveltepress/commit/2f90aa6c039a03416502bef3209eac22704206d7) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add code import

### Patch Changes

- [`dfcabae`](https://github.com/Blackman99/sveltepress/commit/dfcabae14b2800234b00c2e85bc0818d49bdbee7) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: remove temp \_page.svelte for better HMR and better asset handle

## 0.6.0

### Minor Changes

- [`1c8bf46`](https://github.com/Blackman99/sveltepress/commit/1c8bf46989a9af9f92520b7de2b1905a34276b88) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for mobile view

## 0.5.1

### Patch Changes

- [`7da9c0c`](https://github.com/Blackman99/sveltepress/commit/7da9c0c6899c9da76b55ea356ef40d0be6f90cbb) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: remove vitePlugins for vite plugin config

## 0.5.0

### Minor Changes

- [`a564978`](https://github.com/Blackman99/sveltepress/commit/a564978b205aa55b1f1ab89e5990c81b9d2fa52f) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: support for custom root +layout.md

- [`12255d7`](https://github.com/Blackman99/sveltepress/commit/12255d752d417757d1a94a37f1534e4412857a58) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add page toc

- [`0d16a04`](https://github.com/Blackman99/sveltepress/commit/0d16a0481537048413a79bccb48660fb3365cd43) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: auto fit layout for all screens

## 0.4.1

### Patch Changes

- [`a28b50f`](https://github.com/Blackman99/sveltepress/commit/a28b50fffda4d0b0a4ccf0096a36ee2b303d6e59) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add last update time to page layout in theme default

- [`45ad59a`](https://github.com/Blackman99/sveltepress/commit/45ad59abe1556d155579761b71a48b9b8047ef76) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: page content should have a space to the bottom

- [`353ad20`](https://github.com/Blackman99/sveltepress/commit/353ad20ed08533f6abb7210b4b1a7d35b5666852) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add ajax bar for page loading

- [`7365e4f`](https://github.com/Blackman99/sveltepress/commit/7365e4f553d99c81ddc26cdc1ee5b916137a3cd7) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add page switcher

- [`3243feb`](https://github.com/Blackman99/sveltepress/commit/3243feb037f72070a887d866feed7de0cc73c6a2) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add edit link for theme default

## 0.4.0

### Minor Changes

- [`9b3b91c`](https://github.com/Blackman99/sveltepress/commit/9b3b91ca65d4c4bbebf3e8ffabc10e70b65f9632) Thanks [@Blackman99](https://github.com/Blackman99)! - - code block line highlight enhancement

## 0.3.3

### Patch Changes

- [`dba907d`](https://github.com/Blackman99/sveltepress/commit/dba907dd4d30a71d889fc8b1decbc6789a854efb) Thanks [@Blackman99](https://github.com/Blackman99)! - add theme defualt to optimizeDeps.exclude for client files correctly import virtual modules

## 0.3.2

### Patch Changes

- [`d3dd05e`](https://github.com/Blackman99/sveltepress/commit/d3dd05e7c172c8b477b08de4f84eb2d3085e59ae) Thanks [@Blackman99](https://github.com/Blackman99)! - fix virtual module

## 0.3.1

### Patch Changes

- [`bebed52`](https://github.com/Blackman99/sveltepress/commit/bebed526293a3463812001d34ebbd8d0d1db4bb1) Thanks [@Blackman99](https://github.com/Blackman99)! - fix virtual module resolve

## 0.3.0

### Minor Changes

- [`898b6d1`](https://github.com/Blackman99/sveltepress/commit/898b6d1d809f80e0b60a946f4ef0ec6dfa654446) Thanks [@Blackman99](https://github.com/Blackman99)! - - Support for code line highlight
  - Support for code diffs
  - Add side bar config for default theme

## 0.2.2

### Patch Changes

- de34acc: ## Fixes
  - default theme page layout routeId undefine
  - page layout not working with +page.svelte routes

  ## Features
  - Expansion and live code import sync instead of async
  - Auto title and description feature move to default theme default layout

  ## Dev
  - Add vitest for vite package
  - Add vitest for default theme package

## 0.2.1

### Patch Changes

- 7a51416: move side parse to theme default page layout

## 0.2.0

### Minor Changes

- a6c3a8c: - create tempalte updates
  - theme api refactor
  - default theme navbar
  - default theme home page
  - svelte front matter

  - Theme API
  - Site API
  - Vite plugin API

## 0.1.0

### Minor Changes

- d5d193d: - Make theme api more easy to use
  - Update the create templates

## 0.0.15

### Patch Changes

- 09f70f7: remove large @iconify/json package to save install time

## 0.0.14

### Patch Changes

- 7728ad4: add support for title and description frontmatter

## 0.0.13

### Patch Changes

- 795ce30: lru-cache should be a dependency instead of devDependency
- 77445ff: lru-cache should be a dependency instead of devDependency

## 0.0.12

### Patch Changes

- cbc1140: release

## 0.0.11

### Patch Changes

- 803f0a0: fix md hmr error

## 0.0.10

### Patch Changes

- 7ba93a6: read the latest version of vite and default theme for create package

## 0.0.9

### Patch Changes

- b3f656d: fix publish

## 0.0.8

### Patch Changes

- 8cd6a64: bump things
- c73d7ec: remove template svelte-check

## 0.0.7

### Patch Changes

- 16dea78: wrap live-code to vite package

## 0.0.6

### Patch Changes

- 93077a8: fix: unocss should be dependencies

## 0.0.5

### Patch Changes

- f60ff63: add create package tool for creating new projects

## 0.0.4

### Patch Changes

- 05b393d: optimize style

## 0.0.3

### Patch Changes

- 4b7e85e: bump things

## 0.0.2

### Patch Changes

- c5126dd: feat sync packages
- 1fef26a: sync packages
- c5126dd: add changeset
