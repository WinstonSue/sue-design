# Custom semantic dom styling

## Description (en-US)

## Source

```vue
<script setup lang="ts">
import { theme } from '@sue/design-web-vue'

const { token } = theme.useToken()

const classes = {
  root: 'custom-switch-root',
}

const stylesObject = {
  root: {
    backgroundColor: '#F5D2D2',
  },
}

function stylesFn(info: any) {
  if (info.props.size === 'medium') {
    return {
      root: {
        backgroundColor: '#BDE3C3',
      },
    }
  }
  return {}
}
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-switch
      size="small"
      checked-children="on"
      un-checked-children="off"
      :classes="classes"
      :styles="stylesObject"
    />
    <yc-switch :classes="classes" size="medium" :styles="stylesFn" />
  </yc-flex>
</template>

<style scoped>
.custom-switch-root {
  width: 40px;
  background-color: v-bind('token.colorPrimary');
}
</style>
```
