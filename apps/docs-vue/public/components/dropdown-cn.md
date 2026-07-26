# Dropdown

## 何时使用 {#when-to-use}

当页面上的操作命令过多时，用此组件可以收纳操作元素。点击或移入触点，会出现一个下拉菜单。可在列表中进行选择，并执行相应的命令。

- 用于收罗一组命令操作。
- Select 用于选择，而 Dropdown 是命令集合。

## 代码演示 {#examples}

### 基本
最简单的下拉菜单。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined, SmileOutlined } from '@sue/design-web-vue'

const items: MenuItemType[] = [
  {
    key: '1',
    label: '1st menu item',
  },
  {
    key: '2',
    label: '2nd menu item (disabled)',
    icon: SmileOutlined,
    disabled: true,
  },
  {
    key: '3',
    label: '3rd menu item (disabled)',
    disabled: true,
  },
  {
    key: '4',
    danger: true,
    label: 'a danger item',
  },
]
const href: Record<string, string> = {
  1: 'https://www.antgroup.com',
  2: 'https://www.aliyun.com',
  3: 'https://www.luohanacademy.com',
}
</script>

<template>
  <sue-dropdown :menu="{ items }">
    <a @click.prevent>
      <sue-space>
        Hover me
        <DownOutlined />
      </sue-space>
    </a>
    <template #labelRender="item">
      <template v-if="item && ['1', '2', '3'].includes(item.key as string)">
        <a target="_blank" rel="noopener noreferrer" :href="href[item.key as string]">
          {{ item?.label }}
        </a>
      </template>
    </template>
  </sue-dropdown>
</template>
```
### 额外节点
带有快捷方式的下拉菜单。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined, SettingOutlined } from '@sue/design-web-vue'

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
    icon: SettingOutlined,
    extra: '⌘S',
  },
]
</script>

<template>
  <sue-dropdown :menu="{ items }">
    <a @click.prevent>
      <sue-space>
        Hover me
        <DownOutlined />
      </sue-space>
    </a>
  </sue-dropdown>
</template>
```
### 弹出位置
支持 6 个弹出位置。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'

const items: MenuItemType[] = [
  {
    key: '1',
    label: '1st menu item',
  },
  {
    key: '2',
    label: '2nd menu item',
  },
  {
    key: '3',
    label: '3rd menu item',
  },
]

const href: Record<string, string> = {
  1: 'https://www.antgroup.com',
  2: 'https://www.aliyun.com',
  3: 'https://www.luohanacademy.com',
}
</script>

<template>
  <sue-space direction="vertical">
    <sue-space wrap>
      <sue-dropdown :menu="{ items }" placement="bottomLeft">
        <sue-button>bottomLeft</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
      <sue-dropdown :menu="{ items }" placement="bottom">
        <sue-button>bottom</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
      <sue-dropdown :menu="{ items }" placement="bottomRight">
        <sue-button>bottomRight</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
    </sue-space>
    <sue-space wrap>
      <sue-dropdown :menu="{ items }" placement="topLeft">
        <sue-button>topLeft</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
      <sue-dropdown :menu="{ items }" placement="top">
        <sue-button>top</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
      <sue-dropdown :menu="{ items }" placement="topRight">
        <sue-button>topRight</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
    </sue-space>
  </sue-space>
</template>
```
### 箭头
可以展示一个箭头。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'

const items: MenuItemType[] = [
  {
    key: '1',
    label: '1st menu item',
  },
  {
    key: '2',
    label: '2nd menu item',
  },
  {
    key: '3',
    label: '3rd menu item',
  },
]

const href: Record<string, string> = {
  1: 'https://www.antgroup.com',
  2: 'https://www.aliyun.com',
  3: 'https://www.luohanacademy.com',
}
</script>

<template>
  <sue-space direction="vertical">
    <sue-space wrap>
      <sue-dropdown :menu="{ items }" placement="bottomLeft" arrow>
        <sue-button>bottomLeft</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
      <sue-dropdown :menu="{ items }" placement="bottom" arrow>
        <sue-button>bottom</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
      <sue-dropdown :menu="{ items }" placement="bottomRight" arrow>
        <sue-button>bottomRight</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
    </sue-space>
    <sue-space wrap>
      <sue-dropdown :menu="{ items }" placement="topLeft" arrow>
        <sue-button>topLeft</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
      <sue-dropdown :menu="{ items }" placement="top" arrow>
        <sue-button>top</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
      <sue-dropdown :menu="{ items }" placement="topRight" arrow>
        <sue-button>topRight</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
    </sue-space>
  </sue-space>
</template>
```
### 其他元素
分割线和不可用菜单项。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'

