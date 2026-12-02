import { mdToSvelte } from '@sveltepress/vite'
import { compile } from 'svelte/compiler'
import { describe, expect, it } from 'vitest'
import tableScroll, { TABLE_SCROLL_CLASS } from '../src/markdown/table-scroll'

describe('table scroll rehype plugin', () => {
  it('wraps GFM tables in a focusable scroll container and preserves column alignment', async () => {
    const md = [
      '| Name | Count | Notes |',
      '| :--- | ---: | :---: |',
      '| Apple | 1 | `foo_bar` |',
    ].join('\n')

    const { code } = await mdToSvelte({
      filename: 'table.md',
      mdContent: md,
      rehypePlugins: [tableScroll],
    })

    expect(code).toContain(`<!-- svelte-ignore a11y_no_noninteractive_tabindex --><div class="${TABLE_SCROLL_CLASS}" tabindex="0"><table>`)
    expect(code).toContain('</table></div>')
    expect(code).toContain('<th align="left">Name</th>')
    expect(code).toContain('<th align="right">Count</th>')
    expect(code).toContain('<th align="center">Notes</th>')
  })

  it('does not wrap raw HTML tables', async () => {
    const md = '<table><thead><tr><th>Raw</th></tr></thead><tbody><tr><td>Cell</td></tr></tbody></table>'

    const { code } = await mdToSvelte({
      filename: 'raw-table.md',
      mdContent: md,
      rehypePlugins: [tableScroll],
    })

    expect(code).not.toContain(TABLE_SCROLL_CLASS)
    expect(code).toContain('<table><thead><tr><th>Raw</th></tr></thead>')
  })

  it('wraps GFM tables nested inside list items', async () => {
    const md = [
      '- Item with table:',
      '',
      '  | Key | Value |',
      '  | --- | --- |',
      '  | a | b |',
    ].join('\n')

    const { code } = await mdToSvelte({
      filename: 'nested-table.md',
      mdContent: md,
      rehypePlugins: [tableScroll],
    })

    expect(code).toContain(`<div class="${TABLE_SCROLL_CLASS}" tabindex="0"><table>`)
    expect(code).toContain('</table></div>')
  })

  it('does not double-wrap when run twice', async () => {
    const md = [
      '| A | B |',
      '| --- | --- |',
      '| 1 | 2 |',
    ].join('\n')

    const { code } = await mdToSvelte({
      filename: 'double-table.md',
      mdContent: md,
      rehypePlugins: [tableScroll, tableScroll],
    })

    const matches = code.match(/svp-table-scroll/g) ?? []
    expect(matches).toHaveLength(1)
  })

  it('compiles wrapped tables without Svelte a11y_no_noninteractive_tabindex warnings', async () => {
    const md = [
      '| Name | Color |',
      '| --- | --- |',
      '| Apple | Red |',
      '',
      '- Nested:',
      '',
      '  | Key | Value |',
      '  | --- | --- |',
      '  | k | v |',
    ].join('\n')

    const { code } = await mdToSvelte({
      filename: 'compile-table.md',
      mdContent: md,
      rehypePlugins: [tableScroll],
    })

    const compiled = compile(code, {
      filename: 'compile-table.svelte',
      generate: 'client',
    })
    const tabindexWarnings = compiled.warnings.filter(w => w.code === 'a11y_no_noninteractive_tabindex')
    expect(tabindexWarnings).toEqual([])

    // Negative control: removing the svelte-ignore comment must trigger the warning
    const withoutIgnore = code.replaceAll('<!-- svelte-ignore a11y_no_noninteractive_tabindex -->', '')
    const unignored = compile(withoutIgnore, {
      filename: 'compile-table.svelte',
      generate: 'client',
    })
    expect(unignored.warnings.some(w => w.code === 'a11y_no_noninteractive_tabindex')).toBe(true)
  })
})
