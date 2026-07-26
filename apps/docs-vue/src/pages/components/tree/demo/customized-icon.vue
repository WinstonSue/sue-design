<docs lang="zh-CN">
可以针对不同的节点定制图标。
</docs>

<docs lang="en-US">
You can customize icons for different nodes.
</docs>

<script lang="ts" setup>
import type { TreeDataNode } from '@sue/design-web-vue'
import { DownOutlined, FrownFilled, FrownOutlined, MehOutlined, SmileOutlined } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const treeData: TreeDataNode[] = [
  {
    title: 'parent 1',
    key: '0-0',
    icon: h(SmileOutlined),
    children: [
      {
        title: 'leaf',
        key: '0-0-0',
        icon: h(MehOutlined),
      },
      {
        title: 'leaf',
        key: '0-0-1',
        icon: ({ selected }: TreeDataNode) => (selected ? h(FrownFilled) : h(FrownOutlined)),
      },
    ],
  },
]
const selectedKeys = ref(['0-0-0'])
</script>

<template>
  <sue-tree v-model:selected-keys="selectedKeys" show-icon default-expand-all :tree-data="treeData">
    <template #switcherIcon>
      <DownOutlined />
    </template>
  </sue-tree>
</template>
