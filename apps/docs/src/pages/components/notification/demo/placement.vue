<docs lang="zh-CN">
使用 `placement` 可以配置通知从上面、下面、左上角、右上角、左下角、右下角弹出。
</docs>

<docs lang="en-US">
A notification box can appear from the `top` `bottom` `topLeft` `topRight` `bottomLeft` or `bottomRight` of the viewport via `placement`.
</docs>

<script lang="ts" setup>
import { BorderBottomOutlined, BorderTopOutlined, RadiusBottomleftOutlined, RadiusBottomrightOutlined, RadiusUpleftOutlined, RadiusUprightOutlined } from '@sue/design-web-vue'
import { notification } from '@sue/design-web-vue'

const [api, ContextHolder] = notification.useNotification()

function openNotification(placement: string) {
  api.info({
    title: `Notification ${placement}`,
    description: 'This is the content of the notification.',
    placement: placement as any,
  })
}
</script>

<template>
  <ContextHolder />
  <yc-space>
    <yc-button type="primary" @click="openNotification('top')">
      <template #icon>
        <BorderTopOutlined />
      </template>
      top
    </yc-button>
    <yc-button type="primary" @click="openNotification('bottom')">
      <template #icon>
        <BorderBottomOutlined />
      </template>
      bottom
    </yc-button>
  </yc-space>
  <yc-divider />
  <yc-space>
    <yc-button type="primary" @click="openNotification('topLeft')">
      <template #icon>
        <RadiusUpleftOutlined />
      </template>
      topLeft
    </yc-button>
    <yc-button type="primary" @click="openNotification('topRight')">
      <template #icon>
        <RadiusUprightOutlined />
      </template>
      topRight
    </yc-button>
  </yc-space>
  <yc-divider />
  <yc-space>
    <yc-button type="primary" @click="openNotification('bottomLeft')">
      <template #icon>
        <RadiusBottomleftOutlined />
      </template>
      bottomLeft
    </yc-button>
    <yc-button type="primary" @click="openNotification('bottomRight')">
      <template #icon>
        <RadiusBottomrightOutlined />
      </template>
      bottomRight
    </yc-button>
  </yc-space>
</template>
