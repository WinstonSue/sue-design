import type { MenuItemType } from '@sue/design-web-vue'

export type AntdvMenuItem = MenuItemType & {
  tag?: string
  children?: AntdvMenuItem[]
}
