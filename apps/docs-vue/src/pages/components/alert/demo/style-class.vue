<docs lang="zh-CN">
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Alert 的[语义化结构](#semantic-dom)样式。
</docs>

<docs lang="en-US">
You can customize the [semantic dom](#semantic-dom) style of Alert by passing objects/functions through `classes` and `styles`.
</docs>

<script setup lang="ts">
import type { AlertProps } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'

const { token } = theme.useToken()

const classes: AlertProps['classes'] = {
  root: 'demo-alert-root',
}

const stylesObject: AlertProps['styles'] = {
  icon: {
    fontSize: '18px',
  },
  section: {
    fontWeight: 500,
  },
}

const stylesFn: AlertProps['styles'] = (info) => {
  if (info?.props?.type === 'success') {
    return {
      root: {
        backgroundColor: 'rgba(82, 196, 26, 0.1)',
        borderColor: '#b7eb8f',
      },
      icon: {
        color: '#52c41a',
      },
    }
  }
  if (info?.props?.type === 'warning') {
    return {
      root: {
        backgroundColor: 'rgba(250, 173, 20, 0.1)',
        borderColor: '#ffe58f',
      },
      icon: {
        color: '#faad14',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="small">
    <sue-alert
      title="Object styles"
      type="info"
      show-icon
      :classes="classes"
      :styles="stylesObject"
    >
      <template #action>
        <sue-button size="small">
          Action
        </sue-button>
      </template>
    </sue-alert>
    <sue-alert
      title="Function styles"
      type="success"
      show-icon
      :classes="classes"
      :styles="stylesFn"
    />
  </sue-flex>
</template>

<style>
.demo-alert-root {
  border: 2px dashed v-bind('token.colorBorder');
  border-radius: v-bind('`${token.borderRadius}px`');
  padding: v-bind('`${token.paddingXS}px`');
}
</style>
