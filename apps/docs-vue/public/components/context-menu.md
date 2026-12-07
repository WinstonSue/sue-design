# ContextMenu

## When To Use

Use ContextMenu to show a command menu when the user right-clicks a region or element. The popup follows the cursor position.

- Collect a group of commands related to the current area.
- Compared with [Dropdown](/components/dropdown), the trigger is always right-click, so you do not need to set `trigger`.
- Prefer Select for choosing form values and ContextMenu for command groups.

## Examples

### Basic
The most basic context menu. The pop-up position follows the right-click coordinates.
```vue
<script setup lang="ts">
import type { MenuItemType } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'

const items: MenuItemType[] = [
  {
    label: '1st menu item',
    key: '1',
  },
  {
    label: '2nd menu item',
    key: '2',
  },
  {
    label: '3rd menu item',
    key: '3',
  },
]

const { token } = theme.useToken()
</script>

<template>
  <sue-context-menu :menu="{ items }">
    <div
      :style="{
        color: token.colorTextTertiary,
        background: token.colorBgLayout,
        height: '200px',
        textAlign: 'center',
        lineHeight: '200px',
      }"
    >
      Right Click on here
    </div>
  </sue-context-menu>
</template>
```
### Extra node
The context menu with shortcut.
```vue
<script setup lang="ts">
import { Settings } from '@lucide/vue'
import type { MenuItemType } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'

const items: MenuItemType[] = [
  {
    key: '1',
    label: 'My Account',
    disabled: true,
  },
  {
    type: 'divider',
  },
  {
    key: '2',
    label: 'Profile',
    extra: '⌘P',
  },
  {
    key: '3',
    label: 'Billing',
    extra: '⌘B',
  },
  {
    key: '4',
    label: 'Settings',
    icon: Settings,
    extra: '⌘S',
  },
]

const { token } = theme.useToken()
</script>

<template>
  <sue-context-menu :menu="{ items }">
    <div
      :style="{
        color: token.colorTextTertiary,
        background: token.colorBgLayout,
        height: '200px',
        textAlign: 'center',
        lineHeight: '200px',
      }"
    >
      Right Click on here
    </div>
  </sue-context-menu>
</template>
```
### Cascading menu
The menu has multiple levels.
```vue
<script setup lang="ts">
import type { MenuItemType } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'

const items: MenuItemType[] = [
  {
    key: '1',
    type: 'group',
    label: 'Group title',
    children: [
      {
        key: '1-1',
        label: '1st menu item',
      },
      {
        key: '1-2',
        label: '2nd menu item',
      },
    ],
  },
  {
    key: '2',
    label: 'sub menu',
    children: [
      {
        key: '2-1',
        label: '3rd menu item',
      },
      {
        key: '2-2',
        label: '4th menu item',
      },
    ],
  },
  {
    key: '3',
    label: 'disabled sub menu',
    disabled: true,
    children: [
      {
        key: '3-1',
        label: '5d menu item',
      },
      {
        key: '3-2',
        label: '6th menu item',
      },
    ],
  },
]

const { token } = theme.useToken()
</script>

<template>
  <sue-context-menu :menu="{ items }">
    <div
      :style="{
        color: token.colorTextTertiary,
        background: token.colorBgLayout,
        height: '200px',
        textAlign: 'center',
        lineHeight: '200px',
      }"
    >
      Right Click on here
    </div>
  </sue-context-menu>
</template>
```
### Click event
An event will be triggered when you click menu items, in which you can make different operations according to item's key.
```vue
<script setup lang="ts">
import type { MenuItemType } from '@w-sue/design-web-vue'
import { message, theme } from '@w-sue/design-web-vue'

const [messageApi, ContextHolder] = message.useMessage()

function onClick({ key }: any) {
  messageApi.info(`Click on item ${key}`)
}

const items: MenuItemType[] = [
  {
    label: '1st menu item',
    key: '1',
  },
  {
    label: '2nd menu item',
    key: '2',
  },
  {
    label: '3rd menu item',
    key: '3',
  },
]

const { token } = theme.useToken()
</script>

<template>
  <ContextHolder />
  <sue-context-menu :menu="{ items }" @menu-click="onClick">
    <div
      :style="{
        color: token.colorTextTertiary,
        background: token.colorBgLayout,
        height: '200px',
        textAlign: 'center',
        lineHeight: '200px',
      }"
    >
      Right Click on here
    </div>
  </sue-context-menu>
</template>
```
### Custom dropdown
Customize the context menu via `popupRender`. If you don't need the Menu content, use the Popover component directly.
```vue
<script setup lang="ts">
import type { MenuItemType } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'
import { computed } from 'vue'

const items: MenuItemType[] = [
  {
    key: '1',
    label: '1st menu item',
  },
  {
    key: '2',
    label: '2nd menu item (disabled)',
    disabled: true,
  },
  {
    key: '3',
    label: '3rd menu item (disabled)',
    disabled: true,
  },
]

const { token } = theme.useToken()

const contentStyle = computed(() => ({
  backgroundColor: token.value.colorBgElevated,
  borderRadius: token.value.borderRadiusLG,
  boxShadow: token.value.boxShadowSecondary,
}))

const menuStyle = {
  boxShadow: 'none',
}

const areaStyle = computed(() => ({
  color: token.value.colorTextTertiary,
  background: token.value.colorBgLayout,
  height: '200px',
  textAlign: 'center',
  lineHeight: '200px',
}))
</script>

<template>
  <sue-context-menu :menu="{ items }">
    <template #popupRender="menu">
      <div :style="contentStyle">
        <component :is="menu" :style="menuStyle" />
        <sue-divider style="margin: 0" />
        <sue-space style="padding: 8px">
          <sue-button type="primary">
            Click me!
          </sue-button>
        </sue-space>
      </div>
    </template>
    <div :style="areaStyle">
      Right Click on here
    </div>
  </sue-context-menu>
</template>
```
### The way of hiding menu
The default is to close the menu when you click on menu items, this feature can be turned off.
```vue
<script setup lang="ts">
import type { MenuItemType } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'
import { computed, ref } from 'vue'

const open = ref(false)

const items: MenuItemType[] = [
  {
    label: 'Clicking me will not close the menu.',
    key: '1',
  },
  {
    label: 'Clicking me will not close the menu also.',
    key: '2',
  },
  {
    label: 'Clicking me will close the menu.',
    key: '3',
  },
]

function handleMenuClick(info: { key: string }) {
  if (info.key === '3') {
    open.value = false
  }
}

function handleOpenChange(nextOpen: boolean, info: { source: 'trigger' | 'menu' }) {
  if (info.source === 'trigger' || nextOpen) {
    open.value = nextOpen
  }
}

const { token } = theme.useToken()

const areaStyle = computed(() => ({
  color: token.value.colorTextTertiary,
  background: token.value.colorBgLayout,
  height: '200px',
  textAlign: 'center',
  lineHeight: '200px',
}))
</script>

<template>
  <sue-context-menu
    :menu="{ items, onClick: handleMenuClick }"
    :open="open"
    @open-change="handleOpenChange"
  >
    <div :style="areaStyle">
      Right Click on here
    </div>
  </sue-context-menu>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of the ContextMenu by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import { LogOut, Settings } from '@lucide/vue'
import type { ContextMenuProps, MenuItemType } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'
import { computed } from 'vue'

const { token } = theme.useToken()

const items: MenuItemType[] = [
  {
    key: '1',
    label: 'Profile',
  },
  {
    key: '2',
    label: 'Settings',
    icon: Settings,
  },
  {
    type: 'divider',
  },
  {
    key: '3',
    label: 'Logout',
    icon: LogOut,
    danger: true,
  },
]

const classes: ContextMenuProps['classes'] = {
  root: 'demo-context-menu-root',
}

const objectStyles: ContextMenuProps['styles'] = {
  root: {
    backgroundColor: '#ffffff',
    border: '1px solid #d9d9d9',
    borderRadius: '4px',
  },
  item: {
    padding: '8px 12px',
    fontSize: '14px',
  },
  itemTitle: {
    fontWeight: '500',
  },
  itemIcon: {
    color: '#1890ff',
    marginRight: '8px',
  },
  itemContent: {
    backgroundColor: 'transparent',
  },
}

const functionStyles: ContextMenuProps['styles'] = () => ({
  root: {
    borderColor: '#1890ff',
    borderRadius: '8px',
  },
})

const sharedProps: ContextMenuProps = {
  menu: { items },
  placement: 'bottomLeft',
  classes,
}

const areaStyle = computed(() => ({
  color: token.value.colorTextTertiary,
  background: token.value.colorBgLayout,
  height: '80px',
  textAlign: 'center' as const,
  lineHeight: '80px',
}))
</script>

<template>
  <sue-flex gap="middle" wrap="wrap">
    <sue-space direction="vertical" size="large">
      <sue-context-menu v-bind="sharedProps" :styles="objectStyles">
        <div :style="areaStyle">
          Object Style
        </div>
      </sue-context-menu>

      <sue-context-menu v-bind="sharedProps" :styles="functionStyles">
        <div :style="areaStyle">
          Function Style
        </div>
      </sue-context-menu>
    </sue-space>
  </sue-flex>
</template>

<style>
.demo-context-menu-root {
  background-color: v-bind('token.colorFillAlter');
  border: 1px solid v-bind('token.colorBorder');
  border-radius: v-bind('`${token.borderRadius}px`');
}
</style>
```