const items: MenuItemType[] = [
  {
    label: '1st menu item',
    key: '0',
  },
  {
    label: '2nd menu item',
    key: '1',
  },
  {
    type: 'divider',
  },
  {
    label: '3rd menu item (disabled)',
    key: '3',
    disabled: true,
  },
]

const href: Record<string, string> = {
  0: 'https://www.antgroup.com',
  1: 'https://www.aliyun.com',
}
</script>

<template>
  <sue-dropdown :menu="{ items }">
    <a @click.prevent>
      <sue-space>
        Hover me
        <DownOutlined />
      </sue-space>
    </a>
    <template #labelRender="item">
      <a
        v-if="item && ['0', '1'].includes(item.key as string)"
        target="_blank"
        rel="noopener noreferrer"
        :href="href[item.key as string]"
      >
        {{ item?.label }}
      </a>
    </template>
  </sue-dropdown>
</template>
```
### 箭头指向
设置 `arrow` 并指定 `pointAtCenter: true` 后，箭头将指向目标元素的中心。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'

const items: MenuItemType[] = [
  {
    key: '1',
    label: '1st menu item',
  },
  {
    key: '2',
    label: '2nd menu item',
  },
  {
    key: '3',
    label: '3rd menu item',
  },
]

const href: Record<string, string> = {
  1: 'https://www.antgroup.com',
  2: 'https://www.aliyun.com',
  3: 'https://www.luohanacademy.com',
}
</script>

<template>
  <sue-space direction="vertical">
    <sue-space wrap>
      <sue-dropdown :menu="{ items }" placement="bottomLeft" :arrow="{ pointAtCenter: true }">
        <sue-button>bottomLeft</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
      <sue-dropdown :menu="{ items }" placement="bottom" :arrow="{ pointAtCenter: true }">
        <sue-button>bottom</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
      <sue-dropdown :menu="{ items }" placement="bottomRight" :arrow="{ pointAtCenter: true }">
        <sue-button>bottomRight</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
    </sue-space>
    <sue-space wrap>
      <sue-dropdown :menu="{ items }" placement="topLeft" :arrow="{ pointAtCenter: true }">
        <sue-button>topLeft</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
      <sue-dropdown :menu="{ items }" placement="top" :arrow="{ pointAtCenter: true }">
        <sue-button>top</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
      <sue-dropdown :menu="{ items }" placement="topRight" :arrow="{ pointAtCenter: true }">
        <sue-button>topRight</sue-button>
        <template #labelRender="item">
          <a
            v-if="item && ['1', '2', '3'].includes(item.key as string)"
            target="_blank"
            rel="noopener noreferrer"
            :href="href[item.key as string]"
          >
            {{ item?.label }}
          </a>
        </template>
      </sue-dropdown>
    </sue-space>
  </sue-space>
</template>
```
### 触发方式
默认是移入触发菜单，可以点击触发。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'

const items: MenuItemType[] = [
  {
    label: '1st menu item',
    key: '0',
  },
  {
    label: '2nd menu item',
    key: '1',
  },
  {
    type: 'divider',
  },
  {
    label: '3rd menu item',
    key: '3',
  },
]

const href: Record<string, string> = {
  0: 'https://www.antgroup.com',
  1: 'https://www.aliyun.com',
}
</script>

<template>
  <sue-dropdown :menu="{ items }" :trigger="['click']">
    <a @click.prevent>
      <sue-space>
        Click me
        <DownOutlined />
      </sue-space>
    </a>
    <template #labelRender="item">
      <a
        v-if="item && ['0', '1'].includes(item.key as string)"
        target="_blank"
        rel="noopener noreferrer"
        :href="href[item.key as string]"
      >
        {{ item?.label }}
      </a>
    </template>
  </sue-dropdown>
