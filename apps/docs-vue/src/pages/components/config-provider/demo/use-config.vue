<docs lang="zh-CN">
获取父级 `Provider` 的值。如 `DisabledContextProvider`、`SizeContextProvider`。
</docs>

<docs lang="en-US">
Get the value of the parent `Provider`. Such as `DisabledContextProvider`, `SizeContextProvider`.
</docs>

<script setup lang="ts">
import type { ConfigProviderProps } from '@sue/design-web-vue'
import { ref } from 'vue'
import ConfigDisplay from './use-config-display.vue'

type SizeType = ConfigProviderProps['componentSize']

const componentSize = ref<SizeType>('small')
const disabled = ref(true)
</script>

<template>
  <div>
    <yc-space>
      <yc-radio-group v-model:value="componentSize">
        <yc-radio-button value="small">
          Small
        </yc-radio-button>
        <yc-radio-button value="medium">
          Middle
        </yc-radio-button>
        <yc-radio-button value="large">
          Large
        </yc-radio-button>
      </yc-radio-group>
      <yc-checkbox v-model:checked="disabled">
        Form disabled
      </yc-checkbox>
    </yc-space>
    <yc-divider />
    <yc-config-provider :component-size="componentSize">
      <div class="example">
        <yc-form :disabled="disabled">
          <ConfigDisplay />
        </yc-form>
      </div>
    </yc-config-provider>
  </div>
</template>
