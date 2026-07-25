# Responsive

## Description (en-US)

Referring to the Bootstrap [responsive design](http://getbootstrap.com/css/#grid-media-queries), here preset seven dimensions: `xs` `sm` `md` `lg` `xl` `xxl` `xxxl`.

## Source

```vue
<template>
  <yc-row>
    <yc-col :xs="2" :sm="4" :md="6" :lg="8" :xl="10">
      Col
    </yc-col>
    <yc-col :xs="20" :sm="16" :md="12" :lg="8" :xl="4">
      Col
    </yc-col>
    <yc-col :xs="2" :sm="4" :md="6" :lg="8" :xl="10">
      Col
    </yc-col>
  </yc-row>
</template>
```
