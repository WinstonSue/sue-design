<docs lang="zh-CN">
设置 `arrow` 并指定 `pointAtCenter: true` 后，箭头将指向目标元素的中心。
</docs>

<docs lang="en-US">
Set `arrow` with `pointAtCenter: true`, the arrow will point to the center of the target element.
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
      <yc-dropdown :menu="{ items }" placement="bottomLeft" :arrow="{ pointAtCenter: true }">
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
      <yc-dropdown :menu="{ items }" placement="bottom" :arrow="{ pointAtCenter: true }">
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
      <yc-dropdown :menu="{ items }" placement="bottomRight" :arrow="{ pointAtCenter: true }">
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
      <yc-dropdown :menu="{ items }" placement="topLeft" :arrow="{ pointAtCenter: true }">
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
      <yc-dropdown :menu="{ items }" placement="top" :arrow="{ pointAtCenter: true }">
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
      <yc-dropdown :menu="{ items }" placement="topRight" :arrow="{ pointAtCenter: true }">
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
