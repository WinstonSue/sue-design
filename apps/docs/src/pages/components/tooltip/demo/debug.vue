<docs lang="zh-CN">
Debug 用例。
</docs>

<docs lang="en-US">
Debug use.
</docs>

<script setup lang="ts">
import { h } from 'vue'

const zeroWidthEle = h('div')
</script>

<template>
  <yc-flex vertical :gap="72" align="flex-start">
    <span />
    <yc-tooltip
      open
      title="Thanks for using antd. Have a nice day !"
      :arrow="{ pointAtCenter: true }"
      placement="topLeft"
    >
      <yc-button>Point at center</yc-button>
    </yc-tooltip>
    <yc-tooltip open :title="zeroWidthEle" placement="topLeft">
      <yc-button>Min Width</yc-button>
    </yc-tooltip>
    <yc-tooltip open :title="zeroWidthEle" placement="top">
      <yc-button>Min Width</yc-button>
    </yc-tooltip>
  </yc-flex>
</template>
