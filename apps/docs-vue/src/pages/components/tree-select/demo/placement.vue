<docs lang="zh-CN">
可以通过 `placement` 手动指定弹出的位置。
</docs>

<docs lang="en-US">
You can manually specify the position of the popup via `placement`.
</docs>

<script setup lang="ts">
import type { TreeSelectProps } from '@sue/design-web-vue'
import { ref, shallowRef } from 'vue'

type Placement = NonNullable<TreeSelectProps['placement']>

const placement = shallowRef<Placement>('topLeft')
const value = ref<string>()

const treeData = [
  {
    value: 'parent 1',
    title: 'parent 1',
    children: [
      {
        value: 'parent 1-0',
        title: 'parent 1-0',
        children: [
          {
            value: 'leaf1',
            title: 'leaf1',
          },
          {
            value: 'leaf2',
            title: 'leaf2',
          },
        ],
      },
      {
        value: 'parent 1-1',
        title: 'parent 1-1',
        children: [
          {
            value: 'leaf3',
            title: 'leaf3',
          },
        ],
      },
    ],
  },
]
</script>

<template>
  <yc-radio-group v-model:value="placement">
    <yc-radio-button value="topLeft">
      topLeft
    </yc-radio-button>
    <yc-radio-button value="topRight">
      topRight
    </yc-radio-button>
    <yc-radio-button value="bottomLeft">
      bottomLeft
    </yc-radio-button>
    <yc-radio-button value="bottomRight">
      bottomRight
    </yc-radio-button>
  </yc-radio-group>
  <br>
  <br>
  <yc-tree-select
    v-model:value="value"
    show-search
    :styles="{
      popup: {
        root: {
          maxHeight: '400px',
          overflow: 'auto',
          minWidth: '300px',
        },
      },
    }"
    placeholder="Please select"
    :popup-match-select-width="false"
    :placement="placement"
    allow-clear
    tree-default-expand-all
    :tree-data="treeData"
  />
</template>
