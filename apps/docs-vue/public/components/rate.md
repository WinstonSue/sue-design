# Rate

## When To Use {#when-to-use}

- Show evaluation.
- A quick rating operation on something.

## Examples {#examples}

### Basic
The simplest usage.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(0)
</script>

<template>
  <sue-rate v-model:value="value" />
</template>
```
### Half star
Support select half star.
```vue
<script lang="ts" setup>
import { ref } from 'vue'

const val = ref(2.5)
</script>

<template>
  <sue-rate v-model:value="val" allow-half />
</template>
```
### Show copywriting
Add copywriting in rate components.
```vue
<script setup lang="ts">
import type { RateProps } from '@sue/design-web-vue'
import { ref } from 'vue'

function getDescTitle(value: number, desc: RateProps['tooltips']) {
  const item = desc?.[value - 1]
  return typeof item === 'object' ? item.title : item
}
const desc: RateProps['tooltips'] = [
  'terrible',
  { placement: 'top', title: 'bad', trigger: 'hover' },
  'normal',
  'good',
  'wonderful',
]
const value = ref(3)
</script>

<template>
  <sue-flex gap="middle" vertical>
    <sue-rate v-model:value="value" :tooltips="desc" />
    <template v-if="value">
      <span>{{ getDescTitle(value, desc) }}</span>
    </template>
  </sue-flex>
</template>
```
### Read only
Read only, can't use mouse to interact.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(2)
</script>

<template>
  <sue-rate v-model:value="value" disabled />
</template>
```
### Clear star
Support set allow to clear star when click again.
```vue
<script lang="ts" setup>
import { ref } from 'vue'

const val = ref(3)
const val1 = ref(3)
</script>

<template>
  <sue-flex gap="middle" vertical>
    <sue-flex gap="middle">
      <sue-rate v-model:value="val" />
      <span>allowClear: true</span>
    </sue-flex>
    <sue-flex gap="middle">
      <sue-rate v-model:value="val1" :allow-clear="false" />
      <span>allowClear: false</span>
    </sue-flex>
  </sue-flex>
</template>
```
### Other Character
Replace the default star to other character like alphabet, digit, iconfont or even Chinese word.
```vue
<script lang="ts" setup>
import { HeartOutlined } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const value1 = ref(0)
const value2 = ref(0)
const value3 = ref(0)
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-rate v-model:value="value1" :character="h(HeartOutlined)" allow-half />
    <sue-rate v-model:value="value2" character="A" allow-half style="font-size: 36px" />
    <sue-rate v-model:value="value3" character="好" allow-half />
  </sue-flex>
</template>
```
### Customize character
Can customize each character using `(RateProps) => ReactNode`.
```vue
<script lang="ts" setup>
import { FrownOutlined, MehOutlined, SmileOutlined } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const customIcons: Record<number, any> = {
  1: h(FrownOutlined),
  2: h(FrownOutlined),
  3: h(MehOutlined),
  4: h(SmileOutlined),
  5: h(SmileOutlined),
}
const value = ref(2)
const value2 = ref(3)
</script>

<template>
  <sue-flex gap="middle" vertical>
    <sue-rate v-model:value="value" :character="({ index = 0 }) => index + 1" />
    <sue-rate v-model:value="value2" :character="({ index = 0 }) => customIcons[index + 1]" />
  </sue-flex>
</template>
```
### Sizes
Three sizes.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value1 = ref(0)
const value2 = ref(0)
const value3 = ref(0)
</script>

<template>
  <sue-flex vertical :gap="12">
    <sue-rate v-model:value="value1" size="large" />
    <sue-rate v-model:value="value2" />
    <sue-rate v-model:value="value3" size="small" />
  </sue-flex>
</template>
```
### Component Token
Component Token Debug.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(2.5)
</script>

<template>
  <sue-config-provider
    :theme="{
      components: {
        Rate: {
          starColor: 'blue',
          starSize: 40,
          starHoverScale: 'scale(2)',
          starBg: 'red',
        },
      },
    }"
  >
    <sue-rate v-model:value="value" allow-half />
  </sue-config-provider>
</template>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Props

| Property | Description | type | Default | Version |
| --- | --- | --- | --- | --- |
| allowClear | Whether to allow clear when click again | boolean | true |  |
| allowHalf | Whether to allow semi selection | boolean | false |  |
| character | The custom character of rate | VueNode \| (RateProps) => VueNode | &lt;StarFilled /> | function(): 4.4.0 |
| count | Star count | number | 5 |  |
| disabled | If read only, unable to interact | boolean | false |  |
| keyboard | Support keyboard operation | boolean | true | 5.18.0 |
| size | Star size | 'small' \| 'medium' \| 'large' | 'medium' |  |
| tooltips | Customize tooltip by each character | [TooltipProps](/components/tooltip#api)[\] \| string\[] | - |  |
| value | The current value, support `v-model:value` | number | - |  |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Callback when select value | (value: number) =&gt; void | - |
| hoverChange | Callback when hover item | (value: number) =&gt; void | - |
| focus | Callback when component get focus | () =&gt; void | - |
| blur | Callback when component lose focus | () =&gt; void | - |
| keydown | Callback when keydown on component | (e: KeyboardEvent) =&gt; void | - |
| mouseleave | Callback when mouse leaves the component | (e: FocusEvent) =&gt; void | - |

### Methods

| Name    | Description  |
| ------- | ------------ |
| blur()  | Remove focus |
| focus() | Get focus    |

## Design Token

<ComponentTokenTable component="Rate"></ComponentTokenTable>
