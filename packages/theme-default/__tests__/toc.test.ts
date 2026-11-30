// @vitest-environment happy-dom

import { cleanup, render } from '@testing-library/svelte'
import { flushSync, tick } from 'svelte'
import { afterEach, describe, expect, it } from 'vitest'
import Toc, {
  createTocCircuit,
  getTocHeadingLevel,
} from '../src/components/Toc.svelte'
import { runAfterNavigate } from './fixtures/navigation'

const restoreStubs: Array<() => void> = []

function stubProperty(target: object, key: string, value: unknown) {
  const original = Object.getOwnPropertyDescriptor(target, key)
  Object.defineProperty(target, key, { configurable: true, value })
  restoreStubs.push(() => {
    if (original)
      Object.defineProperty(target, key, original)
    else
      delete (target as Record<string, unknown>)[key]
  })
}

/**
 * happy-dom does no layout, so place each heading by hand: `offsetTop` is the
 * heading's position in the document and `pageHeight` the scrollable height.
 */
function layoutPage(headings: Record<string, number>, pageHeight: number) {
  for (const [id, offsetTop] of Object.entries(headings)) {
    const heading = document.createElement('h2')
    heading.id = id
    stubProperty(heading, 'offsetTop', offsetTop)
    document.body.append(heading)
  }
  stubProperty(document.documentElement, 'scrollHeight', pageHeight)
  stubProperty(window, 'innerHeight', 800)
}

/**
 * Lays out headings the way the markdown pipeline renders them: an empty
 * `.svp-anchor-item` carrying the id, shifted above the heading that follows
 * it so `#hash` jumps clear the navbar.
 */
function layoutMarkdownPage(
  sections: Array<{ id: string, anchorTop: number, headingTop: number, tag?: string }>,
  pageHeight: number,
) {
  for (const { id, anchorTop, headingTop, tag = 'h2' } of sections) {
    const anchor = document.createElement('div')
    anchor.id = id
    anchor.className = 'svp-anchor-item'
    stubProperty(anchor, 'offsetTop', anchorTop)
    const heading = document.createElement(tag)
    stubProperty(heading, 'offsetTop', headingTop)
    document.body.append(anchor, heading)
  }
  stubProperty(document.documentElement, 'scrollHeight', pageHeight)
  stubProperty(window, 'innerHeight', 800)
}

function scrollTo(y: number) {
  stubProperty(window, 'scrollY', y)
  window.dispatchEvent(new Event('resize'))
  flushSync()
}

function barHeight(container: HTMLElement) {
  return container
    .querySelector<HTMLElement>('.anchors')
    ?.style
    .getPropertyValue('--bar-height')
}

function activeLinks(container: HTMLElement) {
  return [...container.querySelectorAll('.toc a.active')].map(link =>
    link.getAttribute('href'),
  )
}

afterEach(() => {
  cleanup()
  restoreStubs.splice(0).reverse().forEach(restore => restore())
  document.body.innerHTML = ''
})

describe('table of contents hierarchy circuit', () => {
  it('normalizes heading depths against the first supported TOC level', () => {
    expect([1, 2, 3, 4, 6].map(getTocHeadingLevel)).toEqual([0, 0, 1, 2, 4])
  })

  it('turns the guide line at every heading-depth transition', () => {
    const circuit = createTocCircuit([
      { slugId: 'root', title: 'Root', depth: 2 },
      { slugId: 'child', title: 'Child', depth: 3 },
      { slugId: 'grandchild', title: 'Grandchild', depth: 4 },
      { slugId: 'sibling', title: 'Sibling', depth: 3 },
      { slugId: 'next-root', title: 'Next root', depth: 2 },
    ])

    expect(circuit).toMatchObject({
      height: '10em',
      path: 'M0.5 0 L0.5 26 L10.5 38 L10.5 58 L20.5 70 L20.5 90 L10.5 102 L10.5 122 L0.5 134 L0.5 160',
      width: '1.375rem',
    })
    expect(circuit?.mask).toContain('viewBox%3D%220%200%2022%20160%22')
    expect(circuit?.mask).toContain('stroke%3D%22black%22')
  })

  it('keeps a single-level guide straight and omits empty guides', () => {
    expect(createTocCircuit([])).toBeNull()
    expect(
      createTocCircuit([{ slugId: 'only', title: 'Only', depth: 2 }]),
    ).toMatchObject({
      height: '2em',
      path: 'M0.5 0 L0.5 32',
      width: '0.75rem',
    })
  })

  it('keeps peer rows straight and supports skipped heading depths', () => {
    const circuit = createTocCircuit([
      { slugId: 'first', title: 'First', depth: 2 },
      { slugId: 'second', title: 'Second', depth: 2 },
      { slugId: 'deep', title: 'Deep', depth: 4 },
      { slugId: 'deep-peer', title: 'Deep peer', depth: 4 },
      { slugId: 'last', title: 'Last', depth: 2 },
    ])

    expect(circuit?.path).toBe(
      'M0.5 0 L0.5 32 L0.5 58 L20.5 70 L20.5 96 L20.5 122 L0.5 134 L0.5 160',
    )
  })

  it('renders one shared circuit mask for the full and active guide lines', () => {
    const view = render(Toc, {
      anchors: [
        { slugId: 'overview', title: 'Overview', depth: 2 },
        { slugId: 'details', title: 'Details', depth: 3 },
        { slugId: 'advanced', title: 'Advanced', depth: 4 },
      ],
    })
    const links = view.getAllByRole('link')

    expect(links.map(link => link.getAttribute('href'))).toEqual([
      '#overview',
      '#details',
      '#advanced',
    ])
    expect(
      links.map(link => link.style.getPropertyValue('--heading-level')),
    ).toEqual(['0', '1', '2'])

    const indicator = view.container.querySelector<HTMLElement>(
      '.circuit-indicator',
    )
    expect(indicator).not.toBeNull()
    expect(indicator?.style.getPropertyValue('--circuit-mask')).toContain(
      'data:image/svg+xml',
    )
    expect(indicator?.querySelector('.circuit-line')).not.toBeNull()
    expect(indicator?.querySelector('.active-bar')).not.toBeNull()
  })
})

