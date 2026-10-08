# Multiple image preview

## Description (en-US)

Click the left and right switch buttons to preview multiple images.

## Source

```vue
<template>
  <sue-image-preview-group>
    <sue-image
      alt="svg image"
      :width="200"
      src="https://design.example/@sue/design-web-vue.svg"
    />
    <sue-image
      :width="200"
      alt="svg image"
      src="/demo/logo-alt.svg"
    />
  </sue-image-preview-group>
</template>
```