</template>
```
### 触发事件
点击菜单项后会触发事件，用户可以通过相应的菜单项 key 进行不同的操作。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'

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
</script>

<template>
  <ContextHolder />
  <sue-dropdown :menu="{ items }" @menu-click="onClick">
    <a @click.prevent>
      <sue-space>
        Hover me, Click menu item
        <DownOutlined />
      </sue-space>
    </a>
  </sue-dropdown>
</template>
```
### 带下拉框的按钮
左边是按钮，右边是额外的相关功能菜单。可设置 `icon` 属性来修改右边的图标。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined, EllipsisOutlined, UserOutlined } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'

const [messageApi, ContextHolder] = message.useMessage()

function handleButtonClick(e: MouseEvent) {
  messageApi.info('Click on left button.')
  console.log('click left button', e)
}

function handleMenuClick(e: any) {
  messageApi.info('Click on menu item.')
  console.log('click', e)
}

const items: MenuItemType[] = [
  {
    label: '1st menu item',
    key: '1',
    icon: UserOutlined,
  },
  {
    label: '2nd menu item',
    key: '2',
    icon: UserOutlined,
  },
  {
    label: '3rd menu item',
    key: '3',
    icon: UserOutlined,
    danger: true,
  },
  {
    label: '4rd menu item',
    key: '4',
    icon: UserOutlined,
    danger: true,
    disabled: true,
  },
]

const menuProps = {
  items,
  onClick: handleMenuClick,
}
</script>

<template>
  <ContextHolder />
  <sue-space wrap>
    <sue-space-compact>
      <sue-button @click="handleButtonClick">
        Dropdown
      </sue-button>
      <sue-dropdown :menu="menuProps" placement="bottomRight">
        <sue-button>
          <template #icon>
            <EllipsisOutlined />
          </template>
        </sue-button>
      </sue-dropdown>
    </sue-space-compact>

    <sue-space-compact>
      <sue-button @click="handleButtonClick">
        Dropdown
      </sue-button>
      <sue-dropdown :menu="menuProps" placement="bottomRight">
        <sue-button>
          <template #icon>
            <UserOutlined />
          </template>
        </sue-button>
      </sue-dropdown>
    </sue-space-compact>

    <sue-space-compact>
      <sue-button disabled @click="handleButtonClick">
        Dropdown
      </sue-button>
      <sue-dropdown :menu="menuProps" placement="bottomRight" disabled>
        <sue-button disabled>
          <template #icon>
            <EllipsisOutlined />
          </template>
        </sue-button>
      </sue-dropdown>
    </sue-space-compact>

    <sue-space-compact>
      <sue-tooltip title="tooltip">
        <sue-button @click="handleButtonClick">
          With Tooltip
        </sue-button>
      </sue-tooltip>
      <sue-dropdown :menu="menuProps" placement="bottomRight">
        <sue-button loading />
      </sue-dropdown>
    </sue-space-compact>

    <sue-dropdown :menu="menuProps">
      <sue-button icon-placement="end" @click="handleButtonClick">
        <template #icon>
          <DownOutlined />
        </template>
        Button
      </sue-button>
    </sue-dropdown>

    <sue-space-compact>
      <sue-button danger @click="handleButtonClick">
        Danger
      </sue-button>
      <sue-dropdown :menu="menuProps" placement="bottomRight">
        <sue-button danger>
          <template #icon>
            <EllipsisOutlined />
          </template>
        </sue-button>
      </sue-dropdown>
    </sue-space-compact>
  </sue-space>
