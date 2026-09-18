import { SueIcon } from '../_util/icon'
import { Loader2 } from '@lucide/vue'
import type { ComputedRef } from 'vue'

import type { TimelineItemType, TimelineMode } from './Timeline'
import { classNames as clsx } from '../_util/core'
import { computed } from 'vue'
import { genCssVar } from '../theme/util/genStyleUtils'

function useItems(
  rootPrefixCls: ComputedRef<string>,
  prefixCls: ComputedRef<string>,
  mode: ComputedRef<TimelineMode>,
  items?: ComputedRef<TimelineItemType[] | undefined>,
) {
  const itemCls = computed(() => `${prefixCls.value}-item`)

  const [varName] = genCssVar(rootPrefixCls.value, 'timeline')

  const parseItems = computed<TimelineItemType[]>(() => {
    return items && Array.isArray(items.value)
      ? items.value
      : []
  })

  return computed(() => {
    return parseItems.value.map<TimelineItemType>((item, index) => {
      const {
        title,
        content,
        color,
        class: itemClass,
        className,
        style,
        icon,
        placement,
        loading,
        children,
        ...restProps
      } = item
      const mergedContent = content ?? children

      let mergedStyle = style
      let mergedClass = clsx(className, itemClass)

      if (color) {
        if (['blue', 'red', 'green', 'gray'].includes(color)) {
          mergedClass = clsx(className, itemClass, `${itemCls.value}-color-${color}`)
        }
        else {
          mergedStyle = {
            [varName('item-icon-dot-color')]: color,
            ...style,
          }
        }
      }

      const mergedPlacement
        = placement
          ?? (mode.value === 'alternate' ? (index % 2 === 0 ? 'start' : 'end') : mode.value)

      mergedClass = clsx(mergedClass, `${itemCls.value}-placement-${mergedPlacement}`)

      let mergedIcon = icon
      if (!mergedIcon && loading) {
        mergedIcon = <SueIcon icon={Loader2} spin />
      }

      return {
        ...restProps,
        title,
        content: mergedContent,
        style: mergedStyle,
        class: mergedClass,
        icon: mergedIcon,
        status: loading ? 'process' : 'finish',
      }
    })
  })
}

export default useItems
