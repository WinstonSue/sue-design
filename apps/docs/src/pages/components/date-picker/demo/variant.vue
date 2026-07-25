<docs lang="zh-CN">
DatePicker 形态变体，可选 `outlined` `filled` `borderless` `underlined` 四种形态。
</docs>

<docs lang="en-US">
Variants of DatePicker, there are four variants: `outlined` `filled` `borderless` and `underlined`.
</docs>

<template>
  <yc-flex vertical :gap="12">
    <yc-flex :gap="8">
      <yc-date-picker placeholder="Outlined" />
      <yc-range-picker :placeholder="['Outlined Start', 'Outlined End']" />
    </yc-flex>
    <yc-flex :gap="8">
      <yc-date-picker placeholder="Filled" variant="filled" />
      <yc-range-picker :placeholder="['Filled Start', 'Filled End']" variant="filled" />
    </yc-flex>
    <yc-flex :gap="8">
      <yc-date-picker placeholder="Borderless" variant="borderless" />
      <yc-range-picker :placeholder="['Borderless Start', 'Borderless End']" variant="borderless" />
    </yc-flex>
    <yc-flex :gap="8">
      <yc-date-picker placeholder="Underlined" variant="underlined" />
      <yc-range-picker :placeholder="['Underlined Start', 'Underlined End']" variant="underlined" />
    </yc-flex>
  </yc-flex>
</template>
