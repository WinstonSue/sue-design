import type { MenuItemType } from '@sue/design-web'

export type AntdvMenuItem = MenuItemType & {
  tag?: string
  children?: AntdvMenuItem[]
}
