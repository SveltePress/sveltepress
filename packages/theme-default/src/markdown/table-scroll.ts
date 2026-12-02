import type { Plugin } from 'unified'
import { SKIP, visit } from 'unist-util-visit'

export const TABLE_SCROLL_CLASS = 'svp-table-scroll'

const tableScroll: Plugin<any[], any> = function () {
  return (tree) => {
    visit(tree, 'element', (node: any, index, parent: any) => {
      if (node.tagName !== 'table' || !parent || index === undefined)
        return
      if (parent.properties?.className?.includes?.(TABLE_SCROLL_CLASS))
        return
      parent.children.splice(
        index,
        1,
        { type: 'comment', value: ' svelte-ignore a11y_no_noninteractive_tabindex ' },
        {
          type: 'element',
          tagName: 'div',
          properties: { className: [TABLE_SCROLL_CLASS], tabIndex: 0 },
          children: [node],
        },
      )
      return [SKIP, index + 2]
    })
  }
}

export default tableScroll
