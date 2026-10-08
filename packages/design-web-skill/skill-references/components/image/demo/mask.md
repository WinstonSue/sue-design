# preview mask

## Description (en-US)

mask effect, default `blur`.

## Source

```vue
<template>
  <sue-image
    :width="100"
    alt="Default blur"
    src="/demo/placeholder.svg"
    :preview="{
      mask: true,
    }"
  >
    <template #cover>
      <sue-space vertical align="center">
        Default blur
      </sue-space>
    </template>
  </sue-image>
  <sue-image
    :width="100"
    alt="Dimmed mask"
    src="https://design.example/@sue/design-web-vue.svg"
    :preview="{
      mask: { blur: false },
    }"
  >
    <template #cover>
      <sue-space vertical align="center">
        Dimmed mask
      </sue-space>
    </template>
  </sue-image>
  <sue-image
    :width="100"
    alt="No mask"
    src="/demo/logo-alt.svg"
    :preview="{
      mask: false,
    }"
  >
    <template #cover>
      <sue-space vertical align="center">
        No mask
      </sue-space>
    </template>
  </sue-image>
</template>
```
