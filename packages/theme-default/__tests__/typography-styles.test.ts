import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('default theme typography styling', () => {
  const cssPath = resolve(import.meta.dirname, '../src/style.css')
  const css = readFileSync(cssPath, 'utf8')

  it('uses a system monospace stack for code without bundling commercial fonts', () => {
    expect(css).toContain(`--svp-code-font: ui-monospace, 'SF Mono', 'JetBrains Mono', 'Cascadia Code', Menlo, Consolas, monospace;`)
    expect(css).not.toContain('Dank Mono')
    expect(css).not.toContain('@font-face')
    expect(existsSync(resolve(import.meta.dirname, '../src/fonts'))).toBe(false)
  })

  it('defines inline code styles with padding, border-radius and color', () => {
    expect(css).toMatch(/:not\(pre\)\s*>\s*code\s*\{/)
    expect(css).toContain('font-family: var(--svp-code-font);')
    expect(css).toContain('padding: 0.2em 0.4em;')
    expect(css).toContain('border-radius: 6px;')
    expect(css).toContain('html.dark :not(pre) > code')
  })

  it('defines editorial blockquote styles with left border accent and italic styling', () => {
    expect(css).toContain('.theme-default--page-layout .content blockquote')
    expect(css).toContain('border-left: 4px solid var(--docsearch-primary-color, #fb7185);')
    expect(css).toContain('font-style: italic;')
  })

  it('defines keyboard kbd keycap styles with 3D border-bottom and shadow', () => {
    expect(css).toMatch(/kbd\s*\{/)
    expect(css).toContain('border-bottom: 2px solid rgba(0, 0, 0, 0.3);')
    expect(css).toContain('html.dark kbd')
    expect(css).toContain('border-bottom: 2px solid rgba(255, 255, 255, 0.25);')
  })

  it('defines table styles with full-width layout and zebra striping', () => {
    expect(css).toContain('.theme-default--page-layout .content table')
    expect(css).toContain('width: 100%;')
    expect(css).toContain('display: table;')
    expect(css).toContain('border-collapse: collapse;')
    expect(css).toContain('.theme-default--page-layout .content th')
    expect(css).toContain('.theme-default--page-layout .content tr:nth-child(even)')
    expect(css).toContain('.theme-default--page-layout .content tr:hover')
  })

  it('defines horizontal scroll container styles for markdown tables', () => {
    expect(css).toContain('.svp-table-scroll')
    expect(css).toContain('overflow-x: auto;')
    expect(css).toContain('.svp-table-scroll code')
    expect(css).toContain('word-break: normal;')
    expect(css).toContain('.theme-default--page-layout .content .svp-table-scroll')
    expect(css).toContain('.theme-default--page-layout .content .svp-table-scroll > table')
  })
})