## API

### Props

Common props ref：[Common props](/docs/vue/common-props)

`ContextMenu` aligns with [Dropdown](/components/dropdown) props, except `trigger` is omitted (always right-click).

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Customize class for each semantic structure inside the ContextMenu component. Supports object or function | DropdownClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the ContextMenu component. Supports object or function | DropdownStylesType | - | - |
| menu | The menu props | MenuProps & &#123; activeKey?: VcMenuProps['activeKey'], onClick?: MenuEmits['click'] &#125; | - | - |
| autoFocus | Focus the first menu item when opened | boolean | - | - |
| arrow | Whether the dropdown arrow should be visible. Supports `pointAtCenter` | boolean \| DropdownArrowOptions | false | - |
| popupRender | Customize popup content | (menu: VueNode) =&gt; VueNode | - | - |
| open | Whether the dropdown menu is currently open | boolean | - | - |
| disabled | Whether the dropdown menu is disabled | boolean | - | - |
| destroyOnHidden | Whether destroy dropdown when hidden | boolean | false | - |
| align | Popup align config | AlignType | - | - |
| getPopupContainer | To set the container of the dropdown menu. The default is to create a div element in body, but you can reset it to the scrolling area and make a relative reposition. | (triggerNode: HTMLElement) =&gt; HTMLElement |  =&gt; document.body | - |
| prefixCls | Customize prefix class name | string | - | - |
| transitionName | Motion name of dropdown | string | - | - |
| placement | Placement of popup menu: `bottom` `bottomLeft` `bottomRight` `top` `topLeft` `topRight` | Placement | `bottomLeft` | - |
| forceRender | Force render dropdown overlay | boolean | - | - |
| mouseEnterDelay | Delay in seconds before showing dropdown | number | 0.15 | - |
| mouseLeaveDelay | Delay in seconds before hiding dropdown | number | 0.1 | - |
| openClassName | Class added to trigger when dropdown is open | string | - | - |
| autoAdjustOverflow | Whether to adjust dropdown placement automatically when dropdown is off screen | boolean \| AdjustOverflow | true | - |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| openChange | Called when the open state is changed. Not trigger when hidden by click item | (open: boolean, info: &#123; source: 'trigger' \| 'menu' &#125;) =&gt; void | - |
| menuClick | Callback when menu item clicked | MenuEmits['click'] | - |

### Slots

| Slot        | Description             | Type                      | Version |
|-------------|-------------------------|---------------------------| ---     |
| popupRender | Customize popup content | (menu: VueNode) =&gt; any | -       |
| labelRender | Customize label content | (item: Item) =&gt; any    | -       |

ContextMenu also supports Menu slots (such as `labelRender`).

## Note

Please ensure that the child node of `ContextMenu` accepts the `contextmenu` event. The pop-up menu position will follow the right-click position.

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

Styles are reused from Dropdown. Token names are the same as [Dropdown](/components/dropdown#design-token).

<ComponentTokenTable component="Dropdown" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token. ConfigProvider `dropdown` also applies to ContextMenu.
