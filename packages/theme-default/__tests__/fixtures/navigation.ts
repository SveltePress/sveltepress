import { onMount } from 'svelte'

export const gotoCalls: string[] = []

const afterNavigateCallbacks = new Set<() => void>()

export async function goto(href: string) {
  gotoCalls.push(href)
}

export function afterNavigate(callback: () => void) {
  callback()
  // SvelteKit registers the callback on mount and runs it again after every
  // navigation, including the initial `enter` one that fires once the page
  // has mounted. Keep it so tests can replay that with `runAfterNavigate`.
  onMount(() => {
    afterNavigateCallbacks.add(callback)
    return () => {
      afterNavigateCallbacks.delete(callback)
    }
  })
}

export function runAfterNavigate() {
  afterNavigateCallbacks.forEach(callback => callback())
}

export function beforeNavigate() {}

export function onNavigate() {}

export function resetNavigation() {
  gotoCalls.length = 0
}
