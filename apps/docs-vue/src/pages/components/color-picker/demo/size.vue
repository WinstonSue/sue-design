<docs lang="zh-CN">
触发器有大、中、小三种尺寸。

通过设置 `size` 为 `large` `small` 分别把触发器设为大、小尺寸。若不设置 `size`，则尺寸默认为中。
</docs>

<docs lang="en-US">
Sue Design supports three trigger sizes: small, medium and large.

If a large or small trigger is desired, set the `size` property to either `large` or `small` respectively. Omit the `size` property for a trigger with the medium size.
</docs>

<template>
  <sue-space>
    <sue-space vertical>
      <sue-color-picker default-value="#1677ff" size="small" />
      <sue-color-picker default-value="#1677ff" />
      <sue-color-picker default-value="#1677ff" size="large" />
    </sue-space>
    <sue-space vertical>
      <sue-color-picker default-value="#1677ff" size="small" show-text />
      <sue-color-picker default-value="#1677ff" show-text />
      <sue-color-picker default-value="#1677ff" size="large" show-text />
    </sue-space>
  </sue-space>
</template>
