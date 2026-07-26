<docs lang="zh-CN">
我们为 <Segmented /> 组件定义了三种尺寸（大、中、小），高度分别为 40px、32px 和 24px。
</docs>

<docs lang="en-US">
There are three sizes of a Segmented: large (40px), medium (32px) and small (24px).
</docs>

<script lang="ts" setup>
import { reactive, ref } from 'vue'

const data = reactive(['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'])
const value = ref(data[0])
const value2 = ref(data[0])
const value3 = ref(data[0])
</script>

<template>
  <sue-segmented v-model:value="value" :options="data" size="large" />
  <br>
  <br>
  <sue-segmented v-model:value="value2" :options="data" />
  <br>
  <br>
  <sue-segmented v-model:value="value3" :options="data" size="small" />
</template>
