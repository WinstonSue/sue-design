<docs lang="zh-CN">
我们添加了多种预设色彩的文字提示样式，用作不同场景使用。
</docs>

<docs lang="en-US">
We preset a series of colorful Tooltip styles for use in different situations.
</docs>

<script setup lang="ts">
const colors = [
  'magenta',
  'red',
  'yellow',
  'orange',
  'cyan',
  'green',
  'blue',
  'purple',
  'geekblue',
  'magenta',
  'volcano',
  'gold',
  'lime',
]
const customColors = ['#f50', '#2db7f5', '#87d068', '#108ee9']
</script>

<template>
  <yc-divider title-placement="start">
    Presets
  </yc-divider>
  <yc-space wrap>
    <template v-for="color in colors" :key="color">
      <yc-tooltip :color="color" title="prompt text">
        <yc-button>{{ color }}</yc-button>
      </yc-tooltip>
    </template>
  </yc-space>
  <yc-divider title-placement="start">
    Custom
  </yc-divider>
  <yc-space wrap>
    <template v-for="color in customColors" :key="color">
      <yc-tooltip :color="color" title="prompt text">
        <yc-button>{{ color }}</yc-button>
      </yc-tooltip>
    </template>
  </yc-space>
</template>
