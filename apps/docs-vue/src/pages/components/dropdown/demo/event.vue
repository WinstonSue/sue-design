<docs lang="zh-CN">
点击菜单项后会触发事件，用户可以通过相应的菜单项 key 进行不同的操作。
</docs>

<docs lang="en-US">
An event will be triggered when you click menu items, in which you can make different operations according to item's key.
</docs>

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
