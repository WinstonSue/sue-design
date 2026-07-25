<docs lang="zh-CN">
一种常见的卡片内容区隔模式。
</docs>

<docs lang="en-US">
Grid style card content.
</docs>

<script setup lang="ts">
import type { CSSProperties } from 'vue'

const gridStyle: CSSProperties = {
  width: '25%',
  textAlign: 'center',
}
</script>

<template>
  <yc-card title="Card Title">
    <yc-card-grid :style="gridStyle">
      Content
    </yc-card-grid>
    <yc-card-grid :hoverable="false" :style="gridStyle">
      Content
    </yc-card-grid>
    <yc-card-grid :style="gridStyle">
      Content
    </yc-card-grid>
    <yc-card-grid :style="gridStyle">
      Content
    </yc-card-grid>
    <yc-card-grid :style="gridStyle">
      Content
    </yc-card-grid>
    <yc-card-grid :style="gridStyle">
      Content
    </yc-card-grid>
    <yc-card-grid :style="gridStyle">
      Content
    </yc-card-grid>
  </yc-card>
</template>
