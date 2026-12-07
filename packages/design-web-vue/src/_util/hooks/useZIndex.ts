import type { Ref } from 'vue'
import { computed } from 'vue'
export type ZIndexContainer = 'Modal' | 'Drawer' | 'Popover' | 'Popconfirm' | 'Tooltip' | 'Tour' | 'FloatButton'
export type ZIndexConsumer = 'SelectLike' | 'Dropdown' | 'DatePicker' | 'Menu' | 'ImagePreview'
export const CONTAINER_MAX_OFFSET = 1000
export const containerBaseZIndexOffset = { Modal: 1000, Drawer: 1000, Tour: 1000, Popover: 1, Popconfirm: 1, Tooltip: 1, FloatButton: 1 }
export const consumerBaseZIndexOffset = { SelectLike: 1, Dropdown: 1, DatePicker: 1, Menu: 1, ImagePreview: 1000 }
export function useZIndex(_type: ZIndexContainer | ZIndexConsumer, custom?: Ref<number | undefined>) {
  const value = computed(() => custom?.value)
  return [value, value] as const
}
