<docs lang="zh-CN">
密码框。
</docs>

<docs lang="en-US">
Input type of password.
</docs>

<script setup lang="ts">

import { Eye, EyeOff } from '@lucide/vue'
import { ref } from 'vue'

const passwordVisible = ref(false)
</script>

<template>
  <sue-space direction="vertical">
    <sue-input-password placeholder="input password" />
    <sue-input-password placeholder="input password">
      <template #iconRender="{ visible }">
        <Eye v-if="visible" />
        <EyeOff v-else />
      </template>
    </sue-input-password>
    <sue-space>
      <sue-input-password
        placeholder="input password"
        :visibility-toggle="{ visible: passwordVisible, onVisibleChange: (v: boolean) => passwordVisible = v }"
      />
      <sue-button style="width: 80px;" @click="passwordVisible = !passwordVisible">
        {{ passwordVisible ? 'Hide' : 'Show' }}
      </sue-button>
    </sue-space>
    <sue-input-password disabled placeholder="disabled input password" />
  </sue-space>
</template>
