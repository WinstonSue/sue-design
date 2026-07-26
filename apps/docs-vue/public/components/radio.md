# Radio

## When To Use

- Used to select a single state from multiple options.
- The difference from Select is that Radio is visible to the user and can facilitate the comparison of choice, which means there shouldn't be too many of them.

```vue
<script lang="ts" setup>
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <!-- When use RadioGroup, recommended ✅ -->
  <sue-radio-group
    v-model:value="value"
    :options="[
      { value: 1, label: 'A' },
      { value: 2, label: 'B' },
      { value: 3, label: 'C' },
    ]"
  />
  <!--  No recommended 🙅🏻‍♀️  -->
  <sue-radio-group v-model:value="value">
    <sue-radio :value="1">
      A
    </sue-radio>
    <sue-radio :value="2">
      B
    </sue-radio>
    <sue-radio :value="3">
      C
    </sue-radio>
  </sue-radio-group>
</template>
```

## Examples

### Basic
The simplest use.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const val = shallowRef()
</script>

<template>
  <sue-radio v-model:checked="val">
    Radio
  </sue-radio>
</template>
```
### disabled
Radio unavailable.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const disabled = shallowRef(true)
function toggleDisabled() {
  disabled.value = !disabled.value
}
</script>

<template>
  <sue-space direction="vertical">
    <sue-space>
      <sue-radio :checked="false" :disabled="disabled">
        Disabled
      </sue-radio>
      <sue-radio :checked="true" :disabled="disabled">
        Disabled
      </sue-radio>
    </sue-space>
    <sue-button type="primary" @click="toggleDisabled">
      Toggle disabled
    </sue-button>
  </sue-space>
</template>
```
### Radio Group
A group of radio components.
```vue
<script setup lang="ts">
import type { RadioOptionType } from '@sue/design-web-vue'
import { BarChartOutlined, DotChartOutlined, LineChartOutlined, PieChartOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const iconsMap: any = {
  1: LineChartOutlined,
  2: DotChartOutlined,
  3: BarChartOutlined,
  4: PieChartOutlined,
}
const options: RadioOptionType[] = [
  {
    value: 1,
    class: 'option-1',
    label: 'LineChat',
  },
  {
    value: 2,
    class: 'option-2',
    label: 'DotChart',
  },
  {
    value: 3,
    class: 'option-3',
    label: 'BarChart',
  },
  {
    value: 4,
    class: 'option-4',
    label: 'PieChart',
  },
]
const val = shallowRef(1)
</script>

<template>
  <sue-radio-group v-model:value="val" :options="options">
    <template #labelRender="{ item }">
      <sue-flex gap="small" justify="center" align="center" vertical>
        <component :is="iconsMap[item.value]" style="font-size: 18px;" />
        {{ item.label }}
      </sue-flex>
    </template>
  </sue-radio-group>
</template>
```
### Vertical Radio.Group
Vertical Radio.Group, with more radios.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const val = shallowRef(1)
</script>

<template>
  <sue-radio-group v-model:value="val" vertical>
    <sue-radio :value="1">
      Option A
    </sue-radio>
    <sue-radio :value="2">
      Option B
    </sue-radio>
    <sue-radio :value="3">
      Option C
    </sue-radio>
    <sue-radio :value="4">
      More...
      <sue-input v-if="val === 4" style="width: 100px; margin-left: 10px" />
    </sue-radio>
  </sue-radio-group>
</template>
```
### Block Radio.Group
The `block` property will make a Radio.Group fit to its parent width.
```vue
<script setup lang="ts">
import type { CheckboxOptionType } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const options: CheckboxOptionType[] = [
  { label: 'Apple', value: 'Apple' },
  { label: 'Pear', value: 'Pear' },
  { label: 'Orange', value: 'Orange' },
]
const value = shallowRef('Apple')
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-radio-group v-model:value="value" block :options="options" />
    <sue-radio-group
      v-model:value="value"
      block
      :options="options"
      option-type="button"
      button-style="solid"
    />
    <sue-radio-group
      v-model:value="value"
      block
      :options="options"
      option-type="button"
    />
  </sue-flex>
