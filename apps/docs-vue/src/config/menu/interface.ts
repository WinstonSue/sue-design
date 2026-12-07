import type { MenuItemType } from '@w-sue/design-web-vue'

export type DocsMenuItem = MenuItemType & {
  tag?: string
  children?: DocsMenuItem[]
}
