import type { MenuItemType } from '@ylib/design-web'

export type AntdvMenuItem = MenuItemType & {
  tag?: string
  children?: AntdvMenuItem[]
}
