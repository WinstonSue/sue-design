import type { VueNode } from '../../_util/type'
import { getSlotPropsFnRun } from '../../_util/tools.ts'
import { isDev } from '../../_util/warning.ts'
import { defaultPrefixCls } from '../../config-provider/context'

export function toList<T>(val: T | T[]): T[] {
  if (val === false) {
    return [false, false] as T[]
  }
  return Array.isArray(val) ? val : [val]
}

export function getNode(dom: VueNode, defaultNode: VueNode, needDom?: boolean) {
  dom = getSlotPropsFnRun({}, { dom }, 'dom', false)
  defaultNode = getSlotPropsFnRun({}, { defaultNode }, 'defaultNode')
  if (dom === true || dom === undefined) {
    return defaultNode
  }
  return dom || (needDom && defaultNode)
}

/**
 * Check for element is native ellipsis
 * ref:
 */
export function isEleEllipsis(ele: HTMLElement): boolean {
  // Create a new div to get the size
  const childDiv = document.createElement('em')
  ele.appendChild(childDiv)

  // For test case
  if (isDev) {
    childDiv.className = `${defaultPrefixCls}-editable-text-css-ellipsis-content-measure`
  }

  const rect = ele.getBoundingClientRect()
  const childRect = childDiv.getBoundingClientRect()

  // Reset
  ele.removeChild(childDiv)

  // Range checker
  return (
    // Horizontal out of range
    rect.left > childRect.left
    || childRect.right > rect.right
    // Vertical out of range
    || rect.top > childRect.top
    || childRect.bottom > rect.bottom
  )
}

export const isValidText = (val: any): val is string | number => ['string', 'number'].includes(typeof val)
