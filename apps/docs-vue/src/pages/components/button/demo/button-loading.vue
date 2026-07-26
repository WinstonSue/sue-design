<docs lang="zh-CN">
`ButtonLoading` 会监听点击回调返回值，返回 Promise 时自动进入加载状态，完成后解除加载。它支持 Button 的常用属性和插槽，但 `loading` 由组件内部接管。
</docs>

<docs lang="en-US">
`ButtonLoading` listens to the click callback return value. When it returns a Promise, the button enters loading state until the Promise settles. It supports common Button props and slots, while `loading` is controlled internally.
</docs>

<script setup lang="ts">
import { SyncOutlined, UploadOutlined } from '@sue/design-web-vue'

function delay() {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, 2000)
  })
}
</script>

<template>
  <sue-flex gap="small" vertical>
    <sue-flex gap="small" wrap>
      <sue-button-loading type="primary" :on-click="delay">
        Submit
      </sue-button-loading>
      <sue-button-loading danger :on-click="delay">
        Delete
      </sue-button-loading>
      <sue-button-loading type="primary" :on-click="delay">
        <template #icon>
          <UploadOutlined />
        </template>
        Upload
      </sue-button-loading>
      <sue-button-loading type="primary" :on-click="delay">
        Custom Loading
        <template #loadingIcon>
          <SyncOutlined spin />
        </template>
      </sue-button-loading>
    </sue-flex>
    <sue-button-loading block type="primary" :on-click="delay">
      Block Submit
    </sue-button-loading>
  </sue-flex>
</template>
