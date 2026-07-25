# Form Layout

## Description (en-US)

Switch between horizontal, vertical, and inline layouts.

## Source

```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  layout: 'horizontal',
  fieldA: '',
  fieldB: '',
})
</script>

<template>
  <yc-form
    :model="model"
    :layout="model.layout as any"
    :style="{ maxWidth: model.layout === 'inline' ? 'none' : '600px' }"
  >
    <yc-form-item label="Form Layout" name="layout">
      <yc-radio-group v-model:value="model.layout">
        <yc-radio-button value="horizontal">
          Horizontal
        </yc-radio-button>
        <yc-radio-button value="vertical">
          Vertical
        </yc-radio-button>
        <yc-radio-button value="inline">
          Inline
        </yc-radio-button>
      </yc-radio-group>
    </yc-form-item>
    <yc-form-item label="Field A" name="fieldA">
      <yc-input v-model:value="model.fieldA" placeholder="input placeholder" />
    </yc-form-item>
    <yc-form-item label="Field B" name="fieldB">
      <yc-input v-model:value="model.fieldB" placeholder="input placeholder" />
    </yc-form-item>
    <yc-form-item :label="null">
      <yc-button type="primary">
        Submit
      </yc-button>
    </yc-form-item>
  </yc-form>
</template>
```
