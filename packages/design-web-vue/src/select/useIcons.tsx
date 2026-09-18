import { SueIcon } from '../_util/icon'
import { Check, ChevronDown, CircleX, Loader2, Search as SearchIcon, X } from '@lucide/vue'
import type { VueNode } from '../_util/type.ts'

import { getSlotPropsFnRun } from '../_util/tools.ts'

type RenderNode = VueNode

export default function useIcons({
  suffixIcon,
  clearIcon,
  menuItemSelectedIcon,
  removeIcon,
  loading,
  loadingIcon,
  multiple,
  hasFeedback,
  showSuffixIcon,
  feedbackIcon,
  showArrow,
  componentName,
}: {
  suffixIcon?: VueNode
  clearIcon?: RenderNode
  menuItemSelectedIcon?: RenderNode
  removeIcon?: RenderNode
  loading?: boolean
  loadingIcon?: any
  multiple?: boolean
  hasFeedback?: boolean
  feedbackIcon?: VueNode
  prefixCls: string
  showSuffixIcon?: boolean
  showArrow?: boolean
  componentName?: string
}) {
  // Clear Icon
  const mergedClearIcon = clearIcon ?? <SueIcon icon={CircleX} />

  // Validation Feedback Icon
  const getSuffixIconNode = (arrowIcon?: VueNode) => {
    if (suffixIcon === null && !hasFeedback && !showArrow) {
      return null
    }
    arrowIcon = getSlotPropsFnRun({}, { arrowIcon }, 'arrowIcon')
    return (
      <>
        {showSuffixIcon !== false && arrowIcon}
        {hasFeedback && feedbackIcon}
      </>
    )
  }

  // Arrow item icon
  let mergedSuffixIcon = null
  if (suffixIcon !== undefined) {
    mergedSuffixIcon = getSuffixIconNode(suffixIcon)
  }
  else if (loading) {
    mergedSuffixIcon = getSuffixIconNode(loadingIcon ?? <SueIcon icon={Loader2} spin />)
  }
  else {
    mergedSuffixIcon = ({ open, showSearch }: { open: boolean, showSearch: boolean }) => {
      if (open && showSearch) {
        return getSuffixIconNode(<SueIcon icon={SearchIcon} />)
      }
      return getSuffixIconNode(<SueIcon icon={ChevronDown} />)
    }
  }

  // Checked item icon
  let mergedItemIcon = null
  if (menuItemSelectedIcon !== undefined) {
    mergedItemIcon = menuItemSelectedIcon
  }
  else if (multiple) {
    mergedItemIcon = <SueIcon icon={Check} />
  }
  else {
    mergedItemIcon = null
  }

  let mergedRemoveIcon = null
  if (removeIcon !== undefined) {
    mergedRemoveIcon = removeIcon
  }
  else {
    mergedRemoveIcon = <SueIcon icon={X} />
  }
  return {
    // TODO: remove as when all the deps bumped
    clearIcon: mergedClearIcon as VueNode,
    suffixIcon: mergedSuffixIcon,
    itemIcon: mergedItemIcon,
    removeIcon: mergedRemoveIcon,
  }
}
