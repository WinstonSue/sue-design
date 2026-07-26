<docs lang="zh-CN">
按钮组合使用时，推荐使用 `<yc-float-button-group />`，并通过设置 `shape` 属性改变悬浮按钮组的形状。悬浮按钮组的 `shape` 会覆盖内部 FloatButton 的 `shape` 属性。
</docs>

<docs lang="en-US">
When multiple buttons are used together, `<yc-float-button-group />` is recommended. By setting the `shape` property of FloatButton.Group, you can change the shape of group. The `shape` of the FloatButton.Group will override the `shape` of FloatButtons inside.
</docs>

<script setup lang="ts">
import { QuestionCircleOutlined, SyncOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-float-button-group shape="circle" style="inset-inline-end: 24px;">
    <yc-float-button>
      <template #icon>
        <QuestionCircleOutlined />
      </template>
    </yc-float-button>
    <yc-float-button />
    <yc-float-back-top :visibility-height="0" />
  </yc-float-button-group>
  <yc-float-button-group shape="square" style="inset-inline-end: 94px;">
    <yc-float-button>
      <template #icon>
        <QuestionCircleOutlined />
      </template>
    </yc-float-button>
    <yc-float-button />
    <yc-float-button>
      <template #icon>
        <SyncOutlined />
      </template>
    </yc-float-button>
    <yc-float-back-top :visibility-height="0" />
  </yc-float-button-group>
</template>
