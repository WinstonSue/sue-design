# Menu

## 何时使用 {#when-to-use}

导航菜单是一个网站的灵魂，用户依赖导航在各个页面中进行跳转。一般分为顶部导航和侧边导航，顶部导航提供全局性的类目和功能，侧边导航提供多级结构来收纳和排列网站架构。

更多布局和导航的使用可以参考：[通用布局](/components/layout-cn)。

## 开发者注意事项 {#notes-for-developers}

- Menu 元素为 `ul`，因而仅支持 [`li` 以及 `script-supporting` 子元素](https://html.spec.whatwg.org/multipage/grouping-content.html#the-ul-element)。因而你的子节点元素应该都在 `Menu.Item` 内使用。
- Menu 需要计算节点结构，因而其子元素仅支持 `Menu.*` 或封装后的组件。

## 示例 {#examples}

### 顶部导航
水平的顶部导航菜单。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const current = ref('mail')

function handleClick(e: any) {
  console.log('click ', e)
  current.value = e.key
}

const items: MenuItemType[] = [
  {
    label: 'Navigation One',
    key: 'mail',
    icon: MailOutlined,
  },
  {
    label: 'Navigation Two',
    key: 'app',
    icon: AppstoreOutlined,
    disabled: true,
  },
  {
    label: 'Navigation Three - Submenu',
    key: 'SubMenu',
    icon: SettingOutlined,
    children: [
      {
        type: 'group',
        label: 'Item 1',
        children: [
          { label: 'Option 1', key: 'setting:1' },
          { label: 'Option 2', key: 'setting:2' },
        ],
      },
      {
        type: 'group',
        label: 'Item 2',
        children: [
          { label: 'Option 3', key: 'setting:3' },
          { label: 'Option 4', key: 'setting:4' },
        ],
      },
    ],
  },
  {
    key: 'alipay',
    label: h(
      'a',
      {
        href: 'https://ant.design',
        target: '_blank',
        rel: 'noopener noreferrer',
      },
      'Navigation Four - Link',
    ),
  },
]
</script>

<template>
  <sue-menu
    :selected-keys="[current]"
    mode="horizontal"
    :items="items"
    @click="handleClick"
  />
</template>
```
### 内嵌菜单
垂直菜单，子菜单内嵌在菜单区域。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

function handleClick(e: any) {
  console.log('click ', e)
}

const items: MenuItemType[] = [
  {
    key: 'sub1',
    label: 'Navigation One',
    icon: MailOutlined,
    children: [
      {
        key: 'g1',
        label: 'Item 1',
        type: 'group',
        children: [
          { key: '1', label: 'Option 1' },
          { key: '2', label: 'Option 2' },
        ],
      },
      {
        key: 'g2',
        label: 'Item 2',
        type: 'group',
        children: [
          { key: '3', label: 'Option 3' },
          { key: '4', label: 'Option 4' },
        ],
      },
    ],
  },
  {
    key: 'sub2',
    label: 'Navigation Two',
    icon: AppstoreOutlined,
    children: [
      { key: '5', label: 'Option 5' },
      { key: '6', label: 'Option 6' },
      {
        key: 'sub3',
        label: 'Submenu',
        children: [
          { key: '7', label: 'Option 7' },
          { key: '8', label: 'Option 8' },
        ],
      },
    ],
  },
  {
    type: 'divider',
  },
  {
    key: 'sub4',
    label: 'Navigation Three',
    icon: SettingOutlined,
    children: [
      { key: '9', label: 'Option 9' },
      { key: '10', label: 'Option 10' },
      { key: '11', label: 'Option 11' },
      { key: '12', label: 'Option 12' },
    ],
  },
  {
    key: 'grp',
    label: 'Group',
    type: 'group',
    children: [
      { key: '13', label: 'Option 13' },
      { key: '14', label: 'Option 14' },
    ],
  },
]
const openKeys = ref(['sub1'])
const selectedKeys = ref(['1'])
</script>

<template>
  <sue-menu
    v-model:open-keys="openKeys"
    v-model:selected-keys="selectedKeys"
    style="width: 256px"
    mode="inline"
    :items="items"
    @click="handleClick"
  />
</template>
```
### 缩起内嵌菜单
内嵌菜单可以被缩起/展开。

你可以在 [Layout](/components/layout-cn/#layout-demo-side) 里查看侧边布局结合的完整示例。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import {
  AppstoreOutlined,
  ContainerOutlined,
  DesktopOutlined,
  MailOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PieChartOutlined,
} from '@sue/design-web-vue'
import { ref } from 'vue'

const collapsed = ref(false)

function toggleCollapsed() {
  collapsed.value = !collapsed.value
}

const items: MenuItemType[] = [
  { key: '1', icon: PieChartOutlined, label: 'Option 1' },
  { key: '2', icon: DesktopOutlined, label: 'Option 2' },
  { key: '3', icon: ContainerOutlined, label: 'Option 3' },
  {
    key: 'sub1',
    label: 'Navigation One',
    icon: MailOutlined,
    children: [
      { key: '5', label: 'Option 5' },
      { key: '6', label: 'Option 6' },
      { key: '7', label: 'Option 7' },
      { key: '8', label: 'Option 8' },
    ],
  },
  {
    key: 'sub2',
    label: 'Navigation Two',
    icon: AppstoreOutlined,
    children: [
      { key: '9', label: 'Option 9' },
      { key: '10', label: 'Option 10' },
      {
        key: 'sub3',
        label: 'Submenu',
        children: [
          { key: '11', label: 'Option 11' },
          { key: '12', label: 'Option 12' },
        ],
      },
    ],
  },
]
</script>

<template>
  <div style="width: 256px">
    <sue-button
      type="primary"
      style="margin-bottom: 16px"
      @click="toggleCollapsed"
    >
      <MenuUnfoldOutlined v-if="collapsed" />
      <MenuFoldOutlined v-else />
    </sue-button>
    <sue-menu
      :default-selected-keys="['1']"
      :default-open-keys="['sub1']"
      mode="inline"
      theme="dark"
      :inline-collapsed="collapsed"
      :items="items"
    />
  </div>
</template>
```
### 只展开当前父级菜单
点击菜单，收起其他展开的所有菜单，保持菜单聚焦简洁。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const items: MenuItemType[] = [
  {
    key: '1',
    icon: MailOutlined,
    label: 'Navigation One',
    children: [
      { key: '11', label: 'Option 1' },
      { key: '12', label: 'Option 2' },
      { key: '13', label: 'Option 3' },
      { key: '14', label: 'Option 4' },
    ],
  },
  {
    key: '2',
    icon: AppstoreOutlined,
    label: 'Navigation Two',
    children: [
      { key: '21', label: 'Option 1' },
      { key: '22', label: 'Option 2' },
      {
        key: '23',
        label: 'Submenu',
        children: [
          { key: '231', label: 'Option 1' },
          { key: '232', label: 'Option 2' },
          { key: '233', label: 'Option 3' },
        ],
      },
      {
        key: '24',
        label: 'Submenu 2',
        children: [
          { key: '241', label: 'Option 1' },
          { key: '242', label: 'Option 2' },
          { key: '243', label: 'Option 3' },
        ],
      },
    ],
  },
  {
    key: '3',
    icon: SettingOutlined,
    label: 'Navigation Three',
    children: [
      { key: '31', label: 'Option 1' },
      { key: '32', label: 'Option 2' },
      { key: '33', label: 'Option 3' },
      { key: '34', label: 'Option 4' },
    ],
  },
]

interface LevelKeysProps {
  key?: string
  children?: LevelKeysProps[]
}

function getLevelKeys(itemList: LevelKeysProps[]) {
  const keyLevelMap: Record<string, number> = {}
  const func = (list: LevelKeysProps[], level = 1) => {
    list.forEach((item) => {
      if (item.key) {
        keyLevelMap[item.key] = level
      }
      if (item.children) {
        func(item.children, level + 1)
      }
    })
  }
  func(itemList)
  return keyLevelMap
}

const levelKeys = getLevelKeys(items as LevelKeysProps[])
const stateOpenKeys = ref<string[]>(['2', '23'])

function onOpenChange(openKeys: string[]) {
  const currentOpenKey = openKeys.find(key => !stateOpenKeys.value.includes(key))
  if (currentOpenKey !== undefined) {
    const repeatIndex = openKeys
      .filter(key => key !== currentOpenKey)
      .findIndex(key => levelKeys[key] === levelKeys[currentOpenKey])

    stateOpenKeys.value = openKeys
      .filter((_, index) => index !== repeatIndex)
      .filter(key => levelKeys[key]! <= levelKeys[currentOpenKey]!)
  }
  else {
    stateOpenKeys.value = openKeys
  }
}
</script>

<template>
  <sue-menu
    mode="inline"
    style="width: 256px"
    :default-selected-keys="['231']"
    :open-keys="stateOpenKeys"
    :items="items"
    @open-change="onOpenChange"
  />
</template>
```
### 垂直菜单
子菜单是弹出的形式。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@sue/design-web-vue'

function onClick(e: any) {
  console.log('click', e)
}

const items: MenuItemType[] = [
  {
    key: 'sub1',
    icon: MailOutlined,
    label: 'Navigation One',
    children: [
      {
        key: '1-1',
        label: 'Item 1',
        type: 'group',
        children: [
          { key: '1', label: 'Option 1' },
          { key: '2', label: 'Option 2' },
        ],
      },
      {
        key: '1-2',
        label: 'Item 2',
        type: 'group',
        children: [
          { key: '3', label: 'Option 3' },
          { key: '4', label: 'Option 4' },
        ],
      },
    ],
  },
  {
    key: 'sub2',
    icon: AppstoreOutlined,
    label: 'Navigation Two',
    children: [
      { key: '5', label: 'Option 5' },
      { key: '6', label: 'Option 6' },
      {
        key: 'sub3',
        label: 'Submenu',
        children: [
          { key: '7', label: 'Option 7' },
          { key: '8', label: 'Option 8' },
        ],
      },
    ],
  },
  {
    key: 'sub4',
    label: 'Navigation Three',
    icon: SettingOutlined,
    children: [
      { key: '9', label: 'Option 9' },
      { key: '10', label: 'Option 10' },
      { key: '11', label: 'Option 11' },
      { key: '12', label: 'Option 12' },
    ],
  },
]
</script>

<template>
  <sue-menu
    style="width: 256px"
    mode="vertical"
    :items="items"
    @click="onClick"
  />
</template>
```
### 主题
内建了两套主题 `light` 和 `dark`，默认 `light`。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const theme = ref<'dark' | 'light'>('dark')
const current = ref('1')

const items: MenuItemType[] = [
  {
    key: 'sub1',
    label: 'Navigation One',
    icon: MailOutlined,
    children: [
      { key: '1', label: 'Option 1' },
      { key: '2', label: 'Option 2' },
      { key: '3', label: 'Option 3' },
      { key: '4', label: 'Option 4' },
    ],
  },
  {
    key: 'sub2',
    label: 'Navigation Two',
    icon: AppstoreOutlined,
    children: [
      { key: '5', label: 'Option 5' },
      { key: '6', label: 'Option 6' },
      {
        key: 'sub3',
        label: 'Submenu',
        children: [
          { key: '7', label: 'Option 7' },
          { key: '8', label: 'Option 8' },
        ],
      },
    ],
  },
  {
    key: 'sub4',
    label: 'Navigation Three',
    icon: SettingOutlined,
    children: [
      { key: '9', label: 'Option 9' },
      { key: '10', label: 'Option 10' },
      { key: '11', label: 'Option 11' },
      { key: '12', label: 'Option 12' },
    ],
  },
]

function changeTheme(value: boolean) {
  theme.value = value ? 'dark' : 'light'
}

function onClick(e: any) {
  console.log('click ', e)
  current.value = e.key
}
</script>

<template>
  <sue-switch
    :checked="theme === 'dark'"
    checked-children="Dark"
    un-checked-children="Light"
    @change="changeTheme"
  />
  <br>
  <br>
  <sue-menu
    :theme="theme"
    :selected-keys="[current]"
    style="width: 256px"
    :default-open-keys="['sub1']"
    mode="inline"
    :items="items"
    @click="onClick"
  />
</template>
```
### 子菜单主题
你可以通过 `theme` 属性来设置 SubMenu 的主题从而达到不同目录树下不同主题色的效果。该例子默认为根目录深色，子目录浅色效果。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { MailOutlined } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

const menuTheme = ref<'dark' | 'light'>('light')
const current = ref('1')

function changeTheme(value: boolean) {
  menuTheme.value = value ? 'dark' : 'light'
}

function onClick(e: any) {
  current.value = e.key
}

const items = computed<MenuItemType[]>(() => [
  {
    key: 'sub1',
    icon: MailOutlined,
    label: 'Navigation One',
    theme: menuTheme.value,
    children: [
      { key: '1', label: 'Option 1' },
      { key: '2', label: 'Option 2' },
      { key: '3', label: 'Option 3' },
    ],
  },
  { key: '5', label: 'Option 5' },
  { key: '6', label: 'Option 6' },
])
</script>

<template>
  <div>
    <sue-switch
      :checked="menuTheme === 'dark'"
      checked-children="Dark"
      un-checked-children="Light"
      @change="changeTheme"
    />
    <br>
    <br>
    <sue-menu
      style="width: 256px"
      :open-keys="['sub1']"
      :selected-keys="[current]"
      mode="vertical"
      theme="dark"
      :items="items"
      :get-popup-container="(node: any) => node.parentNode"
      @click="onClick"
    />
  </div>
</template>
```
### 切换菜单类型
展示动态切换模式。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import {
  AppstoreOutlined,
  CalendarOutlined,
  LinkOutlined,
  MailOutlined,
  SettingOutlined,
} from '@sue/design-web-vue'
import { h, ref } from 'vue'

const mode = ref<'vertical' | 'inline'>('inline')
const theme = ref<'dark' | 'light'>('light')

const items: MenuItemType[] = [
  {
    key: '1',
    icon: MailOutlined,
    label: 'Navigation One',
  },
  {
    key: '2',
    icon: CalendarOutlined,
    label: 'Navigation Two',
  },
  {
    key: 'sub1',
    label: 'Navigation Two',
    icon: AppstoreOutlined,
    children: [
      { key: '3', label: 'Option 3' },
      { key: '4', label: 'Option 4' },
      {
        key: 'sub1-2',
        label: 'Submenu',
        children: [
          { key: '5', label: 'Option 5' },
          { key: '6', label: 'Option 6' },
        ],
      },
    ],
  },
  {
    key: 'sub2',
    label: 'Navigation Three',
    icon: SettingOutlined,
    children: [
      { key: '7', label: 'Option 7' },
      { key: '8', label: 'Option 8' },
      { key: '9', label: 'Option 9' },
      { key: '10', label: 'Option 10' },
    ],
  },
  {
    key: 'link',
    icon: LinkOutlined,
    label: h(
      'a',
      {
        href: 'https://ant.design',
        target: '_blank',
        rel: 'noopener noreferrer',
      },
      'Antdv Next',
    ),
  },
]

function changeMode(value: boolean) {
  mode.value = value ? 'vertical' : 'inline'
}

function changeTheme(value: boolean) {
  theme.value = value ? 'dark' : 'light'
}
</script>

<template>
  <sue-switch :checked="mode === 'vertical'" @change="changeMode" />
  Change Mode
  <sue-divider type="vertical" />
  <sue-switch :checked="theme === 'dark'" @change="changeTheme" />
  Change Style
  <br>
  <br>
  <sue-menu
    style="width: 256px"
    :default-selected-keys="['1']"
    :default-open-keys="['sub1']"
    :mode="mode"
    :theme="theme"
    :items="items"
  />
</template>
```
### 标签模式（多层嵌套）
使用声明式 `sue-menu-item`、`sue-sub-menu` 编写与 `items` 结构等价的 SFC 菜单。
```vue
<script setup lang="ts">
import {
  AppstoreOutlined,
  CalendarOutlined,
  LinkOutlined,
  MailOutlined,
  SettingOutlined,
} from '@sue/design-web-vue'
import { computed, ref, shallowRef, watch } from 'vue'

const mode = ref<'vertical' | 'inline'>('inline')
const theme = ref<'dark' | 'light'>('light')
const collapsed = ref(false)
const openKeys = ref<string[]>(['sub1'])
const cachedOpenKeys = ref<string[]>(['sub1'])
const inlineCollapsed = computed(() => mode.value === 'inline' && collapsed.value)
const expandAllChecked = computed(() => !collapsed.value && openKeys.value.length > 0)

watch(openKeys, (keys) => {
  if (!collapsed.value) {
    cachedOpenKeys.value = [...keys]
  }
}, { deep: true })

function changeExpanded(value: boolean) {
  if (collapsed.value) {
    return
  }

  openKeys.value = value ? ['sub1', 'sub1-2', 'sub2'] : []
}

function changeCollapsed(value: boolean) {
  collapsed.value = value
  if (value) {
    openKeys.value = []
  }
  else {
    openKeys.value = [...cachedOpenKeys.value]
  }
}

function changeMode(value: boolean) {
  mode.value = value ? 'vertical' : 'inline'
}

function changeTheme(value: boolean) {
  theme.value = value ? 'dark' : 'light'
}
const selectedKeys = shallowRef(['1'])
</script>

<template>
  <sue-switch :checked="mode === 'vertical'" @change="changeMode" />
  Change Mode
  <sue-divider type="vertical" />
  <sue-switch :checked="collapsed" @change="changeCollapsed" />
  Inline Collapsed
  <sue-divider type="vertical" />
  <sue-switch :checked="expandAllChecked" :disabled="collapsed" @change="changeExpanded" />
  Expand All
  <sue-divider type="vertical" />
  <sue-switch :checked="theme === 'dark'" @change="changeTheme" />
  Change Style
  <br>
  <br>
  <div style="width: 256px">
    <sue-menu
      v-model:selected-keys="selectedKeys"
      v-model:open-keys="openKeys"
      :inline-collapsed="inlineCollapsed"
      :mode="mode"
      :theme="theme"
    >
      <sue-menu-item key="1">
        <template #icon>
          <MailOutlined />
        </template>
        Navigation One
      </sue-menu-item>

      <sue-menu-item key="2">
        <template #icon>
          <CalendarOutlined />
        </template>
        Navigation Two
      </sue-menu-item>

      <sue-sub-menu key="sub1">
        <template #icon>
          <AppstoreOutlined />
        </template>
        <template #title>
          Navigation Two
        </template>

        <sue-menu-item key="3">
          Option 3
        </sue-menu-item>
        <sue-menu-item key="4">
          Option 4
        </sue-menu-item>

        <sue-sub-menu key="sub1-2">
          <template #title>
            Submenu
          </template>

          <sue-menu-item key="5">
            Option 5
          </sue-menu-item>
          <sue-menu-item key="6">
            Option 6
          </sue-menu-item>
        </sue-sub-menu>
      </sue-sub-menu>

      <sue-sub-menu key="sub2">
        <template #icon>
          <SettingOutlined />
        </template>
        <template #title>
          Navigation Three
        </template>

        <sue-menu-item key="7">
          Option 7
        </sue-menu-item>
        <sue-menu-item key="8">
          Option 8
        </sue-menu-item>
        <sue-menu-item key="9">
          Option 9
        </sue-menu-item>
        <sue-menu-item key="10">
          Option 10
        </sue-menu-item>
      </sue-sub-menu>

      <sue-menu-item key="link">
        <template #icon>
          <LinkOutlined />
        </template>
        <a
          href="https://antdv-next.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Antdv Next
        </a>
      </sue-menu-item>
    </sue-menu>
  </div>
</template>
```
### 插槽渲染（items 模式）
通过 `labelRender`、`extraRender` 与 `iconRender` 插槽自定义菜单项渲染。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { ClockCircleFilled } from '@sue/design-web-vue'

const items: MenuItemType[] = [
  {
    key: 'sub1',
    label: 'Navigation One',
    children: [
      {
        key: 'g1',
        label: 'Item 1',
        type: 'group',
        children: [
          { key: '1', label: 'Option 1' },
          { key: '2', label: 'Option 2' },
        ],
      },
      {
        key: 'g2',
        label: 'Item 2',
        type: 'group',
        children: [
          { key: '3', label: 'Option 3' },
          { key: '4', label: 'Option 4' },
        ],
      },
    ],
  },
  {
    key: 'sub2',
    label: 'Navigation Two',
    children: [
      { key: '5', label: 'Option 5' },
      { key: '6', label: 'Option 6' },
      {
        key: 'sub3',
        label: 'Submenu',
        children: [
          { key: '7', label: 'Option 7' },
          { key: '8', label: 'Option 8' },
        ],
      },
    ],
  },
  {
    type: 'divider',
  },
  {
    key: 'sub4',
    label: 'Navigation Three',
    children: [
      { key: '9', label: 'Option 9' },
      { key: '10', label: 'Option 10' },
      { key: '11', label: 'Option 11' },
      { key: '12', label: 'Option 12' },
    ],
  },
  {
    key: 'grp',
    label: 'Group',
    type: 'group',
    children: [
      { key: '13', label: 'Option 13' },
      { key: '14', label: 'Option 14' },
    ],
  },
]
</script>

<template>
  <sue-menu
    style="width: 320px"
    :default-open-keys="['sub1']"
    :default-selected-keys="['1']"
    mode="inline"
    :items="items"
  >
    <template #labelRender="item">
      <span class="menu-slot-label">
        {{ item.label }}
      </span>
    </template>

    <template #extraRender="item">
      <span
        v-if="item?.key && !item?.children && item?.type !== 'group'"
        class="menu-slot-extra"
      >
        #{{ item.key }}
      </span>
    </template>

    <template #iconRender="item">
      <span v-if="item?.key" class="menu-slot-icon">
        <ClockCircleFilled />
      </span>
    </template>
  </sue-menu>
</template>

<style scoped>
.menu-slot-label {
  font-weight: 500;
}

.menu-slot-extra {
  color: #1677ff;
  font-size: 12px;
}

.menu-slot-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  font-size: 10px;
  color: #fff;
  background: #1677ff;
}
</style>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Menu 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { MenuItemType, MenuProps } from '@sue/design-web-vue'
import { useCssModule } from 'vue'

