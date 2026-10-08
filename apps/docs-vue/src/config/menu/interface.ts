import type { MenuItemType } from '@sue/design-web-vue'

export type DocsMenuItem = MenuItemType & {
  tag?: string
  children?: DocsMenuItem[]
}
