<docs lang="zh-CN">
胶囊型的 Segmented。
</docs>

<docs lang="en-US">
Round shape of Segmented.
</docs>

<script setup lang="ts">
import { MoonOutlined, SunOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const size = shallowRef<any>('medium')
const iconObj: Record<string, any> = {
  light: SunOutlined,
  dark: MoonOutlined,
}
</script>

<template>
  <yc-flex gap="small" align="flex-start" vertical>
    <yc-segmented v-model:value="size" :options="['small', 'medium', 'large']" />
    <yc-segmented :options="[{ value: 'light' }, { value: 'dark' }]" :size="size" shape="round">
      <template #iconRender="{ value }">
        <component :is="iconObj[value]" v-if="iconObj[value]" />
      </template>
    </yc-segmented>
  </yc-flex>
</template>
