# Checkbox

## When To Use {#when-to-use}

## Examples {#examples}

### Basic
Basic usage of checkbox.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const checked = shallowRef(false)
</script>

<template>
  <sue-checkbox v-model:checked="checked">
    Checkbox
  </sue-checkbox>
</template>
```
### Disabled
Disabled checkbox.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const checked1 = ref(false)
const checked2 = ref(false)
const checked3 = ref(true)
</script>

<template>
  <sue-checkbox v-model:checked="checked1" disabled />
  <br>
  <sue-checkbox v-model:checked="checked2" disabled indeterminate />
  <br>
  <sue-checkbox v-model:checked="checked3" disabled />
</template>
```
### Controlled Checkbox
Communicated with other components.
```vue
<script setup lang="ts">
import { computed, shallowRef } from 'vue'

const checked = shallowRef(true)
const disabled = shallowRef(false)

function toggleChecked() {
  checked.value = !checked.value
}

function toggleDisable() {
  disabled.value = !disabled.value
}

function onChange(e: any) {
  console.log('checked = ', e.target.checked)
  checked.value = e.target.checked
}

const label = computed(() => `${checked.value ? 'Checked' : 'Unchecked'}-${disabled.value ? 'Disabled' : 'Enabled'}`)
</script>

<template>
  <p style="margin-bottom: 20px">
    <sue-checkbox
      :checked="checked"
      :disabled="disabled"
      @change="onChange"
    >
      {{ label }}
    </sue-checkbox>
  </p>
  <p>
    <sue-button type="primary" size="small" @click="toggleChecked">
      {{ !checked ? 'Check' : 'Uncheck' }}
    </sue-button>
    <sue-button style="margin: 0 10px" type="primary" size="small" @click="toggleDisable">
      {{ !disabled ? 'Disable' : 'Enable' }}
    </sue-button>
  </p>
</template>
```
### Checkbox Group
Generate a group of checkboxes from an array.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const plainOptions = ['Apple', 'Pear', 'Orange']

const options: any[] = [
  { label: 'Apple', value: 'Apple', className: 'label-1' },
  { label: 'Pear', value: 'Pear', className: 'label-2' },
  { label: 'Orange', value: 'Orange', className: 'label-3' },
]

const optionsWithDisabled: any[] = [
  { label: 'Apple', value: 'Apple', className: 'label-1' },
  { label: 'Pear', value: 'Pear', className: 'label-2' },
  { label: 'Orange', value: 'Orange', className: 'label-3', disabled: false },
]

const val = shallowRef()
</script>

<template>
  <sue-checkbox-group v-model:value="val" :default-value="['Apple']" :options="plainOptions" />
  <br>
  <br>
  <sue-checkbox-group v-model:value="val" :default-value="['Apple']" :options="options" />
  <br>
  <br>
  <sue-checkbox-group v-model:value="val" disabled :default-value="['Apple']" :options="optionsWithDisabled" />
</template>
```
### Check all
The `indeterminate` property can help you to achieve a 'check all' effect.
```vue
<script setup lang="ts">
import { computed, shallowRef } from 'vue'

const plainOptions = ['Apple', 'Pear', 'Orange']
const defaultCheckedList = ['Apple', 'Orange']

const checkedList = shallowRef<string[]>(defaultCheckedList)

const checkAll = computed(() => plainOptions.length === checkedList.value.length)
const indeterminate = computed(() => checkedList.value.length > 0 && checkedList.value.length < plainOptions.length)

function onChange(list: string[]) {
  checkedList.value = list
}

function onCheckAllChange(e: any) {
  checkedList.value = e.target.checked ? plainOptions : []
}
</script>

<template>
  <sue-checkbox
    :indeterminate="indeterminate"
    :checked="checkAll"
    @change="onCheckAllChange"
  >
    Check all
  </sue-checkbox>
  <sue-divider />
  <sue-checkbox-group
    :options="plainOptions"
    :value="checkedList"
    @change="onChange"
  />
