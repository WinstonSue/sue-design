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
  <sue-flex vertical :gap="72" align="flex-start">
    <span />
    <sue-tooltip
      open
      title="Thanks for using Sue Design. Have a nice day !"
      :arrow="{ pointAtCenter: true }"
      placement="topLeft"
    >
      <sue-button>Point at center</sue-button>
    </sue-tooltip>
    <sue-tooltip open :title="zeroWidthEle" placement="topLeft">
      <sue-button>Min Width</sue-button>
    </sue-tooltip>
    <sue-tooltip open :title="zeroWidthEle" placement="top">
      <sue-button>Min Width</sue-button>
    </sue-tooltip>
  </sue-flex>
</template>
