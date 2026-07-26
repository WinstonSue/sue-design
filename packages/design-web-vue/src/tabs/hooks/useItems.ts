import type { Tab as VcTab } from '../core'
import type { Tab, TabsProps } from '..'
import { filterEmpty } from '../../_util/core/props-util'
import { computed } from 'vue'
import { getSlotPropsFnRun } from '../../_util/tools.ts'

function convertItem(item: Tab, index: number, slots?: any): VcTab {
  const { ...rest } = item
  const labelRender = filterEmpty(slots?.labelRender?.({ item, index }) ?? [])
  const label = labelRender.length ? labelRender : getSlotPropsFnRun(item, {}, 'label')
  const childrenRender = () => {
    if (slots?.contentRender) {
      const vnode = filterEmpty(slots?.contentRender?.({ item, index }) ?? [])
      if (vnode.length) {
        return vnode
      }
    }
    return getSlotPropsFnRun(item, {}, 'content')
  }
  return {
    ...rest,
    children: childrenRender,
    label,
    className: rest.class,
    destroyOnHidden: rest.destroyOnHidden,
  } as VcTab
}

export default function useItems(items: () => TabsProps['items'] | undefined, slots: any) {
  return computed<VcTab[]>(() => {
    const itemsValue = items()
    if (!itemsValue?.length) {
      return []
    }
    return itemsValue.map((item, index) => convertItem(item, index, slots)) as VcTab[]
  })
}