describe('table of contents active range', () => {
  const tocAnchors = [
    { slugId: 'first', title: 'First', depth: 2 },
    { slugId: 'second', title: 'Second', depth: 2 },
    { slugId: 'third', title: 'Third', depth: 2 },
    { slugId: 'fourth', title: 'Fourth', depth: 2 },
  ]

  it('keeps every visible section active after the initial navigation (#487)', async () => {
    layoutPage({ first: 100, second: 200, third: 300, fourth: 400 }, 800)
    const view = render(Toc, { anchors: tocAnchors })

    // SvelteKit runs `afterNavigate` callbacks for the initial `enter`
    // navigation once the page has mounted.
    runAfterNavigate()
    await tick()
    flushSync()

    expect(activeLinks(view.container)).toEqual([
      '#first',
      '#second',
      '#third',
      '#fourth',
    ])
    expect(
      view.container
        .querySelector<HTMLElement>('.anchors')
        ?.style
        .getPropertyValue('--bar-height'),
    ).toBe('8em')
  })

  it('follows the scroll position SvelteKit restores before afterNavigate', async () => {
    layoutPage({ first: 0, second: 1000, third: 2000, fourth: 3000 }, 4000)
    const view = render(Toc, { anchors: tocAnchors })
    expect(activeLinks(view.container)).toEqual(['#first'])

    // SvelteKit scrolls the window right before running `afterNavigate`;
    // the matching scroll event only arrives later.
    stubProperty(window, 'scrollY', 2100)
    runAfterNavigate()
    await tick()
    flushSync()

    expect(activeLinks(view.container)).toEqual(['#third'])
  })

  it('highlights nothing while the first heading is still below the fold', async () => {
    // A long intro pushes every heading out of the initial viewport.
    layoutMarkdownPage([
      { id: 'first', anchorTop: 1312, headingTop: 1440 },
      { id: 'second', anchorTop: 1812, headingTop: 1940 },
      { id: 'third', anchorTop: 2926, headingTop: 3042 },
      { id: 'fourth', anchorTop: 3638, headingTop: 3750 },
    ], 5000)
    const view = render(Toc, { anchors: tocAnchors })
    runAfterNavigate()
    await tick()
    flushSync()

    expect(activeLinks(view.container)).toEqual([])
    expect(barHeight(view.container)).toBe('0em')
  })

  it('waits for the heading, not its raised anchor, to enter the viewport', () => {
    layoutMarkdownPage([
      // The anchor sits inside the 800px viewport, the heading just below it.
      { id: 'first', anchorTop: 700, headingTop: 828 },
      { id: 'second', anchorTop: 1500, headingTop: 1628 },
      { id: 'third', anchorTop: 2500, headingTop: 2628 },
      { id: 'fourth', anchorTop: 3500, headingTop: 3628 },
    ], 5000)
    const view = render(Toc, { anchors: tocAnchors })
    expect(activeLinks(view.container)).toEqual([])

    scrollTo(100)
    expect(activeLinks(view.container)).toEqual(['#first'])
  })

  it('keeps a heading active when the next one follows it immediately', () => {
    // An h2 directly followed by an h3: the h3's raised anchor sits above
    // the h2 itself.
    layoutMarkdownPage([
      { id: 'first', anchorTop: 100, headingTop: 228 },
      { id: 'second', anchorTop: 160, headingTop: 288, tag: 'h3' },
      { id: 'third', anchorTop: 2000, headingTop: 2128 },
      { id: 'fourth', anchorTop: 3000, headingTop: 3128 },
    ], 4000)
    const view = render(Toc, { anchors: tocAnchors })

    expect(activeLinks(view.container)).toEqual(['#first', '#second'])
  })

  it('keeps a contiguous range active at every scroll position past the first heading', () => {
    const sections = [
      { id: 'first', anchorTop: 900, headingTop: 1028 },
      { id: 'second', anchorTop: 960, headingTop: 1088, tag: 'h3' },
      { id: 'third', anchorTop: 1900, headingTop: 2028 },
      { id: 'fourth', anchorTop: 3200, headingTop: 3328 },
    ]
    const pageHeight = 4400
    layoutMarkdownPage(sections, pageHeight)
    const view = render(Toc, { anchors: tocAnchors })
    const hrefs = tocAnchors.map(({ slugId }) => `#${slugId}`)

    for (let y = 0; y <= pageHeight - 800; y += 25) {
      scrollTo(y)
      const active = activeLinks(view.container)
      if (sections[0].headingTop >= y + 800) {
        expect(active, `scrollY ${y}`).toEqual([])
        continue
      }
      expect(active.length, `scrollY ${y}`).toBeGreaterThan(0)
      const start = hrefs.indexOf(active[0]!)
      expect(active, `scrollY ${y}`).toEqual(hrefs.slice(start, start + active.length))
    }
  })
})
