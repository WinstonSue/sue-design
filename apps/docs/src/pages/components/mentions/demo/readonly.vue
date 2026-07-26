<docs lang="zh-CN">
通过 `disabled` 属性设置是否生效。通过 `readOnly` 属性设置是否只读。
</docs>

<docs lang="en-US">
Configure `disabled` and `readOnly`.
</docs>

<script setup lang="ts">
import type { MentionsProps } from '@sue/design-web-vue'

const options: MentionsProps['options'] = ['afc163', 'zombiej', 'yesmeck'].map(value => ({
  value,
  key: value,
  label: value,
}))
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-mentions
      style="width: 100%"
      placeholder="this is disabled Mentions"
      disabled
      :options="options"
    />
    <yc-mentions
      style="width: 100%"
      placeholder="this is readOnly Mentions"
      readonly
      :options="options"
    />
  </yc-flex>
</template>
