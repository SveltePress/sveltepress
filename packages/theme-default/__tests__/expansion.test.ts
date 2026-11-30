// @vitest-environment happy-dom

import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { cleanup, render } from '@testing-library/svelte'
import { afterEach, describe, expect, it } from 'vitest'
import Expansion from '../src/components/Expansion.svelte'

afterEach(cleanup)

// Folds the body before the slide action has run, i.e. in the server HTML.
const PRE_HYDRATION_FOLD = '.c-expansion:not(.c-expansion--expanded) > .c-expansion--body'

describe('expansion before hydration', () => {
  it('folds a collapsed body with CSS when scripting is enabled', () => {
    const css = readFileSync(resolve(import.meta.dirname, '../src/style.css'), 'utf8')
    const rule = css.match(/@media \(scripting: enabled\) \{([^{]+)\{\s*max-height: 0;/)

    expect(rule?.[1].trim()).toBe(PRE_HYDRATION_FOLD)
  })

  it.each([false, true])('matches the folded body only while collapsed (reverse: %s)', (reverse) => {
    const folded = render(Expansion, { title: 'View code', reverse })
    expect(folded.container.querySelector(PRE_HYDRATION_FOLD)).not.toBeNull()
    cleanup()

    const open = render(Expansion, { title: 'View code', reverse, expanded: true })
    expect(open.container.querySelector('.c-expansion--body')).not.toBeNull()
    expect(open.container.querySelector(PRE_HYDRATION_FOLD)).toBeNull()
  })
})
