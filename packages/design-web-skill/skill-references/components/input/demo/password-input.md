# Password box

## Description (en-US)

Input type of password.

## Source

```vue
<script setup lang="ts">
import { EyeInvisibleOutlined, EyeTwoTone } from '@sue/design-web-vue'
import { ref } from 'vue'

const passwordVisible = ref(false)
</script>

<template>
  <yc-space direction="vertical">
    <yc-input-password placeholder="input password" />
    <yc-input-password placeholder="input password">
      <template #iconRender="{ visible }">
        <EyeTwoTone v-if="visible" />
        <EyeInvisibleOutlined v-else />
      </template>
    </yc-input-password>
    <yc-space>
      <yc-input-password
        placeholder="input password"
        :visibility-toggle="{ visible: passwordVisible, onVisibleChange: (v: boolean) => passwordVisible = v }"
      />
      <yc-button style="width: 80px;" @click="passwordVisible = !passwordVisible">
        {{ passwordVisible ? 'Hide' : 'Show' }}
      </yc-button>
    </yc-space>
    <yc-input-password disabled placeholder="disabled input password" />
  </yc-space>
</template>
```
