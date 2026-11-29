import type { Plugin } from 'vite'
import { resolve } from 'node:path'
import { normalizePath } from 'vite'
import { describe, expect, it, vi } from 'vitest'

// On Windows `fileURLToPath` gives backslashes, which Vite's own resolver never
// returns. Any path that is valid but not in normalized form shows the same
// mismatch, so an extra `./` segment lets this run on every OS (#485).
vi.mock('node:url', async (importOriginal) => {
  const actual = await importOriginal<typeof import('node:url')>()
  return {
    ...actual,
    fileURLToPath: (url: string | URL) =>
      actual.fileURLToPath(url).replace('/components/', '/components/./'),
  }
})

vi.mock('../src/markdown/highlighter.js', () => ({
  initHighlighter: vi.fn(),
}))

function componentPath(file: string) {
  return normalizePath(resolve(import.meta.dirname, '../src/components', file))
}

async function resolveThemeId(id: string, versionManifest: unknown) {
  const { default: createPreCorePlugins } = await import('../src/vite-plugins/create-pre-core-plugins.js')
  const plugins = await createPreCorePlugins(undefined, versionManifest as any) as Plugin[]
  const themePlugin = plugins.find(plugin => plugin?.name === '@sveltepress/default-theme')
  return (themePlugin!.resolveId as (id: string) => string | undefined)(id)
}

describe('virtual theme component ids', () => {
  it.each([
    ['virtual:sveltepress/theme-default/LocaleSelector.svelte', 'LocaleSelector.svelte'],
    ['virtual:sveltepress/theme-default/LocaleFallbackNotice.svelte', 'LocaleFallbackNotice.svelte'],
    ['virtual:sveltepress/theme-default/VersionSelector.svelte', 'VersioningDisabled.svelte'],
    ['virtual:sveltepress/theme-default/versioning', 'versioning-disabled.js'],
  ])('resolves %s to a normalized path without a version manifest', async (id, file) => {
    expect(await resolveThemeId(id, null)).toBe(componentPath(file))
  })

  it.each([
    ['virtual:sveltepress/theme-default/VersionSelector.svelte', 'VersionSelector.svelte'],
    ['virtual:sveltepress/theme-default/VersionFallbackNotice.svelte', 'VersionFallbackNotice.svelte'],
    ['virtual:sveltepress/theme-default/VersionLifecycleBanner.svelte', 'VersionLifecycleBanner.svelte'],
    ['virtual:sveltepress/theme-default/versioning', 'versioning.js'],
  ])('resolves %s to a normalized path with a version manifest', async (id, file) => {
    expect(await resolveThemeId(id, {})).toBe(componentPath(file))
  })
})
