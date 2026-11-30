export const gotoCalls: string[] = []
const afterNavigateCallbacks: Array<() => void> = []

export async function goto(href: string) {
  gotoCalls.push(href)
}

export function afterNavigate(callback: () => void) {
  afterNavigateCallbacks.push(callback)
  callback()
}

// SvelteKit runs afterNavigate callbacks once more after the initial hydration,
// i.e. after the component has mounted.
export function runAfterNavigate() {
  afterNavigateCallbacks.forEach(callback => callback())
}

export function beforeNavigate() {}

export function onNavigate() {}

export function resetNavigation() {
  gotoCalls.length = 0
  afterNavigateCallbacks.length = 0
}
