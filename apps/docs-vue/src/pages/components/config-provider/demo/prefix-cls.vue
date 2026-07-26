<docs lang="zh-CN">
修改组件和图标前缀。
</docs>

<docs lang="en-US">
Config component and icon prefixCls.
</docs>

<script setup lang="ts">
import { SmileOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const prefixCls = ref('light')

function togglePrefix() {
  prefixCls.value = prefixCls.value === 'light' ? 'dark' : 'light'
}
</script>

<template>
  <yc-button style="margin-bottom: 12px" type="primary" @click="togglePrefix">
    toggle prefixCls
  </yc-button>
  <br>
  <yc-config-provider :prefix-cls="prefixCls" icon-prefix-cls="bamboo">
    <SmileOutlined />
    <yc-select style="width: 120px" />
    <yc-radio>test</yc-radio>
    <yc-checkbox>test</yc-checkbox>
  </yc-config-provider>
</template>
