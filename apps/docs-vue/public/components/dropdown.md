# Dropdown

## When To Use

When there are more than a few options to choose from, you can wrap them in a `Dropdown`. By hovering or clicking on the trigger, a dropdown menu will appear, which allows you to choose an option and execute the relevant action.

## Examples

### Basic
The most basic dropdown menu.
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
### Extra node
The dropdown menu with shortcut.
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
### Placement
Support 6 placements.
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
### Arrow
You could display an arrow.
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
### Other elements
Divider and disabled menu item.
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
### Arrow pointing at the center
Set `arrow` with `pointAtCenter: true`, the arrow will point to the center of the target element.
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
### Trigger mode
The default trigger mode is `hover`, you can change it to `click`.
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
### Click event
An event will be triggered when you click menu items, in which you can make different operations according to item's key.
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
### Button with dropdown menu
A button is on the left, and a related functional menu is on the right. You can set the icon property to modify the icon of right.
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
### Custom dropdown
Customize the dropdown menu via `popupRender`. If you don't need the Menu content, use the Popover component directly.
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
### Cascading menu
The menu has multiple levels.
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
### The way of hiding menu
The default is to close the menu when you click on menu items, this feature can be turned off.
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
### Context Menu
The default trigger mode is `hover`, you can change it to `contextMenu`. The pop-up menu position will follow the right-click position.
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
### Loading
A loading indicator can be added to a button by setting the `loading` property.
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
### Selectable Menu
Configure the `selectable` property in `menu` to enable selectable ability.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of the Dropdown by passing objects/functions through `classes` and `styles`.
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

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Customize class for each semantic structure inside the Dropdown component. Supports object or function | DropdownClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the Dropdown component. Supports object or function | DropdownStylesType | - | - |
| menu | The menu props | MenuProps & &#123; activeKey?: VcMenuProps['activeKey'], onClick?: MenuEmits['click'] &#125; | - | - |
| autoFocus | Focus the first menu item when opened | boolean | - | - |
| arrow | Whether the dropdown arrow should be visible. Supports `pointAtCenter` | boolean \| DropdownArrowOptions | false | - |
| trigger | The trigger mode which executes the dropdown action. Note that hover can't be used on touchscreens | ('click' \| 'hover' \| 'contextmenu')[] | ['hover'] | - |
| popupRender | Customize popup content | (menu: VueNode) =&gt; VueNode | - | - |
| open | Whether the dropdown menu is currently open | boolean | - | - |
| disabled | Whether the dropdown menu is disabled | boolean | - | - |
| destroyOnHidden | Whether destroy dropdown when hidden | boolean | false | - |
| align | Popup align config | AlignType | - | - |
| getPopupContainer | To set the container of the dropdown menu. The default is to create a div element in body, but you can reset it to the scrolling area and make a relative reposition. [Example on CodePen](https://codepen.io/afc163/pen/zEjNOy?editors=0010) | (triggerNode: HTMLElement) =&gt; HTMLElement |  =&gt; document.body | - |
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

Dropdown also supports Menu slots (such as `labelRender`) via the Dropdown slots.

## Note

Please ensure that the child node of `Dropdown` accepts `mouseenter`, `mouseleave`, `focus`, `click` events.

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Dropdown" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.

## FAQ

### How to prevent Dropdown from being squeezed when it exceeds the screen horizontally? {#faq-dropdown-squeezed}

You can use `width: max-content` style to handle this. ref [#43025].
