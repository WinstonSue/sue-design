<docs lang="zh-CN">
通过 `theme` 修改主题。
</docs>

<docs lang="en-US">
Modify theme by `theme` prop.
</docs>

<script setup lang="ts">
import type { Color } from '@sue/design-web-vue'
import { computed, reactive } from 'vue'

interface ThemeData {
  borderRadius: number
  colorPrimary: string
  Button?: {
    colorPrimary: string
    algorithm?: boolean
  }
}

const formState = reactive<ThemeData>({
  borderRadius: 6,
  colorPrimary: '#1677ff',
  Button: {
    colorPrimary: '#00B96B',
    algorithm: false,
  },
})

const themeConfig = computed(() => ({
  token: {
    colorPrimary: formState.colorPrimary,
    borderRadius: formState.borderRadius,
  },
  components: {
    Button: {
      colorPrimary: formState.Button?.colorPrimary,
      algorithm: formState.Button?.algorithm,
    },
  },
}))

function handlePrimaryChange(color: Color) {
  formState.colorPrimary = color.toHexString()
}

function handleButtonColorChange(color: Color) {
  if (!formState.Button) {
    formState.Button = { colorPrimary: color.toHexString() }
    return
  }
  formState.Button.colorPrimary = color.toHexString()
}
</script>

<template>
  <div>
    <yc-config-provider :theme="themeConfig">
      <yc-space>
        <yc-input />
        <yc-button type="primary">
          Button
        </yc-button>
      </yc-space>
    </yc-config-provider>
    <yc-divider />
    <yc-form
      :model="formState"
      name="theme"
      :label-col="{ span: 4 }"
      :wrapper-col="{ span: 20 }"
    >
      <yc-form-item name="colorPrimary" label="Primary Color">
        <yc-color-picker :value="formState.colorPrimary" @change-complete="handlePrimaryChange" />
      </yc-form-item>
      <yc-form-item name="borderRadius" label="Border Radius">
        <yc-input-number v-model:value="formState.borderRadius" />
      </yc-form-item>
      <yc-form-item label="Button">
        <yc-form-item :name="['Button', 'algorithm']" label="algorithm" :label-col="{ span: 6 }">
          <yc-switch v-model:checked="formState.Button!.algorithm" />
        </yc-form-item>
        <yc-form-item :name="['Button', 'colorPrimary']" label="Primary Color" :label-col="{ span: 6 }">
          <yc-color-picker :value="formState.Button?.colorPrimary" @change-complete="handleButtonColorChange" />
        </yc-form-item>
      </yc-form-item>
      <yc-form-item name="submit" :wrapper-col="{ offset: 4, span: 20 }">
        <yc-button type="primary">
          Submit
        </yc-button>
      </yc-form-item>
    </yc-form>
  </div>
</template>
