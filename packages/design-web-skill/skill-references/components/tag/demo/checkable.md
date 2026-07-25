# Checkable

## Description (en-US)

`CheckableTag` works like Checkbox, click it to toggle checked state. `CheckableTagGroup` provides function that is similar to `CheckboxGroup` or `RadioGroup`.

## Source

```vue
<script setup lang="ts">
import { ref } from 'vue'

const tagsData = ['Movies', 'Books', 'Music', 'Sports']
const checked = ref(true)
const singleSelected = ref('Books')
const multipleSelected = ref<string[]>(['Movies', 'Music'])
</script>

<template>
  <yc-form :label-col="{ span: 6 }">
    <yc-form-item label="Checkable">
      <yc-checkable-tag :checked="checked" @change="checked = !checked">
        Yes
      </yc-checkable-tag>
    </yc-form-item>
    <yc-form-item label="Single">
      <yc-checkable-tag-group v-model:value="singleSelected" :checked="singleSelected" :options="tagsData" />
    </yc-form-item>
    <yc-form-item label="Multiple">
      <yc-checkable-tag-group v-model:value="multipleSelected" multiple :checked="multipleSelected" :options="tagsData" />
    </yc-form-item>
  </yc-form>
</template>
```
