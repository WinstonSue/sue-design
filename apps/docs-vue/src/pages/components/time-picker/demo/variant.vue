<docs lang="zh-CN">
TimePicker 形态变体，可选 `outlined` `filled` `borderless` `underlined` 四种形态。
</docs>

<docs lang="en-US">
Variants of TimePicker, there are four variants: `outlined` `filled` `borderless` and `underlined`.
</docs>

<script setup lang="ts">
</script>

<template>
  <yc-flex vertical :gap="12">
    <yc-flex :gap="8">
      <yc-time-picker placeholder="Outlined" />
      <yc-time-range-picker :placeholder="['Outlined Start', 'Outlined End']" />
    </yc-flex>
    <yc-flex :gap="8">
      <yc-time-picker variant="filled" placeholder="Filled" />
      <yc-time-range-picker variant="filled" :placeholder="['Filled Start', 'Filled End']" />
    </yc-flex>
    <yc-flex :gap="8">
      <yc-time-picker variant="borderless" placeholder="Borderless" />
      <yc-time-range-picker variant="borderless" :placeholder="['Borderless Start', 'Borderless End']" />
    </yc-flex>
    <yc-flex :gap="8">
      <yc-time-picker variant="underlined" placeholder="Underlined" />
      <yc-time-range-picker variant="underlined" :placeholder="['Underlined Start', 'Underlined End']" />
    </yc-flex>
  </yc-flex>
</template>
