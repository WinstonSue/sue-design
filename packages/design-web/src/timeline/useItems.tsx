import type { ComputedRef } from 'vue'

import type { TimelineItemType, TimelineMode, TimelineProps } from './Timeline'
import { LoadingOutlined } from '../_util/icons'
import { classNames as clsx } from '../_util/core'
import { computed } from 'vue'
import { genCssVar } from '../theme/util/genStyleUtils'

function useItems(
  rootPrefixCls: ComputedRef<string>,
  prefixCls: ComputedRef<string>,
  mode: ComputedRef<TimelineMode>,
  items?: ComputedRef<TimelineItemType[] | undefined>,
  pending?: ComputedRef<TimelineProps['pending']>,
  pendingDot?: ComputedRef<TimelineProps['pendingDot']>,
) {
  const itemCls = computed(() => `${prefixCls.value}-item`)

  const [varName] = genCssVar(rootPrefixCls.value, 'timeline')

  const parseItems = computed<TimelineItemType[]>(() => {
    return items && Array.isArray(items.value)
      ? items.value
      : []
  })

  return computed(() => {
    const mergedItems = parseItems.value.map<TimelineItemType>((item, index) => {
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
        status,
        children,
        ...restProps
      } = item
      const mergedContent = content ?? children

      let mergedStyle = style
      let mergedClass = clsx(className, itemClass)

      if (color) {
        if (['blue', 'red', 'green', 'gray'].includes(color)) {
          mergedClass = clsx(className, `${itemCls.value}-color-${color}`)
        }
        else {
          mergedStyle = {
            [varName('item-icon-dot-color')]: color,
            ...style,
          }
        }
      }

      // Placement
      const mergedPlacement
        = placement
          ?? (mode.value === 'alternate' ? (index % 2 === 0 ? 'start' : 'end') : mode.value)

      mergedClass = clsx(mergedClass, `${itemCls.value}-placement-${mergedPlacement}`)

      // Icon
      let mergedIcon = icon
      if (!mergedIcon && loading) {
        mergedIcon = <LoadingOutlined />
      }

      return {
        ...restProps,
        title,
        content: mergedContent,
        style: mergedStyle,
        class: mergedClass,
        icon: mergedIcon,
        status: status ?? (loading ? 'process' : 'finish'),
      }
    })

    if (pending?.value) {
      mergedItems.push({
        icon: pendingDot?.value ?? <LoadingOutlined />,
        content: pending.value,
        status: 'process',
      } as TimelineItemType)
    }

    return mergedItems
  })
}

export default useItems
