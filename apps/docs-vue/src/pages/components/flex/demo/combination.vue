<docs lang="zh-CN">
嵌套使用，可以实现更复杂的布局。
</docs>

<docs lang="en-US">
Nesting can achieve more complex layouts.
</docs>

<script setup lang="ts">
import type { CSSProperties } from 'vue'

const cardStyle: CSSProperties = {
  width: '620px',
}
const imgStyle: CSSProperties = {
  display: 'block',
  width: '273px',
}
</script>

<template>
  <yc-card :style="cardStyle" :styles="{ body: { padding: 0, overflow: 'hidden' } }">
    <yc-flex justify="space-between">
      <img
        alt="avatar"
        src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
        :style="imgStyle"
      >
      <yc-flex vertical align="flex-end" justify="space-between" :style="{ padding: '32px' }">
        <div>
          <yc-editable-text :level="3">
            “antd is an enterprise-class UI design language and Vue UI library.”
          </yc-editable-text>
        </div>
        <yc-button type="primary" href="https://antdv.com" target="_blank">
          Get Start
        </yc-button>
      </yc-flex>
    </yc-flex>
  </yc-card>
</template>
