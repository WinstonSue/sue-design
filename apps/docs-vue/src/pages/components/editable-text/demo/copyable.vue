<docs lang="zh-CN">
提供可复制的交互能力。
</docs>

<docs lang="en-US">
Makes EditableText copyable with the click of a button.
</docs>

<script setup lang="ts">
import { SmileFilled, SmileOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const customCopyConfig = {
  icon: [h(SmileOutlined), h(SmileFilled)],
  tooltips: ['click here', 'you clicked!!'],
}

const asyncCopyConfig = {
  text: async (): Promise<string> =>
    new Promise((resolve) => {
      setTimeout(() => {
        resolve('Request text')
      }, 500)
    }),
}
</script>

<template>
  <sue-editable-paragraph copyable>
    This is a copyable text.
  </sue-editable-paragraph>
  <sue-editable-paragraph :copyable="{ text: 'Hello, Antdv Next!' }">
    Replace copy text.
  </sue-editable-paragraph>
  <sue-editable-paragraph :copyable="customCopyConfig">
    Custom Copy icon and replace tooltips text.
  </sue-editable-paragraph>
  <sue-editable-paragraph :copyable="{ tooltips: false }">
    Hide Copy tooltips.
  </sue-editable-paragraph>
  <sue-editable-paragraph :copyable="asyncCopyConfig">
    Request copy text.
  </sue-editable-paragraph>
  <sue-editable-text :copyable="{ text: 'text to be copied' }" />
</template>
