# ContextMenu

## 何时使用 {#when-to-use}

在页面区域或元素上通过鼠标右键弹出一组命令操作。弹出位置会跟随右键点击坐标。

- 用于收罗一组与当前区域相关的命令操作。
- 与 [Dropdown](/components/dropdown) 的差异：触发方式固定为右键，无需配置 `trigger`。
- Select 用于选择，而 ContextMenu 是命令集合。

## 代码演示 {#examples}

### 基本
最简单的右键菜单。弹出位置会跟随右键点击坐标。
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
### 额外节点
带有快捷方式的右键菜单。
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
### 多级菜单
传入的菜单里有多个层级。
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
### 触发事件
点击菜单项后会触发事件，用户可以通过相应的菜单项 key 进行不同的操作。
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
### 扩展菜单
使用 `popupRender` 对右键菜单进行自由扩展。如果你并不需要 Menu 内容，请直接使用 Popover 组件。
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
### 菜单隐藏方式
默认是点击关闭菜单，可以关闭此功能。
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
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 ContextMenu 的[语义化结构](#semantic-dom)样式。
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

通用属性参考：[通用属性](/docs/vue/common-props)

`ContextMenu` 的参数与 [Dropdown](/components/dropdown) 对齐，但不包含 `trigger`（始终为右键触发）。

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义 ContextMenu 组件内部各语义化结构的 class，支持对象或函数 | DropdownClassNamesType | - | - |
| styles | 用于自定义 ContextMenu 组件内部各语义化结构的行内 style，支持对象或函数 | DropdownStylesType | - | - |
| menu | 菜单配置项 | MenuProps & &#123; activeKey?: VcMenuProps['activeKey'], onClick?: MenuEmits['click'] &#125; | - | - |
| autoFocus | 打开后自动聚焦首个菜单项 | boolean | - | - |
| arrow | 下拉框箭头是否显示，可配置 `pointAtCenter` | boolean \| DropdownArrowOptions | false | - |
| popupRender | 自定义弹出框内容 | (menu: VueNode) =&gt; VueNode | - | - |
| open | 菜单是否显示 | boolean | - | - |
| disabled | 菜单是否禁用 | boolean | - | - |
| destroyOnHidden | 关闭后是否销毁 ContextMenu | boolean | false | - |
| align | 对齐配置 | AlignType | - | - |
| getPopupContainer | 菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位。 | (triggerNode: HTMLElement) =&gt; HTMLElement |  =&gt; document.body | - |
| prefixCls | 自定义前缀类名 | string | - | - |
| transitionName | 动画名称 | string | - | - |
| placement | 菜单弹出位置：`bottom` `bottomLeft` `bottomRight` `top` `topLeft` `topRight` | Placement | `bottomLeft` | - |
| forceRender | 强制渲染下拉菜单 | boolean | - | - |
| mouseEnterDelay | 鼠标移入后显示延时，单位秒 | number | 0.15 | - |
| mouseLeaveDelay | 鼠标移出后隐藏延时，单位秒 | number | 0.1 | - |
| openClassName | 菜单显示时附加在触发元素上的 class | string | - | - |
| autoAdjustOverflow | 下拉框被遮挡时自动调整位置 | boolean \| AdjustOverflow | true | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| openChange | 菜单显示状态改变时调用，点击菜单按钮导致的消失不会触发 | (open: boolean, info: &#123; source: 'trigger' \| 'menu' &#125;) =&gt; void | - |
| menuClick | 点击菜单项的回调 | MenuEmits['click'] | - |

### 插槽 {#slots}

| 插槽          | 说明         | 类型 | 版本 |
|-------------|------------| --- | --- |
| popupRender | 自定义弹出框内容   | (menu: VueNode) =&gt; any | - |
| labelRender | 自定义label内容 | (item: Item) =&gt; any | - |

ContextMenu 会透传 Menu 的插槽（例如 `labelRender`）。

## 注意 {#note}

请确保 `ContextMenu` 的子元素能接受 `contextmenu` 事件。弹出菜单位置会跟随右键点击位置。

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

样式复用 Dropdown，主题变量与 [Dropdown](/components/dropdown#design-token) 相同。

<ComponentTokenTable component="Dropdown" />

参考 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。ConfigProvider 的 `dropdown` 配置同样会作用于 ContextMenu。