const moduleStyles = useCssModule()

const items: MenuItemType[] = [
  {
    key: 'SubMenu',
    label: 'Navigation One',
    children: [
      {
        key: 'g1',
        label: 'Item 1',
        type: 'group',
        children: [
          { key: '1', label: 'Option 1' },
          { key: '2', label: 'Option 2' },
        ],
      },
    ],
  },
  { key: 'mail', label: 'Navigation Two' },
]

const classes: MenuProps['classes'] = {
  root: moduleStyles.root,
  item: moduleStyles.item,
}

const styles: MenuProps['styles'] = {
  root: { border: '1px solid #f0f0f0', padding: '8px', borderRadius: '4px' },
  item: { color: '#1677ff' },
  subMenu: { list: { color: '#fa541c' } },
}

const stylesFn: MenuProps['styles'] = (info) => {
  const hasSub = info.props.items?.[0]
  return {
    root: {
      backgroundColor: hasSub ? 'rgba(240,249,255, 0.6)' : '#fff',
    },
  }
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-menu :classes="classes" :items="items" :styles="styles" />
    <sue-menu mode="inline" :classes="classes" :items="items" :styles="stylesFn" />
  </sue-flex>
</template>

<style module>
.root {
  border: 1px solid #f0f0f0;
  max-width: 600px;
  padding: 8px;
  border-radius: 4px;
}

.item {
  color: #1677ff;
}
</style>
```
### 自定义弹出框
使用 `popupRender` 属性自定义弹出菜单的渲染。
```vue
<script setup lang="ts">
import type { MenuItemType, MenuProps } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'
import { computed, h } from 'vue'

const { token } = theme.useToken()

const popupStyle = computed(() => ({
  padding: `${token.value.padding}px`,
  minWidth: '480px',
  background: token.value.colorBgElevated,
  borderRadius: `${token.value.borderRadiusLG}px`,
  boxShadow: token.value.boxShadowSecondary,
}))

const headerStyle = computed(() => ({
  margin: 0,
  paddingBottom: `${token.value.paddingXS}px`,
  borderBottom: `1px solid ${token.value.colorSplit}`,
}))

const cardStyle = computed(() => ({
  padding: `${token.value.paddingSM}px`,
}))

const cardItemStyle = computed(() => ({
  borderRadius: `${token.value.borderRadius}px`,
  transition: `all ${token.value.motionDurationSlow}`,
  cursor: 'pointer',
}))

function renderMenuCard(title: string, description: string) {
  return h('div', { class: 'menu-card', style: cardStyle.value }, [
    h('div', { class: 'menu-card-title' }, title),
    h('div', { class: 'menu-card-desc' }, description),
  ])
}

const menuItems = computed<MenuItemType[]>(() => [
  {
    key: 'home',
    label: 'Home',
  },
  {
    key: 'features',
    label: 'Features',
    children: [
      {
        key: 'getting-started',
        label: renderMenuCard('Getting Started', 'Quick start guide and learn the basics.'),
        class: 'menu-card-item',
        style: cardItemStyle.value,
      },
      {
        key: 'components',
        label: renderMenuCard('Components', 'Explore our component library.'),
        class: 'menu-card-item',
        style: cardItemStyle.value,
      },
      {
        key: 'templates',
        label: renderMenuCard('Templates', 'Ready-to-use template designs.'),
        class: 'menu-card-item',
        style: cardItemStyle.value,
      },
    ],
  },
  {
    key: 'resources',
    label: 'Resources',
    children: [
      {
        key: 'blog',
        label: renderMenuCard('Blog', 'Latest updates and articles.'),
        class: 'menu-card-item',
        style: cardItemStyle.value,
      },
      {
        key: 'community',
        label: renderMenuCard('Community', 'Join our developer community.'),
        class: 'menu-card-item',
        style: cardItemStyle.value,
      },
    ],
  },
])

const popupRender: MenuProps['popupRender'] = (node, info) => {
  const title = info.item.title || info.item.key
  return h('div', { class: 'menu-popup', style: popupStyle.value }, [
    h('div', { class: 'menu-popup-title', style: headerStyle.value }, title),
    node,
  ])
}

const themeConfig = {
  components: {
    Menu: {
      popupBg: '#fff',
      horizontalItemSelectedColor: '#1677ff',
      horizontalItemHoverColor: '#1677ff',
    },
  },
}
</script>

<template>
  <sue-config-provider :theme="themeConfig">
    <sue-menu mode="horizontal" :items="menuItems" :popup-render="popupRender" />
  </sue-config-provider>
</template>

<style scoped>
.menu-popup :deep(.sue-menu) {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 16px;
  row-gap: 8px;
  background: transparent;
  box-shadow: none;
  padding: 0;
}

.menu-popup :deep(.sue-menu-item) {
  height: auto;
  line-height: 1.4;
}

.menu-popup :deep(.menu-card-item) {
  padding: 0;
}

.menu-popup :deep(.menu-card-item:hover) {
  background: rgba(0, 0, 0, 0.02);
}

.menu-popup :deep(.sue-menu-title-content) {
  display: block;
}

.menu-card-title {
  font-weight: 600;
  line-height: 1.4;
}

.menu-card-desc {
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | MenuClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | MenuStylesType | - | - |
| rootClass | 根节点样式类 | string | - | - |
| defaultOpenKeys | 初始展开的 SubMenu 菜单项 key 数组 | string[] | - | - |
| defaultSelectedKeys | 初始选中的菜单项 key 数组 | string[] | - | - |
| expandIcon | 自定义展开图标 | VueNode \| ((props: SubMenuProps & { isSubMenu: boolean }) => VueNode) | - | - |
| forceSubMenuRender | 在子菜单展示之前就渲染进 DOM | boolean | false | - |
| inlineCollapsed | inline 时菜单是否收起状态 | boolean | - | - |
| inlineIndent | inline 模式的菜单缩进宽度 | number | 24 | - |
| items | 菜单内容 | ItemType[] | - | - |
| mode | 菜单类型，现在支持垂直、水平、和内嵌模式三种 | `vertical` \| `horizontal` \| `inline` | `vertical` | - |
| multiple | 是否允许多选 | boolean | false | - |
| openKeys | 当前展开的 SubMenu 菜单项 key 数组 | string[] | - | - |
| overflowedIndicator | 用于自定义 Menu 水平空间不足时的省略收缩的图标 | VueNode | `<EllipsisOutlined />` | - |
| selectable | 是否允许选中 | boolean | true | - |
| selectedKeys | 当前选中的菜单项 key 数组 | string[] | - | - |
| subMenuCloseDelay | 用户鼠标离开子菜单后关闭延时，单位：秒 | number | 0.1 | - |
| subMenuOpenDelay | 用户鼠标进入子菜单后开启延时，单位：秒 | number | 0 | - |
| theme | 主题颜色 | `light` \| `dark` | `light` | - |
| triggerSubMenuAction | SubMenu 展开/关闭的触发行为 | `hover` \| `click` | `hover` | - |
| getPopupContainer | 菜单弹出层渲染容器，默认渲染到 body | (triggerNode: HTMLElement) => HTMLElement |  => document.body | - |
| itemIcon | 自定义菜单项图标渲染 | (props: MenuItemProps & RenderIconInfo) => any | - | - |
| labelRender | 自定义菜单项标签渲染 | (item: RenderItem) => any | - | - |
| iconRender | 自定义菜单项图标渲染（items 模式） | (item: RenderItem) => any | - | - |
| extraRender | 自定义菜单项额外内容渲染 | (item: RenderItem) => any | - | - |
| popupRender | 自定义子菜单的弹出框 | (node: VueNode, info: { item: SubMenuProps; keys: string[] }) => VueNode | - | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| click | 点击 MenuItem 调用此函数 | (info: MenuInfo) => void | - |
| select | 被选中时调用 | (info: SelectInfo) => void | - |
| deselect | 取消选中时调用，仅在 multiple 生效 | (info: SelectInfo) => void | - |
| openChange | SubMenu 展开/关闭的回调 | (openKeys: string[]) => void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| expandIcon | 自定义展开图标 |  => any | - |
| labelRender | 自定义菜单项标签 | (item: RenderItem) => any | - |
| iconRender | 自定义菜单项图标（items 模式） | (item: RenderItem) => any | - |
| extraRender | 自定义菜单项额外内容 | (item: RenderItem) => any | - |
| itemIcon | 自定义菜单项图标 | (props: MenuItemProps & RenderIconInfo) => any | - |

### 方法 {#methods}

| 方法 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| menu | Menu 实例 | VcMenuRef \| null | - |
| focus | 聚焦菜单 | (options?: FocusOptions) => void | - |

## 类型 {#types}

### ItemType {#itemtype}

> type ItemType = MenuItemType | SubMenuType | MenuItemGroupType | MenuDividerType | null;

#### MenuItemType

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| danger | 展示错误状态样式 | boolean | false | - |
| disabled | 是否禁用 | boolean | false | - |
| extra | 额外节点 | VueNode | - | - |
| icon | 菜单图标 | VueNode | - | - |
| key | item 的唯一标志 | string | - | - |
| label | 菜单项标题 | VueNode | - | - |
| title | 设置收缩时展示的悬浮标题 | string | - | - |

#### SubMenuType

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| children | 子菜单的菜单项 | ItemType[] | - | - |
| disabled | 是否禁用 | boolean | false | - |
| icon | 菜单图标 | VueNode | - | - |
| key | 唯一标志 | string | - | - |
| label | 菜单项标题 | VueNode | - | - |
| popupOffset | 子菜单偏移量，`mode="inline"` 时无效 | [number, number] | - | - |
| onTitleClick | 点击子菜单标题 | (info: { key: string; domEvent: MouseEvent }) => void | - | - |
| theme | 设置子菜单的主题，默认从 Menu 上继承 | `light` \| `dark` | - | - |
| popupRender | 自定义当前子菜单的弹出框 | (node: VueNode, info: { item: SubMenuProps; keys: string[] }) => VueNode | - | - |

#### MenuItemGroupType

定义类型为 `group` 时，会作为分组处理:

```ts
const groupItem = {
  type: 'group', // Must have
  label: 'My Group',
  children: [],
}
```

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| children | 分组的菜单项 | MenuItemType[] | - | - |
| label | 分组标题 | VueNode | - | - |

#### MenuDividerType

菜单项分割线，只用在弹出菜单内，需要定义类型为 `divider`：

```ts
const dividerItem = {
  type: 'divider', // Must have
}
```

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| dashed | 是否虚线 | boolean | false | - |

## FAQ

### 为何 Menu 的子元素会渲染两次？ {#faq-render-twice}

Menu 通过[二次渲染]收集嵌套结构信息以支持 HOC 的结构。合并成一个推导结构会使得逻辑变得十分复杂，欢迎 PR 以协助改进该设计。

### 在 Flex 布局中，Menu 没有按照预期响应式省略菜单？ {#faq-flex-layout}

Menu 初始化时会先全部渲染，然后根据宽度裁剪内容。当处于 Flex 布局中，你需要告知其预期宽度为响应式宽度（[在线 Demo](https://codesandbox.io/s/ding-bu-dao-hang-antd-4-21-7-forked-5e3imy?file=/demo.js)）：

```html
<div style="display: flex;">
  <div style="flex: none;">Some Content</div>
  <sue-menu style="min-width: 0; flex: auto;" />
</div>
```

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Menu"></ComponentTokenTable>

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
