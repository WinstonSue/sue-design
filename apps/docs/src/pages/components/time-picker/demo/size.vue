<docs lang="zh-CN">
三种大小的输入框，大的用在表单中，中的为默认。
</docs>

<docs lang="en-US">
The input box comes in three sizes: large, medium and small. Large is used in the form, while the medium size is the default.
</docs>

<script setup lang="ts">
import dayjs from 'dayjs'

const defaultValue = dayjs('12:08:23', 'HH:mm:ss')
</script>

<template>
  <yc-space wrap>
    <yc-time-picker :default-value="defaultValue" size="large" />
    <yc-time-picker :default-value="defaultValue" />
    <yc-time-picker :default-value="defaultValue" size="small" />
  </yc-space>
</template>
