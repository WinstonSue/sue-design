<docs lang="zh-CN">
Disabled 子元素。
</docs>

<docs lang="en-US">
Disabled wrapper.
</docs>

<script setup lang="ts">
const selectOptions = [
  { value: 'option', label: 'Option' },
]
</script>

<template>
  <yc-space>
    <yc-tooltip title="Thanks for using antd. Have a nice day !">
      <yc-button disabled>
        Disabled
      </yc-button>
    </yc-tooltip>
    <yc-tooltip title="Thanks for using antd. Have a nice day !">
      <yc-input disabled placeholder="disabled" />
    </yc-tooltip>
    <yc-tooltip title="Thanks for using antd. Have a nice day !">
      <yc-input-number disabled :value="1" />
    </yc-tooltip>
    <yc-tooltip title="Thanks for using antd. Have a nice day !">
      <yc-checkbox disabled />
    </yc-tooltip>
    <yc-tooltip title="Thanks for using antd. Have a nice day !">
      <yc-select disabled :options="selectOptions" :value="selectOptions[0].value" />
    </yc-tooltip>
  </yc-space>
</template>
