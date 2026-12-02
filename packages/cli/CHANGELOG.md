# @sveltepress/cli

## 0.5.3

### Patch Changes

- Updated dependencies [[`13d1df6`](https://github.com/SveltePress/sveltepress/commit/13d1df66b8ef3bce804e650721e117c7f8dcd928)]:
  - @sveltepress/vite@1.10.1

## 0.5.2

### Patch Changes

- [`1e7279b`](https://github.com/SveltePress/sveltepress/commit/1e7279b244296fd0e18056219a7c765178f512fd) Thanks [@Blackman99](https://github.com/Blackman99)! - The versions manifest schema now accepts a `basePath` with more than one segment, such as `/zh/v`. That is the base path `versions init --locale` writes and the build accepts, but the schema rejected it, so editors reported an error in every per-locale manifest.

- Updated dependencies []:
  - @sveltepress/vite@1.10.0

## 0.5.1

### Patch Changes

- [`e937932`](https://github.com/Blackman99/sveltepress/commit/e9379323177c53ddda259bab168df630ea635db9) Thanks [@Blackman99](https://github.com/Blackman99)! - Support SvelteKit 3 alongside SvelteKit 2 (`2.65.1`+).
  - On SvelteKit 3, which no longer reads `svelte.config.js`, `sveltepress()` always forwards `svelteKitOptions` with the `.md` extension, and explains how to move a leftover `svelte.config.js` into `svelteKitOptions`.
  - The themes no longer use `base` from `$app/paths` (removed in SvelteKit 3) or `$app/environment` (deprecated).
  - Pagefind indexing runs after the SvelteKit 3 adapter has written the site.
  - SvelteKit 3 builds no longer warn `SOURCEMAP_BROKEN` for every page or `transform_index_html_unsupported` for UnoCSS.
  - Version management tracks `#lib/` imports like `$lib/` ones.
  - The blog theme replaces an unmodified tags index scaffolded by an earlier version, which imported `base` from `$app/paths`.
  - New projects created with `@sveltepress/create` use SvelteKit 3, with the SvelteKit config in `svelteKitOptions`.
  - The Default Theme `pwa` option warns on SvelteKit 3, because `@vite-pwa/sveltekit` does not support it yet.

- Updated dependencies [[`e937932`](https://github.com/Blackman99/sveltepress/commit/e9379323177c53ddda259bab168df630ea635db9)]:
  - @sveltepress/vite@1.10.0

## 0.5.0

### Minor Changes

- [`5a0e4c6`](https://github.com/Blackman99/sveltepress/commit/5a0e4c65085c682f53bf69f6b9b696020f582495) Thanks [@Blackman99](https://github.com/Blackman99)! - Run Vite on current locale trees only during `versions build`, then overlay frozen `/v/` HTML that shares the current `_app` assets. Current-site Pagefind skips historical version prefixes.

### Patch Changes

- Updated dependencies [[`f2bbe76`](https://github.com/Blackman99/sveltepress/commit/f2bbe76734b57aea6c7be6fa0e412c4534e0c81a), [`68d4fbd`](https://github.com/Blackman99/sveltepress/commit/68d4fbd2768d9a7e99f4cb99eb973d558c3d50b9), [`9bbd531`](https://github.com/Blackman99/sveltepress/commit/9bbd5314b8b424caaf1435428f0adf73aaf23fc2), [`efc1f15`](https://github.com/Blackman99/sveltepress/commit/efc1f15222d84a7f49a193a6255067d8cc879472), [`d30c548`](https://github.com/Blackman99/sveltepress/commit/d30c548e152739587941667204f1712ea6868504), [`f687400`](https://github.com/Blackman99/sveltepress/commit/f687400a5deba988b90665944b1be3457853f787), [`cb37ec3`](https://github.com/Blackman99/sveltepress/commit/cb37ec3853f6a6ac4b7ed2ce0fd9644a010902ae), [`80d1da0`](https://github.com/Blackman99/sveltepress/commit/80d1da0ca9b2985421d7f8ee5febef872b2b2b5b), [`a80c8d5`](https://github.com/Blackman99/sveltepress/commit/a80c8d599131987db30d06de9f98518d4d7fe529), [`dce6419`](https://github.com/Blackman99/sveltepress/commit/dce64192054ea9f272ec2fa969032aa0dc0bb4d3), [`6bf55ce`](https://github.com/Blackman99/sveltepress/commit/6bf55ce04e2db8d50f3c004379faa8afeaa1414e), [`f3ab25b`](https://github.com/Blackman99/sveltepress/commit/f3ab25be2d823463335d698a7f14136ea4c97089), [`d4cbdce`](https://github.com/Blackman99/sveltepress/commit/d4cbdceaf6ebab2611c825a6f90cc134e3b3a6ef), [`b476038`](https://github.com/Blackman99/sveltepress/commit/b47603843e2f28e3b5d8ec764658e12e4a863d04), [`284bea5`](https://github.com/Blackman99/sveltepress/commit/284bea5c47fb3e839be16c302536d6c0a0542ef2), [`e4c9baf`](https://github.com/Blackman99/sveltepress/commit/e4c9baf04729d602e4614eff65cfc25c4519883d), [`289f276`](https://github.com/Blackman99/sveltepress/commit/289f276e7601f9602db9b418a342fcf1a2967eb7), [`ed03181`](https://github.com/Blackman99/sveltepress/commit/ed031811cccfee97ab2d18f82a9b092b5d6531c1), [`5a0e4c6`](https://github.com/Blackman99/sveltepress/commit/5a0e4c65085c682f53bf69f6b9b696020f582495), [`117d1be`](https://github.com/Blackman99/sveltepress/commit/117d1bed41c6478fb754e3c9724a9932607610e3)]:
  - @sveltepress/vite@1.9.0

## 0.4.3

### Patch Changes

- Updated dependencies [[`7730870`](https://github.com/Blackman99/sveltepress/commit/773087085b90d48f8bf539267878dd30658912f7), [`91980ad`](https://github.com/Blackman99/sveltepress/commit/91980ad819e874bb8fad47aedb0957febd491528)]:
  - @sveltepress/vite@1.8.3

## 0.4.2

### Patch Changes

- Updated dependencies [[`ca478f5`](https://github.com/Blackman99/sveltepress/commit/ca478f59d766d887df4cd706bd53631f2f114a4c)]:
  - @sveltepress/vite@1.8.2

## 0.4.1

### Patch Changes

- [`8aa6cea`](https://github.com/Blackman99/sveltepress/commit/8aa6cead36697d120fe6d9f2034a00bf296a866f) Thanks [@Blackman99](https://github.com/Blackman99)! - Keep the documentation version and heading when switching languages, and include every locale's version history in a default `versions build`

- [`12d546f`](https://github.com/Blackman99/sveltepress/commit/12d546feb8ffd922d524fd3ce591d6b765baa77d) Thanks [@Blackman99](https://github.com/Blackman99)! - Keep CLI git checks and tests from writing into a parent commit's index

- Updated dependencies [[`da3899c`](https://github.com/Blackman99/sveltepress/commit/da3899cad7ac3962ee7a6b2f80661e901ae462cf), [`8aa6cea`](https://github.com/Blackman99/sveltepress/commit/8aa6cead36697d120fe6d9f2034a00bf296a866f), [`fa66877`](https://github.com/Blackman99/sveltepress/commit/fa668777de53e9812370cac9f24103d6feeafef3), [`f47493a`](https://github.com/Blackman99/sveltepress/commit/f47493aaea7f17cafb9b2a654a9817052ae39933), [`e4425ca`](https://github.com/Blackman99/sveltepress/commit/e4425cad5176b8e07dcfce7faed9716ddf9b3a8e)]:
  - @sveltepress/vite@1.8.1

## 0.4.0

### Minor Changes

- [#434](https://github.com/SveltePress/sveltepress/pull/434) [`571299b`](https://github.com/Blackman99/sveltepress/commit/571299b408b932be6232fbd70d33089cd9c43cfc) Thanks [@Blackman99](https://github.com/Blackman99)! - Add opt-in framework-level multi-locale support. `sveltepress({ locales })` declares locales with per-locale theme options and URL prefixes; the core plugin resolves the active locale per route, exposes it through the `virtual:sveltepress/locale` module, provides `createLocaleHandle` in `@sveltepress/vite/hooks` for server-side `<html lang>` SSR injection, generates per-locale `llms.txt`, and emits a combined hreflang sitemap that also lists every eligible historical version route per locale. Version management becomes locale-aware: each locale owns its manifest, version routes compose with the locale prefix, and the CLI's `versions` commands accept a `--locale` selector. The Default Theme renders a language switcher that preserves the current page when a translation exists with tiered fallback for versioned pages, supports subpath deployments (`paths.base`), resolves navigation and edit links within the active locale, keeps the document language in sync, and localizes its i18n strings per locale. Sites without a `locales` option keep today's exact behavior.

### Patch Changes

- Updated dependencies [[`66d594c`](https://github.com/Blackman99/sveltepress/commit/66d594c2bb7a12a2b2f6bdb8f1477b5b8e142cca), [`b4b63fa`](https://github.com/Blackman99/sveltepress/commit/b4b63fa6838438d97ef3192d5c6756bfe35c8124), [`cd7ead9`](https://github.com/Blackman99/sveltepress/commit/cd7ead946398aa4731a910c195ecd48819c97754), [`72e1b1c`](https://github.com/Blackman99/sveltepress/commit/72e1b1c582b76fe50bc4aa1def8b131128a4666b), [`571299b`](https://github.com/Blackman99/sveltepress/commit/571299b408b932be6232fbd70d33089cd9c43cfc), [`abcaec3`](https://github.com/Blackman99/sveltepress/commit/abcaec37b2f748489e19b554e0a46bba8ed4777e), [`f12fe5d`](https://github.com/Blackman99/sveltepress/commit/f12fe5db9ee104bafb5c6af83d6560da27b86c22)]:
  - @sveltepress/vite@1.8.0

## 0.3.0

### Minor Changes

- [`38c2225`](https://github.com/Blackman99/sveltepress/commit/38c2225ddc00882146324d3eba5d0c1e298e85b8) Thanks [@Blackman99](https://github.com/Blackman99)! - Add content-addressed incremental document version builds. Historical releases are stored as immutable source deltas and reusable page artifacts, while the stable SveltePress shell composes current and historical routes without recompiling unchanged pages.

### Patch Changes

- [`77f2d01`](https://github.com/Blackman99/sveltepress/commit/77f2d01b3492bfc334a6b117dcb79dc87e420813) Thanks [@Blackman99](https://github.com/Blackman99)! - Embed generated LiveCode modules in reusable page artifacts so incremental version builds can restore pages without a separate live-code cache.

- Updated dependencies [[`098f952`](https://github.com/Blackman99/sveltepress/commit/098f9527d0dd1af101be8030be684df16765b387), [`b103daa`](https://github.com/Blackman99/sveltepress/commit/b103daa1b560eb9a8a731bd3b47b404bbece4bee), [`37c4784`](https://github.com/Blackman99/sveltepress/commit/37c4784116cbac743a304296947ac0bdc561be4b), [`77f2d01`](https://github.com/Blackman99/sveltepress/commit/77f2d01b3492bfc334a6b117dcb79dc87e420813), [`38c2225`](https://github.com/Blackman99/sveltepress/commit/38c2225ddc00882146324d3eba5d0c1e298e85b8), [`89eb53b`](https://github.com/Blackman99/sveltepress/commit/89eb53ba387ac2907df7ee08871ae06e5cfdb798), [`54c9a77`](https://github.com/Blackman99/sveltepress/commit/54c9a77afe645a06ce65170c7aade3d53094b8a7)]:
  - @sveltepress/vite@1.7.0

## 0.2.2

### Patch Changes

- Updated dependencies [[`90c8178`](https://github.com/Blackman99/sveltepress/commit/90c8178a3c2bc56abd5ca0cf707f343717290cbf)]:
  - @sveltepress/vite@1.6.2

## 0.2.1

### Patch Changes

- Updated dependencies [[`4136508`](https://github.com/Blackman99/sveltepress/commit/413650848152edacb3b8192422c8ec46c36d167e)]:
  - @sveltepress/vite@1.6.1

## 0.2.0

### Minor Changes

- [`134f459`](https://github.com/Blackman99/sveltepress/commit/134f459af671a3d442eea498309b040843ca8f01) Thanks [@Blackman99](https://github.com/Blackman99)! - Add build-time documentation change catalogs, frozen historical change metadata, strict `:::since` markers, current-version badges, and the `VersionChanges` overview component.

### Patch Changes

- Updated dependencies [[`134f459`](https://github.com/Blackman99/sveltepress/commit/134f459af671a3d442eea498309b040843ca8f01)]:
  - @sveltepress/vite@1.6.0

## 0.1.0

### Minor Changes

- [`40901e2`](https://github.com/Blackman99/sveltepress/commit/40901e2be134ff2177de19f2ee86286ea8f41b02) Thanks [@Blackman99](https://github.com/Blackman99)! - Add framework-level document version management with atomic CLI snapshots, manifest validation, version-aware routes and outputs, frozen historical navigation, lifecycle UI, isolated search, canonical metadata, and PWA caching boundaries.

### Patch Changes

- Updated dependencies [[`df237f9`](https://github.com/Blackman99/sveltepress/commit/df237f9a2e14d93e86d161da7b9889260da7a2fa), [`ff0f7b0`](https://github.com/Blackman99/sveltepress/commit/ff0f7b0ba842011b61ecdb557e440430faffa6e8), [`aeff447`](https://github.com/Blackman99/sveltepress/commit/aeff447e94204e29ad41c43bf06bcbcd69634008), [`75a3083`](https://github.com/Blackman99/sveltepress/commit/75a3083a36724eccc5e69649299d9fb3d66bd124), [`a628b2b`](https://github.com/Blackman99/sveltepress/commit/a628b2b133ab23642b30b49c7f60e725ff5eda58), [`c0f6f68`](https://github.com/Blackman99/sveltepress/commit/c0f6f68300114b2fe76d979db59dd103e04b388e), [`056c49e`](https://github.com/Blackman99/sveltepress/commit/056c49eb3b7a56d323e281222062e8c58d72e7f5), [`fd99609`](https://github.com/Blackman99/sveltepress/commit/fd99609a500503590f440060e06705cc088e914e), [`09f2b11`](https://github.com/Blackman99/sveltepress/commit/09f2b11aa8aecfab4ef5d374836f07d9d19b2cc7), [`40901e2`](https://github.com/Blackman99/sveltepress/commit/40901e2be134ff2177de19f2ee86286ea8f41b02)]:
  - @sveltepress/vite@1.5.0
