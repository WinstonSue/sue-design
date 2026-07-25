# Trigger size

## Description (en-US)

Antdv Next supports three trigger sizes: small, medium and large.

If a large or small trigger is desired, set the `size` property to either `large` or `small` respectively. Omit the `size` property for a trigger with the medium size.

## Source

```vue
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
```
