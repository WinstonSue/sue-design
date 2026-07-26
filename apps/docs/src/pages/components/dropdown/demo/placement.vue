<docs lang="zh-CN">
支持 6 个弹出位置。
</docs>

<docs lang="en-US">
Support 6 placements.
</docs>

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
  <yc-space direction="vertical">
    <yc-space wrap>
      <yc-dropdown :menu="{ items }" placement="bottomLeft">
        <yc-button>bottomLeft</yc-button>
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
      </yc-dropdown>
      <yc-dropdown :menu="{ items }" placement="bottom">
        <yc-button>bottom</yc-button>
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
      </yc-dropdown>
      <yc-dropdown :menu="{ items }" placement="bottomRight">
        <yc-button>bottomRight</yc-button>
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
      </yc-dropdown>
    </yc-space>
    <yc-space wrap>
      <yc-dropdown :menu="{ items }" placement="topLeft">
        <yc-button>topLeft</yc-button>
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
      </yc-dropdown>
      <yc-dropdown :menu="{ items }" placement="top">
        <yc-button>top</yc-button>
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
      </yc-dropdown>
      <yc-dropdown :menu="{ items }" placement="topRight">
        <yc-button>topRight</yc-button>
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
      </yc-dropdown>
    </yc-space>
  </yc-space>
</template>
