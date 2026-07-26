<docs lang="zh-CN">
使用 Space.Compact 创建紧凑模式，更多请查看 [Space.Compact](/components/space-cn#spacecompact) 文档。
</docs>

<docs lang="en-US">
Use Space.Compact create compact style, See the [Space.Compact](/components/space#spacecompact) documentation for more.
</docs>

<script setup lang="ts">
import { SearchOutlined } from '@sue/design-web-vue'

// const options = [
//   {
//     value: 'zhejiang',
//     label: 'Zhejiang',
//   },
//   {
//     value: 'jiangsu',
//     label: 'Jiangsu',
//   },
// ]
</script>

<template>
  <yc-space direction="vertical" size="medium">
    <yc-space-compact>
      <yc-input default-value="26888888" />
    </yc-space-compact>
    <yc-space-compact>
      <yc-input style="width: 20%;" default-value="0571" />
      <yc-input style="width: 80%;" default-value="26888888" />
    </yc-space-compact>
    <yc-space-compact>
      <yc-space-addon>https://</yc-space-addon>
      <yc-input-search placeholder="input search text" allow-clear />
    </yc-space-compact>
    <yc-space-compact style="width: 100%;">
      <yc-input default-value="Combine input and button" />
      <yc-button type="primary">
        Submit
      </yc-button>
    </yc-space-compact>
    <!-- <yc-space-compact>
      <yc-select default-value="Zhejiang" :options="options" />
      <yc-input default-value="Xihu District, Hangzhou" />
    </yc-space-compact> -->
    <yc-space-compact size="large">
      <yc-space-addon>
        <SearchOutlined />
      </yc-space-addon>
      <yc-input placeholder="large size" />
      <yc-input placeholder="another input" />
    </yc-space-compact>
  </yc-space>
</template>
