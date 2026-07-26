<docs lang="zh-CN">
双击拖拽条 Splitter.Panel 重置为默认大小。
</docs>

<docs lang="en-US">
Double-click the dragger to reset the Splitter.Panel to its default size.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const defaultSizes = ['30%', '40%', '30%']
const sizes = ref<(number | string)[]>([...defaultSizes])

function handleResize(newSizes: number[]) {
  sizes.value = newSizes
}

function handleDoubleClick() {
  sizes.value = [...defaultSizes]
}
</script>

<template>
  <yc-splitter
    style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)"
    @resize="handleResize"
    @dragger-double-click="handleDoubleClick"
  >
    <yc-splitter-panel :size="sizes[0]">
      <yc-flex justify="center" align="center" style="height: 100%">
        <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Panel 1
        </yc-editable-text>
      </yc-flex>
    </yc-splitter-panel>

    <yc-splitter-panel :size="sizes[1]">
      <yc-flex justify="center" align="center" style="height: 100%">
        <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Panel 2
        </yc-editable-text>
      </yc-flex>
    </yc-splitter-panel>

    <yc-splitter-panel :size="sizes[2]">
      <yc-flex justify="center" align="center" style="height: 100%">
        <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Panel 3
        </yc-editable-text>
      </yc-flex>
    </yc-splitter-panel>
  </yc-splitter>
</template>
