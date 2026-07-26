# Switch

## When To Use {#when-to-use}

- If you need to represent the switching between two states or on-off state.
- The difference between `Switch` and `Checkbox` is that `Switch` will trigger a state change directly when you toggle it, while `Checkbox` is generally used for state marking, which should work in conjunction with submit operation.

## Examples {#examples}

### Basic
The most basic usage.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const checked = shallowRef(true)

function onChange(checked: boolean) {
  console.log(`switch to ${checked}`)
}
</script>

<template>
  <sue-switch v-model:checked="checked" @change="onChange" />
</template>
```
### Disabled
Disabled state of `Switch`.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const disabled = ref(true)
const checked = ref(true)

function toggle() {
  disabled.value = !disabled.value
}
</script>

<template>
  <sue-space vertical>
    <sue-switch v-model:checked="checked" :disabled="disabled" />
    <sue-button type="primary" @click="toggle">
      Toggle disabled
    </sue-button>
  </sue-space>
</template>
```
### Text & icon
With text and icon.
```vue
<script setup lang="ts">
import { CheckOutlined, CloseOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const checked = shallowRef(true)
const checked1 = shallowRef(false)
const checked2 = shallowRef(true)
</script>

<template>
  <sue-space vertical>
    <sue-switch v-model:checked="checked" checked-children="开启" un-checked-children="关闭" />
    <sue-switch v-model:checked="checked1" checked-children="1" un-checked-children="0" />
    <sue-switch v-model:checked="checked2">
      <template #checkedChildren>
        <CheckOutlined />
      </template>
      <template #unCheckedChildren>
        <CloseOutlined />
      </template>
    </sue-switch>
  </sue-space>
</template>
```
### Two sizes
`size="small"` represents a small sized switch.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const checked1 = shallowRef(true)
const checked2 = shallowRef(true)
</script>

<template>
  <sue-switch v-model:checked="checked1" />
  <br>
  <sue-switch v-model:checked="checked2" size="small" />
</template>
```
### Loading
Mark a pending state of switch.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const checked1 = shallowRef(true)
const checked2 = shallowRef(false)
</script>

<template>
  <sue-switch v-model:checked="checked1" loading />
  <br>
  <sue-switch v-model:checked="checked2" size="small" loading />
</template>
```
### Custom component token
Custom component token.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const checked = shallowRef(true)
const theme = {
  components: {
    Switch: {
      trackHeight: 14,
      trackMinWidth: 32,
      // opacityLoading: 0.1,
      colorPrimary: 'rgb(25, 118, 210, 0.5)',
      trackPadding: -3,
      handleSize: 20,
      handleBg: 'rgb(25, 118, 210)',
      handleShadow:
        'rgba(0, 0, 0, 0.2) 0px 2px 1px -1px, rgba(0, 0, 0, 0.14) 0px 1px 1px 0px, rgba(0, 0, 0, 0.12) 0px 1px 3px 0px',
      // innerMinMargin: 4,
      // innerMaxMargin: 8,
    },
  },
}
</script>

<template>
  <sue-config-provider :theme="theme">
    <sue-space>
      <sue-switch v-model:checked="checked" />
    </sue-space>
  </sue-config-provider>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Switch by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import { theme } from '@sue/design-web-vue'

const { token } = theme.useToken()

const classes = {
  root: 'custom-switch-root',
}

const stylesObject = {
  root: {
    backgroundColor: '#F5D2D2',
  },
}

function stylesFn(info: any) {
  if (info.props.size === 'medium') {
    return {
      root: {
        backgroundColor: '#BDE3C3',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-switch
      size="small"
      checked-children="on"
      un-checked-children="off"
      :classes="classes"
      :styles="stylesObject"
    />
    <sue-switch :classes="classes" size="medium" :styles="stylesFn" />
  </sue-flex>
</template>

<style scoped>
.custom-switch-root {
  width: 40px;
  background-color: v-bind('token.colorPrimary');
}
</style>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Props {#props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| autoFocus | Auto focus when component mounted | boolean | false | - |
| checked | Determine whether the Switch is checked, support `v-model:checked` | string \| number \| boolean \| object | false | - |
| checkedChildren | The content to be shown when the state is checked | VueNode | - | - |
| checkedValue | The value when checked | string \| number \| boolean \| object | true | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function | SwitchClassNamesType | - | - |
| defaultChecked | Whether to set the initial state | string \| number \| boolean \| object | false | - |
| defaultValue | Alias for `defaultChecked` | string \| number \| boolean \| object | - | 5.12.0 |
| disabled | Disable switch | boolean | false | - |
| loading | Loading state of switch | boolean | false | - |
| size | The size of the Switch, options: `medium` `small` | `medium` \| `small` | `medium` | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | SwitchStylesType | - | - |
| unCheckedChildren | The content to be shown when the state is unchecked | VueNode | - | - |
| unCheckedValue | The value when unchecked | string \| number \| boolean \| object | false | - |
| value | Alias for `checked`, support `v-model:value` | string \| number \| boolean \| object | - | 5.12.0 |

### Events {#events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Trigger when the checked state is changing | (checked: boolean, event: Event) =&gt; void | - |
| click | Trigger when clicked | (checked: boolean, event: Event) =&gt; void | - |

### Slots {#slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| checkedChildren | The content to be shown when the state is checked | () =&gt; VueNode | - |
| unCheckedChildren | The content to be shown when the state is unchecked | () =&gt; VueNode | - |

### Methods {#methods}

| Name | Description | Version |
| --- | --- | --- |
| blur() | Remove focus | - |
| focus() | Get focus | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Switch"></ComponentTokenTable>

## FAQ

### Why not work in Form.Item? {#faq-binding-data}

Form.Item default bind value to `value` property, but Switch value property is `checked`. You can use `v-model:checked` to change bind property.

```vue
<sue-form-item name="fieldA">
  <sue-switch v-model:checked="form.fieldA" />
</sue-form-item>
```
