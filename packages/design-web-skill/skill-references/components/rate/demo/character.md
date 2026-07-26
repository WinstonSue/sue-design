# Other Character

## Description (en-US)

Replace the default star to other character like alphabet, digit, iconfont or even Chinese word.

## Source

```vue
<script lang="ts" setup>
import { HeartOutlined } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const value1 = ref(0)
const value2 = ref(0)
const value3 = ref(0)
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-rate v-model:value="value1" :character="h(HeartOutlined)" allow-half />
    <yc-rate v-model:value="value2" character="A" allow-half style="font-size: 36px" />
    <yc-rate v-model:value="value3" character="好" allow-half />
  </yc-flex>
</template>
```
