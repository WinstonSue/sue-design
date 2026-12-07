<docs lang="zh-CN">
大数据展示。
</docs>

<docs lang="en-US">
Plenty of tree nodes.
</docs>

<script setup lang="ts">
import type { TreeDataNode } from '@w-sue/design-web-vue'

const treeData: TreeDataNode[] = []

for (let i = 0; i < 100; i += 1) {
  const children: TreeDataNode[] = []

  for (let j = 0; j < 100; j += 1) {
    children.push({
      title: `child ${i}-${j}`,
      key: `l-${i}-${j}`,
    })
  }

  treeData.push({
    title: `parent ${i}`,
    key: `l-${i}`,
    children,
  })
}
</script>

<template>
  <sue-tree default-expand-all :height="400" :tree-data="treeData" />
</template>
