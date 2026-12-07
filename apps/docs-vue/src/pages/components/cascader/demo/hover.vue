<docs lang="zh-CN">
通过移入展开下级菜单，点击完成选择。
</docs>

<docs lang="en-US">
Hover to expand sub menu, click to select option.
</docs>

<script setup lang="ts">
import type { CascaderEmits } from '@w-sue/design-web-vue'

interface Option {
  value: string
  label: string
  children?: Option[]
}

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

const onChange: CascaderEmits['change'] = (value) => {
  console.log(value)
}

const displayRender = (labels: string[]) => labels[labels.length - 1]
</script>

<template>
  <sue-cascader
    :options="options"
    expand-trigger="hover"
    :display-render="displayRender"
    @change="onChange"
  />
</template>
