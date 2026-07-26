<docs lang="zh-CN">
可以使用 `(RateProps) => ReactNode` 的方式自定义每一个字符。
</docs>

<docs lang="en-US">
Can customize each character using `(RateProps) => ReactNode`.
</docs>

<script lang="ts" setup>
import { FrownOutlined, MehOutlined, SmileOutlined } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const customIcons: Record<number, any> = {
  1: h(FrownOutlined),
  2: h(FrownOutlined),
  3: h(MehOutlined),
  4: h(SmileOutlined),
  5: h(SmileOutlined),
}
const value = ref(2)
const value2 = ref(3)
</script>

<template>
  <sue-flex gap="middle" vertical>
    <sue-rate v-model:value="value" :character="({ index = 0 }) => index + 1" />
    <sue-rate v-model:value="value2" :character="({ index = 0 }) => customIcons[index + 1]" />
  </sue-flex>
</template>