</template>
```
### Radio.Group group - optional
Render radios by configuring `options`. Radio type can also be set through the `optionType` parameter.
```vue
<script setup lang="ts">
import type { CheckboxOptionType } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const plainOptions = ['Apple', 'Pear', 'Orange']
const options: CheckboxOptionType[] = [
  { label: 'Apple', value: 'Apple' },
  { label: 'Pear', value: 'Pear' },
  { label: 'Orange', value: 'Orange', title: 'Orange' },
]
const optionsWithDisabled: CheckboxOptionType[] = [
  { label: 'Apple', value: 'Apple' },
  { label: 'Pear', value: 'Pear' },
  { label: 'Orange', value: 'Orange', disabled: true },
]

const value1 = shallowRef('Apple')
const value2 = shallowRef('Apple')
const value3 = shallowRef('Apple')
const value4 = shallowRef('Apple')
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-radio-group v-model:value="value1" :options="plainOptions" />
    <sue-radio-group v-model:value="value2" :options="optionsWithDisabled" />
    <br>
    <sue-radio-group v-model:value="value3" :options="options" option-type="button" />
    <sue-radio-group v-model:value="value4" :options="optionsWithDisabled" option-type="button" button-style="solid" />
  </sue-flex>
</template>
```
### radio style
The combination of radio button style.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const value = shallowRef('a')
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-radio-group v-model:value="value">
      <sue-radio-button value="a">
        Hangzhou
      </sue-radio-button>
      <sue-radio-button value="b">
        Shanghai
      </sue-radio-button>
      <sue-radio-button value="c">
        Beijing
      </sue-radio-button>
      <sue-radio-button value="d">
        Chengdu
      </sue-radio-button>
    </sue-radio-group>
    <sue-radio-group v-model:value="value">
      <sue-radio-button value="a">
        Hangzhou
      </sue-radio-button>
      <sue-radio-button value="b" disabled>
        Shanghai
      </sue-radio-button>
      <sue-radio-button value="c">
        Beijing
      </sue-radio-button>
      <sue-radio-button value="d">
        Chengdu
      </sue-radio-button>
    </sue-radio-group>
    <sue-radio-group v-model:value="value" disabled>
      <sue-radio-button value="a">
        Hangzhou
      </sue-radio-button>
      <sue-radio-button value="b">
        Shanghai
      </sue-radio-button>
      <sue-radio-button value="c">
        Beijing
      </sue-radio-button>
      <sue-radio-button value="d">
        Chengdu
      </sue-radio-button>
    </sue-radio-group>
  </sue-flex>
</template>
```
### Radio.Group with name
Passing the `name` property to all `input[type="radio"]` that are in the same Radio.Group. It is usually used to let the browser see your Radio.Group as a real "group" and keep the default behavior. For example, using left/right keyboard arrow to change your selection that in the same Radio.Group.
```vue
<script setup lang="ts">
import type { CheckboxOptionType } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const options: CheckboxOptionType[] = [
  { label: 'A', value: 1 },
  { label: 'B', value: 2 },
  { label: 'C', value: 3 },
  { label: 'D', value: 4 },
]
const val = shallowRef(1)
</script>

<template>
  <sue-radio-group v-model:value="val" name="radiogroup" :options="options" />
</template>
```
### Size
There are three sizes available: large, medium, and small. It can coordinate with input box.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const value = shallowRef()
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-radio-group v-model:value="value" size="small" default-value="a">
      <sue-radio-button value="a">
        Hangzhou
      </sue-radio-button>
      <sue-radio-button value="b">
        Shanghai
      </sue-radio-button>
      <sue-radio-button value="c">
        Beijing
      </sue-radio-button>
      <sue-radio-button value="d">
        Chengdu
      </sue-radio-button>
    </sue-radio-group>
    <sue-radio-group v-model:value="value" default-value="a">
      <sue-radio-button value="a">
        Hangzhou
      </sue-radio-button>
      <sue-radio-button value="b">
        Shanghai
      </sue-radio-button>
      <sue-radio-button value="c">
        Beijing
      </sue-radio-button>
      <sue-radio-button value="d">
        Chengdu
      </sue-radio-button>
    </sue-radio-group>
    <sue-radio-group v-model:value="value" size="large" disabled default-value="a">
      <sue-radio-button value="a">
        Hangzhou
      </sue-radio-button>
      <sue-radio-button value="b">
        Shanghai
      </sue-radio-button>
      <sue-radio-button value="c">
        Beijing
      </sue-radio-button>
      <sue-radio-button value="d">
        Chengdu
      </sue-radio-button>
    </sue-radio-group>
  </sue-flex>
