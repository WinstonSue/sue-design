import type { VueNode } from '../_util/type.ts'

/**
 * Since Select, TreeSelect, Cascader is same Select like component.
 * We just use same hook to handle this logic.
 *
 * If `suffixIcon` is not equal to `null`, always show it.
 */
export default function useShowArrow(suffixIcon?: VueNode) {
  return suffixIcon !== null
}
