# @sveltepress/theme-default

## 8.12.4

### Patch Changes

- [`13d1df6`](https://github.com/SveltePress/sveltepress/commit/13d1df66b8ef3bce804e650721e117c7f8dcd928) Thanks [@Blackman99](https://github.com/Blackman99)! - Fix wide Markdown tables being cut off in narrow content columns. Markdown tables are now wrapped in a `<div class="svp-table-scroll" tabindex="0">` that scrolls horizontally, and inline code inside them no longer breaks mid-token. Custom CSS that targets a table as a direct child (for example `.content > table`) no longer matches; use `.svp-table-scroll > table`. Raw HTML tables are unchanged.

## 8.12.3

### Patch Changes

- [`40a54bb`](https://github.com/SveltePress/sveltepress/commit/40a54bbb251cb38be9db71d83d40ff2cc0d7e50e) Thanks [@Blackman99](https://github.com/Blackman99)! - The "On this page" table of contents no longer highlights the first heading while that heading is still out of view. On a page whose introduction pushes the first heading below the fold, the first entry used to be highlighted on load. When no section was in the viewport, the TOC fell back to the first entry. Now nothing is highlighted until a heading scrolls into view. A section also starts counting as visible when its heading enters the viewport, not when the anchor placed above the heading (to clear the navbar on `#hash` jumps) does.

## 8.12.2

### Patch Changes

- [`ea5e82e`](https://github.com/SveltePress/sveltepress/commit/ea5e82e0beb3031bea90baceb3adc103de6211df) Thanks [@Blackman99](https://github.com/Blackman99)! - Folded expansion panels, such as the "View code" panel under a live code demo, are now folded in the server-rendered HTML too. Before, they were folded only once the page hydrated. So every live demo first showed its full source, and then the page shrank. When a link with a `#hash` was opened, the browser was still smoothly scrolling to the heading as the page shrank, so it scrolled past the heading. Without JavaScript the panels stay open, as before.

- [`a8f97b3`](https://github.com/SveltePress/sveltepress/commit/a8f97b3f3f3254b14c78a0ad23ef305be4bdea0e) Thanks [@Blackman99](https://github.com/Blackman99)! - The "On this page" table of contents now highlights every section in view as soon as a page loads (#487). Before, only the first heading was highlighted until you scrolled, even when several sections fit on screen or the page had no scrollbar. After each navigation, including the first page load, the highlight used to be reset to the first section and was only corrected by the next scroll event. Now it is computed from where the page actually is.

## 8.12.1

### Patch Changes

- [`21ae892`](https://github.com/SveltePress/sveltepress/commit/21ae89220b01296c01ad181076a1ea37b249df4a) Thanks [@Blackman99](https://github.com/Blackman99)! - Production builds on Windows no longer fail with `failed to load virtual css module …LocaleFallbackNotice.svelte?svelte&type=style&lang.css` followed by `[lightningcss minify] Invalid empty selector` (#485). The theme resolves its locale and version components to file paths itself, and on Windows those paths used backslashes while Vite resolves the components' style imports to forward-slash paths. Because the two ids differed, vite-plugin-svelte could not find the compiled CSS, and the raw `.svelte` source was passed to the CSS minifier. The theme now normalizes these paths the same way Vite does.

## 8.12.0

### Minor Changes

- [`09d240e`](https://github.com/SveltePress/sveltepress/commit/09d240eb1acd79d40464cec1f9ed8678379f3daf) Thanks [@Blackman99](https://github.com/Blackman99)! - Code blocks can now use any language Shiki bundles. Only the languages in `highlighter.languages` were loaded before, so a `json`, `yaml` or `python` block failed the build with "Language not found" unless it was listed there. Other languages are now loaded the first time a code block uses them, aliases and upper case names such as `py` and `YML` are accepted, and a name Shiki does not know is rendered as plain text with one warning instead of an error. `highlighter.languages` keeps its default and now only decides which languages are loaded up front.

### Patch Changes

- [`d9c6329`](https://github.com/SveltePress/sveltepress/commit/d9c63297d5bc63b862705b66cc10e342220266c7) Thanks [@Blackman99](https://github.com/Blackman99)! - The home page install command now falls back to `pnpm create @sveltepress`. The previous fallback, `pnpm create sveltepress`, asks npm for a package that does not exist.

- [`175d4bb`](https://github.com/SveltePress/sveltepress/commit/175d4bb483759e485c7ad198c0e41d6de0ffcbd5) Thanks [@Blackman99](https://github.com/Blackman99)! - Fix four defects in the default theme:
  - The dark mode toggle did nothing in browsers without the View Transition API and for readers who ask for reduced motion, and it could not be operated from the keyboard. It is now a real button and switches in every case.
  - On a first visit the page follows the system colour scheme from the first paint, instead of starting light and turning dark once the page hydrates. The `isDark` store is also correct on load when dark was chosen on an earlier visit.
  - `CodeBlock` took its light theme from `highlighter.themeDark` and threw on mount when `highlighter` was not configured. It now uses `highlighter.themeLight` and falls back to the default themes.
  - `pwa.precachePages` given as a list of route prefixes produced an empty list of precache patterns in the published package, so the listed pages were not precached. The patterns are generated again.

  The dark web manifest set with `pwa.darkManifest` is now emitted as `<link rel="manifest">`. It was a `<meta>` element, which browsers ignore.

## 8.11.2

### Patch Changes

- [`420cbcd`](https://github.com/Blackman99/sveltepress/commit/420cbcd30d421994e42b88eb0bc3a5dbffa032cb) Thanks [@Blackman99](https://github.com/Blackman99)! - Remove the bundled commercial Dank Mono font files and `@font-face` rules from `@sveltepress/theme-default`, falling back to the built-in system monospace font stack (`--svp-code-font`).

## 8.11.1

### Patch Changes

- [`e2db57b`](https://github.com/Blackman99/sveltepress/commit/e2db57b5d4dc28a7fae66408e5407f3a88ab1e40) Thanks [@Blackman99](https://github.com/Blackman99)! - Show the desktop section tabs row across the full header width. While it shows, the header carries the logo and the sidebar starts below the tabs, so the first tab lines up with the logo and the sidebar items.

## 8.11.0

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

### Patch Changes

- [`5c843b6`](https://github.com/Blackman99/sveltepress/commit/5c843b612e52834e8f70086abaad05daa13ca6bb) Thanks [@Blackman99](https://github.com/Blackman99)! - Fix prerendering failing with `page is not defined` on sites without document versions as soon as a navbar or sidebar link renders.

## 8.10.0

### Minor Changes

- [`f01a752`](https://github.com/Blackman99/sveltepress/commit/f01a752624cdb9528be1feb2bc67dfc047a33189) Thanks [@Blackman99](https://github.com/Blackman99)! - Add `sectionTabs`: a row of icon tabs under the navbar, one per documentation section, with the sidebar following the active tab. Below the 950px breakpoint the tabs move into the sidebar drawer. Sites without document versions now also pick the most specific matching sidebar key, as versioned sites already did.

- [#476](https://github.com/SveltePress/sveltepress/pull/476) [`92b7213`](https://github.com/Blackman99/sveltepress/commit/92b7213e42899a4be78ac7068951c1c7b68483a1) Thanks [@Blackman99](https://github.com/Blackman99)! - Add an optional PageLayout title-row action after the page title and version-new badge. Sites that omit it keep today's title row.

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

- [#477](https://github.com/SveltePress/sveltepress/pull/477) [`d49075b`](https://github.com/Blackman99/sveltepress/commit/d49075bb420105e3b44950d299a32b9887dd0b10) Thanks [@Blackman99](https://github.com/Blackman99)! - Keep the desktop search pill from overflowing onto the first navbar link when the bar is crowded.

- [#474](https://github.com/SveltePress/sveltepress/pull/474) [`5ca625b`](https://github.com/Blackman99/sveltepress/commit/5ca625bd6a262ff4a8efe3183f71a44460c1abdd) Thanks [@Blackman99](https://github.com/Blackman99)! - Keep Navbar and a stable page shell on `layout: false` pages so Feature directory routes can drop Sidebar, TOC, and article chrome without breaking client navigation.

- [`29fe567`](https://github.com/Blackman99/sveltepress/commit/29fe5676ff99013cc5ec8bd47309eba0144ddcba) Thanks [@Blackman99](https://github.com/Blackman99)! - Skip frozen and dev-mounted historical version snapshot trees when generating the auto sidebar so `/v/` (and locale-composed bases) do not appear as live sidebar groups.

- Updated dependencies [[`f2bbe76`](https://github.com/Blackman99/sveltepress/commit/f2bbe76734b57aea6c7be6fa0e412c4534e0c81a), [`68d4fbd`](https://github.com/Blackman99/sveltepress/commit/68d4fbd2768d9a7e99f4cb99eb973d558c3d50b9), [`9bbd531`](https://github.com/Blackman99/sveltepress/commit/9bbd5314b8b424caaf1435428f0adf73aaf23fc2), [`efc1f15`](https://github.com/Blackman99/sveltepress/commit/efc1f15222d84a7f49a193a6255067d8cc879472), [`d30c548`](https://github.com/Blackman99/sveltepress/commit/d30c548e152739587941667204f1712ea6868504), [`f687400`](https://github.com/Blackman99/sveltepress/commit/f687400a5deba988b90665944b1be3457853f787), [`cb37ec3`](https://github.com/Blackman99/sveltepress/commit/cb37ec3853f6a6ac4b7ed2ce0fd9644a010902ae), [`80d1da0`](https://github.com/Blackman99/sveltepress/commit/80d1da0ca9b2985421d7f8ee5febef872b2b2b5b), [`a80c8d5`](https://github.com/Blackman99/sveltepress/commit/a80c8d599131987db30d06de9f98518d4d7fe529), [`dce6419`](https://github.com/Blackman99/sveltepress/commit/dce64192054ea9f272ec2fa969032aa0dc0bb4d3), [`6bf55ce`](https://github.com/Blackman99/sveltepress/commit/6bf55ce04e2db8d50f3c004379faa8afeaa1414e), [`f3ab25b`](https://github.com/Blackman99/sveltepress/commit/f3ab25be2d823463335d698a7f14136ea4c97089), [`d4cbdce`](https://github.com/Blackman99/sveltepress/commit/d4cbdceaf6ebab2611c825a6f90cc134e3b3a6ef), [`b476038`](https://github.com/Blackman99/sveltepress/commit/b47603843e2f28e3b5d8ec764658e12e4a863d04), [`284bea5`](https://github.com/Blackman99/sveltepress/commit/284bea5c47fb3e839be16c302536d6c0a0542ef2), [`e4c9baf`](https://github.com/Blackman99/sveltepress/commit/e4c9baf04729d602e4614eff65cfc25c4519883d), [`289f276`](https://github.com/Blackman99/sveltepress/commit/289f276e7601f9602db9b418a342fcf1a2967eb7), [`ed03181`](https://github.com/Blackman99/sveltepress/commit/ed031811cccfee97ab2d18f82a9b092b5d6531c1)]:
  - @sveltepress/twoslash@1.3.24

## 8.9.0

### Minor Changes

- [#446](https://github.com/SveltePress/sveltepress/pull/446) [`8e5ddad`](https://github.com/Blackman99/sveltepress/commit/8e5ddadc79ff4ac020e978a4ef0fdcefeeaa90fe) Thanks [@Blackman99](https://github.com/Blackman99)! - feat(pwa): default client precache to the app shell so the refresh prompt appears sooner on large docs sites. `precacheClient: true` restores the previous catch-all client glob.

### Patch Changes

- [`7730870`](https://github.com/Blackman99/sveltepress/commit/773087085b90d48f8bf539267878dd30658912f7) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`91980ad`](https://github.com/Blackman99/sveltepress/commit/91980ad819e874bb8fad47aedb0957febd491528) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`9b72bea`](https://github.com/Blackman99/sveltepress/commit/9b72bea718bd5409072e71f48a471e93c7ec3d04) Thanks [@Blackman99](https://github.com/Blackman99)! - fix(theme-default): remove leading indent from home hero code samples

- [`46337b4`](https://github.com/Blackman99/sveltepress/commit/46337b44a2294ab247e35abcd735925721f187bc) Thanks [@Blackman99](https://github.com/Blackman99)! - fix(theme-default): keep the mobile home hero from covering the title

- [`7d3805a`](https://github.com/Blackman99/sveltepress/commit/7d3805a7fd957caca79dc2f5da8e6d1e98962387) Thanks [@Blackman99](https://github.com/Blackman99)! - fix(theme-default): make the home hero scenes an auto-playing segmented carousel

- Updated dependencies [[`7730870`](https://github.com/Blackman99/sveltepress/commit/773087085b90d48f8bf539267878dd30658912f7), [`91980ad`](https://github.com/Blackman99/sveltepress/commit/91980ad819e874bb8fad47aedb0957febd491528), [`a2c7f38`](https://github.com/Blackman99/sveltepress/commit/a2c7f388057f28bc48c794b415760e4de82441cf)]:
  - @sveltepress/twoslash@1.3.23

## 8.8.0

### Minor Changes

- [#444](https://github.com/SveltePress/sveltepress/pull/444) [`328b7a3`](https://github.com/Blackman99/sveltepress/commit/328b7a38a066718a3542294944d08cf02a935538) Thanks [@Blackman99](https://github.com/Blackman99)! - feat(pwa): allow precachePages URL prefixes and cap runtime caches

  Default remains homepage-only precache. `precachePages` now also accepts
  prefix strings (e.g. current locale / version). The injectManifest SW
  runtime-caches visited pages, `__data.json`, and images with expiration
  so versioned/i18n sites stay fast to update.

### Patch Changes

- [`ca478f5`](https://github.com/Blackman99/sveltepress/commit/ca478f59d766d887df4cd706bd53631f2f114a4c) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [#443](https://github.com/SveltePress/sveltepress/pull/443) [`e8587b6`](https://github.com/Blackman99/sveltepress/commit/e8587b626bf51012274297d8cf4481fd2e9e8224) Thanks [@Blackman99](https://github.com/Blackman99)! - fix(search): show the pagefind dev notice even when the dynamic import hangs

- Updated dependencies [[`ca478f5`](https://github.com/Blackman99/sveltepress/commit/ca478f59d766d887df4cd706bd53631f2f114a4c)]:
  - @sveltepress/twoslash@1.3.22

## 8.7.0

### Minor Changes

- [`a1a909a`](https://github.com/Blackman99/sveltepress/commit/a1a909a68d52cfe036755ae9b6ace361fce39419) Thanks [@Blackman99](https://github.com/Blackman99)! - Enhance default theme markdown content typography and micro-component styling:
  - Tables now have modern light/dark borders, header background color, zebra striping, and auto-scrolling horizontal overflow for responsive layouts.
  - Inline code snippets outside code blocks have comfortable padding, rounded corners, and subtle background tint to contrast cleanly with body text.
  - Blockquotes feature a clean left accent border, italic typography, and subtle tinted background.
  - `<kbd>` keycaps display a tactile 3D keycap aesthetic with bottom-edge border depth and soft shadow.

- [`bd409ad`](https://github.com/Blackman99/sveltepress/commit/bd409ad2a38cdb84b83e90134def48e4e7e16583) Thanks [@Blackman99](https://github.com/Blackman99)! - Redesign homepage with elevated modern aesthetic and interactive feature showcases:
  - Enhance `Home.svelte` with ambient radial mesh glow, refined typography hierarchy, announcement `badge` prop with automatic locale resolution, and `installCommand` prop.
  - Introduce `InstallCommand.svelte` with one-click clipboard copy feedback and terminal prompt styling.
  - Upgrade `Feature.svelte` with Bento `spotlight` cards and category `tag` badges while remaining 100% backward compatible.
  - Upgrade `HeroCode.svelte` to an interactive dual-pane showcase with multi-tab switching (Svelte 5 Runes with interactive counter, Markdown Callouts, Twoslash TypeScript annotations).

### Patch Changes

- [`da3899c`](https://github.com/Blackman99/sveltepress/commit/da3899cad7ac3962ee7a6b2f80661e901ae462cf) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`8aa6cea`](https://github.com/Blackman99/sveltepress/commit/8aa6cead36697d120fe6d9f2034a00bf296a866f) Thanks [@Blackman99](https://github.com/Blackman99)! - Resolve home action and feature-card links within the active locale

- [`8aa6cea`](https://github.com/Blackman99/sveltepress/commit/8aa6cead36697d120fe6d9f2034a00bf296a866f) Thanks [@Blackman99](https://github.com/Blackman99)! - Keep the documentation version and heading when switching languages, and include every locale's version history in a default `versions build`

- [`fa66877`](https://github.com/Blackman99/sveltepress/commit/fa668777de53e9812370cac9f24103d6feeafef3) Thanks [@Blackman99](https://github.com/Blackman99)! - Keep localized historical sidebar links and highlight on the matching translated page

- [`18d34d6`](https://github.com/Blackman99/sveltepress/commit/18d34d66b645450e02fbad13bf9331154539d249) Thanks [@Blackman99](https://github.com/Blackman99)! - Fix document pages rendering the homepage after a refresh when PWA is enabled

- [`18d34d6`](https://github.com/Blackman99/sveltepress/commit/18d34d66b645450e02fbad13bf9331154539d249) Thanks [@Blackman99](https://github.com/Blackman99)! - Fix markdown table layout so tables expand to full width (`width: 100%; display: table;`) and do not collapse horizontally to content width with empty trailing space.

- [`dd24387`](https://github.com/Blackman99/sveltepress/commit/dd24387fc4a57e82db9eb99008cade1a4fdad2e2) Thanks [@Blackman99](https://github.com/Blackman99)! - Redesign home page feature cards with modern visual polish, responsive equal-height layout, and interactive affordance:
  - Cards now feature frosted glass background (`backdrop-blur-sm`), rounded-2xl corners, and smooth glow shadow transitions on hover.
  - Added visual indicator (top-right arrow icon with micro-translation on hover) for clickable internal links alongside external link icon support.
  - Icons are housed in refined icon badges with dynamic theme color background transitions on card hover.
  - Fully accessible keyboard navigation (`Enter` and `Space` activation on clickable cards) and seamless downgrade to static display when no link is specified.
  - Responsive grid spacing and breakpoints (`gap-6`, 2-column on tablet, 3-column on desktop) ensuring clean layout presentation.
- Updated dependencies [[`da3899c`](https://github.com/Blackman99/sveltepress/commit/da3899cad7ac3962ee7a6b2f80661e901ae462cf)]:
  - @sveltepress/twoslash@1.3.21

## 8.6.0

### Minor Changes

- [#434](https://github.com/SveltePress/sveltepress/pull/434) [`571299b`](https://github.com/Blackman99/sveltepress/commit/571299b408b932be6232fbd70d33089cd9c43cfc) Thanks [@Blackman99](https://github.com/Blackman99)! - Add opt-in framework-level multi-locale support. `sveltepress({ locales })` declares locales with per-locale theme options and URL prefixes; the core plugin resolves the active locale per route, exposes it through the `virtual:sveltepress/locale` module, provides `createLocaleHandle` in `@sveltepress/vite/hooks` for server-side `<html lang>` SSR injection, generates per-locale `llms.txt`, and emits a combined hreflang sitemap that also lists every eligible historical version route per locale. Version management becomes locale-aware: each locale owns its manifest, version routes compose with the locale prefix, and the CLI's `versions` commands accept a `--locale` selector. The Default Theme renders a language switcher that preserves the current page when a translation exists with tiered fallback for versioned pages, supports subpath deployments (`paths.base`), resolves navigation and edit links within the active locale, keeps the document language in sync, and localizes its i18n strings per locale. Sites without a `locales` option keep today's exact behavior.

- [#434](https://github.com/SveltePress/sveltepress/pull/434) [`abcaec3`](https://github.com/Blackman99/sveltepress/commit/abcaec37b2f748489e19b554e0a46bba8ed4777e) Thanks [@Blackman99](https://github.com/Blackman99)! - Support frozen historical documentation version search with Pagefind:
  - `@sveltepress/vite`: Add `syncHistoricalPagefind` to generate and persist dedicated Pagefind search assets into immutable version delta storage upon version release; automatically copies existing frozen search assets on subsequent builds without re-indexing.
  - `@sveltepress/theme-default`: Enable `LocalSearch` on historical versions, dynamically scoping the Pagefind assets and base path to the active version and locale (e.g. `/v/<id>/pagefind/` or `/<locale>/v/<id>/pagefind/`).

- [`1a4cb12`](https://github.com/Blackman99/sveltepress/commit/1a4cb12da66c1dda33065f65f61ca130181322e1) Thanks [@Blackman99](https://github.com/Blackman99)! - Optimize PWA service worker precaching performance by decoupling document pages from the precache manifest and adopting runtime caching with NetworkFirst and PrecacheFallbackPlugin, substantially speeding up build-time hashing and client-side update comparisons for sites with many pages. Users can still opt in to full-page precaching via `precachePages: true`.

- [#434](https://github.com/SveltePress/sveltepress/pull/434) [`f12fe5d`](https://github.com/Blackman99/sveltepress/commit/f12fe5db9ee104bafb5c6af83d6560da27b86c22) Thanks [@Blackman99](https://github.com/Blackman99)! - Add built-in, zero-config Pagefind Local Search:
  - `@sveltepress/vite`: Automated post-build static HTML indexing via Pagefind; outputs search bundles into `/pagefind/` with multi-language and CJK support; exports `indexSiteWithPagefind` and provides `pagefind` option in Vite plugin to customize or disable indexing.
  - `@sveltepress/theme-default`: Native Svelte 5 `LocalSearch.svelte` modal component with UnoCSS styling, dark/light mode sync, keyboard navigation (`Cmd+K` / `Ctrl+K`, arrows, Enter, Escape), active locale filtering, and dev mode notice; wired as the out-of-the-box default in Navbar with fallback precedence for custom `search` and explicit `docsearch`.

### Patch Changes

- [`66d594c`](https://github.com/Blackman99/sveltepress/commit/66d594c2bb7a12a2b2f6bdb8f1477b5b8e142cca) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`b4b63fa`](https://github.com/Blackman99/sveltepress/commit/b4b63fa6838438d97ef3192d5c6756bfe35c8124) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`cd7ead9`](https://github.com/Blackman99/sveltepress/commit/cd7ead946398aa4731a910c195ecd48819c97754) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [#434](https://github.com/SveltePress/sveltepress/pull/434) [`c2c1870`](https://github.com/Blackman99/sveltepress/commit/c2c1870ccebfdd908435f8a8ddf100ee7be889f9) Thanks [@Blackman99](https://github.com/Blackman99)! - Fix custom search components not being bundled into static production builds. A custom `search` source path (for example a `@sveltepress/meilisearch` wrapper) was loaded with a runtime `import(/* @vite-ignore */ path)`, which a static production build never bundles. The theme plugin now resolves the configured source path and serves it through a `virtual:sveltepress/theme-default/custom-search` module whose loader performs a literal dynamic import, so the wrapper ships as a lazy chunk inside the production client. Component-object `search` values remain unsupported because theme options cross the client boundary as JSON; configure a source path instead.

- [`72e1b1c`](https://github.com/Blackman99/sveltepress/commit/72e1b1c582b76fe50bc4aa1def8b131128a4666b) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: resolve Svelte 5 state_referenced_locally warnings in theme components, suppress a11y tabindex warnings on highlighted pre blocks, and ensure dev server transforms live current source pages

- [`e2405bc`](https://github.com/Blackman99/sveltepress/commit/e2405bc8e5c2e841de54b008554e88996f3f8b2f) Thanks [@Blackman99](https://github.com/Blackman99)! - Fix the LocalSearch overlay so its backdrop covers the sidebar and navbar instead of sitting underneath them.

- [`72e1b1c`](https://github.com/Blackman99/sveltepress/commit/72e1b1c582b76fe50bc4aa1def8b131128a4666b) Thanks [@Blackman99](https://github.com/Blackman99)! - Restore the cross-page view transition morph animation for LocalSearch between the homepage and content pages.

- Updated dependencies [[`66d594c`](https://github.com/Blackman99/sveltepress/commit/66d594c2bb7a12a2b2f6bdb8f1477b5b8e142cca), [`b4b63fa`](https://github.com/Blackman99/sveltepress/commit/b4b63fa6838438d97ef3192d5c6756bfe35c8124), [`cd7ead9`](https://github.com/Blackman99/sveltepress/commit/cd7ead946398aa4731a910c195ecd48819c97754)]:
  - @sveltepress/twoslash@1.3.20

## 8.5.1

### Patch Changes

- [`1c5c4d8`](https://github.com/Blackman99/sveltepress/commit/1c5c4d806aa57dc35ee90f818327d2775b218a03) Thanks [@Blackman99](https://github.com/Blackman99)! - Resolve the default `VersionChanges` catalog from the active documentation route so historical What's New pages render their own frozen comparison instead of the latest version.

## 8.5.0

### Minor Changes

- [`38c2225`](https://github.com/Blackman99/sveltepress/commit/38c2225ddc00882146324d3eba5d0c1e298e85b8) Thanks [@Blackman99](https://github.com/Blackman99)! - Add content-addressed incremental document version builds. Historical releases are stored as immutable source deltas and reusable page artifacts, while the stable SveltePress shell composes current and historical routes without recompiling unchanged pages.

- [`a8cbc30`](https://github.com/Blackman99/sveltepress/commit/a8cbc3030e05c81be94b5361f6ccf3dc8e41360b) Thanks [@Blackman99](https://github.com/Blackman99)! - Allow the default home page code hero content to be localized through the theme i18n options.

### Patch Changes

- [`098f952`](https://github.com/Blackman99/sveltepress/commit/098f9527d0dd1af101be8030be684df16765b387) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`b103daa`](https://github.com/Blackman99/sveltepress/commit/b103daa1b560eb9a8a731bd3b47b404bbece4bee) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`37c4784`](https://github.com/Blackman99/sveltepress/commit/37c4784116cbac743a304296947ac0bdc561be4b) Thanks [@Blackman99](https://github.com/Blackman99)! - Automatically associate `:::since` markers with contained headings or the nearest preceding heading in the same Markdown container, including multiple markers for one heading, and invalidate cached page artifacts so version badges render in production builds.

- [`77f2d01`](https://github.com/Blackman99/sveltepress/commit/77f2d01b3492bfc334a6b117dcb79dc87e420813) Thanks [@Blackman99](https://github.com/Blackman99)! - Embed generated LiveCode modules in reusable page artifacts so incremental version builds can restore pages without a separate live-code cache.

- [`89eb53b`](https://github.com/Blackman99/sveltepress/commit/89eb53ba387ac2907df7ee08871ae06e5cfdb798) Thanks [@Blackman99](https://github.com/Blackman99)! - Add a literal code-block preparation mode so Markdown live-code source panels receive only Markdown syntax highlighting while transforms apply only to the rendered preview.

- [`8016fad`](https://github.com/Blackman99/sveltepress/commit/8016fada8e0313dd19a72e0b7452fd79ec92f806) Thanks [@Blackman99](https://github.com/Blackman99)! - Show table-of-contents heading hierarchy with a stepped guide line, including the active section indicator.

- Updated dependencies [[`098f952`](https://github.com/Blackman99/sveltepress/commit/098f9527d0dd1af101be8030be684df16765b387), [`b103daa`](https://github.com/Blackman99/sveltepress/commit/b103daa1b560eb9a8a731bd3b47b404bbece4bee)]:
  - @sveltepress/twoslash@1.3.19

## 8.4.1

### Patch Changes

- [`fd82091`](https://github.com/Blackman99/sveltepress/commit/fd82091ca791e7904fe1790cb639926eaef5dbc9) Thanks [@Blackman99](https://github.com/Blackman99)! - Make inline code inside admonitions inherit the admonition's theme color and a matching tinted background.

## 8.4.0

### Minor Changes

- [`a94a51a`](https://github.com/Blackman99/sveltepress/commit/a94a51a9c2eaf763dbfda49d01e657343affe951) Thanks [@Blackman99](https://github.com/Blackman99)! - Add reusable non-root landing pages, redesign the version changes overview, and keep crowded desktop and mobile navigation layouts readable.

### Patch Changes

- [`90c8178`](https://github.com/Blackman99/sveltepress/commit/90c8178a3c2bc56abd5ca0cf707f343717290cbf) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`060cd24`](https://github.com/Blackman99/sveltepress/commit/060cd24db91bbf84334d875184f7341afb88887f) Thanks [@Blackman99](https://github.com/Blackman99)! - Keep the collapsed top navigation visible beside the documentation sidebar at intermediate viewport widths.

- [`667b438`](https://github.com/Blackman99/sveltepress/commit/667b438c6868ac5f2a8e39350d4f106adb32f5d3) Thanks [@Blackman99](https://github.com/Blackman99)! - Mark changed sidebar pages and explicitly introduced table-of-contents sections with compact New badges.

- [`f91d41b`](https://github.com/Blackman99/sveltepress/commit/f91d41badec45e284019724afe0be387907eb119) Thanks [@Blackman99](https://github.com/Blackman99)! - Move deprecated and end-of-life version notices into a global top bar, polish the current-version link, expose the version selector in compact navigation, preserve the home layout for historical root pages, and keep inline markup in custom admonition titles.

- Updated dependencies [[`90c8178`](https://github.com/Blackman99/sveltepress/commit/90c8178a3c2bc56abd5ca0cf707f343717290cbf)]:
  - @sveltepress/twoslash@1.3.18

## 8.3.1

### Patch Changes

- [`4136508`](https://github.com/Blackman99/sveltepress/commit/413650848152edacb3b8192422c8ec46c36d167e) Thanks [@Blackman99](https://github.com/Blackman99)! - Keep the version runtime browser-safe, and render lifecycle states as compact badges without wrapping date-based version labels.

## 8.3.0

### Minor Changes

- [`134f459`](https://github.com/Blackman99/sveltepress/commit/134f459af671a3d442eea498309b040843ca8f01) Thanks [@Blackman99](https://github.com/Blackman99)! - Add build-time documentation change catalogs, frozen historical change metadata, strict `:::since` markers, current-version badges, and the `VersionChanges` overview component.

## 8.2.0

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

- [`9add639`](https://github.com/Blackman99/sveltepress/commit/9add639123e4dcd50af48be419eedf8388b2df36) Thanks [@Blackman99](https://github.com/Blackman99)! - Fix ghosted text showing through the navbar while scrolling: the bar was translucent (`rgba(...,0.85)` / `rgba(...,0.8)`) with a backdrop blur, so high-contrast content such as large headings and code bled through as a double image. The bar is now opaque — its colors already matched the page background, so translucency only produced the artifact — and the redundant `backdrop-filter` is gone, which also removes a full-width blur repaint on every scroll frame.

- Updated dependencies [[`df237f9`](https://github.com/Blackman99/sveltepress/commit/df237f9a2e14d93e86d161da7b9889260da7a2fa), [`ff0f7b0`](https://github.com/Blackman99/sveltepress/commit/ff0f7b0ba842011b61ecdb557e440430faffa6e8), [`aeff447`](https://github.com/Blackman99/sveltepress/commit/aeff447e94204e29ad41c43bf06bcbcd69634008), [`75a3083`](https://github.com/Blackman99/sveltepress/commit/75a3083a36724eccc5e69649299d9fb3d66bd124), [`a628b2b`](https://github.com/Blackman99/sveltepress/commit/a628b2b133ab23642b30b49c7f60e725ff5eda58), [`c0f6f68`](https://github.com/Blackman99/sveltepress/commit/c0f6f68300114b2fe76d979db59dd103e04b388e), [`056c49e`](https://github.com/Blackman99/sveltepress/commit/056c49eb3b7a56d323e281222062e8c58d72e7f5), [`fd99609`](https://github.com/Blackman99/sveltepress/commit/fd99609a500503590f440060e06705cc088e914e), [`09f2b11`](https://github.com/Blackman99/sveltepress/commit/09f2b11aa8aecfab4ef5d374836f07d9d19b2cc7)]:
  - @sveltepress/twoslash@1.3.17

## 8.1.3

### Patch Changes

- [`39cb4c0`](https://github.com/Blackman99/sveltepress/commit/39cb4c0db599fe4d874db86b61817b185464c73f) Thanks [@Blackman99](https://github.com/Blackman99)! - Fix utility color classes (e.g. `text-green`) being overridden on headings in dark mode: the heading ink rule expanded to `.dark h1..h6 { color }`, which outranked single-class utilities. Heading ink now uses a zero-specificity `:where()` rule driven by the `--svp-c-heading` variable, so author classes win in both color modes.

- Updated dependencies []:
  - @sveltepress/vite@1.4.1

## 8.1.2

### Patch Changes

- [`1508505`](https://github.com/Blackman99/sveltepress/commit/1508505a727c9e65c7f00c2ebf1861a533c57102) Thanks [@Blackman99](https://github.com/Blackman99)! - Fix long code blocks staying clipped inside an expanded "View code" panel: the Expansion slide used a height captured once at mount as a permanent cap, so clicking "Expand code" grew the code but not the panel. The slide now measures on each toggle and releases the cap (`max-height: none`) once the opening animation finishes, so content that grows later stays fully visible.

- Updated dependencies []:
  - @sveltepress/vite@1.4.1

## 8.1.1

### Patch Changes

- [`9714db8`](https://github.com/Blackman99/sveltepress/commit/9714db8fb41330c863152dde51e6a4cb1fd61e71) Thanks [@Blackman99](https://github.com/Blackman99)! - Reserve the scrollbar gutter on every page (`scrollbar-gutter: stable`) so fixed/centered chrome — notably the navbar search pill — no longer shifts horizontally between scrollable and short pages on classic-scrollbar systems

- Updated dependencies []:
  - @sveltepress/vite@1.4.1

## 8.1.0

### Minor Changes

- [`7b87963`](https://github.com/Blackman99/sveltepress/commit/7b87963c7bea9408acfc72896da332eb19e1e3f9) Thanks [@Blackman99](https://github.com/Blackman99)! - Silky cross-page morph for the navbar search pill and brand logo

  Client-side navigations are now wrapped in the View Transitions API (same
  capability the dark-mode reveal already uses): the search pill morphs between
  its home/docs positions instead of the old two-step jump-then-slide, and the
  brand logo flies between the navbar (home) and the sidebar (docs pages). The
  page body still swaps instantly, the dark-toggle reveal is untouched,
  `prefers-reduced-motion` is respected, and browsers without
  `startViewTransition` fall back to a tightened CSS transition.

### Patch Changes

- [`22c376c`](https://github.com/Blackman99/sveltepress/commit/22c376cacab894494c347ac2eb5e7460d6aa85f2) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- Updated dependencies [[`22c376c`](https://github.com/Blackman99/sveltepress/commit/22c376cacab894494c347ac2eb5e7460d6aa85f2)]:
  - @sveltepress/twoslash@1.3.16
  - @sveltepress/vite@1.4.1

## 8.0.0

### Minor Changes

- [`c869a48`](https://github.com/Blackman99/sveltepress/commit/c869a48ecd027a4b7df49c86d86519c0686d95cf) Thanks [@Blackman99](https://github.com/Blackman99)! - Unify brand colors and polish visual details
  - Docsearch accents now match the rose brand instead of the blue defaults (the runtime-injected stylesheet was overriding the theme), and the dark search modal uses the zinc palette
  - Hero title gradient uses dark-aware endpoints so it stays legible on light backgrounds
  - Navbar active items get an underline indicator (skipped for the brand logo)
  - Home hero gets a subtle radial glow for depth in both color modes
  - Feature cards no longer fall back to random fruit icons when no icon is provided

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

### Patch Changes

- [`e817d50`](https://github.com/Blackman99/sveltepress/commit/e817d50edb643752cae1638903d71066b26fdb70) Thanks [@Blackman99](https://github.com/Blackman99)! - Tighten sidebar spacing and align its labels
  - Sidebar link pills no longer bleed left of the content column — the pill edge now lines up with the group separator, and the label sits 12px inside it instead of hugging the edge
  - Group titles share the links' inner padding, so every sidebar label lines up on one vertical edge
  - Denser vertical rhythm: 14px labels on a 33px row pitch (was 15px on 38px), with tighter group padding

- Updated dependencies [[`351b8c5`](https://github.com/Blackman99/sveltepress/commit/351b8c5339f52ea17fe71bcfc03e61c7c8bb9d88)]:
  - @sveltepress/vite@1.4.0
  - @sveltepress/docsearch@0.1.2

## 7.5.0

### Minor Changes

- [`3bd3d92`](https://github.com/Blackman99/sveltepress/commit/3bd3d923c2b3d2fe0e8567cc86e87828deea8964) Thanks [@Blackman99](https://github.com/Blackman99)! - - Nuxt-style TOC highlighting: every section currently visible in the viewport is highlighted (not just one), with the rail indicator animating its position _and_ height to span the whole visible range; TOC items stay clickable while active
  - Removed the pointing-hand icon next to the active sidebar link — the tinted pill + rose text now carry the active state on their own

### Patch Changes

- [`a993349`](https://github.com/Blackman99/sveltepress/commit/a993349add9f26f9d3eae9271123afcaafaed0e1) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- Updated dependencies [[`a993349`](https://github.com/Blackman99/sveltepress/commit/a993349add9f26f9d3eae9271123afcaafaed0e1)]:
  - @sveltepress/twoslash@1.3.15
  - @sveltepress/vite@1.3.15

## 7.4.0

### Minor Changes

- [`7b447b1`](https://github.com/Blackman99/sveltepress/commit/7b447b18c4d9a663581b50fd26662d3802f71911) Thanks [@Blackman99](https://github.com/Blackman99)! - Design refresh for the default theme
  - Navbar now has a real translucent surface (light & dark) with a hairline bottom border and stronger backdrop blur — content no longer ghosts behind it while scrolling
  - New accessible admonition palette with separate light/dark pairs (the old flat-UI colors failed contrast badly — e.g. the yellow NOTE label was ~1.6:1); `note` is now neutral slate, `warning` is amber with a triangle icon (the skull stays on `danger`), border slimmed to 4px with an 8px radius
  - Dark mode surfaces unified on one neutral zinc ramp (body `#18181b`, sidebar `#161618`, cards/dropdowns `#202023`) instead of mixed blue-tinted/pure-black grays
  - Content column capped at 780px and paragraph line-height raised to 1.75 for a readable measure on wide screens; explicit heading scale (h2 24px, h3 20px, h4 18px) with tuned spacing rhythm
  - Prose links are underlined with a 500 weight; navbar/sidebar active states use solid brand color instead of low-contrast gradient text at small sizes
  - New `themeColor.primaryDeep` option (default `#e11d48`): a deeper accent used for rose _text_ in light mode (links, TOC/sidebar/nav active states, edit link, prev/next titles) so accent text meets AA contrast, while dark mode keeps the lighter primary
  - Primary hero button uses dark text on the gradient (white-on-yellow was unreadable); secondary buttons and feature cards get hairline borders and refined hover states
  - Gradient _text_ (hero wordmark) defaults to a deeper gold tail (`#f59e0b`) so it stays legible on light backgrounds; custom `themeColor.gradient` values are respected unchanged
  - Code blocks get hairline borders, a legible language label, a visible-on-touch copy button, thin scrollbars; inline code no longer breaks mid-token and is sized at 0.875em
  - Blockquotes, tables (header rule + row hover), sidebar (hover/active pills, right border), TOC (colored active item) and mobile nav polished; global `:focus-visible` ring added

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

- Updated dependencies [[`cee89e5`](https://github.com/Blackman99/sveltepress/commit/cee89e5d26296e78ce80efe37dd84fb1605a5a8d), [`acdbdee`](https://github.com/Blackman99/sveltepress/commit/acdbdee4eaf32f00db5df603ccc06e6ddfa2f8eb), [`5e0fd6c`](https://github.com/Blackman99/sveltepress/commit/5e0fd6c4e103fe2f5a48a0d30ea7b2ab9d839e4f), [`40e3f71`](https://github.com/Blackman99/sveltepress/commit/40e3f71cb37073598268542ece479f757e190846), [`18ceb0c`](https://github.com/Blackman99/sveltepress/commit/18ceb0c0cbf7873ab63d6cffa70a2dad0787ce50), [`287d952`](https://github.com/Blackman99/sveltepress/commit/287d952608b895076afaecb23e91d63a0a1aeb25), [`edaa64e`](https://github.com/Blackman99/sveltepress/commit/edaa64e68d90419f4c38766187a5f84e43180840), [`996a84d`](https://github.com/Blackman99/sveltepress/commit/996a84d2ef43c8004cdfd95b1089a2d5559f9ae9), [`9ebc6c7`](https://github.com/Blackman99/sveltepress/commit/9ebc6c786e5e9c188839e5b1d41eed82a495a135), [`3d44e9a`](https://github.com/Blackman99/sveltepress/commit/3d44e9ac5fa83bb743035575154846c220a12516), [`8391e5f`](https://github.com/Blackman99/sveltepress/commit/8391e5ff7c86bfd5434135e24e002b63d80e7d16), [`ab8641f`](https://github.com/Blackman99/sveltepress/commit/ab8641f620289393a82f36f771f6372b370402a9), [`1d9bf22`](https://github.com/Blackman99/sveltepress/commit/1d9bf22254ab09b6c49bac22caddb61e82ad59d3), [`86caccd`](https://github.com/Blackman99/sveltepress/commit/86caccde4de83bd1d881ec1d2a1d316223e19d75), [`e4d8471`](https://github.com/Blackman99/sveltepress/commit/e4d84710a1af724da04666dcfe87ba7de80b5696), [`4761d09`](https://github.com/Blackman99/sveltepress/commit/4761d098702c4280adf1ecb3c159d3b83a476366), [`a33b9bf`](https://github.com/Blackman99/sveltepress/commit/a33b9bf808aaa826a308c0a06b883fcf84f15175), [`41f5ebb`](https://github.com/Blackman99/sveltepress/commit/41f5ebbeec08b84677a7c15ad4718aa3c0d9ea6b), [`32cc710`](https://github.com/Blackman99/sveltepress/commit/32cc710339e716d8df1fe6af937966863b289d0a), [`e0250cf`](https://github.com/Blackman99/sveltepress/commit/e0250cf87afa59d2896bce89216059d501e1c2b1), [`d1ebe7f`](https://github.com/Blackman99/sveltepress/commit/d1ebe7f47d539eb8dcbdbcb76cac7c425e1543b0), [`baf29f8`](https://github.com/Blackman99/sveltepress/commit/baf29f8272a13a6bab3b9c20f8fa709263253beb), [`270aba9`](https://github.com/Blackman99/sveltepress/commit/270aba93b0da83293132ec0f85926135d6d551cf), [`9eaa81d`](https://github.com/Blackman99/sveltepress/commit/9eaa81d23c5c2e08df32758f795f4e814c104d16), [`cf45110`](https://github.com/Blackman99/sveltepress/commit/cf45110d237e25db6e705e18f251a11c68dbc8dd)]:
  - @sveltepress/twoslash@1.3.14
  - @sveltepress/vite@1.3.14

## 7.3.4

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

- Updated dependencies [[`b9aab12`](https://github.com/Blackman99/sveltepress/commit/b9aab12a44028226fbf4095ec6ff7513af15c9ed), [`0062364`](https://github.com/Blackman99/sveltepress/commit/0062364d7d0ca17a5a306d908c90298462a47e78), [`b77bcdf`](https://github.com/Blackman99/sveltepress/commit/b77bcdfb92aca6b6b30f555d9c8ae9b23bf91300), [`d84959f`](https://github.com/Blackman99/sveltepress/commit/d84959fe3e3ddd41c1580473c3e10c3d46a34920), [`88f2b83`](https://github.com/Blackman99/sveltepress/commit/88f2b837e3394d3191300ec4da8b2e515356ea98), [`5f749da`](https://github.com/Blackman99/sveltepress/commit/5f749da9b25392e05f946aedbcfc967785cbd1cb), [`611c161`](https://github.com/Blackman99/sveltepress/commit/611c1612d74264fe16691143604d9e3faf0056c8), [`0f8a78e`](https://github.com/Blackman99/sveltepress/commit/0f8a78ea7156aeb7aeffb9381cdb2ace06aac478), [`ddf26c6`](https://github.com/Blackman99/sveltepress/commit/ddf26c69f77ad0e51b5fc2af889f26953aa2643c), [`0f826d2`](https://github.com/Blackman99/sveltepress/commit/0f826d21ff39553821f5d0d215fd75feef405391), [`7f8c7d4`](https://github.com/Blackman99/sveltepress/commit/7f8c7d4b50d07388219f12f9ca6ead40ac4b9e7a), [`b0f0670`](https://github.com/Blackman99/sveltepress/commit/b0f0670101f76b52928c32d1eb2546f9340c28fa), [`ee9e7dc`](https://github.com/Blackman99/sveltepress/commit/ee9e7dced9b33a307af0fa7a5664430ca6e5c1a8), [`83cdcdb`](https://github.com/Blackman99/sveltepress/commit/83cdcdbb31a398cfe3ac6bffb1ddf5952b8f92c7), [`72a016c`](https://github.com/Blackman99/sveltepress/commit/72a016ca9a9ba16ef807798c8922a84962603d80), [`17bae3b`](https://github.com/Blackman99/sveltepress/commit/17bae3b7ac46c8e631f762b1b04df37558b24df0), [`9c6d3c3`](https://github.com/Blackman99/sveltepress/commit/9c6d3c3dd3de72657097197bca89a9af0385efce), [`4b14f9d`](https://github.com/Blackman99/sveltepress/commit/4b14f9d84bb971a42c30b7b06193c8ad459b455e), [`4f8accc`](https://github.com/Blackman99/sveltepress/commit/4f8accc82631ff38d65862c9f2d9e43e627814c9), [`a3d5509`](https://github.com/Blackman99/sveltepress/commit/a3d550903e9cef98948db0a41e7c0f5f28a07d0f), [`887ab13`](https://github.com/Blackman99/sveltepress/commit/887ab138bd09f069237390067e3f3e2b1f455a74), [`c3dd66e`](https://github.com/Blackman99/sveltepress/commit/c3dd66e8c156e9ce192fb0214baf631055db607b), [`ad6f55f`](https://github.com/Blackman99/sveltepress/commit/ad6f55f3ea923c6be1321df45dba828f6d5651d2)]:
  - @sveltepress/twoslash@1.3.13
  - @sveltepress/vite@1.3.13

## 7.3.3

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

- Updated dependencies [[`35dc104`](https://github.com/Blackman99/sveltepress/commit/35dc104f8e97310b73620727edcc6d6854868033), [`72a33e7`](https://github.com/Blackman99/sveltepress/commit/72a33e7c5ecf224f52f65876ffc58459b820b741), [`423ac78`](https://github.com/Blackman99/sveltepress/commit/423ac78366a796e47bb64d462d8d1d05f1fdbaab), [`ade2925`](https://github.com/Blackman99/sveltepress/commit/ade29251f6512ac320d3f3eb4e8da800a30d6a74), [`8d13b1a`](https://github.com/Blackman99/sveltepress/commit/8d13b1a0bee6ea5b1938ad5c02046c37bf2bd5f5), [`d8554cc`](https://github.com/Blackman99/sveltepress/commit/d8554ccede0572bb959b9ace6ac7ccc0ffe0b5db), [`87961b3`](https://github.com/Blackman99/sveltepress/commit/87961b3eec10fb4a0148c4675a4d77f39ac869eb), [`b3da6e9`](https://github.com/Blackman99/sveltepress/commit/b3da6e9648574adbf03ac9ac03e790ebdfa3e2a3), [`704f970`](https://github.com/Blackman99/sveltepress/commit/704f97010b2c6a4816ab0013a03b16f0dbac4e59), [`3caf6aa`](https://github.com/Blackman99/sveltepress/commit/3caf6aa9c87280e76ce7ee1039f988cfcb4b4679), [`94bdb7d`](https://github.com/Blackman99/sveltepress/commit/94bdb7dc06f088f833f50e2407063dfa9cef761b), [`a796d44`](https://github.com/Blackman99/sveltepress/commit/a796d44f3b7a4f912c5951bc1067e23ebadb2894), [`f0e02ea`](https://github.com/Blackman99/sveltepress/commit/f0e02ea4a72b096afa1c5434a8479304017294c1), [`c6e0338`](https://github.com/Blackman99/sveltepress/commit/c6e03387552a09f4640819682a94851ac529e7e4), [`55ad74b`](https://github.com/Blackman99/sveltepress/commit/55ad74bc60d3a1ec1db0b612287e1c5996dbe2f2), [`e07a834`](https://github.com/Blackman99/sveltepress/commit/e07a8347611f6630e72e37846eb85cd765f9d14d), [`e503e7f`](https://github.com/Blackman99/sveltepress/commit/e503e7fbb3f9a2e929b6a1f8d1b7b052fb359a4d), [`00b853a`](https://github.com/Blackman99/sveltepress/commit/00b853a5a49be0e791a4cce074307da44dcbd42f), [`09f8601`](https://github.com/Blackman99/sveltepress/commit/09f8601df03d496bc526f9fc16f3e5dcaa95e0ea), [`72e8b8f`](https://github.com/Blackman99/sveltepress/commit/72e8b8f83eac9391ad615204f2509335ba09c433), [`84cfca0`](https://github.com/Blackman99/sveltepress/commit/84cfca00149ea63969059bce14317ea548f4d87b), [`749212d`](https://github.com/Blackman99/sveltepress/commit/749212dc47e74bc0cb85bdd80c2383323b53fe4e), [`45739bb`](https://github.com/Blackman99/sveltepress/commit/45739bb10b36317f9c6a11648a672895efae29ea), [`5320ea1`](https://github.com/Blackman99/sveltepress/commit/5320ea1c72109642233486849577e9fcb943e723), [`774cd63`](https://github.com/Blackman99/sveltepress/commit/774cd63cdc1561ac45a2bed6a4fc16a38a932f09), [`71bffe5`](https://github.com/Blackman99/sveltepress/commit/71bffe54120b9d6def76bfc91b2e2fbe60f82a1a), [`713eabe`](https://github.com/Blackman99/sveltepress/commit/713eabe162cd6b6d54841cbf359f26f9a1a93888), [`e2b15d9`](https://github.com/Blackman99/sveltepress/commit/e2b15d90d5aace05bbd3474f438ff77099ffd35d), [`09804b2`](https://github.com/Blackman99/sveltepress/commit/09804b268e8947e3b8cbfd78dba83be2f4d0a63e), [`7e7b318`](https://github.com/Blackman99/sveltepress/commit/7e7b318d435ce5b0ac12cb786790b5e1119abcf0), [`54ed424`](https://github.com/Blackman99/sveltepress/commit/54ed42467d3ea1e342223b422d43da32ccc359e0), [`8797bb2`](https://github.com/Blackman99/sveltepress/commit/8797bb297f55f14d2c6f00717bb1acef060f7b5f), [`8b4373c`](https://github.com/Blackman99/sveltepress/commit/8b4373cb08fa5a0b13f66653202dceb430d2d4be), [`8fbbc00`](https://github.com/Blackman99/sveltepress/commit/8fbbc0064ae0acf38c6aaadb137895c747c993a9), [`432a472`](https://github.com/Blackman99/sveltepress/commit/432a4725f90079b332503b5ff2d5635fe7681e7d), [`cfb0971`](https://github.com/Blackman99/sveltepress/commit/cfb09715b9ba100aea858d12def34a4ae4e9a7be), [`c0ab344`](https://github.com/Blackman99/sveltepress/commit/c0ab34444c4f73717875d9bbfd83b439153eae01), [`506dd16`](https://github.com/Blackman99/sveltepress/commit/506dd165e83b87eb5877d0cb06acb8da1f7e72ad), [`e31d811`](https://github.com/Blackman99/sveltepress/commit/e31d81112bff8ad48118f3b1e3d27689d898911c)]:
  - @sveltepress/twoslash@1.3.12
  - @sveltepress/vite@1.3.12

## 7.3.2

### Patch Changes

- [`43a9f0d`](https://github.com/Blackman99/sveltepress/commit/43a9f0dfcfb012d3d1feee2fbae6e8d55a3660cd) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`65eec59`](https://github.com/Blackman99/sveltepress/commit/65eec59ae2cd280b1141fb0f915611bc87dd3fa3) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`0d45fef`](https://github.com/Blackman99/sveltepress/commit/0d45fefa0f9636ea4ccde1ea3e312214d8ef1deb) Thanks [@Blackman99](https://github.com/Blackman99)! - fix(theme-default): update twoslash snapshot to match current dependency output

- [`716bf25`](https://github.com/Blackman99/sveltepress/commit/716bf25501ef1e5277e36aa174ea9b574990e6a4) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`8dfdc20`](https://github.com/Blackman99/sveltepress/commit/8dfdc2035b524b19a08a8fff3120f73e17e6c586) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`31fd7aa`](https://github.com/Blackman99/sveltepress/commit/31fd7aa2c9858e738c1eb06db49b586d0f95b6ae) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`2c6a6cb`](https://github.com/Blackman99/sveltepress/commit/2c6a6cb7d5aa3e0ee66840ecb3e5ca6e99ac5b92) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`415f1d2`](https://github.com/Blackman99/sveltepress/commit/415f1d263223b6c8ecfc3947e1e3b5dfe770273c) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`2a03fdb`](https://github.com/Blackman99/sveltepress/commit/2a03fdb41c9f906c879a1e852ae0feac699d8cd1) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- Updated dependencies [[`43a9f0d`](https://github.com/Blackman99/sveltepress/commit/43a9f0dfcfb012d3d1feee2fbae6e8d55a3660cd), [`65eec59`](https://github.com/Blackman99/sveltepress/commit/65eec59ae2cd280b1141fb0f915611bc87dd3fa3), [`716bf25`](https://github.com/Blackman99/sveltepress/commit/716bf25501ef1e5277e36aa174ea9b574990e6a4), [`8dfdc20`](https://github.com/Blackman99/sveltepress/commit/8dfdc2035b524b19a08a8fff3120f73e17e6c586), [`31fd7aa`](https://github.com/Blackman99/sveltepress/commit/31fd7aa2c9858e738c1eb06db49b586d0f95b6ae), [`2c6a6cb`](https://github.com/Blackman99/sveltepress/commit/2c6a6cb7d5aa3e0ee66840ecb3e5ca6e99ac5b92), [`415f1d2`](https://github.com/Blackman99/sveltepress/commit/415f1d263223b6c8ecfc3947e1e3b5dfe770273c), [`2a03fdb`](https://github.com/Blackman99/sveltepress/commit/2a03fdb41c9f906c879a1e852ae0feac699d8cd1)]:
  - @sveltepress/twoslash@1.3.11
  - @sveltepress/vite@1.3.11

## 7.3.1

### Patch Changes

- [`a2951cc`](https://github.com/Blackman99/sveltepress/commit/a2951cc96906215334eeafcbe7238b5700c2433a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`3319077`](https://github.com/Blackman99/sveltepress/commit/3319077b9211e90289e7e1a8ea9231dda9a099f9) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`fb2e8f3`](https://github.com/Blackman99/sveltepress/commit/fb2e8f3e6337614db98305350af1bb28ae79d20a) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`6a37a9d`](https://github.com/Blackman99/sveltepress/commit/6a37a9dfe481aab39e13e1c822c26331bae3f6ca) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [#395](https://github.com/SveltePress/sveltepress/pull/395) [`93af726`](https://github.com/Blackman99/sveltepress/commit/93af72632bf66afc190f8055383dfa84322e56b4) Thanks [@Blackman99](https://github.com/Blackman99)! - Fix twoslash hover popups for Svelte component attributes. Previously, hovering over component props like `placement` showed incorrect internal types (e.g., `ComponentConstructorOptions.target`) or no hover at all. Now component attributes correctly display their prop types.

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

- Updated dependencies [[`a2951cc`](https://github.com/Blackman99/sveltepress/commit/a2951cc96906215334eeafcbe7238b5700c2433a), [`3319077`](https://github.com/Blackman99/sveltepress/commit/3319077b9211e90289e7e1a8ea9231dda9a099f9), [`fb2e8f3`](https://github.com/Blackman99/sveltepress/commit/fb2e8f3e6337614db98305350af1bb28ae79d20a), [`6a37a9d`](https://github.com/Blackman99/sveltepress/commit/6a37a9dfe481aab39e13e1c822c26331bae3f6ca), [`93af726`](https://github.com/Blackman99/sveltepress/commit/93af72632bf66afc190f8055383dfa84322e56b4), [`6f79b22`](https://github.com/Blackman99/sveltepress/commit/6f79b22550631d2186e9cfea1e481a4b4937db0d), [`60c1b75`](https://github.com/Blackman99/sveltepress/commit/60c1b75eca801113c4096c6584f1266ae9fccfbb), [`1461f0d`](https://github.com/Blackman99/sveltepress/commit/1461f0d4f3073326b3e30a0ddc9d574c25fddf4f), [`e34559e`](https://github.com/Blackman99/sveltepress/commit/e34559eb78b0000ec1f1432a5edffadaa2f92534), [`d8a8c1e`](https://github.com/Blackman99/sveltepress/commit/d8a8c1e47a6aa109b693a265126dc3fbf0408b9a), [`7044632`](https://github.com/Blackman99/sveltepress/commit/704463224f3f7e58c7d2aa15c1d420238bdd070a), [`adbe413`](https://github.com/Blackman99/sveltepress/commit/adbe4130187e3a1cf306b6529d5fa14fd9080bbb), [`eadb518`](https://github.com/Blackman99/sveltepress/commit/eadb518f9d8de81924c7a960be7e3747b53d8a99), [`e9c4a9c`](https://github.com/Blackman99/sveltepress/commit/e9c4a9cca70c7e96807d0d39e95f55df592ad38e), [`944e14c`](https://github.com/Blackman99/sveltepress/commit/944e14c99e32dae4da07ebb0afe6fdf529fe3624), [`7dd8d29`](https://github.com/Blackman99/sveltepress/commit/7dd8d2994b9e2b63403304f5314588858d6fa88a), [`df81811`](https://github.com/Blackman99/sveltepress/commit/df81811db9acf53de5bf4fdb29aff052ec784670), [`fdb6c31`](https://github.com/Blackman99/sveltepress/commit/fdb6c31c4e7532431fd01b94a42f2ebfc908f900)]:
  - @sveltepress/twoslash@1.3.10
  - @sveltepress/vite@1.3.10

## 7.3.0

### Minor Changes

- [#391](https://github.com/SveltePress/sveltepress/pull/391) [`12fbbf7`](https://github.com/Blackman99/sveltepress/commit/12fbbf7af6ac9db400972dac84d0a5d8c299f1b8) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: auto-generated sidebar from routes directory

  Added support for automatically generating sidebar configuration by scanning the `src/routes/` directory. This eliminates the need for manual sidebar configuration in large documentation projects.

  Usage:

  ```js
  sidebar: {
    enabled: true
  }
  ```

  Supports frontmatter fields for fine-grained control:
  - `title` / `sidebarTitle` — display title
  - `order` — numeric sort order
  - `sidebar: false` — exclude from sidebar
  - `collapsible` — collapsible group

  Fully backward compatible with existing manual sidebar configuration.

### Patch Changes

- [`f914314`](https://github.com/Blackman99/sveltepress/commit/f914314dc9aa018af4342bba3f6cbd26f3d3b778) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`560d345`](https://github.com/Blackman99/sveltepress/commit/560d345adab971af0180c2ea5058f5ecc41a25b5) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`e12d382`](https://github.com/Blackman99/sveltepress/commit/e12d382c2d387b9549dce8d1aac267fd8a815127) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`3bcdedd`](https://github.com/Blackman99/sveltepress/commit/3bcdedd88f062b3def62521624ffabef956a1842) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`d8d4ea0`](https://github.com/Blackman99/sveltepress/commit/d8d4ea02e014c23dde0cf5c90c0ba72dbebcc6f6) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- Updated dependencies [[`f914314`](https://github.com/Blackman99/sveltepress/commit/f914314dc9aa018af4342bba3f6cbd26f3d3b778), [`560d345`](https://github.com/Blackman99/sveltepress/commit/560d345adab971af0180c2ea5058f5ecc41a25b5), [`e12d382`](https://github.com/Blackman99/sveltepress/commit/e12d382c2d387b9549dce8d1aac267fd8a815127), [`3bcdedd`](https://github.com/Blackman99/sveltepress/commit/3bcdedd88f062b3def62521624ffabef956a1842), [`d8d4ea0`](https://github.com/Blackman99/sveltepress/commit/d8d4ea02e014c23dde0cf5c90c0ba72dbebcc6f6)]:
  - @sveltepress/twoslash@1.3.9
  - @sveltepress/vite@1.3.9

## 7.2.2

### Patch Changes

- [`63b6e0f`](https://github.com/Blackman99/sveltepress/commit/63b6e0f69aef95ac1e268d608e59d0eea6720150) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [#389](https://github.com/SveltePress/sveltepress/pull/389) [`6c65d7a`](https://github.com/Blackman99/sveltepress/commit/6c65d7ad3f046583bd96cb7f9d9aebbb11e9ab95) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: normalize sidebar key matching and clear sidebar when no match

- Updated dependencies [[`63b6e0f`](https://github.com/Blackman99/sveltepress/commit/63b6e0f69aef95ac1e268d608e59d0eea6720150)]:
  - @sveltepress/twoslash@1.3.8
  - @sveltepress/vite@1.3.8

## 7.2.1

### Patch Changes

- [`6338c13`](https://github.com/Blackman99/sveltepress/commit/6338c132dc441e5b0d259b657f610f88e9fb9354) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: NavItem syntax

- Updated dependencies []:
  - @sveltepress/vite@1.3.7

## 7.2.0

### Minor Changes

- [#385](https://github.com/SveltePress/sveltepress/pull/385) [`3e374e2`](https://github.com/Blackman99/sveltepress/commit/3e374e2a827f39f1c213034a28e67b125d7a0cc5) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add @sveltepress/docsearch package and custom search component support
  - Extracted docsearch integration into standalone `@sveltepress/docsearch` package
  - Added `search` field to `DefaultThemeOptions` for custom search components
  - Backward compatible: existing `docsearch` config continues to work
  - Closes #373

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

- [#386](https://github.com/SveltePress/sveltepress/pull/386) [`1359dd4`](https://github.com/Blackman99/sveltepress/commit/1359dd4566caeec40663fbb091caca9821b94b79) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: sidebar and navbar active state for landing pages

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

- Updated dependencies [[`4eadb2d`](https://github.com/Blackman99/sveltepress/commit/4eadb2d87ad5b07a2ebf081890503c7e2d95ed2f), [`4ab0ca0`](https://github.com/Blackman99/sveltepress/commit/4ab0ca05781ff0c68beeb841817f5369ad554635), [`3e374e2`](https://github.com/Blackman99/sveltepress/commit/3e374e2a827f39f1c213034a28e67b125d7a0cc5), [`c7823d4`](https://github.com/Blackman99/sveltepress/commit/c7823d4b470efb0822147c9324ea389f8f019c4e), [`ff05eb5`](https://github.com/Blackman99/sveltepress/commit/ff05eb540e1c52e052fef69658e079dfaaeac2b6), [`b8d4c39`](https://github.com/Blackman99/sveltepress/commit/b8d4c392f6ed0da5a01512184170b535741ff831), [`3ece206`](https://github.com/Blackman99/sveltepress/commit/3ece206544f9dadb00a43d01887d7d45e04907c6), [`2317fd0`](https://github.com/Blackman99/sveltepress/commit/2317fd026dabadfcd754305e5d8a8a70172bc514), [`89f33ff`](https://github.com/Blackman99/sveltepress/commit/89f33ff91063dd6f4882bd3c81815965b1411dd7), [`a250982`](https://github.com/Blackman99/sveltepress/commit/a25098285e6f691d0cf0dd8301f79f13b73d7cc9), [`af8b8ba`](https://github.com/Blackman99/sveltepress/commit/af8b8bae313826d654ca25a5a616ee04bf927429), [`95fc8e0`](https://github.com/Blackman99/sveltepress/commit/95fc8e01ed67011618d61fdf8bea42f664d1fd04), [`6de6e32`](https://github.com/Blackman99/sveltepress/commit/6de6e32de4af13189541d16ae2f54ae1742a947f), [`fc8ed72`](https://github.com/Blackman99/sveltepress/commit/fc8ed7203bfe10ab600e2f84c360205fe1be834a), [`7d39a86`](https://github.com/Blackman99/sveltepress/commit/7d39a86e43c022b1af72283582b8636d4746796f), [`0493624`](https://github.com/Blackman99/sveltepress/commit/0493624fd114fa2ad5795cf33b7c5d3a8199364f), [`80831d7`](https://github.com/Blackman99/sveltepress/commit/80831d7eff047fd258e69946bc0d8214eee67e24), [`050ce2e`](https://github.com/Blackman99/sveltepress/commit/050ce2e57dafffce7a9e57dc36567402940a9b74), [`b80f9a3`](https://github.com/Blackman99/sveltepress/commit/b80f9a3b911eb6113785ac85deac3330e84e0846), [`707c91f`](https://github.com/Blackman99/sveltepress/commit/707c91f0e3edf47ad06123d3fc5cdb6bdf3515bf), [`47d564a`](https://github.com/Blackman99/sveltepress/commit/47d564a1b4f6b9d468fbf6e89aa1d8c767306ee9), [`aebed87`](https://github.com/Blackman99/sveltepress/commit/aebed877e0028cec4e9d6ac58d8c5f46b1e2ec6a), [`0d790f0`](https://github.com/Blackman99/sveltepress/commit/0d790f0c26031dd9c3730e8bf7f8b55edf1096f8), [`1dca2f7`](https://github.com/Blackman99/sveltepress/commit/1dca2f7a8956b43559357f41bfab09ef32934cdd), [`9c68580`](https://github.com/Blackman99/sveltepress/commit/9c685803dd501da1c13f93abd7ca1be8ef0aea0f), [`95d3335`](https://github.com/Blackman99/sveltepress/commit/95d3335987de5956c4d7ce42cd3abe75d544d7f0), [`35db0cf`](https://github.com/Blackman99/sveltepress/commit/35db0cf66f2a0eba56a0f54d234c651c38e90e07), [`ddbe48e`](https://github.com/Blackman99/sveltepress/commit/ddbe48ea35665f3d13d9c755a132ad383c88e54a), [`351ced1`](https://github.com/Blackman99/sveltepress/commit/351ced10878bc5ceea486b0c000159cf30e7084d), [`81a39ce`](https://github.com/Blackman99/sveltepress/commit/81a39ce2b52ae0048f650b23e6c3bae918797929), [`332f066`](https://github.com/Blackman99/sveltepress/commit/332f06662cf120a482031225b806763c88d17835), [`01fae3a`](https://github.com/Blackman99/sveltepress/commit/01fae3aed1c94a179c7ff4ad0d6d8ceeb3b30b85), [`80e2e80`](https://github.com/Blackman99/sveltepress/commit/80e2e8019c57fc34478af2ddce5b0e087c739e34), [`03a2e9f`](https://github.com/Blackman99/sveltepress/commit/03a2e9f27922d18044988e32753aa4e021c33075), [`920ab84`](https://github.com/Blackman99/sveltepress/commit/920ab848c3cd9709d786e2dfd1de49e3b1dc7da8), [`8895432`](https://github.com/Blackman99/sveltepress/commit/8895432d61f1d9110cd2cf0da61a1f5f5f5dc4e1), [`7436a6e`](https://github.com/Blackman99/sveltepress/commit/7436a6e3d4ab3c086a4349c067a9b0c1508f5fca), [`f16c9c9`](https://github.com/Blackman99/sveltepress/commit/f16c9c91c937befc78ca860cdc59a6506338e95b), [`0734989`](https://github.com/Blackman99/sveltepress/commit/07349893af483191da4daacf0cd1a615f6668133)]:
  - @sveltepress/twoslash@1.3.7
  - @sveltepress/vite@1.3.7
  - @sveltepress/docsearch@0.1.0

## 7.1.3

### Patch Changes

- [`61faa99`](https://github.com/SveltePress/sveltepress/commit/61faa99f0ca72214bb4b458f4dc1f52f15b5002d) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #381

- [`2b80c47`](https://github.com/SveltePress/sveltepress/commit/2b80c475cda1f1d7ec091742ea14da3521e6f630) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`6f988f2`](https://github.com/SveltePress/sveltepress/commit/6f988f28f7e9c7aac47703b7bfa0e8fe81fdad22) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #382

- [`24d04ca`](https://github.com/SveltePress/sveltepress/commit/24d04ca931a45cd37ea0bf297de54020161d1edf) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`aa4a9b0`](https://github.com/SveltePress/sveltepress/commit/aa4a9b0c1d1902cbf8c2816a8d771bfdb08033a5) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`e80bf7f`](https://github.com/SveltePress/sveltepress/commit/e80bf7fda614997b7cafc9ccbc08cbfa9466111b) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`1345207`](https://github.com/SveltePress/sveltepress/commit/1345207c7c02db294a5b30c7fb1a148515679d49) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- Updated dependencies [[`2b80c47`](https://github.com/SveltePress/sveltepress/commit/2b80c475cda1f1d7ec091742ea14da3521e6f630), [`24d04ca`](https://github.com/SveltePress/sveltepress/commit/24d04ca931a45cd37ea0bf297de54020161d1edf), [`aa4a9b0`](https://github.com/SveltePress/sveltepress/commit/aa4a9b0c1d1902cbf8c2816a8d771bfdb08033a5), [`e80bf7f`](https://github.com/SveltePress/sveltepress/commit/e80bf7fda614997b7cafc9ccbc08cbfa9466111b), [`1345207`](https://github.com/SveltePress/sveltepress/commit/1345207c7c02db294a5b30c7fb1a148515679d49)]:
  - @sveltepress/twoslash@1.3.6
  - @sveltepress/vite@1.3.6

## 7.1.2

### Patch Changes

- [`a3b2e77`](https://github.com/SveltePress/sveltepress/commit/a3b2e777d98cf9b693e977de76b7c6ee126b8b0f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`66c5813`](https://github.com/SveltePress/sveltepress/commit/66c581379e1de05a738ca89691e419581708d907) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`2f8bb81`](https://github.com/SveltePress/sveltepress/commit/2f8bb81477be799e1f8c3e93c376bb6ac97c58ef) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add bun script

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

- [`cffc565`](https://github.com/SveltePress/sveltepress/commit/cffc56516737d0aecc65df3f888a66350781970e) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: docsearch theme

- [`4c71051`](https://github.com/SveltePress/sveltepress/commit/4c7105137042c11b3cac96bb7ab6b6166b303761) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`4c334ad`](https://github.com/SveltePress/sveltepress/commit/4c334ade9a8c5ec6d72be5f02d4f4f6ff3edc17d) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`63d0635`](https://github.com/SveltePress/sveltepress/commit/63d06351b38d6c7892ca848498e13576f5a6feb5) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`3ef3447`](https://github.com/SveltePress/sveltepress/commit/3ef3447ae1bae82e7551a994deb9752fd9fc0616) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`7b7dafe`](https://github.com/SveltePress/sveltepress/commit/7b7dafed795b20b9a452936591e642a5d4065611) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`27cd59c`](https://github.com/SveltePress/sveltepress/commit/27cd59cd99c090ca2b03dc875c76edf679c79f74) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- Updated dependencies [[`a3b2e77`](https://github.com/SveltePress/sveltepress/commit/a3b2e777d98cf9b693e977de76b7c6ee126b8b0f), [`66c5813`](https://github.com/SveltePress/sveltepress/commit/66c581379e1de05a738ca89691e419581708d907), [`d367cb0`](https://github.com/SveltePress/sveltepress/commit/d367cb0d3abbe7d67a9845cc0d6280bd7c8d9d62), [`d6fc2a9`](https://github.com/SveltePress/sveltepress/commit/d6fc2a9bcb927256b18c17d1380048d390762168), [`d51724e`](https://github.com/SveltePress/sveltepress/commit/d51724e0daae8ce19c3c49055c3e0c7148a7bcf4), [`d33f152`](https://github.com/SveltePress/sveltepress/commit/d33f152204d5dc0017566f17c10d6c247db1f0cd), [`5465a2a`](https://github.com/SveltePress/sveltepress/commit/5465a2ab14ed6d4d3b56d4bb198b67daa6605560), [`d6db215`](https://github.com/SveltePress/sveltepress/commit/d6db2155bc85f4f93016411ad23a198bfed71be2), [`8e14c19`](https://github.com/SveltePress/sveltepress/commit/8e14c191aa0da4649d1c68fc201b899f03865520), [`abb1f98`](https://github.com/SveltePress/sveltepress/commit/abb1f98ba0714f4ce38e624356408335d5e087bc), [`cfe10b6`](https://github.com/SveltePress/sveltepress/commit/cfe10b6add888fee74a0532898cad540c8844b0a), [`cb9b237`](https://github.com/SveltePress/sveltepress/commit/cb9b237841281d4b59ffcf760693989511d2934d), [`125ca99`](https://github.com/SveltePress/sveltepress/commit/125ca991d3fca19a4717811721a598c073333199), [`4c71051`](https://github.com/SveltePress/sveltepress/commit/4c7105137042c11b3cac96bb7ab6b6166b303761), [`4c334ad`](https://github.com/SveltePress/sveltepress/commit/4c334ade9a8c5ec6d72be5f02d4f4f6ff3edc17d), [`63d0635`](https://github.com/SveltePress/sveltepress/commit/63d06351b38d6c7892ca848498e13576f5a6feb5), [`3ef3447`](https://github.com/SveltePress/sveltepress/commit/3ef3447ae1bae82e7551a994deb9752fd9fc0616), [`7b7dafe`](https://github.com/SveltePress/sveltepress/commit/7b7dafed795b20b9a452936591e642a5d4065611), [`27cd59c`](https://github.com/SveltePress/sveltepress/commit/27cd59cd99c090ca2b03dc875c76edf679c79f74)]:
  - @sveltepress/twoslash@1.3.5
  - @sveltepress/vite@1.3.5

## 7.1.1

### Patch Changes

- [`9e53738`](https://github.com/SveltePress/sveltepress/commit/9e5373849405d44baf8b3a68b34f25636f98db07) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: link

- Updated dependencies []:
  - @sveltepress/vite@1.3.4

## 7.1.0

### Minor Changes

- [`593a89c`](https://github.com/SveltePress/sveltepress/commit/593a89cc856af3cfaa0de3432cca1e1c249d6d91) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #361

### Patch Changes

- [`2ac67be`](https://github.com/SveltePress/sveltepress/commit/2ac67be47020afff456db18b1e94c50b9f4f6e73) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [#366](https://github.com/SveltePress/sveltepress/pull/366) [`28b385f`](https://github.com/SveltePress/sveltepress/commit/28b385fcb0934a5b1023b3eddc6676e0ba548080) Thanks [@sacrosanctic](https://github.com/sacrosanctic)! - feat: support markdown image syntax #363

- [`fae6f9b`](https://github.com/SveltePress/sveltepress/commit/fae6f9bcc3cc417d8dd78a6a81d3795b74157986) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`8649ccc`](https://github.com/SveltePress/sveltepress/commit/8649cccbbc664cf3bffb32afda273b27c1797d68) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #367

- [`78b82c5`](https://github.com/SveltePress/sveltepress/commit/78b82c5cca44fc1c2bd9f55d08bb9d267c5a2370) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`635ef67`](https://github.com/SveltePress/sveltepress/commit/635ef676824a0e4e1f5504d54952620ca795ff45) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`4f0176b`](https://github.com/SveltePress/sveltepress/commit/4f0176be6d18b7b2319e9a2666b37eecd2f2c087) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #358

- [`5eb9661`](https://github.com/SveltePress/sveltepress/commit/5eb9661c7c50af9efaa1ea1aab79e808d3dcf469) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #368

- [`3c12521`](https://github.com/SveltePress/sveltepress/commit/3c125213678caa5f7692fb003a6d8f57dcf3e851) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #364

- [`fa075ff`](https://github.com/SveltePress/sveltepress/commit/fa075ff94e5a7ee1fa41eca859e88f28e9a89acb) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #365

- Updated dependencies [[`2ac67be`](https://github.com/SveltePress/sveltepress/commit/2ac67be47020afff456db18b1e94c50b9f4f6e73), [`28b385f`](https://github.com/SveltePress/sveltepress/commit/28b385fcb0934a5b1023b3eddc6676e0ba548080), [`fae6f9b`](https://github.com/SveltePress/sveltepress/commit/fae6f9bcc3cc417d8dd78a6a81d3795b74157986), [`78b82c5`](https://github.com/SveltePress/sveltepress/commit/78b82c5cca44fc1c2bd9f55d08bb9d267c5a2370), [`635ef67`](https://github.com/SveltePress/sveltepress/commit/635ef676824a0e4e1f5504d54952620ca795ff45)]:
  - @sveltepress/twoslash@1.3.4
  - @sveltepress/vite@1.3.4

## 7.0.3

### Patch Changes

- [`9374514`](https://github.com/SveltePress/sveltepress/commit/937451489363acd4e541eef6e026ec24230d3a13) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #360

- [`b1b6b93`](https://github.com/SveltePress/sveltepress/commit/b1b6b9325211b522cfb299422b5b343e94627b50) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`8061c21`](https://github.com/SveltePress/sveltepress/commit/8061c215c5606d367b63337be76aa0b687d4d5b3) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`c3a84fa`](https://github.com/SveltePress/sveltepress/commit/c3a84fa5c76159e46cda0491d0d6b5daa668b754) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #357

- [`de27ca5`](https://github.com/SveltePress/sveltepress/commit/de27ca53869cf2d916d801dcc4967c98ed7d843d) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`6770023`](https://github.com/SveltePress/sveltepress/commit/6770023d8da3d463a4ba419ff7ad318daafba0c4) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`5bc5fab`](https://github.com/SveltePress/sveltepress/commit/5bc5fab446a1ab16478e0b659b4692891cd839a8) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`ad0e5b0`](https://github.com/SveltePress/sveltepress/commit/ad0e5b07c5970b241d1138801cc03e49545c174f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`660c326`](https://github.com/SveltePress/sveltepress/commit/660c3263f20748421b6fa07145ff963c282b3356) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #359

- [`dcd2d77`](https://github.com/SveltePress/sveltepress/commit/dcd2d77959f6d44adf1ceb3de882e0086ddb47d2) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`c35c4cf`](https://github.com/SveltePress/sveltepress/commit/c35c4cf0bef8fb6280cdc5f130d17e841ca1654f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- Updated dependencies [[`b1b6b93`](https://github.com/SveltePress/sveltepress/commit/b1b6b9325211b522cfb299422b5b343e94627b50), [`8061c21`](https://github.com/SveltePress/sveltepress/commit/8061c215c5606d367b63337be76aa0b687d4d5b3), [`c3a84fa`](https://github.com/SveltePress/sveltepress/commit/c3a84fa5c76159e46cda0491d0d6b5daa668b754), [`de27ca5`](https://github.com/SveltePress/sveltepress/commit/de27ca53869cf2d916d801dcc4967c98ed7d843d), [`6770023`](https://github.com/SveltePress/sveltepress/commit/6770023d8da3d463a4ba419ff7ad318daafba0c4), [`5bc5fab`](https://github.com/SveltePress/sveltepress/commit/5bc5fab446a1ab16478e0b659b4692891cd839a8), [`ad0e5b0`](https://github.com/SveltePress/sveltepress/commit/ad0e5b07c5970b241d1138801cc03e49545c174f), [`dcd2d77`](https://github.com/SveltePress/sveltepress/commit/dcd2d77959f6d44adf1ceb3de882e0086ddb47d2), [`c35c4cf`](https://github.com/SveltePress/sveltepress/commit/c35c4cf0bef8fb6280cdc5f130d17e841ca1654f)]:
  - @sveltepress/twoslash@1.3.3
  - @sveltepress/vite@1.3.3

## 7.0.2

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

- Updated dependencies [[`4a00ad6`](https://github.com/SveltePress/sveltepress/commit/4a00ad6e43db0a67b29f2b6ef06158c5a3f3b6aa), [`06aec66`](https://github.com/SveltePress/sveltepress/commit/06aec66d5c3bc61ea845c8654dc6fa91bacc138e), [`7c55f3d`](https://github.com/SveltePress/sveltepress/commit/7c55f3dd6e1a1d7bf4713aeb103e43109001fe3b), [`7e35631`](https://github.com/SveltePress/sveltepress/commit/7e35631555a6e67270dae5f0c71612068be97b55), [`b65ec6d`](https://github.com/SveltePress/sveltepress/commit/b65ec6d7111417a8d1a59e2a090b4e787a2ea330), [`7adf3b6`](https://github.com/SveltePress/sveltepress/commit/7adf3b6e192b8d6e0915c86dea45e7cdc6ab2180), [`6ce1f64`](https://github.com/SveltePress/sveltepress/commit/6ce1f64c1179644e49b741bd83d8d0548d8a774d), [`87172c6`](https://github.com/SveltePress/sveltepress/commit/87172c6ca712df9807e2f91fe9492b838b59089b), [`f3e0bde`](https://github.com/SveltePress/sveltepress/commit/f3e0bde453cf293d30dd8f63b140481ac1b19de8)]:
  - @sveltepress/twoslash@1.3.2
  - @sveltepress/vite@1.3.2

## 7.0.1

### Patch Changes

- [`f7b051f`](https://github.com/SveltePress/sveltepress/commit/f7b051f93638c8f1eab2d327efb10e3859569474) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: history dark mode error"

- Updated dependencies [[`f7b051f`](https://github.com/SveltePress/sveltepress/commit/f7b051f93638c8f1eab2d327efb10e3859569474)]:
  - @sveltepress/twoslash@1.3.1
  - @sveltepress/vite@1.3.1

## 7.0.0

### Minor Changes

- [`a357204`](https://github.com/SveltePress/sveltepress/commit/a35720449761c51ef714268f8a37eaeaf19819f2) Thanks [@Blackman99](https://github.com/Blackman99)! - #341

- [`aa05217`](https://github.com/SveltePress/sveltepress/commit/aa0521737a40f5bbd4caa102bd60bffdcfdb6a18) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: sync deps

### Patch Changes

- Updated dependencies [[`78cfd36`](https://github.com/SveltePress/sveltepress/commit/78cfd36e8dbc1fe76213c1a75035ba84a9f1e2d9), [`a357204`](https://github.com/SveltePress/sveltepress/commit/a35720449761c51ef714268f8a37eaeaf19819f2), [`aa05217`](https://github.com/SveltePress/sveltepress/commit/aa0521737a40f5bbd4caa102bd60bffdcfdb6a18)]:
  - @sveltepress/twoslash@1.3.0
  - @sveltepress/vite@1.3.0

## 6.0.4

### Patch Changes

- [`469f56a`](https://github.com/SveltePress/sveltepress/commit/469f56a0a87edbadba246af6db817ed730bf371e) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: feature icon and hero image null condition"

- Updated dependencies []:
  - @sveltepress/vite@1.2.2

## 6.0.3

### Patch Changes

- [`6ff577f`](https://github.com/SveltePress/sveltepress/commit/6ff577f905e145b84c9a24e07946038d724035f5) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: #331

- Updated dependencies [[`6ff577f`](https://github.com/SveltePress/sveltepress/commit/6ff577f905e145b84c9a24e07946038d724035f5)]:
  - @sveltepress/twoslash@1.2.2
  - @sveltepress/vite@1.2.2

## 6.0.2

### Patch Changes

- [#329](https://github.com/SveltePress/sveltepress/pull/329) [`58bc3fd`](https://github.com/SveltePress/sveltepress/commit/58bc3fda5e246885fdb946349cb268d292b83297) Thanks [@garikAsplund](https://github.com/garikAsplund)! - fix: #328

- Updated dependencies []:
  - @sveltepress/vite@1.2.1

## 6.0.1

### Patch Changes

- [#322](https://github.com/SveltePress/sveltepress/pull/322) [`d34eb65`](https://github.com/SveltePress/sveltepress/commit/d34eb65fbdcbd7c6308461fe0f2534dd8bb4f4d8) Thanks [@baokeyu123](https://github.com/baokeyu123)! - fix: with base logic

- Updated dependencies [[`d34eb65`](https://github.com/SveltePress/sveltepress/commit/d34eb65fbdcbd7c6308461fe0f2534dd8bb4f4d8)]:
  - @sveltepress/twoslash@1.2.1
  - @sveltepress/vite@1.2.1

## 6.0.0

### Minor Changes

- [#319](https://github.com/SveltePress/sveltepress/pull/319) [`b77bb66`](https://github.com/SveltePress/sveltepress/commit/b77bb66b74ba73d2419231e1075e9b6a7988f532) Thanks [@Hejtmus](https://github.com/Hejtmus)! - feat: auto add base path for links and logo image sources (#159)

- [`f101555`](https://github.com/SveltePress/sveltepress/commit/f101555922d9dc7515ea3e5ad10bdadf139125bf) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add runtime CodeBlock component

### Patch Changes

- [`6ce80a6`](https://github.com/SveltePress/sveltepress/commit/6ce80a66ac84eff6cbba1bc46dcdabe04ffb75d7) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: link resolve

- Updated dependencies [[`b77bb66`](https://github.com/SveltePress/sveltepress/commit/b77bb66b74ba73d2419231e1075e9b6a7988f532), [`f101555`](https://github.com/SveltePress/sveltepress/commit/f101555922d9dc7515ea3e5ad10bdadf139125bf), [`6ce80a6`](https://github.com/SveltePress/sveltepress/commit/6ce80a66ac84eff6cbba1bc46dcdabe04ffb75d7)]:
  - @sveltepress/twoslash@1.2.0
  - @sveltepress/vite@1.2.0

## 5.0.8

### Patch Changes

- Updated dependencies [[`089273f`](https://github.com/SveltePress/sveltepress/commit/089273f5239e1b5a31240fdbc09c8b7a36b059cd)]:
  - @sveltepress/vite@1.1.5

## 5.0.7

### Patch Changes

- [`598a9d3`](https://github.com/SveltePress/sveltepress/commit/598a9d3d34195731381b1e094dbf713eb6d91c31) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #313

- [`0e742d9`](https://github.com/SveltePress/sveltepress/commit/0e742d9d264ce7560e281d0006cf8643db8c61da) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: #314

- Updated dependencies [[`5a9c33d`](https://github.com/SveltePress/sveltepress/commit/5a9c33dfae7e1bd0122049a2555c3f5d171dfe54)]:
  - @sveltepress/vite@1.1.4

## 5.0.6

### Patch Changes

- [`39d725f`](https://github.com/SveltePress/sveltepress/commit/39d725ff281a9b6ea4c7a61ec9254309cba4eb7f) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: vite package type

- Updated dependencies [[`39d725f`](https://github.com/SveltePress/sveltepress/commit/39d725ff281a9b6ea4c7a61ec9254309cba4eb7f)]:
  - @sveltepress/twoslash@1.1.6
  - @sveltepress/vite@1.1.3

## 5.0.5

### Patch Changes

- [`7108bb7`](https://github.com/SveltePress/sveltepress/commit/7108bb79384823a95b93139ca1d0485f6c9d71eb) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: publish script

- Updated dependencies [[`7108bb7`](https://github.com/SveltePress/sveltepress/commit/7108bb79384823a95b93139ca1d0485f6c9d71eb)]:
  - @sveltepress/twoslash@1.1.5
  - @sveltepress/vite@1.1.2

## 5.0.4

### Patch Changes

- [`eb98ca7`](https://github.com/SveltePress/sveltepress/commit/eb98ca7d5da326f1487d4354729fd21e5cf12b58) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: command in md

- [`eb98ca7`](https://github.com/SveltePress/sveltepress/commit/eb98ca7d5da326f1487d4354729fd21e5cf12b58) Thanks [@Blackman99](https://github.com/Blackman99)! - docs: update links"

- Updated dependencies [[`eb98ca7`](https://github.com/SveltePress/sveltepress/commit/eb98ca7d5da326f1487d4354729fd21e5cf12b58), [`eb98ca7`](https://github.com/SveltePress/sveltepress/commit/eb98ca7d5da326f1487d4354729fd21e5cf12b58), [`eb98ca7`](https://github.com/SveltePress/sveltepress/commit/eb98ca7d5da326f1487d4354729fd21e5cf12b58)]:
  - @sveltepress/vite@1.1.1
  - @sveltepress/twoslash@1.1.3

## 5.0.0

### Minor Changes

- [`bbb3e4f`](https://github.com/SveltePress/sveltepress/commit/bbb3e4fa857f2d0c9e8b03828f1313b1dda66cb3) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: refactor

### Patch Changes

- [`40c5f90`](https://github.com/SveltePress/sveltepress/commit/40c5f903e08779d5edaaabc3bc4fa101f12e320d) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: service worker

- Updated dependencies [[`bbb3e4f`](https://github.com/SveltePress/sveltepress/commit/bbb3e4fa857f2d0c9e8b03828f1313b1dda66cb3)]:
  - @sveltepress/twoslash@1.1.0
  - @sveltepress/vite@1.1.0

## 4.0.1

### Patch Changes

- [`dd8385a`](https://github.com/SveltePress/sveltepress/commit/dd8385a7ef4f69d7dba0f6456310988a21c3c6da) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: service worker

- Updated dependencies []:
  - @sveltepress/vite@1.0.0

## 4.0.0

### Major Changes

- [#292](https://github.com/SveltePress/sveltepress/pull/292) [`4727cc5`](https://github.com/SveltePress/sveltepress/commit/4727cc54d85623783e3c4a8c23a797473b504d02) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: migrate svelte to v5

### Patch Changes

- Updated dependencies [[`4727cc5`](https://github.com/SveltePress/sveltepress/commit/4727cc54d85623783e3c4a8c23a797473b504d02)]:
  - @sveltepress/twoslash@1.0.0
  - @sveltepress/vite@1.0.0

## 3.1.0

### Minor Changes

- [`fe78373`](https://github.com/SveltePress/sveltepress/commit/fe78373ebe3c6593a675c0bc89a66f6c8eb59da2) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize twoslash for svelte

### Patch Changes

- Updated dependencies [[`fe78373`](https://github.com/SveltePress/sveltepress/commit/fe78373ebe3c6593a675c0bc89a66f6c8eb59da2)]:
  - @sveltepress/twoslash@0.4.0
  - @sveltepress/vite@0.35.0

## 3.0.1

### Patch Changes

- [`8a5d1eb`](https://github.com/SveltePress/sveltepress/commit/8a5d1eb154f7b0a91573319d78e3ac228b7f35c8) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize shiki

- Updated dependencies [[`8a5d1eb`](https://github.com/SveltePress/sveltepress/commit/8a5d1eb154f7b0a91573319d78e3ac228b7f35c8)]:
  - @sveltepress/twoslash@0.3.1
  - @sveltepress/vite@0.34.1

## 3.0.0

### Minor Changes

- [`975e128`](https://github.com/SveltePress/sveltepress/commit/975e12816d1a7560f7768bb0248062a75d310ddb) - fix: TabPanel & Feature component behaviour

- [`975e128`](https://github.com/SveltePress/sveltepress/commit/975e12816d1a7560f7768bb0248062a75d310ddb) - feat: use unocess safelist reimplement prebuild iconify icons

- [`975e128`](https://github.com/SveltePress/sveltepress/commit/975e12816d1a7560f7768bb0248062a75d310ddb) - chore: update deps

- [`975e128`](https://github.com/SveltePress/sveltepress/commit/975e12816d1a7560f7768bb0248062a75d310ddb) - chore: remove @iconfiy/json package. Use @iconify-json/[collection] packages instead

### Patch Changes

- Updated dependencies [[`975e128`](https://github.com/SveltePress/sveltepress/commit/975e12816d1a7560f7768bb0248062a75d310ddb), [`975e128`](https://github.com/SveltePress/sveltepress/commit/975e12816d1a7560f7768bb0248062a75d310ddb), [`975e128`](https://github.com/SveltePress/sveltepress/commit/975e12816d1a7560f7768bb0248062a75d310ddb), [`975e128`](https://github.com/SveltePress/sveltepress/commit/975e12816d1a7560f7768bb0248062a75d310ddb)]:
  - @sveltepress/vite@0.34.0
  - @sveltepress/twoslash@0.3.0

## 2.0.6

### Patch Changes

- [`85cacdc`](https://github.com/SveltePress/sveltepress/commit/85cacdcdc2382a6ea74503ddaa17c58ee94e46a5) - feat: make all styles with --at-apply

- Updated dependencies []:
  - @sveltepress/vite@0.33.2

## 2.0.5

### Patch Changes

- [`8e0ee88`](https://github.com/SveltePress/sveltepress/commit/8e0ee883bab621962a93ae5cd452700c191cfe97) - chore: wrap all --at-apply with quotes

- Updated dependencies []:
  - @sveltepress/vite@0.33.2

## 2.0.4

### Patch Changes

- [`4af651b`](https://github.com/SveltePress/sveltepress/commit/4af651b7ebeee76d9156ac51c8c6b9a7bef038f7) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add max width restriction for images

- Updated dependencies []:
  - @sveltepress/vite@0.33.2

## 2.0.3

### Patch Changes

- [`de2329b`](https://github.com/SveltePress/sveltepress/commit/de2329b09e0daa38530a95165d1effae895ed599) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: wrong unocss format causing sveltekit build error

- Updated dependencies []:
  - @sveltepress/vite@0.33.2

## 2.0.2

### Patch Changes

- [`94af3b4`](https://github.com/SveltePress/sveltepress/commit/94af3b4ae6f7be2f0b916048ac5fc14c529b29b7) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: moving twoslash style import into twoslash package

- [`94af3b4`](https://github.com/SveltePress/sveltepress/commit/94af3b4ae6f7be2f0b916048ac5fc14c529b29b7) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add frontmatter to manually control sidebar and header

- Updated dependencies [[`94af3b4`](https://github.com/SveltePress/sveltepress/commit/94af3b4ae6f7be2f0b916048ac5fc14c529b29b7), [`94af3b4`](https://github.com/SveltePress/sveltepress/commit/94af3b4ae6f7be2f0b916048ac5fc14c529b29b7)]:
  - @sveltepress/twoslash@0.2.2
  - @sveltepress/vite@0.33.2

## 2.0.1

### Patch Changes

- [`21fda3d`](https://github.com/SveltePress/sveltepress/commit/21fda3daebbf250c24618c135fd82bb630f33875) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: make twoslash required exlict option by user

- Updated dependencies [[`21fda3d`](https://github.com/SveltePress/sveltepress/commit/21fda3daebbf250c24618c135fd82bb630f33875)]:
  - @sveltepress/twoslash@0.2.1
  - @sveltepress/vite@0.33.1

## 2.0.0

### Minor Changes

- [#263](https://github.com/SveltePress/sveltepress/pull/263) [`88b5058`](https://github.com/SveltePress/sveltepress/commit/88b5058c806ea268b412679aa60e1524107d879f) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for twoslash in svelte

### Patch Changes

- [`aa8162c`](https://github.com/SveltePress/sveltepress/commit/aa8162c8c9b9957aaee7b013c392124b4ad735e6) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: restrict heading depth

- [`feef5e9`](https://github.com/SveltePress/sveltepress/commit/feef5e9e6fb0d9979ec5a4bac59395fbf09cf603) Thanks [@Blackman99](https://github.com/Blackman99)! - refactor: extract twoslash relative things into twoslash package

- [#263](https://github.com/SveltePress/sveltepress/pull/263) [`88b5058`](https://github.com/SveltePress/sveltepress/commit/88b5058c806ea268b412679aa60e1524107d879f) Thanks [@Blackman99](https://github.com/Blackman99)! - docs: use Tabs/TabPanel to optimize svelte in markdown section docs

- docs: update twoslash in svelte

- [`21cd863`](https://github.com/SveltePress/sveltepress/commit/21cd863ce92786ea1820a292e247371c30aef2bd) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: only import ts code snippet would need to add @noError leading line

- fix: page toc

- Updated dependencies [[`feef5e9`](https://github.com/SveltePress/sveltepress/commit/feef5e9e6fb0d9979ec5a4bac59395fbf09cf603), [`88b5058`](https://github.com/SveltePress/sveltepress/commit/88b5058c806ea268b412679aa60e1524107d879f), [`21cd863`](https://github.com/SveltePress/sveltepress/commit/21cd863ce92786ea1820a292e247371c30aef2bd), [`88b5058`](https://github.com/SveltePress/sveltepress/commit/88b5058c806ea268b412679aa60e1524107d879f)]:
  - @sveltepress/twoslash@0.2.0
  - @sveltepress/vite@0.33.0

## 1.23.1

### Patch Changes

- [`3be117c`](https://github.com/SveltePress/sveltepress/commit/3be117c342d59b409377e3e93caa15a31e802afe) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`aa4a9a2`](https://github.com/SveltePress/sveltepress/commit/aa4a9a2cacc40f65eca4e074817cb97dc7812fbb) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: floatingClass should have a default undefined value

- [`aa4a9a2`](https://github.com/SveltePress/sveltepress/commit/aa4a9a2cacc40f65eca4e074817cb97dc7812fbb) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add context module and pass the isDark store #243

- Updated dependencies [[`3be117c`](https://github.com/SveltePress/sveltepress/commit/3be117c342d59b409377e3e93caa15a31e802afe), [`aa4a9a2`](https://github.com/SveltePress/sveltepress/commit/aa4a9a2cacc40f65eca4e074817cb97dc7812fbb), [`aa4a9a2`](https://github.com/SveltePress/sveltepress/commit/aa4a9a2cacc40f65eca4e074817cb97dc7812fbb)]:
  - @sveltepress/twoslash@0.1.1

## 1.23.0

### Minor Changes

- [`0c205b5`](https://github.com/SveltePress/sveltepress/commit/0c205b52eaa27665c49ffe53e93f1048433ef4d3) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add twoslash support

- [#232](https://github.com/SveltePress/sveltepress/pull/232) [`156e505`](https://github.com/SveltePress/sveltepress/commit/156e505cc7b99dcf0cf1149e27757f664bcf45c1) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add twoslash svelte floating renderer

### Patch Changes

- [#234](https://github.com/SveltePress/sveltepress/pull/234) [`111652a`](https://github.com/SveltePress/sveltepress/commit/111652a259e9a2fab7523b93428afda656a3b109) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: link external condition #233

- Updated dependencies [[`111652a`](https://github.com/SveltePress/sveltepress/commit/111652a259e9a2fab7523b93428afda656a3b109), [`156e505`](https://github.com/SveltePress/sveltepress/commit/156e505cc7b99dcf0cf1149e27757f664bcf45c1)]:
  - @sveltepress/twoslash@0.1.0

## 1.22.6

### Patch Changes

- [`5b6546f`](https://github.com/SveltePress/sveltepress/commit/5b6546fb0878f50564c2961b5c2a397e1aaba3b5) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: use shiki built-in light/dark theme support

## 1.22.5

### Patch Changes

- [`af69ac0`](https://github.com/SveltePress/sveltepress/commit/af69ac0a09074c18f57a07312a3b7d638fbd85bc) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: customize hilighter theme broken #227

## 1.22.4

### Patch Changes

- [#222](https://github.com/SveltePress/sveltepress/pull/222) [`e1357e4`](https://github.com/SveltePress/sveltepress/commit/e1357e428212309efe1f24c181bb432b5780a022) Thanks [@renovate](https://github.com/apps/renovate)! - chore: update shiki to 1.0

## 1.22.3

### Patch Changes

- [`c64a842`](https://github.com/SveltePress/sveltepress/commit/c64a84202399f29cc85c3c910e922f6453ac23e8) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: vitePreprocess import position

## 1.22.2

### Patch Changes

- [`07cc659`](https://github.com/SveltePress/sveltepress/commit/07cc6590895e40ede2f9cc96f33127c3ff8ad8e6) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.22.1

### Patch Changes

- [`b33a409`](https://github.com/SveltePress/sveltepress/commit/b33a40940c9dd2a1ff20de877e9f1f2e22805cdc) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: vitePreprocess import

- [`c5b0c70`](https://github.com/SveltePress/sveltepress/commit/c5b0c709fc0c921d84032baa28603453bac7df77) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`bbc58e5`](https://github.com/SveltePress/sveltepress/commit/bbc58e5e18883a4ffa6b1b9fe59fd570550d7661) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: vitest snapshots

## 1.22.0

### Minor Changes

- [`5fe4feb`](https://github.com/SveltePress/sveltepress/commit/5fe4feb286decc62d243147eebbf863ef2665ca8) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

### Patch Changes

- [`d586a22`](https://github.com/SveltePress/sveltepress/commit/d586a2253e20b2ccad72737f2bda91a51f55ee74) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: ActionButton link should be with base

## 1.21.1

### Patch Changes

- [`086f070`](https://github.com/SveltePress/sveltepress/commit/086f07062928a8b14b866b61b64939dde0a241a0) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: page switcher should contain base path

## 1.21.0

### Minor Changes

- [`cf7f2f2`](https://github.com/SveltePress/sveltepress/commit/cf7f2f2fbdb639dc0e3ba45a5dc05aeb775f6b8b) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for nested sidebar

## 1.20.1

### Patch Changes

- [`edf9ac8`](https://github.com/SveltePress/sveltepress/commit/edf9ac8b55956d26e89c769d49aaf55acf6b81f8) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: remove display-xxx usage in new version of unocss

## 1.20.0

### Minor Changes

- [`0ed98f4`](https://github.com/SveltePress/sveltepress/commit/0ed98f4becf301da1ba9e9b8f348440b26543d9f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`23f59b3`](https://github.com/SveltePress/sveltepress/commit/23f59b30821bc0c8a97bd0a302c3536284d38827) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: ts not supported in +page.svelte

### Patch Changes

- [`fa9330d`](https://github.com/SveltePress/sveltepress/commit/fa9330de2a09da539e92371b7f9bf9677d43abd8) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.19.0

### Minor Changes

- [`385e76c`](https://github.com/SveltePress/sveltepress/commit/385e76c04d18fc0f7bbcab6cdfca6ddc24bfdf49) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

### Patch Changes

- [`40b6663`](https://github.com/SveltePress/sveltepress/commit/40b666395da977f2805057f614c6e3879cbb6cb1) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.18.1

### Patch Changes

- [`0c79689`](https://github.com/SveltePress/sveltepress/commit/0c79689ee7d4f29b57d60f39437ddf68760c67bc) Thanks [@Blackman99](https://github.com/Blackman99)! - chore(deps): update deps

## 1.18.0

### Minor Changes

- [`c5238d2`](https://github.com/SveltePress/sveltepress/commit/c5238d2abdcb4b08b3604840c1d8c9c1f10cd6df) Thanks [@Blackman99](https://github.com/Blackman99)! - docs: add markdown writing guide

- [`b4f7059`](https://github.com/SveltePress/sveltepress/commit/b4f70592fc79826ca8950af84672cebc8541ec68) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: make footnote label work in md live code

- [`36608c7`](https://github.com/SveltePress/sveltepress/commit/36608c77f45d283c0a90b2102f14d00b709bb204) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for footnote

- [`adcf360`](https://github.com/SveltePress/sveltepress/commit/adcf360e43a130df3d4e26c57506fa717824c030) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for emojis

## 1.17.2

### Patch Changes

- [`f162e91`](https://github.com/SveltePress/sveltepress/commit/f162e917f73232f7cab1bc573102cbe4be572c2c) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: make Link component support for withBase

- [`d3478f4`](https://github.com/SveltePress/sveltepress/commit/d3478f405b32b2a63cc20d733ab1c4a81866ccb1) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: links should combine with base path

## 1.17.1

### Patch Changes

- [`677c1f5`](https://github.com/SveltePress/sveltepress/commit/677c1f57756578f7d4a31e8225ce16c58bb5e7b7) Thanks [@Blackman99](https://github.com/Blackman99)! - perf: optimize navbar and sidebar load

## 1.17.0

### Minor Changes

- [`c0adb3b`](https://github.com/SveltePress/sveltepress/commit/c0adb3b0a8525bc2f167c1afd8f0e3ef80107268) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for special heading

- [`973dee2`](https://github.com/SveltePress/sveltepress/commit/973dee28e8698d6187ac59532b6306e5f052d8dd) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for complex heading content

- [`973dee2`](https://github.com/SveltePress/sveltepress/commit/973dee28e8698d6187ac59532b6306e5f052d8dd) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: disable leaf and text directives

### Patch Changes

- [`0c95b4e`](https://github.com/SveltePress/sveltepress/commit/0c95b4e98bc9c688afab280d1776a630e70674de) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.16.1

### Patch Changes

- [`2387d4e`](https://github.com/SveltePress/sveltepress/commit/2387d4eaf68aeaecb67158cfd33e87afbd4b49c7) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: narrow down prettier to version2

- [`2387d4e`](https://github.com/SveltePress/sveltepress/commit/2387d4eaf68aeaecb67158cfd33e87afbd4b49c7) Thanks [@Blackman99](https://github.com/Blackman99)! - test: update snapshots

- [`2b91144`](https://github.com/SveltePress/sveltepress/commit/2b911444904c817ea9910a655ffe96109fd7df08) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: disable a11y by new shiki

- [`2b91144`](https://github.com/SveltePress/sveltepress/commit/2b911444904c817ea9910a655ffe96109fd7df08) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.16.0

### Minor Changes

- [`3cfb7f5`](https://github.com/SveltePress/sveltepress/commit/3cfb7f509b6c3adf644e429c585c1aee84f772ea) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: improve heading anchors ally

- [`7d97dd0`](https://github.com/SveltePress/sveltepress/commit/7d97dd0411e756d4e0f2538280eb31bde13a1024) Thanks [@Blackman99](https://github.com/Blackman99)! - perf: accessbility

### Patch Changes

- [`f0234b5`](https://github.com/SveltePress/sveltepress/commit/f0234b5ad0d2f358cf7232399f5877960baabbe3) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: sidebar collapse control role

## 1.15.1

### Patch Changes

- [`dbc90dc`](https://github.com/SveltePress/sveltepress/commit/dbc90dc5fe72c6331af5ce386a97e1f69d0529ff) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add aria-label for nav items

- [`3c1035f`](https://github.com/SveltePress/sveltepress/commit/3c1035f7c314c5fa2d1e60afc4a321a605764472) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add role for nav items

- [`0f2addb`](https://github.com/SveltePress/sveltepress/commit/0f2addb1cea43e6db3b77af3c6f5c8ad7018ac16) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: use pwa js

## 1.15.0

### Minor Changes

- [`470316c`](https://github.com/SveltePress/sveltepress/commit/470316c2fc497f584e2e963fad9231a86b1c989a) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: core vite plugin should only handle +page/+layout files

## 1.14.2

### Patch Changes

- [`4909cfe`](https://github.com/SveltePress/sveltepress/commit/4909cfe17a30608053821d76012aa7c7d95a81e6) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: process not defined in sw

## 1.14.1

### Patch Changes

- [`4496cf7`](https://github.com/SveltePress/sveltepress/commit/4496cf745e55166a6521889cc4881b9c7cf6c014) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

- [`4496cf7`](https://github.com/SveltePress/sveltepress/commit/4496cf745e55166a6521889cc4881b9c7cf6c014) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update eslint

- [`4496cf7`](https://github.com/SveltePress/sveltepress/commit/4496cf745e55166a6521889cc4881b9c7cf6c014) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: vFile

- [`916bac5`](https://github.com/SveltePress/sveltepress/commit/916bac51eb2f55f37d0302b0684394ec1e3b8cc6) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: pwa

## 1.14.0

### Minor Changes

- [`afa6270`](https://github.com/SveltePress/sveltepress/commit/afa6270b0c01e39e588f0685bcd43ac814912b55) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: upgrade svelte to version 4

- [`afa6270`](https://github.com/SveltePress/sveltepress/commit/afa6270b0c01e39e588f0685bcd43ac814912b55) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: ally warning

- [`a6db351`](https://github.com/SveltePress/sveltepress/commit/a6db351cc59adbcbdf8730254034a79ecb4cbb14) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: use new eslint rules

### Patch Changes

- [`c77682f`](https://github.com/SveltePress/sveltepress/commit/c77682f9ed934b1b79230bf06d30b1e4ce2ef658) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update @casual-ui/eslint-config-svelte

- [`82a87df`](https://github.com/SveltePress/sveltepress/commit/82a87df17d302c904388101e6c1881698438a105) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: make note admonitions title more contrast to bg

## 1.13.2

### Patch Changes

- [`2a7ee41`](https://github.com/SveltePress/sveltepress/commit/2a7ee412a3e3b2eebfb9bb81b07909f9b0871833) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: main content padding-top in mobile view

## 1.13.1

### Patch Changes

- [`95f9689`](https://github.com/SveltePress/sveltepress/commit/95f96890c99da6236bf51b8dbddc025923f8936c) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize navbar in mobile view

## 1.13.0

### Minor Changes

- [`72a54fd`](https://github.com/SveltePress/sveltepress/commit/72a54fd296042898d26ca89220bfe4c77398f975) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize navbar with a sub nav on the bottom of navbar

- [`6cf0e98`](https://github.com/SveltePress/sveltepress/commit/6cf0e986db127e30be8e1a6a5e88960b52498cdc) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove floating actions

- [`cb17d5d`](https://github.com/SveltePress/sveltepress/commit/cb17d5d54cec7bf53972f9a3ef24c6aafb1cab66) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: navbar auto hide in mobile view

### Patch Changes

- [`630ccaf`](https://github.com/SveltePress/sveltepress/commit/630ccafc0391f51bb36b3e098e0ec87d08a72203) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add aria-label for nav

- [`25eaa61`](https://github.com/SveltePress/sveltepress/commit/25eaa61fa43adf9455f9b05c71215970188651ab) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: change the sidebar text color to have a better contrast

## 1.12.1

### Patch Changes

- [#138](https://github.com/SveltePress/sveltepress/pull/138) [`108995d`](https://github.com/SveltePress/sveltepress/commit/108995dc6a6e79a4c144e9e18813fd3f11c51211) Thanks [@Myrmod](https://github.com/Myrmod)! - fix: add tabIndex to pwa button to avoid build time warning

## 1.12.0

### Minor Changes

- [`8733c79`](https://github.com/SveltePress/sveltepress/commit/8733c79557dc4f4ad5c73e759c8732e3b0abd561) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: make feature card linkable

## 1.11.0

### Minor Changes

- [`6e31ff6`](https://github.com/SveltePress/sveltepress/commit/6e31ff64fbaab0546cda1334ea391f012a223620) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for async svelte live code block

- [`2e521a5`](https://github.com/SveltePress/sveltepress/commit/2e521a594a3f70aa565a9ade19dc4178fbc6d999) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for use custom pre-build iconify icons in admonitions

## 1.10.0

### Minor Changes

- [`7411de1`](https://github.com/SveltePress/sveltepress/commit/7411de1e7eaaec9a1c4b39906e52e520a55e51e1) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

## 1.9.1

### Patch Changes

- [`3453650`](https://github.com/SveltePress/sveltepress/commit/34536503e6e50369c5fb8a1fa6d3300b750f3468) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: prebbuild iconify icons inline css resolve error

## 1.9.0

### Minor Changes

- [`cdd687e`](https://github.com/SveltePress/sveltepress/commit/cdd687e3fc8d1bf0d489de26394ad494bf02c4e5) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for pwa prompt translation

- [`94f3426`](https://github.com/SveltePress/sveltepress/commit/94f3426815f491bdede39347e3af155e34539464) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove svelte-scoped in unocss

## 1.8.0

### Minor Changes

- [`20f2387`](https://github.com/SveltePress/sveltepress/commit/20f2387a4cb677bb72039467f3453a7667146955) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: missing support for svelte syntax

## 1.7.1

### Patch Changes

- [`c0ffe16`](https://github.com/SveltePress/sveltepress/commit/c0ffe16a42bfeb41d163f68766a9365faf9cb12c) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize link color in admonitions

## 1.7.0

### Minor Changes

- [`bb036b7`](https://github.com/SveltePress/sveltepress/commit/bb036b77e5c1138ccaf018ecaf7b647b1fbd90dd) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: iconfiy icons pre-build

### Patch Changes

- [`e416732`](https://github.com/SveltePress/sveltepress/commit/e416732fff073628a3ccd0c8911a7a4fa7a237f4) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: add max height for page toc

## 1.6.1

### Patch Changes

- [`8de716d`](https://github.com/SveltePress/sveltepress/commit/8de716da43de3000793ec5c532cad4511eed4b37) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for other options in docsearch

- [`3e80579`](https://github.com/SveltePress/sveltepress/commit/3e805797c910bf739f2fafe77b41451f67efefdb) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: should do regular dark mode toggle when clip-path animation not supported by some browsers like Safari and IE

## 1.6.0

### Minor Changes

- [`c635695`](https://github.com/SveltePress/sveltepress/commit/c63569593f28dce79f935294a7c957843f7866f2) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add i18n for fixed text contents

### Patch Changes

- [`b720d56`](https://github.com/SveltePress/sveltepress/commit/b720d5685eb80813547aa6083ccae403368650b3) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: pc nav dropdown icon should not show in mobile view

## 1.5.0

### Minor Changes

- [`a2a509d`](https://github.com/SveltePress/sveltepress/commit/a2a509db925dec15b28c4ab4a7bcf31974f09c44) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for removing default home page content

## 1.4.1

### Patch Changes

- [`cdd1031`](https://github.com/SveltePress/sveltepress/commit/cdd1031ea99dfc55a4af216c9457c53203b8a680) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: use different animation curve in dark mode toggle

- [`671c908`](https://github.com/SveltePress/sveltepress/commit/671c9085d2db0096ea850a2edf4a5f86e94eb249) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: builtin github and discord icon not shown in mobile

## 1.4.0

### Minor Changes

- [`f964b09`](https://github.com/SveltePress/sveltepress/commit/f964b09b48c1b3c5cad2047e1de0d1c9630ae9f7) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add transition animation for dark mode toggle

### Patch Changes

- [`545a84a`](https://github.com/SveltePress/sveltepress/commit/545a84a28ba845626546d40538abbc28e07757f2) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: icon nav item height on mobile

- [`5f55d6a`](https://github.com/SveltePress/sveltepress/commit/5f55d6aadd81496d76299f4e72652718de3cc6a4) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: auto add divider between icon nav items

## 1.3.0

### Minor Changes

- [`6a2def1`](https://github.com/SveltePress/sveltepress/commit/6a2def113a48a70a04aa509fcac6925c7660e370) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for customize icon nav item

- [`456f9fe`](https://github.com/SveltePress/sveltepress/commit/456f9fecffa325de6aafcca6e7f9a615e54e6102) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for customize highlighter langs and themes

## 1.2.0

### Minor Changes

- [`0442d54`](https://github.com/SveltePress/sveltepress/commit/0442d54800212f5440d9237fa3344267fd0b2811) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: update sveltekit and vite version to fix file not found in vite manifest bug

## 1.1.6

### Patch Changes

- [`3de34c5`](https://github.com/SveltePress/sveltepress/commit/3de34c56a9893778f4025f0fdd174e7564ff2b18) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: sidebar transform not working in new project

## 1.1.5

### Patch Changes

- [`3bacebe`](https://github.com/SveltePress/sveltepress/commit/3bacebeb1543c1e455b8c866e9ed2bd45323fb64) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update sveltekit version

- [`93d4694`](https://github.com/SveltePress/sveltepress/commit/93d4694e510eb4db98c40847d244dbf7c3ee0315) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: blur line end calc error

## 1.1.4

### Patch Changes

- [`d2e7599`](https://github.com/SveltePress/sveltepress/commit/d2e759921fdc4396e59b3e228d2dca6d84675f73) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: auto hide edit link when config not provided

## 1.1.3

### Patch Changes

- [`64de58b`](https://github.com/SveltePress/sveltepress/commit/64de58b8a45eafb6acd5d9b4941311cc48ba4787) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: use color scheme instead of customize scroll bar in dark mode

## 1.1.2

### Patch Changes

- [`e26c67c`](https://github.com/SveltePress/sveltepress/commit/e26c67c5b6f8335b055a76070456c2519b61470e) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: toggle dark read theme color

## 1.1.1

### Patch Changes

- [`42cd907`](https://github.com/SveltePress/sveltepress/commit/42cd9074654315aa8ad5c4804364dda805b099d0) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update sveltekit

- [`f65cca8`](https://github.com/SveltePress/sveltepress/commit/f65cca8446e31780b87e02e54c9a5ea92059b480) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: import docsearch css error

## 1.1.0

### Minor Changes

- [`93cd37b`](https://github.com/SveltePress/sveltepress/commit/93cd37b501d1e404266c27ca554c4b2fa479604e) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for mardown live code

- [`51f4f06`](https://github.com/SveltePress/sveltepress/commit/51f4f061a5db3af856653dec5b429357415e6fd3) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: upgrade svelte-package and reorganize theme default exports

### Patch Changes

- [`61f80b5`](https://github.com/SveltePress/sveltepress/commit/61f80b5c3fe4f83ec2c7fcf3f444426f23a8dc4d) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: tab header label should only have margin left when icon is present

- [`4de572f`](https://github.com/SveltePress/sveltepress/commit/4de572fae536f97dfa796a452981e7002228f580) Thanks [@Blackman99](https://github.com/Blackman99)! - refactor: rename CExpansion to Expansion

## 1.0.5

### Patch Changes

- [`311c9f3`](https://github.com/SveltePress/sveltepress/commit/311c9f30b24cef153db73d796f95bffaee4c3f5d) Thanks [@Blackman99](https://github.com/Blackman99)! - remove: @sveltepress/vite as peerDep

## 1.0.4

### Patch Changes

- Updated dependencies [[`7578aa5`](https://github.com/SveltePress/sveltepress/commit/7578aa543ef9789a33552c25fb5d0af464ae09c9), [`e9e3bc8`](https://github.com/SveltePress/sveltepress/commit/e9e3bc89080c21c3eeea52646dd072451b8ebb8f)]:
  - @sveltepress/vite@0.15.3

## 1.0.3

### Patch Changes

- [`d1b5627`](https://github.com/SveltePress/sveltepress/commit/d1b5627c0eb618669462a1d96fc64da7cbcfbaa8) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: use vFile.path instead of vFile.filename as live code block id prefix

## 1.0.2

### Patch Changes

- [`13fa0cc`](https://github.com/SveltePress/sveltepress/commit/13fa0cc1c078f575e961ab763e33edf833e1b315) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: replace mdsvex

- Updated dependencies [[`13fa0cc`](https://github.com/SveltePress/sveltepress/commit/13fa0cc1c078f575e961ab763e33edf833e1b315)]:
  - @sveltepress/vite@0.15.2

## 1.0.1

### Patch Changes

- [`7660569`](https://github.com/SveltePress/sveltepress/commit/766056985e3ba5d21e357989fc1b8ac681157cb0) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: use unbuild for bundle

- Updated dependencies [[`7660569`](https://github.com/SveltePress/sveltepress/commit/766056985e3ba5d21e357989fc1b8ac681157cb0)]:
  - @sveltepress/vite@0.15.1

## 1.0.0

### Minor Changes

- [`d64336a`](https://github.com/SveltePress/sveltepress/commit/d64336a4d154811881361e89b1c06b383839215f) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update deps

### Patch Changes

- Updated dependencies [[`c7653bb`](https://github.com/SveltePress/sveltepress/commit/c7653bb64ff1b29e75a1ec38818e009d91dbd30b), [`bf193f1`](https://github.com/SveltePress/sveltepress/commit/bf193f1af155aa640a2bd43a332e9dfd84fa8574), [`d64336a`](https://github.com/SveltePress/sveltepress/commit/d64336a4d154811881361e89b1c06b383839215f)]:
  - @sveltepress/vite@0.15.0

## 0.22.2

### Patch Changes

- [`bc81d15`](https://github.com/SveltePress/sveltepress/commit/bc81d15fa809d35db33ccae2b81045b5895969a9) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for empty pwa virtual module

## 0.22.1

### Patch Changes

- [`d0c06ee`](https://github.com/SveltePress/sveltepress/commit/d0c06eea1cf1a618b115322411a9ef487a36757f) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: live within tab should not have margin bottom

- [`a54d5c5`](https://github.com/SveltePress/sveltepress/commit/a54d5c5941c186e636faf2b37a2d81fe757cca69) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: nav dropdown use theme primary color

- [`0a43fbd`](https://github.com/SveltePress/sveltepress/commit/0a43fbd75576eed5e570135c72ba3f5fe6dd152d) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add tab header bottom border

- [`66c2ea8`](https://github.com/SveltePress/sveltepress/commit/66c2ea8a4110ac1aa5e151a30690c31121944de9) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for iconify

## 0.22.0

### Minor Changes

- [`d9156f9`](https://github.com/SveltePress/sveltepress/commit/d9156f9cac6d82a61841400ce9425cef4f67d810) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for customize theme color

## 0.21.2

### Patch Changes

- [`dac9bfc`](https://github.com/SveltePress/sveltepress/commit/dac9bfc5841baedfc19cda1f99daa7af5600b9d1) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: provide default themeColor config when user not provided

- [`d4d8221`](https://github.com/SveltePress/sveltepress/commit/d4d822116a37205b69fb4e0d78f2276f1664587f) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for customize gradient theme color

## 0.21.1

### Patch Changes

- [`f284ec2`](https://github.com/SveltePress/sveltepress/commit/f284ec23e08b27d47658fa7399e5c663df846c59) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update eslint config

- [`4c3dbb1`](https://github.com/SveltePress/sveltepress/commit/4c3dbb1f3142635803a09cb6c7abf6401873c9d0) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add point finger active icon in sidebar

- [`6ceddf5`](https://github.com/SveltePress/sveltepress/commit/6ceddf5e4b99928bd0bc0e5edb8e9c47425d0bf6) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove pass siteConfig as prop to pageLayout since can directly get from virtual module

- [`8b15eb5`](https://github.com/SveltePress/sveltepress/commit/8b15eb5f25781f574c898af4a48a5f1c3849300a) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for customize hero-image slot in home page

- [`c34c630`](https://github.com/SveltePress/sveltepress/commit/c34c63075ba2e3bc428345a1683f71b7348e1fb3) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update sveltekit and lru-cache dep

- [`33368cf`](https://github.com/SveltePress/sveltepress/commit/33368cf48dae92625df1c26b5fe3535beb200ee5) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: render all sidebar during first render

## 0.21.0

### Minor Changes

- [`557547a`](https://github.com/SveltePress/sveltepress/commit/557547aee8421b2ce0f24f1b9d2484306abd6a0a) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add Tabs and TabPanel component

- [`5bef5bb`](https://github.com/SveltePress/sveltepress/commit/5bef5bb8d5909be2b3b9a32d92d4b12494f62c0c) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for @install-pkg in md

- [`c5ae6b7`](https://github.com/SveltePress/sveltepress/commit/c5ae6b79b53f10d160547bc094ceafd4e228383c) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: use unocss svelte-scoped mode

### Patch Changes

- [`6caee93`](https://github.com/SveltePress/sveltepress/commit/6caee93659c9ae434cd2950941a6ec8d064ddb35) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: change dark code theme name to night-owl instead of Night Owl

- [`760ff2c`](https://github.com/SveltePress/sveltepress/commit/760ff2c1d8ac1a4f2399c09af396119ea8553934) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: tab active bar position recompute on window resize

- [`196416d`](https://github.com/SveltePress/sveltepress/commit/196416d287524548e1fff665a6421cd988ce93d5) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: improve smooth scroll

## 0.20.3

### Patch Changes

- [`01eb62a`](https://github.com/SveltePress/sveltepress/commit/01eb62a7137f12b43017f5944a20ba4584b883b7) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add default error page

- [`e88724c`](https://github.com/SveltePress/sveltepress/commit/e88724cf910de6163ee458182dd18ba1a1848223) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for param route markdown pages

- [`c84b564`](https://github.com/SveltePress/sveltepress/commit/c84b564129efcce48eafcd41a7ff80626e802eb1) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: theme color toggle

- [`b574183`](https://github.com/SveltePress/sveltepress/commit/b5741838ac6f80c5da4a6a852c730d423ab5dfe0) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize nav sidebar toc backdrop style in dark mode

## 0.20.2

### Patch Changes

- [`fd7bc52`](https://github.com/SveltePress/sveltepress/commit/fd7bc521166f602016e659d4186448eb740973eb) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for different theme color in light/dark mode

- [`c9fec13`](https://github.com/SveltePress/sveltepress/commit/c9fec136a18d3fae6b485485df8d1277e4ab70fd) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove eslitn from single package

## 0.20.1

### Patch Changes

- [`93f3ecb`](https://github.com/SveltePress/sveltepress/commit/93f3ecbdd3fee857d26fe43c19d8c982148bece7) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: page switcher should rerender during page change

- [`600e13c`](https://github.com/SveltePress/sveltepress/commit/600e13c6db6bd6916191a7eaf23e6ce4805677ed) Thanks [@Blackman99](https://github.com/Blackman99)! - chore: update dependencies

## 0.20.0

### Minor Changes

- [`d1262d7`](https://github.com/SveltePress/sveltepress/commit/d1262d719ec707a75a083b0c70f6b619656f2a32) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: improve mobile navbar sidebar toc

### Patch Changes

- [`d1cd2d2`](https://github.com/SveltePress/sveltepress/commit/d1cd2d2b1577f73efdc91c101cc07ef535700d04) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: back to top button show condition

## 0.19.1

### Patch Changes

- [`227eb1d`](https://github.com/SveltePress/sveltepress/commit/227eb1d617c90b9233937f4e44a7fee7ec2885e3) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: page switcher should add subscription on pages

- [`8e62382`](https://github.com/SveltePress/sveltepress/commit/8e62382244edd73d7361e3a2bdac61b606c558a9) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: code blocks hold full width in mobile view

- [`bd14d63`](https://github.com/SveltePress/sveltepress/commit/bd14d6330e8ce196a2ed53c33cebe7bdc7f844c9) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: collect navbar into sidebar on mobile view

- [`74ba005`](https://github.com/SveltePress/sveltepress/commit/74ba005be1ee95310b94fb7d625c538ee21b8aff) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize pwa prompt style

- [`555de71`](https://github.com/SveltePress/sveltepress/commit/555de713fdc2c11cb221b7a2b8037acd6c55d4c0) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add toc width in mobile view

- [`fb771da`](https://github.com/SveltePress/sveltepress/commit/fb771dacba2c2538b8bfa26f882d5873915a5de9) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: improve sidebar size

- [`5941bb2`](https://github.com/SveltePress/sveltepress/commit/5941bb24e02cd182f7ddefecf8159b9803abcbef) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: in mobile view pages should contain all sidebar pages

- [`ce695dc`](https://github.com/SveltePress/sveltepress/commit/ce695dc1b38fcbab7a49f9cb436a620857b6b2f5) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: sw url replace rule

## 0.19.0

### Minor Changes

- [`6af5256`](https://github.com/SveltePress/sveltepress/commit/6af52569107184d362784c8e6b36ca19e17268a2) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: upgrade packages

## 0.18.2

### Patch Changes

- [`520ac2d`](https://github.com/SveltePress/sveltepress/commit/520ac2df80976733943beee0d9bbc71bf810d7e3) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: pwa component should dynamic import

## 0.18.1

### Patch Changes

- [`b46b0d5`](https://github.com/SveltePress/sveltepress/commit/b46b0d5c1c06d76bdc43b6ca2d5860add5d22395) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize pwa prompt style

## 0.18.0

### Minor Changes

- [`4177a0e`](https://github.com/SveltePress/sveltepress/commit/4177a0e4cde0103f1a6834d351f205ddf0cea877) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add pwa support

- [`fd91e76`](https://github.com/SveltePress/sveltepress/commit/fd91e7694b8f333ce73085d784c7451592672ef1) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add PWA support

- [`e76caf5`](https://github.com/SveltePress/sveltepress/commit/e76caf513806bbe18add6c2694bba6fc39869239) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for theme customize plugins order

### Patch Changes

- [`730ca82`](https://github.com/SveltePress/sveltepress/commit/730ca82b3eb4447c807fca5616aae17f6153081a) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: ga tag

- [`11e96c6`](https://github.com/SveltePress/sveltepress/commit/11e96c6412a322e55b254580bfbb666c860e40c3) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: improve toc active bar initialize

- [`1b4bcef`](https://github.com/SveltePress/sveltepress/commit/1b4bcefaa1915d8bfa9e29e41105de4d81cf3356) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for remove extra import code blanks

- [`0a7839c`](https://github.com/SveltePress/sveltepress/commit/0a7839cc9fdbb4735d3a04887e069b168a21b911) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: add more unnormal anchor id replace

- [`a74809d`](https://github.com/SveltePress/sveltepress/commit/a74809d7b35a55ec982f677540eed3b306517c61) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize docsearch style

## 0.17.0

### Minor Changes

- [`6f89aa7`](https://github.com/SveltePress/sveltepress/commit/6f89aa7d25bb52ea9f0b9342cf1bad2aaccab599) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: minor version

## 0.16.2

### Patch Changes

- [`eecb945`](https://github.com/SveltePress/sveltepress/commit/eecb945d9fe0c43e2c02d8d39e960e3fed22dd5c) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: improve anchor jump

- [`b8b3f12`](https://github.com/SveltePress/sveltepress/commit/b8b3f12cb098fb4ea5fbfd3c529ed284ca3bec33) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: toc compute logic

- [`aa4e9a1`](https://github.com/SveltePress/sveltepress/commit/aa4e9a13b00de7307a3ce3fe886f73372f0d1e11) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: improve dark mode initialize

- [`20651c7`](https://github.com/SveltePress/sveltepress/commit/20651c7e024c6428caa54064fdffd83b3f7ea9ab) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: dark mode docsearch style

- [`386f6df`](https://github.com/SveltePress/sveltepress/commit/386f6df563477f6c6185a04f95bb2fad471f7624) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: navbar search and nav links both need flex grow

## 0.16.1

### Patch Changes

- [`4dc0236`](https://github.com/SveltePress/sveltepress/commit/4dc02361f2fd0a201c6d5a18e6737b0948ac89a0) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: slide action should set default max height

- [`909990c`](https://github.com/SveltePress/sveltepress/commit/909990c724d387f949d46f1f01aaed294cd74fa8) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: page switcher padding applied to wrong dom

- [`d003d02`](https://github.com/SveltePress/sveltepress/commit/d003d020a18c22c3b8437f78c3a4dc2c538159f0) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: move code command excutor to processCommand to save a extra loop

## 0.16.0

### Minor Changes

- [`2980f36`](https://github.com/SveltePress/sveltepress/commit/2980f36663d0e28f72f856b077d7c774fe7cec7d) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: write custom use action instead of svelte slide transition

- [`86a201c`](https://github.com/SveltePress/sveltepress/commit/86a201c19b1c7fb5ed7c382c6c08ba71b29247ca) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add backdrop to mobile view sidebar and toc

### Patch Changes

- [`aff22f9`](https://github.com/SveltePress/sveltepress/commit/aff22f9f07dcacd2562b1a8ff20d678cfa2b551a) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: Link component should use a tag

- [`3329171`](https://github.com/SveltePress/sveltepress/commit/33291715e73185f3b323cc3e64db1c28b398e3e7) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: page switcher get the wrong pages status

- [`a9562f7`](https://github.com/SveltePress/sveltepress/commit/a9562f7481e87db8cff682201006725e458f3609) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: sidebar collapse control dark mode color

## 0.15.0

### Minor Changes

- [`1f198c6`](https://github.com/SveltePress/sveltepress/commit/1f198c623c0b9ba92433a23cdd5067c8a8c9875c) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: use alia path $sveltepress to import live code for avoiding test snapshot mismatch

- [`adfb196`](https://github.com/SveltePress/sveltepress/commit/adfb1961783851bef3f626e3b629f39f0c0e50dd) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for multi command in one line

- [`c1c9101`](https://github.com/SveltePress/sveltepress/commit/c1c91012ae8bec01b6a5e1e9342f4be54002a1fb) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add google analytics support

### Patch Changes

- [`55c75cd`](https://github.com/SveltePress/sveltepress/commit/55c75cdd57f7e186ab3e16642c6674ae57aa3868) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: change ts,js filename convention to kebab-case

## 0.14.1

### Patch Changes

- [`4f53a49`](https://github.com/SveltePress/sveltepress/commit/4f53a49d80a997264d798ad73bec69a1dabeb94d) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: update admonitions icon

## 0.14.0

### Minor Changes

- [`008aa69`](https://github.com/SveltePress/sveltepress/commit/008aa698342db5382121365902a3085f54e333a3) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add code block title support

- [`85fad3c`](https://github.com/SveltePress/sveltepress/commit/85fad3c9b9ac28cafda745c41952d35becbb3609) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add doc title anchor link icon

- [`5946085`](https://github.com/SveltePress/sveltepress/commit/59460857fe7f3bcd5e5820569704f5603896930a) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: move to sveltepress npm scope

## 0.13.1

### Patch Changes

- [`c2d5ce5`](https://github.com/Blackman99/sveltepress/commit/c2d5ce58a1e061cf5c04ecf0b4a03616f0cced40) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: adjust edit page text content

- [`f8f538e`](https://github.com/Blackman99/sveltepress/commit/f8f538e7968401fd001b66161d940cbf7a70d4b0) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: code block style optimize

## 0.13.0

### Minor Changes

- [`fcdd161`](https://github.com/Blackman99/sveltepress/commit/fcdd161eda51fcb1d50335b224a0ca4c4f0dfbb3) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: sidebar collapsiable

- [`bbbcf63`](https://github.com/Blackman99/sveltepress/commit/bbbcf63464a7c67b6166da09bd0b30c4001e5cc1) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: only render sidebar in page layout

## 0.12.4

### Patch Changes

- [`e3da47c`](https://github.com/Blackman99/sveltepress/commit/e3da47c46362ee82974b92adcbc5f9bad18bf814) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: toc active bar color adjust

- [`7528830`](https://github.com/Blackman99/sveltepress/commit/75288307c0b43079d1c26ee8bca7d189d65d5cf6) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove SidebarItem use Link instead

- [`23cf52a`](https://github.com/Blackman99/sveltepress/commit/23cf52acae6e990033833b260062498162cdd864) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: sidebar hover color

- [`8fbcf84`](https://github.com/Blackman99/sveltepress/commit/8fbcf840723273933f1c7e541c5e7c17cfece88d) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add cache for code blocks for a better dev experience

## 0.12.3

### Patch Changes

- [`e6ad871`](https://github.com/Blackman99/sveltepress/commit/e6ad871be0060df9222562b41a93db55356e9126) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add line number features for code block

- [`f61e76d`](https://github.com/Blackman99/sveltepress/commit/f61e76db3bc9aaf0757ec9a0520586d3cf3f9f3f) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: layout optimize

- [`799997a`](https://github.com/Blackman99/sveltepress/commit/799997a715a6f8ceee06233fb32aa54924444939) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: change docsearch primary theme color

## 0.12.2

### Patch Changes

- [`d443bfa`](https://github.com/Blackman99/sveltepress/commit/d443bfa1540ae69bb64548002634301c23ee828b) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: action button style optimize

- [`6283d34`](https://github.com/Blackman99/sveltepress/commit/6283d34ff54ed4e2318fb1375d4a1703492b0b85) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove svelte-scoped usage

- [`5024afe`](https://github.com/Blackman99/sveltepress/commit/5024afe280207676fda1103b22026d1b9cfd1918) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: remove unnecessary style

- [`ff6efba`](https://github.com/Blackman99/sveltepress/commit/ff6efba4951245b93b4358b530babf4ae6e39b3d) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: customize icons for admonitions

- [`6eb70f8`](https://github.com/Blackman99/sveltepress/commit/6eb70f8a432b3069ee9e1d14714636c54612e60d) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: sidebar and toc can only show one in mobile view

- [`0cadc39`](https://github.com/Blackman99/sveltepress/commit/0cadc39223c262a67c6a8a04d977f82a33a8edc0) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: action button style

## 0.12.1

### Patch Changes

- [`70b345c`](https://github.com/Blackman99/sveltepress/commit/70b345ce10401c06bf7d06b5259b8572241586ae) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: docsearch modal should have a larger z-index than all other things

## 0.12.0

### Minor Changes

- [`437d2ce`](https://github.com/Blackman99/sveltepress/commit/437d2ce6e3bb14c0e6220e37ab1e2f7e95156a4e) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: layout

## 0.11.4

### Patch Changes

- [`e75e4c5`](https://github.com/Blackman99/sveltepress/commit/e75e4c50f10fb382c542a444355c05d30947d526) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: root layout regex

- [`3ead782`](https://github.com/Blackman99/sveltepress/commit/3ead78271e1af6e95bb287a56015b919d7690d0a) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove clientImports option. Since theme writer can directly import anthing in the GlobalLayout.svelte

## 0.11.3

### Patch Changes

- [`8e746c8`](https://github.com/Blackman99/sveltepress/commit/8e746c8b74e3755c6a711e72222e8723dc1d2bff) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: set img width or height for better lighthouse

- [`42577aa`](https://github.com/Blackman99/sveltepress/commit/42577aa54bbd475b7824b89e198bf1caf8298459) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: home page action button hover shadow style

- [`20414bd`](https://github.com/Blackman99/sveltepress/commit/20414bd3c1852d920117e1e7bf3930ac46f955fa) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: non-external link should not have target prop

## 0.11.2

### Patch Changes

- [`6ba79f6`](https://github.com/Blackman99/sveltepress/commit/6ba79f6c7a49ebc7bf6776267e2058f3d6775f0b) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: move navbar to page layout to have a beter SEO and first screen rendering

## 0.11.1

### Patch Changes

- [`074516f`](https://github.com/Blackman99/sveltepress/commit/074516f30816709d5ee0aff51effffc41931c2a7) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: mobile sidebar close icon sticky position

## 0.11.0

### Minor Changes

- [`63e35ef`](https://github.com/Blackman99/sveltepress/commit/63e35ef9b44559af7c0ad76dd86e243713d8c948) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove all atomic class. Use class with --at-apply instead

### Patch Changes

- [`3ea1e0e`](https://github.com/Blackman99/sveltepress/commit/3ea1e0e384365f92698c8737248b368bfe6b525f) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize ajax bar

- [`09fc6c4`](https://github.com/Blackman99/sveltepress/commit/09fc6c4f14ae7949c39dadf4c8a5bf05db795659) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove mobile sidebar navbar links

## 0.10.4

### Patch Changes

- [`5aabe2e`](https://github.com/Blackman99/sveltepress/commit/5aabe2e6b7e940cd4167a254e23caa83a535db98) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: remove svelte-scoped unstable

## 0.10.3

### Patch Changes

- [`c60e1b8`](https://github.com/Blackman99/sveltepress/commit/c60e1b8185274ef2880ecb6c591d1a96be965e49) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: code blur bug

## 0.10.2

### Patch Changes

- [`a09edbd`](https://github.com/Blackman99/sveltepress/commit/a09edbdc43dd6dd9c356fddf0d3e1cbe1f5205b0) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: adjust toc title color

## 0.10.1

### Patch Changes

- [`b599805`](https://github.com/Blackman99/sveltepress/commit/b599805124df96c278e4b802de1835082b19ac28) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: navbar dropdown style

- [`423246d`](https://github.com/Blackman99/sveltepress/commit/423246d50de44355e03dd31614ab21795e9991f4) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove unnecessary uno icon presets

## 0.10.0

### Minor Changes

- [`b26f784`](https://github.com/Blackman99/sveltepress/commit/b26f784a1de8131482ae42ec1ba2101a8e9c1191) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: remove unocss attributify preset to avoid FOUC

### Patch Changes

- [`e9f0ed5`](https://github.com/Blackman99/sveltepress/commit/e9f0ed539f30c827f0941f385435ec5d2840dcb4) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize mobile and pc style

- [`9c992e9`](https://github.com/Blackman99/sveltepress/commit/9c992e9739ca5725723fd2d46becf8b3e6b3577a) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: extract gradient text to a shortcut

## 0.9.2

### Patch Changes

- [`3b7008b`](https://github.com/Blackman99/sveltepress/commit/3b7008b2080aa6afb4b909a758d801ffe0c4eea7) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add home page address to every package

## 0.9.1

### Patch Changes

- [`ec313ab`](https://github.com/Blackman99/sveltepress/commit/ec313ab95b90ee6bf434b461902262e4a93f3c29) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: publish should container dts

- [`7248011`](https://github.com/Blackman99/sveltepress/commit/7248011df9fdf3e3bc3d3b421e2aa8eceb69841f) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: sidebar default value

- [`f4c8bd5`](https://github.com/Blackman99/sveltepress/commit/f4c8bd50bb1e08346b681131de4aa41c2e2e7863) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize style

- [`01b5d23`](https://github.com/Blackman99/sveltepress/commit/01b5d23db46dc3f367d7687ba2101d6a045557e3) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: better types support

## 0.9.0

### Minor Changes

- [`13b4dd3`](https://github.com/Blackman99/sveltepress/commit/13b4dd3a6e26ea6830bc3c3c765c1498fa724d5c) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add discord link support for default theme

- [`d956836`](https://github.com/Blackman99/sveltepress/commit/d9568365fc6b7fb8f3ed06617ee0f8e51d1e844c) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for specify import range in code import

### Patch Changes

- [`3783e0c`](https://github.com/Blackman99/sveltepress/commit/3783e0ce544b201b92b54ca6e49ae70c73078048) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize breakpoints

## 0.8.0

### Minor Changes

- [`1354aa5`](https://github.com/Blackman99/sveltepress/commit/1354aa518dcc658b58aa81dd507dc344e22608cc) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: support for depth anchors

### Patch Changes

- [`b9f33db`](https://github.com/Blackman99/sveltepress/commit/b9f33db6cea76bb6c19c0ec03cd09761952527e9) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: navbar should have a larger z index than code block lang marker

- [`78c9219`](https://github.com/Blackman99/sveltepress/commit/78c9219df34bba5f9545494dda34fc3f39220ff1) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: toc z index

- [`93c17d2`](https://github.com/Blackman99/sveltepress/commit/93c17d2b948725977851fd64b873941feb599a40) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: copy code should have a larger z index than lang marker

- [`441921d`](https://github.com/Blackman99/sveltepress/commit/441921d3293e72ae6b7cd5e2c998605914cb1a65) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: sidebar z index

## 0.7.2

### Patch Changes

- [`580a5d5`](https://github.com/Blackman99/sveltepress/commit/580a5d55c09502b9dd3f23b5e78a6de862c402ce) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize toc trigger button in mobile view

- [`e966e53`](https://github.com/Blackman99/sveltepress/commit/e966e5353e2fa133769802e2641f2382dce9962f) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: page toggle view residual

## 0.7.1

### Patch Changes

- [`3013a8a`](https://github.com/Blackman99/sveltepress/commit/3013a8a209c0f28cf89b4486e9f21cb4063aeafa) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: page layout wrapper should hoist all script tag to top

- [`7d97374`](https://github.com/Blackman99/sveltepress/commit/7d973748c8da64c21ae2d07c49a719f88451e121) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add copy code block button

- [`58857f8`](https://github.com/Blackman99/sveltepress/commit/58857f8883900a08c55fe192c1c27bcaa0dcb703) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: customize sm breakpoint to improve user experience

- [`eee6002`](https://github.com/Blackman99/sveltepress/commit/eee6002a783c3b67a89e7f8c788c6b1105b7acbe) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: home page multi screen style adjust

- [`91464f7`](https://github.com/Blackman99/sveltepress/commit/91464f76c1a17f4f8f97a679e3e7a56dddf25124) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize mobile sidebar groups

## 0.7.0

### Minor Changes

- [`2f90aa6`](https://github.com/Blackman99/sveltepress/commit/2f90aa6c039a03416502bef3209eac22704206d7) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add code import

### Patch Changes

- [`7258e12`](https://github.com/Blackman99/sveltepress/commit/7258e12d3907af176bbe3739b2787f87f828ee92) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: diff marker style

- [`dfcabae`](https://github.com/Blackman99/sveltepress/commit/dfcabae14b2800234b00c2e85bc0818d49bdbee7) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: remove temp \_page.svelte for better HMR and better asset handle

## 0.6.2

### Patch Changes

- [`526d7de`](https://github.com/Blackman99/sveltepress/commit/526d7de7bbf8339f628bb79f9e54dc2f22a3b914) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: navbar and sidebar mobile style

- [`036dddf`](https://github.com/Blackman99/sveltepress/commit/036dddfc24b50f54e71a3662fc50203d1ba8d89f) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: navbar divider mobile style

- [`0f9b4c8`](https://github.com/Blackman99/sveltepress/commit/0f9b4c8b772447ce48596cc3200b0a1ac89730b7) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: home page mobile style adjust

- [`c94994a`](https://github.com/Blackman99/sveltepress/commit/c94994a4b6e0415eacb67de4ed3404488427233e) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: $page reference error

## 0.6.1

### Patch Changes

- [`a82bdc2`](https://github.com/Blackman99/sveltepress/commit/a82bdc2f55501fce7d130fdc6b4718119e0b569d) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: sidebar close event

- [`d8bdcf9`](https://github.com/Blackman99/sveltepress/commit/d8bdcf9297741f662ed2cebf6381ccb29e01a5a3) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: mobile style adjust

## 0.6.0

### Minor Changes

- [`d1c6afa`](https://github.com/Blackman99/sveltepress/commit/d1c6afa170673e3c3e74ff90923f8b4b68e0144c) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: sidebar mobile view

- [`1c8bf46`](https://github.com/Blackman99/sveltepress/commit/1c8bf46989a9af9f92520b7de2b1905a34276b88) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add support for mobile view

- [`7915e6e`](https://github.com/Blackman99/sveltepress/commit/7915e6e299e57e13ee3bb1ed4866b5e998c9607e) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: toc mobile view

- [`7915e6e`](https://github.com/Blackman99/sveltepress/commit/7915e6e299e57e13ee3bb1ed4866b5e998c9607e) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: style capatible with pc and mobile

## 0.5.2

### Patch Changes

- [`7c4d5a2`](https://github.com/Blackman99/sveltepress/commit/7c4d5a27b7a07b73a1673ab1b8553b99bf7f7642) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add docsearch

- [`a034ef4`](https://github.com/Blackman99/sveltepress/commit/a034ef44c8ef172c1ce1eed04d1b09f6619ec05e) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: blockquote dark mode style

- [`a854fc7`](https://github.com/Blackman99/sveltepress/commit/a854fc7848ec2a233a0836dc55ca923514529b3d) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: script in md regex error

- [`3bd7684`](https://github.com/Blackman99/sveltepress/commit/3bd7684cc0e4f52de7d302fed36c9f261f0fecb3) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: toc need no padding

## 0.5.1

### Patch Changes

- [`2482f88`](https://github.com/Blackman99/sveltepress/commit/2482f889bf64d12d58c655e344edaeb92a8b0524) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: expansion header should have a larger z-index than clode block inside

- [`7da9c0c`](https://github.com/Blackman99/sveltepress/commit/7da9c0c6899c9da76b55ea356ef40d0be6f90cbb) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: optimize default theme styles

- [`256c1ab`](https://github.com/Blackman99/sveltepress/commit/256c1abe6be51d37fa1ff5f9148368207c47a7ae) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add sidebar group support

- [`1311972`](https://github.com/Blackman99/sveltepress/commit/131197221c6cbf237b4b38205c5473a122d93bb5) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: lint files

## 0.5.1

### Patch Changes

- [`2482f88`](https://github.com/Blackman99/sveltepress/commit/2482f889bf64d12d58c655e344edaeb92a8b0524) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: expansion header should have a larger z-index than clode block inside

## 0.5.0

### Minor Changes

- [`f7c1635`](https://github.com/Blackman99/sveltepress/commit/f7c163579c20622e459ef5aeac66e9d95d96c617) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: toc should not show when there's no anchors

- [`00a0547`](https://github.com/Blackman99/sveltepress/commit/00a0547ac0385ca650db545358a57e7d7851a71e) Thanks [@Blackman99](https://github.com/Blackman99)! - fix: anchors remark plugin should go after links plugin

- [`12255d7`](https://github.com/Blackman99/sveltepress/commit/12255d752d417757d1a94a37f1534e4412857a58) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add page toc

- [`f7c1635`](https://github.com/Blackman99/sveltepress/commit/f7c163579c20622e459ef5aeac66e9d95d96c617) Thanks [@Blackman99](https://github.com/Blackman99)! - feat: add theme link component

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

## 0.0.10

### Patch Changes

- cbc1140: release

## 0.0.9

### Patch Changes

- 803f0a0: fix md hmr error

## 0.0.8

### Patch Changes

- 7ba93a6: read the latest version of vite and default theme for create package

## 0.0.7

### Patch Changes

- b3f656d: fix publish

## 0.0.6

### Patch Changes

- 8cd6a64: bump things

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
