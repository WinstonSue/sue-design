import type { SlotsType } from 'vue'
import type { DropdownArrowOptions, DropdownEmits, DropdownProps, DropdownSlots } from '../dropdown'
import { defineComponent, h } from 'vue'
import Dropdown from '../dropdown'

export type ContextMenuProps = Omit<DropdownProps, 'trigger'>
export type ContextMenuEmits = DropdownEmits
export type ContextMenuSlots = DropdownSlots
export type ContextMenuArrowOptions = DropdownArrowOptions

const ContextMenu = defineComponent<
  ContextMenuProps,
  ContextMenuEmits,
  string,
  SlotsType<ContextMenuSlots>
>(
  (props, { slots, attrs, emit }) => {
    return () =>
      h(
        Dropdown,
        {
          ...attrs,
          ...props,
          trigger: ['contextMenu'],
          onOpenChange: (open: boolean, info: { source: 'trigger' | 'menu' }) => {
            emit('openChange', open, info)
          },
          'onUpdate:open': (open: boolean) => {
            emit('update:open', open)
          },
          onMenuClick: (info: Parameters<DropdownEmits['menuClick']>[0]) => {
            emit('menuClick', info)
          },
        },
        slots,
      )
  },
  {
    name: 'SueContextMenu',
    inheritAttrs: false,
    emits: ['openChange', 'update:open', 'menuClick'],
  },
)

;(ContextMenu as any)._InternalPanelDoNotUseOrYouWillBeFired = (
  Dropdown as any
)._InternalPanelDoNotUseOrYouWillBeFired

export default ContextMenu
