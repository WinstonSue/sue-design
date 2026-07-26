<docs lang="zh-CN">
右上角附带圆形徽标数字的悬浮按钮。
</docs>

<docs lang="en-US">
FloatButton with Badge.
</docs>

<script setup lang="ts">
import { QuestionCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-float-button shape="circle" style="inset-inline-end: calc(24px + 70px + 70px)" :badge="{ dot: true }" />
  <yc-float-button-group shape="circle" style="inset-inline-end: calc(24px + 70px)">
    <yc-float-button href="https://antdv-next.com" :badge="{ count: 5, color: 'blue' }">
      <template #tooltip>
        <div>Custom badge color</div>
      </template>
    </yc-float-button>
    <yc-float-button :badge="{ count: 5 }" />
  </yc-float-button-group>
  <yc-float-button-group shape="circle">
    <yc-float-button :badge="{ count: 12 }">
      <template #icon>
        <QuestionCircleOutlined />
      </template>
    </yc-float-button>
    <yc-float-button :badge="{ count: 123, overflowCount: 999 }" />
    <yc-float-back-top :visibility-height="0" />
  </yc-float-button-group>
</template>
