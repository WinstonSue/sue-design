<docs lang="zh-CN">
自定义前缀 `prefix` 和后缀图标 `suffixIcon`。
</docs>

<docs lang="en-US">
Custom `prefix` and `suffixIcon`.
</docs>

<script setup lang="ts">
import type { Dayjs } from 'dayjs'
import { SmileOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const smileIcon = h(SmileOutlined)

function handleChange(date: Dayjs | (Dayjs | null)[] | null, dateString: string | string[] | null) {
  console.log(date, dateString)
}
</script>

<template>
  <yc-space vertical :size="12">
    <yc-date-picker :suffix-icon="smileIcon" @change="handleChange" />
    <yc-date-picker :suffix-icon="smileIcon" picker="month" @change="handleChange" />
    <yc-range-picker :suffix-icon="smileIcon" @change="handleChange" />
    <yc-date-picker :suffix-icon="smileIcon" picker="week" @change="handleChange" />
    <yc-date-picker suffix-icon="ab" @change="handleChange" />
    <yc-date-picker suffix-icon="ab" picker="month" @change="handleChange" />
    <yc-range-picker suffix-icon="ab" @change="handleChange" />
    <yc-date-picker suffix-icon="ab" picker="week" @change="handleChange" />
    <yc-date-picker :prefix="smileIcon" picker="week" @change="handleChange" />
    <yc-date-picker prefix="Event Period" picker="week" @change="handleChange" />
    <yc-range-picker :prefix="smileIcon" picker="week" @change="handleChange" />
    <yc-range-picker prefix="Event Period" picker="week" @change="handleChange" />
  </yc-space>
</template>
