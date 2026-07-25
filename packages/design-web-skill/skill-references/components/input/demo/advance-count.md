# Custom count logic

## Description (en-US)

It is necessary to customize the counting ability in some scenarios (such as emoji length is counted as 1), which can be achieved through the `count` attribute. Use `count.max` attribute exceeds the limit of the native `maxLength`.

## Source

```vue
<script setup lang="ts">
import { ref } from 'vue'
import runes from './advance-count-runes'

const value1 = ref('Hello, antdv!')
const value2 = ref('🔥🔥🔥')
const value3 = ref('🔥antdv')
</script>

<template>
  <yc-flex vertical gap="16">
    <div>
      <div>
        <yc-editable-text :level="5">
          Exceed Max
        </yc-editable-text>
      </div>
      <yc-input v-model:value="value1" :count="{ show: true, max: 10 }" />
    </div>
    <div>
      <div>
        <yc-editable-text :level="5">
          Exceed Max
        </yc-editable-text>
      </div>
      <yc-input v-model:value="value2" :count="{ show: true, strategy: (txt) => runes(txt).length }" />
    </div>
    <div>
      <div>
        <yc-editable-text :level="5">
          Exceed Max
        </yc-editable-text>
      </div>
      <yc-input
        v-model:value="value3"
        :count="{
          show: true,
          max: 6,
          strategy: (txt) => runes(txt).length,
          exceedFormatter: (txt, { max }) => runes(txt).slice(0, max).join(''),
        }"
      />
    </div>
  </yc-flex>
</template>
```
