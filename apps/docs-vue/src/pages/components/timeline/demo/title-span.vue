<docs lang="zh-CN">
使用 `titleSpan` 设置标题占比空间。
</docs>

<docs lang="en-US">
Use `titleSpan` to set the title span space.
</docs>

<script lang="ts" setup>
const items = [
  { title: '05:10', content: 'Create a services' },
  { title: '09:03', content: 'Solve initial network problems' },
  { content: 'Technical testing' },
  { title: '11:28', content: 'Network problems being solved' },
]
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-editable-text :level="5" :style="{ margin: 0 }">
      titleSpan = 100px
    </yc-editable-text>
    <yc-timeline :items="items" title-span="100px" />
    <yc-editable-text :level="5" :style="{ margin: 0 }">
      titleSpan = 25%
    </yc-editable-text>
    <yc-timeline :items="items" title-span="25%" />
    <yc-editable-text :level="5" :style="{ margin: 0 }">
      titleSpan = 18, mode = end
    </yc-editable-text>
    <yc-timeline :items="items" :title-span="18" mode="end" />
  </yc-flex>
</template>
