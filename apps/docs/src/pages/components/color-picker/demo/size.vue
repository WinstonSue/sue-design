<docs lang="zh-CN">
触发器有大、中、小三种尺寸。

通过设置 `size` 为 `large` `small` 分别把触发器设为大、小尺寸。若不设置 `size`，则尺寸默认为中。
</docs>

<docs lang="en-US">
Antdv Next supports three trigger sizes: small, medium and large.

If a large or small trigger is desired, set the `size` property to either `large` or `small` respectively. Omit the `size` property for a trigger with the medium size.
</docs>

<template>
  <yc-space>
    <yc-space vertical>
      <yc-color-picker default-value="#1677ff" size="small" />
      <yc-color-picker default-value="#1677ff" />
      <yc-color-picker default-value="#1677ff" size="large" />
    </yc-space>
    <yc-space vertical>
      <yc-color-picker default-value="#1677ff" size="small" show-text />
      <yc-color-picker default-value="#1677ff" show-text />
      <yc-color-picker default-value="#1677ff" size="large" show-text />
    </yc-space>
  </yc-space>
</template>
