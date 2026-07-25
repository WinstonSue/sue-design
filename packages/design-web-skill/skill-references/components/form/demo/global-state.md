# Store Form Data into Upper Component

## Description (en-US)

Store form data in outer reactive state.

## Source

```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  username: 'Antdv Next',
})
</script>

<template>
  <yc-form name="global_state" layout="inline" :model="model">
    <yc-form-item
      name="username"
      label="Username"
      :rules="[{ required: true, message: 'Username is required!' }]"
    >
      <yc-input v-model:value="model.username" />
    </yc-form-item>
  </yc-form>
  <yc-editable-paragraph style="max-width: 440px; margin-top: 24px">
    <pre style="border: none">{{ JSON.stringify(model, null, 2) }}</pre>
  </yc-editable-paragraph>
</template>
```
