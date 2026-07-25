<docs lang="zh-CN">
通过 [ConfigProvider 全局配置](#config-provider-tooltip-unique) 实现同一时间只显示一个 Tooltip 的平滑过渡效果。
</docs>

<docs lang="en-US">
Configure Tooltip unique display through [ConfigProvider global configuration](#config-provider-tooltip-unique) to achieve smooth transition effects with only one Tooltip displayed at a time.
</docs>

<script lang="ts" setup>
import SharedButton from './components/shared-button.vue'
</script>

<template>
  <yc-config-provider
    :tooltip="{
      unique: true,
    }"
  >
    <yc-flex vertical gap="small">
      <yc-flex gap="small" justify="center">
        <SharedButton />
        <SharedButton />
      </yc-flex>
      <yc-flex gap="small" justify="center">
        <SharedButton placement="bottom" />
        <SharedButton placement="bottom" />
      </yc-flex>
    </yc-flex>
  </yc-config-provider>
</template>
