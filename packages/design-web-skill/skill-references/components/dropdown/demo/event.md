# Click event

## Description (en-US)

An event will be triggered when you click menu items, in which you can make different operations according to item's key.

## Source

```vue
<script setup lang="ts">
import type { MenuItemType } from '@ylib/design-web'
import { DownOutlined } from '@ylib/design-web'
import { message } from '@ylib/design-web'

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
  <yc-dropdown :menu="{ items }" @menu-click="onClick">
    <a @click.prevent>
      <yc-space>
        Hover me, Click menu item
        <DownOutlined />
      </yc-space>
    </a>
  </yc-dropdown>
</template>
```
