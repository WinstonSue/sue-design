# Multiple image preview

## Description (en-US)

Click the left and right switch buttons to preview multiple images.

## Source

```vue
<template>
  <yc-image-preview-group>
    <yc-image
      alt="svg image"
      :width="200"
      src="https://www.@ylib/design-web.com/@ylib/design-web.svg"
    />
    <yc-image
      :width="200"
      alt="svg image"
      src="https://cn.vuejs.org/logo.svg"
    />
  </yc-image-preview-group>
</template>
```
