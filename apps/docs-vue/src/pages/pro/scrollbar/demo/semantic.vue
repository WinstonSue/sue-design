<docs lang="zh-CN">
通过 `classes` 和 `styles` 精细控制滚动条的语义化结构样式。
</docs>

<docs lang="en-US">
Customize semantic scrollbar parts with `classes` and `styles`.
</docs>

<script setup lang="ts">
import type { ScrollbarProps } from '@/pro/scrollbar'
import { theme } from '@w-sue/design-web-vue'

const { token } = theme.useToken()

const classes: ScrollbarProps['classes'] = {
  root: 'pro-scrollbar-demo-root',
  track: 'pro-scrollbar-demo-track',
  thumb: 'pro-scrollbar-demo-thumb',
}

const styles: ScrollbarProps['styles'] = info => ({
  root: {
    backgroundColor: info.props.visibilityY === 'always'
      ? 'color-mix(in srgb, var(--sue-color-info-bg), white 30%)'
      : 'var(--sue-color-bg-container)',
  },
  container: {
    paddingInlineEnd: '8px',
  },
})
</script>

<template>
  <sue-scrollbar
    visibility-y="always"
    style="height: 220px; border-radius: 14px;"
    :classes="classes"
    :styles="styles"
  >
    <div style="padding: 16px;">
      <sue-flex vertical gap="small">
        <sue-card v-for="index in 6" :key="index" size="small">
          Semantic block {{ index }}
        </sue-card>
      </sue-flex>
    </div>
  </sue-scrollbar>
</template>

<style>
.pro-scrollbar-demo-root {
  border: 1px solid v-bind('token.colorBorder');
  box-shadow: inset 0 0 0 1px color-mix(in srgb, v-bind('token.colorPrimary'), transparent 82%);
}

.pro-scrollbar-demo-track {
  background: color-mix(in srgb, v-bind('token.colorFillSecondary'), transparent 10%);
}

.pro-scrollbar-demo-thumb {
  background: linear-gradient(180deg, v-bind('token.colorPrimary'), v-bind('token.colorPrimaryHover'));
}
</style>
