<docs lang="zh-CN">
可以针对不同的节点定制图标。
</docs>

<docs lang="en-US">
You can customize icons for different nodes.
</docs>

<script lang="ts" setup>
import { ChevronDown, Frown, Meh, Smile } from '@lucide/vue'
import type { TreeDataNode } from '@w-sue/design-web-vue'

import { h, ref } from 'vue'

const treeData: TreeDataNode[] = [
  {
    title: 'parent 1',
    key: '0-0',
    icon: h(Smile),
    children: [
      {
        title: 'leaf',
        key: '0-0-0',
        icon: h(Meh),
      },
      {
        title: 'leaf',
        key: '0-0-1',
        icon: ({ selected }: TreeDataNode) => (selected ? h(Frown) : h(Frown)),
      },
    ],
  },
]
const selectedKeys = ref(['0-0-0'])
</script>

<template>
  <sue-tree v-model:selected-keys="selectedKeys" show-icon default-expand-all :tree-data="treeData">
    <template #switcherIcon>
      <ChevronDown  />
    </template>
  </sue-tree>
</template>
