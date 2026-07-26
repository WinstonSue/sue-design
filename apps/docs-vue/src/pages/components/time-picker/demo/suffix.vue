<docs lang="zh-CN">
自定义前缀 `prefix` 和后缀图标 `suffixIcon`。
</docs>

<docs lang="en-US">
Custom `prefix` and `suffixIcon`.
</docs>

<script setup lang="ts">
import { SmileOutlined } from '@sue/design-web-vue'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'

dayjs.extend(customParseFormat)

const defaultOpenValue = dayjs('00:00:00', 'HH:mm:ss')

function onChange(time: any, timeString: string) {
  console.log(time, timeString)
}
</script>

<template>
  <sue-space vertical :size="12">
    <sue-time-picker
      :default-open-value="defaultOpenValue"
      @change="onChange"
    >
      <template #suffixIcon>
        <SmileOutlined />
      </template>
    </sue-time-picker>
    <sue-time-picker>
      <template #prefix>
        <SmileOutlined />
      </template>
    </sue-time-picker>
    <sue-time-range-picker>
      <template #prefix>
        <SmileOutlined />
      </template>
    </sue-time-range-picker>
  </sue-space>
</template>