</template>
```
### 扩展菜单
使用 `popupRender` 对下拉菜单进行自由扩展。如果你并不需要 Menu 内容，请直接使用 Popover 组件。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'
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

const href: Record<string, string> = {
  1: 'https://www.antgroup.com',
  2: 'https://www.aliyun.com',
  3: 'https://www.luohanacademy.com',
}

const { token } = theme.useToken()

const contentStyle = computed(() => ({
  backgroundColor: token.value.colorBgElevated,
  borderRadius: token.value.borderRadiusLG,
  boxShadow: token.value.boxShadowSecondary,
}))

const menuStyle = {
  boxShadow: 'none',
}
</script>

<template>
  <sue-dropdown :menu="{ items }">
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
    <a @click.prevent>
      <sue-space>
        Hover me
        <DownOutlined />
      </sue-space>
    </a>
    <template #labelRender="item">
      <template v-if="item && ['1', '2', '3'].includes(item.key as string)">
        <a target="_blank" rel="noopener noreferrer" :href="href[item.key as string]">
          {{ item?.label }}
        </a>
      </template>
    </template>
  </sue-dropdown>
</template>
```
### 多级菜单
传入的菜单里有多个层级。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'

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
</script>

<template>
  <sue-dropdown :menu="{ items }">
    <a @click.prevent>
      <sue-space>
        Cascading menu
        <DownOutlined />
      </sue-space>
    </a>
  </sue-dropdown>
</template>
```
### 菜单隐藏方式
默认是点击关闭菜单，可以关闭此功能。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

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
</script>

<template>
  <sue-dropdown
    :menu="{ items, onClick: handleMenuClick }"
    :open="open"
    @open-change="handleOpenChange"
  >
    <a @click.prevent>
      <sue-space>
        Hover me
        <DownOutlined />
      </sue-space>
    </a>
  </sue-dropdown>
</template>
```
### 右键菜单
默认是移入触发菜单，可以点击鼠标右键触发。弹出菜单位置会跟随右键点击位置变动。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'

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
  <sue-dropdown :menu="{ items }" :trigger="['contextmenu']">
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
  </sue-dropdown>
