<docs lang="zh-CN">
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Button 的[语义化结构](#semantic-dom)样式。
</docs>

<docs lang="en-US">
You can customize the [semantic dom](#semantic-dom) style of Button by passing objects/functions through `classes` and `styles`.
</docs>

<script setup lang="ts">
import type { ButtonProps } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'

const { token } = theme.useToken()

const classes: ButtonProps['classes'] = {
  root: 'demo-button-root',
  content: 'demo-button-content',
}

const stylesObject: ButtonProps['styles'] = {
  root: {
    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)',
  },
}

const stylesFn: ButtonProps['styles'] = (info) => {
  if (info?.props?.type === 'primary') {
    return {
      root: {
        backgroundColor: '#171717',
      },
      content: {
        color: '#fff',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex gap="small">
    <sue-button type="default" :classes="classes" :styles="stylesObject">
      Object
    </sue-button>
    <sue-button type="primary" :classes="classes" :styles="stylesFn">
      Function
    </sue-button>
  </sue-flex>
</template>

<style>
.demo-button-root {
  border: 1px solid v-bind('token.colorBorder');
  border-radius: v-bind('`${token.borderRadius}px`');
  padding: v-bind('`${token.paddingXS}px`') v-bind('`${token.padding}px`');
  height: auto;
}

.demo-button-content {
  color: v-bind('token.colorText');
}
</style>
