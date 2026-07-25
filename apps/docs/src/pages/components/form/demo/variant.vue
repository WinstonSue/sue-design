<docs lang="zh-CN">
表单控件变体切换。
</docs>

<docs lang="en-US">
Switch variants for inputs inside form.
</docs>

<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  variant: 'outlined',
  username: '',
  password: '',
})

const variantOptions = [
  { label: 'outlined', value: 'outlined' },
  { label: 'filled', value: 'filled' },
  { label: 'borderless', value: 'borderless' },
  { label: 'underlined', value: 'underlined' },
]
</script>

<template>
  <yc-form
    :model="model"
    layout="vertical"
    :variant="model.variant as any"
    style="max-width: 600px"
  >
    <yc-form-item label="Variant" name="variant">
      <yc-radio-group v-model:value="model.variant">
        <yc-radio-button v-for="item in variantOptions" :key="item.value" :value="item.value">
          {{ item.label }}
        </yc-radio-button>
      </yc-radio-group>
    </yc-form-item>
    <yc-form-item label="Username" name="username" :rules="[{ required: true }]">
      <yc-input v-model:value="model.username" placeholder="username" />
    </yc-form-item>
    <yc-form-item label="Password" name="password" :rules="[{ required: true }]">
      <yc-input-password v-model:value="model.password" placeholder="password" />
    </yc-form-item>
  </yc-form>
</template>