</template>
```
### 加载中状态
添加 `loading` 属性即可让按钮处于加载状态，最后两个按钮演示点击后进入加载状态。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined, EllipsisOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const items: MenuItemType[] = [
  {
    label: 'Submit and continue',
    key: '1',
  },
]

const loadings = ref<boolean[]>([])

function enterLoading(index: number) {
  const nextLoadings = [...loadings.value]
  nextLoadings[index] = true
  loadings.value = nextLoadings
  setTimeout(() => {
    const resetLoadings = [...loadings.value]
    resetLoadings[index] = false
    loadings.value = resetLoadings
  }, 6000)
}
</script>

<template>
  <sue-space direction="vertical">
    <sue-space-compact>
      <sue-button type="primary" loading>
        Submit
      </sue-button>
      <sue-dropdown :menu="{ items }">
        <sue-button type="primary">
          <template #icon>
            <EllipsisOutlined />
          </template>
        </sue-button>
      </sue-dropdown>
    </sue-space-compact>
    <sue-space-compact size="small">
      <sue-button type="primary" loading>
        Submit
      </sue-button>
      <sue-dropdown :menu="{ items }">
        <sue-button type="primary">
          <template #icon>
            <EllipsisOutlined />
          </template>
        </sue-button>
      </sue-dropdown>
    </sue-space-compact>
    <sue-space-compact>
      <sue-button type="primary" :loading="loadings[0]" @click="enterLoading(0)">
        Submit
      </sue-button>
      <sue-dropdown :menu="{ items }">
        <sue-button type="primary">
          <template #icon>
            <EllipsisOutlined />
          </template>
        </sue-button>
      </sue-dropdown>
    </sue-space-compact>
    <sue-space-compact>
      <sue-button :loading="loadings[1]" @click="enterLoading(1)">
        Submit
      </sue-button>
      <sue-dropdown :menu="{ items }">
        <sue-button>
          <template #icon>
            <DownOutlined />
          </template>
        </sue-button>
      </sue-dropdown>
    </sue-space-compact>
  </sue-space>
</template>
```
### 菜单可选选择
添加 `menu` 中的 `selectable` 属性可以开启选择能力。
```vue
<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'

const items: MenuItemType[] = [
  {
    key: '1',
    label: 'Item 1',
  },
  {
    key: '2',
    label: 'Item 2',
  },
  {
    key: '3',
    label: 'Item 3',
  },
]
</script>

<template>
  <sue-dropdown
    :menu="{
      items,
      selectable: true,
      defaultSelectedKeys: ['3'],
    }"
  >
    <a>
      <sue-space>
        Selectable
        <DownOutlined />
      </sue-space>
    </a>
  </sue-dropdown>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Dropdown 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { DropdownProps, MenuItemType } from '@sue/design-web-vue'
import { DownOutlined, LogoutOutlined, SettingOutlined } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'

const { token } = theme.useToken()

const items: MenuItemType[] = [
  {
    key: '1',
    label: 'Profile',
  },
  {
    key: '2',
    label: 'Settings',
    icon: SettingOutlined,
  },
  {
    type: 'divider',
  },
  {
    key: '3',
    label: 'Logout',
    icon: LogoutOutlined,
    danger: true,
  },
]

const classes: DropdownProps['classes'] = {
  root: 'demo-dropdown-root',
}

const objectStyles: DropdownProps['styles'] = {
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

const functionStyles: DropdownProps['styles'] = (info) => {
  const isClick = info.props.trigger?.includes('click')
  if (isClick) {
    return {
      root: {
        borderColor: '#1890ff',
        borderRadius: '8px',
      },
    }
  }
  return {}
}

const sharedProps: DropdownProps = {
  menu: { items },
  placement: 'bottomLeft',
  classes,
}
</script>

<template>
  <sue-flex gap="middle" wrap="wrap">
    <sue-space direction="vertical" size="large">
      <sue-dropdown v-bind="sharedProps" :styles="objectStyles">
        <sue-button>
          <sue-space>
            Object Style
            <DownOutlined />
          </sue-space>
        </sue-button>
      </sue-dropdown>

      <sue-dropdown v-bind="sharedProps" :styles="functionStyles" :trigger="['click']">
        <sue-button type="primary">
          <sue-space>
            Function Style
            <DownOutlined />
          </sue-space>
        </sue-button>
      </sue-dropdown>
    </sue-space>
  </sue-flex>
</template>

<style>
.demo-dropdown-root {
  background-color: v-bind('token.colorFillAlter');
  border: 1px solid v-bind('token.colorBorder');
  border-radius: v-bind('`${token.borderRadius}px`');
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义 Dropdown 组件内部各语义化结构的 class，支持对象或函数 | DropdownClassNamesType | - | - |
| styles | 用于自定义 Dropdown 组件内部各语义化结构的行内 style，支持对象或函数 | DropdownStylesType | - | - |
| menu | 菜单配置项 | MenuProps & &#123; activeKey?: VcMenuProps['activeKey'], onClick?: MenuEmits['click'] &#125; | - | - |
| autoFocus | 打开后自动聚焦首个菜单项 | boolean | - | - |
| arrow | 下拉框箭头是否显示，可配置 `pointAtCenter` | boolean \| DropdownArrowOptions | false | - |
| trigger | 触发下拉的行为，移动端不支持 hover | ('click' \| 'hover' \| 'contextmenu')[] | ['hover'] | - |
| popupRender | 自定义弹出框内容 | (menu: VueNode) =&gt; VueNode | - | - |
| open | 菜单是否显示 | boolean | - | - |
| disabled | 菜单是否禁用 | boolean | - | - |
| destroyOnHidden | 关闭后是否销毁 Dropdown | boolean | false | - |
| align | 对齐配置 | AlignType | - | - |
| getPopupContainer | 菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位。[示例](https://codepen.io/afc163/pen/zEjNOy?editors=0010) | (triggerNode: HTMLElement) =&gt; HTMLElement |  =&gt; document.body | - |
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

Dropdown 会透传 Menu 的插槽（例如 `labelRender`）。

## 注意 {#note}

请确保 `Dropdown` 的子元素能接受 `mouseenter`、`mouseleave`、`focus`、`click` 事件。

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Dropdown" />

参考 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。

## FAQ

### Dropdown 在水平方向超出屏幕时会被挤压该怎么办？ {#faq-dropdown-squeezed}

你可以通过 `width: max-content` 来解决这个问题，参考 [#43025]。
