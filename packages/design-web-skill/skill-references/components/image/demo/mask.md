# preview mask

## Description (en-US)

mask effect, default `blur`.

## Source

```vue
<template>
  <yc-image
    :width="100"
    alt="Default blur"
    src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
    :preview="{
      mask: true,
    }"
  >
    <template #cover>
      <yc-space vertical align="center">
        Default blur
      </yc-space>
    </template>
  </yc-image>
  <yc-image
    :width="100"
    alt="Dimmed mask"
    src="https://www.@sue/design-web-vue.com/@sue/design-web-vue.svg"
    :preview="{
      mask: { blur: false },
    }"
  >
    <template #cover>
      <yc-space vertical align="center">
        Dimmed mask
      </yc-space>
    </template>
  </yc-image>
  <yc-image
    :width="100"
    alt="No mask"
    src="https://cn.vuejs.org/logo.svg"
    :preview="{
      mask: false,
    }"
  >
    <template #cover>
      <yc-space vertical align="center">
        No mask
      </yc-space>
    </template>
  </yc-image>
</template>
```