</template>
```
### Use with Grid
We can use Checkbox and Grid in CheckboxGroup, to implement complex layout.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref([])

function onChange(checkedValues: any[]) {
  console.log('checked = ', checkedValues)
}
</script>

<template>
  <sue-checkbox-group v-model:value="value" style="width: 100%" @change="onChange">
    <sue-row>
      <sue-col :span="8">
        <sue-checkbox value="A">
          A
        </sue-checkbox>
      </sue-col>
      <sue-col :span="8">
        <sue-checkbox value="B">
          B
        </sue-checkbox>
      </sue-col>
      <sue-col :span="8">
        <sue-checkbox value="C">
          C
        </sue-checkbox>
      </sue-col>
      <sue-col :span="8">
        <sue-checkbox value="D">
          D
        </sue-checkbox>
      </sue-col>
      <sue-col :span="8">
        <sue-checkbox value="E">
          E
        </sue-checkbox>
      </sue-col>
    </sue-row>
  </sue-checkbox-group>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Checkbox by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { CheckboxProps } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'
import { ref } from 'vue'

const checked = ref(true)
const { token } = theme.useToken()

// Object styles — 静态样式对象
const stylesObject: CheckboxProps['styles'] = {
  icon: {
    borderRadius: '6px',
  },
  label: {
    color: 'blue',
  },
}

// Function classes — 根据 checked 状态动态返回类名
const classesFn: CheckboxProps['classes'] = (info) => {
  const base: Record<string, string> = {
    root: 'checkbox-demo-root',
    icon: 'checkbox-demo-icon',
    label: 'checkbox-demo-label',
  }
  if (info.props.checked) {
    return {
      root: base.root,
      icon: `${base.icon} checkbox-demo-icon-checked`,
      label: `${base.label} checkbox-demo-label-checked`,
    }
  }
  return base
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-checkbox :styles="stylesObject">
      Object styles
    </sue-checkbox>
    <sue-checkbox
      v-model:checked="checked"
      :classes="classesFn"
    >
      Function classes
    </sue-checkbox>
  </sue-flex>
</template>

<style>
.checkbox-demo-root {
  border-radius: v-bind('`${token.borderRadius}px`');
  background-color: v-bind('token.colorBgContainer');
}

.checkbox-demo-icon {
  border-color: v-bind('token.colorWarning') !important;
}

.checkbox-demo-icon-checked {
  background-color: v-bind('token.colorWarning') !important;
  border-color: v-bind('token.colorWarning') !important;
}

.checkbox-demo-label {
  color: v-bind('token.colorTextDisabled') !important;
  font-weight: bold;
}

.checkbox-demo-label-checked {
  color: v-bind('token.colorWarning') !important;
}
</style>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Checkbox

#### Props {#checkbox-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| checked | Specifies whether the checkbox is selected, support `v-model:checked` | string \| number \| boolean \| object | false | - |
| checkedValue | The value when checked | string \| number \| boolean \| object | true | - |
| defaultChecked | Whether to set the initial state | string \| number \| boolean \| object | false | - |
| disabled | If disable checkbox | boolean | false | - |
| indeterminate | The indeterminate checked state of checkbox | boolean | false | - |
| unCheckedValue | The value when unchecked | string \| number \| boolean \| object | false | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: \{ props \})=&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: \{ props \})=&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |

#### Events {#checkbox-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | The callback function that is triggered when the state changes | (e: CheckboxChangeEvent) =&gt; void | - |
| focus | Called when entering the component | function() | - |
| blur | Called when leaving the component | function() | - |

### CheckboxGroup

#### Props {#checkboxgroup-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| options | Specifies options | string\[] \| number\[] \| Option\[] | \[] | - |
| disabled | If disable all checkboxes | boolean | false | - |
| name | The `name` property of all `input[type="checkbox"]` children | string | - | - |
| value | Used for setting the currently selected value, support `v-model:value` | (string \| number \| boolean)\[] | \[] | - |
| labelRender | - | (params: &#123; item: CheckboxOptionType, index: number &#125;) =&gt; any | - | - |

#### Events {#checkboxgroup-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | The callback function that is triggered when the state changes | (checkedValue: T[]) =&gt; void | - |

#### Slots {#checkboxgroup-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| labelRender | - | (params: &#123; item: CheckboxOptionType, index: number &#125;) =&gt; any | - |

## Semantic DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Checkbox" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