</template>
```
### Solid radio button
Solid radio button style.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const value = shallowRef('a')
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-radio-group v-model:value="value" button-style="solid">
      <sue-radio-button value="a">
        Hangzhou
      </sue-radio-button>
      <sue-radio-button value="b">
        Shanghai
      </sue-radio-button>
      <sue-radio-button value="c">
        Beijing
      </sue-radio-button>
      <sue-radio-button value="d">
        Chengdu
      </sue-radio-button>
    </sue-radio-group>
    <sue-radio-group v-model:value="value" button-style="solid">
      <sue-radio-button value="a">
        Hangzhou
      </sue-radio-button>
      <sue-radio-button value="b" disabled>
        Shanghai
      </sue-radio-button>
      <sue-radio-button value="c">
        Beijing
      </sue-radio-button>
      <sue-radio-button value="d">
        Chengdu
      </sue-radio-button>
    </sue-radio-group>
  </sue-flex>
</template>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Radio/RadioButton

#### Props {#radio-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| checked | Specifies whether the radio is selected, support `v-model:checked` | boolean | false |  |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - | -|
| disabled | Disable radio | boolean | false |  |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | - |
| value | According to value for comparison, to determine whether the selected | any | - |  |

#### Methods {#radio-methods}

| Name    | Description  |
| ------- | ------------ |
| blur()  | Remove focus |
| focus() | Get focus    |

### RadioGroup

Radio group can wrap a group of `Radio`.

#### Props {#radiogroup-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| block | Option to fit RadioGroup width to its parent width | boolean | false | - |
| buttonStyle | The style type of radio button | `outline` \| `solid` | `outline` |  |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - | - |
| defaultValue | Default selected value | any | - |  |
| disabled | Disable all radio buttons | boolean | false |  |
| name | The `name` property of all `input[type="radio"]` children. If not set, it will fallback to a randomly generated name | string | - |  |
| options | Set children optional | string\[] \| number\[] \| Array&lt;[CheckboxOptionType](#checkboxoptiontype)> | - |  |
| optionType | Set Radio optionType | `default` \| `button` | `default` | - |
| orientation | Orientation | `horizontal` \| `vertical` | `horizontal` |  |
| size | The size of radio button style | `large` \| `medium` \| `small` | - |  |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | - |
| value | Used for setting the currently selected value, support `v-model:value` | any | - |  |
| vertical | If true, the Radio group will be vertical. Simultaneously existing with `orientation`, `orientation` takes priority | boolean | false |  |

#### Events {#radiogroup-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | The callback function that is triggered when the state changes  | (e: RadioChangeEvent) =&gt; void | - |

#### Slots {#radiogroup-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| labelRender | label render slot | (params: &#123; item: CheckboxOptionType, index: number &#125;) =&gt; any | - |

## Types

### CheckboxOptionType

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| label | The text used to display as the Radio option | `string` | - | - |
| value | The value associated with the Radio option | `string` \| `number` \| `boolean` | - | - |
| style | The style to apply to the Radio option | `CSSProperties` | - | - |
| class | class of the Radio option | `string` | - | - |
| disabled | Specifies whether the Radio option is disabled | `boolean` | `false` | - |
| title | Adds the Title attribute value | `string` | - | - |
| id | Adds the Radio Id attribute value | `string` | - | - |
| onChange | Triggered when the value of the Radio Group changes | `(e: CheckboxChangeEvent) => void;` | - | - |
| required | Specifies whether the Radio option is required | `boolean` | `false` | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Radio"></ComponentTokenTable>
