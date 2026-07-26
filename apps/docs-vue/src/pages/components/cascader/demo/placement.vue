<docs lang="zh-CN">
可以通过 `placement` 手动指定弹出的位置。
</docs>

<docs lang="en-US">
You can manually specify the position of the popup via `placement`.
</docs>

<script setup lang="ts">
import { shallowRef } from 'vue'

type Placement = 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight'

interface Option {
  value: string
  label: string
  children?: Option[]
}

const placement = shallowRef<Placement>('topLeft')

const options: Option[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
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
  <yc-cascader :options="options" placeholder="Please select" :placement="placement" />
</template>
