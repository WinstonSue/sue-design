<docs lang="zh-CN">
autoSize debug
</docs>

<docs lang="en-US">
autoSize debug
</docs>

<script setup lang="ts">
import type { MentionsEmits, MentionsProps } from '@sue/design-web-vue'

const options: MentionsProps['options'] = [
  {
    value: 'afc163',
    label: 'afc163',
  },
  {
    value: 'zombieJ',
    label: 'zombieJ',
  },
  {
    value: 'yesmeck',
    label: 'yesmeck',
  },
]

const handleChange: MentionsEmits['change'] = (value) => {
  console.log('Change:', value)
}

const handleSelect: MentionsEmits['select'] = (option) => {
  console.log('select', option)
}
</script>

<template>
  <yc-flex vertical gap="large">
    <yc-mentions
      placeholder="can resize"
      :options="options"
      @change="handleChange"
      @select="handleSelect"
    />
    <yc-mentions
      placeholder="disable resize"
      :options="options"
      :style="{ resize: 'none' }"
      @change="handleChange"
      @select="handleSelect"
    />
  </yc-flex>
</template>
