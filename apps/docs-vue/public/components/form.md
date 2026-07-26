# Form

## When To Use {#when-to-use}

- When you need to create an instance or collect information.
- When you need to validate fields in certain rules.

## Examples {#examples}

### Basic Usage
Basic form usage.
```vue
<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { reactive, shallowRef } from 'vue'

const model = reactive({
  username: '',
  password: '',
  remember: true,
})
function handleFinished(values: any) {
  console.log('Success:', values)
}
function handleFinishFailed(errorInfo: any) {
  console.log('Failed:', errorInfo)
}
const formRef = shallowRef<FormInstance>()
</script>

<template>
  <sue-form
    ref="formRef"
    :model="model"
    :label-col="{ span: 8 }"
    :wrapper-col="{ span: 16 }"
    style="max-width: 600px"
    auto-complete="off"
    @finish="handleFinished"
    @finish-failed="handleFinishFailed"
  >
    <sue-form-item name="username" label="Username" :rules="[{ required: true, message: 'Please input your username!' }]">
      <sue-input v-model:value="model.username" />
    </sue-form-item>
    <sue-form-item name="password" label="Password" :rules="[{ required: true, message: 'Please input your password!' }]">
      <sue-input-password v-model:value="model.password" />
    </sue-form-item>
    <sue-form-item name="remember" :label="null">
      <sue-checkbox v-model:checked="model.remember">
        Remember me!
      </sue-checkbox>
    </sue-form-item>
    <sue-form-item :label="null">
      <sue-button type="primary" html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### Form methods
Interact with form fields through form instance methods.
```vue
<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { reactive, shallowRef } from 'vue'

const formRef = shallowRef<FormInstance>()
const model = reactive({
  note: '',
  gender: undefined as string | undefined,
  customizeGender: '',
})

const genderOptions = [
  { label: 'male', value: 'male' },
  { label: 'female', value: 'female' },
  { label: 'other', value: 'other' },
]

function handleGenderChange(value: string) {
  switch (value) {
    case 'male':
      model.note = 'Hi, man!'
      break
    case 'female':
      model.note = 'Hi, lady!'
      break
    case 'other':
      model.note = 'Hi there!'
      break
    default:
      break
  }
}

function handleFinish(values: any) {
  console.log(values)
}

function handleReset() {
  formRef.value?.resetFields?.()
}

function handleFill() {
  formRef.value?.setFieldsValue?.({ note: 'Hello world!', gender: 'male' })
}
</script>

<template>
  <sue-form
    ref="formRef"
    name="control-hooks"
    :model="model"
    :label-col="{ span: 8 }"
    :wrapper-col="{ span: 16 }"
    style="max-width: 600px"
    @finish="handleFinish"
  >
    <sue-form-item name="note" label="Note" :rules="[{ required: true }]">
      <sue-input v-model:value="model.note" />
    </sue-form-item>
    <sue-form-item name="gender" label="Gender" :rules="[{ required: true }]">
      <sue-select
        v-model:value="model.gender"
        allow-clear
        placeholder="Select a option and change input text above"
        :options="genderOptions"
        @change="handleGenderChange"
      />
    </sue-form-item>
    <sue-form-item v-if="model.gender === 'other'" name="customizeGender" label="Customize Gender" :rules="[{ required: true }]">
      <sue-input v-model:value="model.customizeGender" />
    </sue-form-item>
    <sue-form-item :label="null">
      <sue-space>
        <sue-button type="primary" html-type="submit">
          Submit
        </sue-button>
        <sue-button html-type="button" @click="handleReset">
          Reset
        </sue-button>
        <sue-button type="link" html-type="button" @click="handleFill">
          Fill form
        </sue-button>
      </sue-space>
    </sue-form-item>
  </sue-form>
</template>
```
### Form Layout
Switch between horizontal, vertical, and inline layouts.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  layout: 'horizontal',
  fieldA: '',
  fieldB: '',
})
</script>

<template>
  <sue-form
    :model="model"
    :layout="model.layout as any"
    :style="{ maxWidth: model.layout === 'inline' ? 'none' : '600px' }"
  >
    <sue-form-item label="Form Layout" name="layout">
      <sue-radio-group v-model:value="model.layout">
        <sue-radio-button value="horizontal">
          Horizontal
        </sue-radio-button>
        <sue-radio-button value="vertical">
          Vertical
        </sue-radio-button>
        <sue-radio-button value="inline">
          Inline
        </sue-radio-button>
      </sue-radio-group>
    </sue-form-item>
    <sue-form-item label="Field A" name="fieldA">
      <sue-input v-model:value="model.fieldA" placeholder="input placeholder" />
    </sue-form-item>
    <sue-form-item label="Field B" name="fieldB">
      <sue-input v-model:value="model.fieldB" placeholder="input placeholder" />
    </sue-form-item>
    <sue-form-item :label="null">
      <sue-button type="primary">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### Form mix layout
Mix horizontal and vertical layouts in one page.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const modelHorizontal = reactive({
  horizontal: '',
  vertical: '',
  vertical2: '',
})

const modelVertical = reactive({
  horizontal: '',
  vertical: '',
  vertical2: '',
})
</script>

<template>
  <sue-form name="layout-multiple-horizontal" layout="horizontal" :model="modelHorizontal">
    <sue-form-item
      label="horizontal"
      name="horizontal"
      :rules="[{ required: true }]"
      :label-col="{ span: 4 }"
      :wrapper-col="{ span: 20 }"
    >
      <sue-input v-model:value="modelHorizontal.horizontal" />
    </sue-form-item>
    <sue-form-item layout="vertical" label="vertical" name="vertical" :rules="[{ required: true }]">
      <sue-input v-model:value="modelHorizontal.vertical" />
    </sue-form-item>
    <sue-form-item layout="vertical" label="vertical2" name="vertical2" :rules="[{ required: true }]">
      <sue-input v-model:value="modelHorizontal.vertical2" />
    </sue-form-item>
  </sue-form>

  <sue-divider />

  <sue-form name="layout-multiple-vertical" layout="vertical" :model="modelVertical">
    <sue-form-item label="vertical" name="vertical" :rules="[{ required: true }]">
      <sue-input v-model:value="modelVertical.vertical" />
    </sue-form-item>
    <sue-form-item label="vertical2" name="vertical2" :rules="[{ required: true }]">
      <sue-input v-model:value="modelVertical.vertical2" />
    </sue-form-item>
    <sue-form-item
      layout="horizontal"
      label="horizontal"
      name="horizontal"
      :rules="[{ required: true }]"
      :label-col="{ span: 4 }"
      :wrapper-col="{ span: 20 }"
    >
      <sue-input v-model:value="modelVertical.horizontal" />
    </sue-form-item>
  </sue-form>
</template>
```
### Form disabled
Disable all controls in a form.
```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'

const componentDisabled = ref(true)
const model = reactive({
  checkbox: true,
  radio: 'apple',
  input: '',
  select: undefined as string | undefined,
  switch: false,
})

const selectOptions = [{ label: 'Demo', value: 'demo' }]
</script>

<template>
  <sue-space direction="vertical" size="medium" style="width: 100%">
    <sue-checkbox v-model:checked="componentDisabled">
      Form disabled
    </sue-checkbox>
    <sue-form
      :model="model"
      layout="horizontal"
      :label-col="{ span: 4 }"
      :wrapper-col="{ span: 14 }"
      :disabled="componentDisabled"
      style="max-width: 600px"
    >
      <sue-form-item label="Checkbox" name="checkbox">
        <sue-checkbox v-model:checked="model.checkbox">
          Checkbox
        </sue-checkbox>
      </sue-form-item>
      <sue-form-item label="Radio" name="radio">
        <sue-radio-group v-model:value="model.radio">
          <sue-radio value="apple">
            Apple
          </sue-radio>
          <sue-radio value="pear">
            Pear
          </sue-radio>
        </sue-radio-group>
      </sue-form-item>
      <sue-form-item label="Input" name="input">
        <sue-input v-model:value="model.input" />
      </sue-form-item>
      <sue-form-item label="Select" name="select">
        <sue-select v-model:value="model.select" :options="selectOptions" />
      </sue-form-item>
      <sue-form-item label="Switch" name="switch">
        <sue-switch v-model:checked="model.switch" />
      </sue-form-item>
      <sue-form-item label="Button">
        <sue-button>Button</sue-button>
      </sue-form-item>
    </sue-form>
  </sue-space>
</template>
```
### Form variants
Switch variants for inputs inside form.
```vue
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
  <sue-form
    :model="model"
    layout="vertical"
    :variant="model.variant as any"
    style="max-width: 600px"
  >
    <sue-form-item label="Variant" name="variant">
      <sue-radio-group v-model:value="model.variant">
        <sue-radio-button v-for="item in variantOptions" :key="item.value" :value="item.value">
          {{ item.label }}
        </sue-radio-button>
      </sue-radio-group>
    </sue-form-item>
    <sue-form-item label="Username" name="username" :rules="[{ required: true }]">
      <sue-input v-model:value="model.username" placeholder="username" />
    </sue-form-item>
    <sue-form-item label="Password" name="password" :rules="[{ required: true }]">
      <sue-input-password v-model:value="model.password" placeholder="password" />
    </sue-form-item>
  </sue-form>
</template>
```
### Required style
Display required mark styles.
```vue
<script setup lang="ts">
import type { FormProps } from '@sue/design-web-vue'
import { InfoCircleOutlined } from '@sue/design-web-vue'
import { h, reactive } from 'vue'

const model = reactive({
  requiredMarkValue: 'optional',
  fieldA: '',
  fieldB: '',
})

const requiredMarkOptions = [
  { label: 'Default', value: true },
  { label: 'Optional', value: 'optional' },
  { label: 'Hidden', value: false },
  { label: 'Customize', value: 'customize' },
]

const customizeRequiredMark: NonNullable<FormProps['requiredMark']> = (labelNode, { required }) => {
  return h(
    'span',
    {},
    [
      h(
        'span',
        {
          style: {
            display: 'inline-block',
            marginRight: '8px',
            padding: '0 6px',
            borderRadius: '4px',
            color: required ? '#cf1322' : '#faad14',
            border: `1px solid ${required ? '#cf1322' : '#faad14'}`,
          },
        },
        required ? 'Required' : 'Optional',
      ),
      labelNode,
    ],
  )
}

function formRequiredMark(value: string | boolean) {
  return value === 'customize' ? customizeRequiredMark : value
}
</script>

<template>
  <sue-form
    layout="vertical"
    :model="model"
    :required-mark="formRequiredMark(model.requiredMarkValue as any)"
    style="max-width: 600px"
  >
    <sue-form-item label="Required Mark" name="requiredMarkValue">
      <sue-radio-group v-model:value="model.requiredMarkValue">
        <sue-radio-button v-for="item in requiredMarkOptions" :key="String(item.value)" :value="item.value">
          {{ item.label }}
        </sue-radio-button>
      </sue-radio-group>
    </sue-form-item>
    <sue-form-item label="Field A" required tooltip="This is a required field">
      <sue-input v-model:value="model.fieldA" placeholder="input placeholder" />
    </sue-form-item>
    <sue-form-item
      label="Field B"
      :tooltip="{ title: 'Tooltip with customize icon', icon: InfoCircleOutlined }"
    >
      <sue-input v-model:value="model.fieldB" placeholder="input placeholder" />
    </sue-form-item>
    <sue-form-item :label="null">
      <sue-button type="primary">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### Form size
Change form size for built-in controls.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  size: 'medium',
  input: '',
  select: undefined as string | undefined,
  switch: true,
})

const selectOptions = [{ label: 'Demo', value: 'demo' }]
</script>

<template>
  <sue-form
    :model="model"
    layout="horizontal"
    :label-col="{ span: 4 }"
    :wrapper-col="{ span: 14 }"
    :size="model.size as any"
    style="max-width: 600px"
  >
    <sue-form-item label="Form Size" name="size">
      <sue-radio-group v-model:value="model.size">
        <sue-radio-button value="small">
          Small
        </sue-radio-button>
        <sue-radio-button value="medium">
          Middle
        </sue-radio-button>
        <sue-radio-button value="large">
          Large
        </sue-radio-button>
      </sue-radio-group>
    </sue-form-item>
    <sue-form-item label="Input" name="input">
      <sue-input v-model:value="model.input" />
    </sue-form-item>
    <sue-form-item label="Select" name="select">
      <sue-select v-model:value="model.select" :options="selectOptions" />
    </sue-form-item>
    <sue-form-item label="InputNumber" name="number">
      <sue-input-number style="width: 100%" />
    </sue-form-item>
    <sue-form-item label="Switch" name="switch">
      <sue-switch v-model:checked="model.switch" />
    </sue-form-item>
    <sue-form-item label="Button">
      <sue-button>Button</sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### label can wrap
Allow label text to wrap.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  username: '',
  password: '',
  password1: '',
})
</script>

<template>
  <sue-form
    name="wrap"
    :model="model"
    :label-col="{ flex: '110px' }"
    label-align="left"
    label-wrap
    :wrapper-col="{ flex: 1 }"
    :colon="false"
    style="max-width: 600px"
  >
    <sue-form-item label="Normal label" name="username" :rules="[{ required: true }]">
      <sue-input v-model:value="model.username" />
    </sue-form-item>

    <sue-form-item label="A super long label text" name="password" :rules="[{ required: true }]">
      <sue-input v-model:value="model.password" />
    </sue-form-item>

    <sue-form-item label="A super long label text" name="password1">
      <sue-input v-model:value="model.password1" />
    </sue-form-item>

    <sue-form-item label=" ">
      <sue-button type="primary" html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### No block rule
Use warningOnly rules without blocking submit.
```vue
<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'
import { reactive, shallowRef } from 'vue'

const formRef = shallowRef<FormInstance>()
const model = reactive({
  url: '',
})

const rules = [
  { required: true },
  { type: 'url', warningOnly: true },
  { type: 'string', min: 6 },
]

function handleFinish() {
  message.success('Submit success!')
}

function handleFinishFailed() {
  message.error('Submit failed!')
}

function handleFill() {
  formRef.value?.setFieldsValue?.({ url: 'https://taobao.com/' })
}
</script>

<template>
  <sue-form
    ref="formRef"
    layout="vertical"
    :model="model"
    @finish="handleFinish"
    @finish-failed="handleFinishFailed"
  >
    <sue-form-item name="url" label="URL" :rules="rules">
      <sue-input v-model:value="model.url" placeholder="input placeholder" />
    </sue-form-item>
    <sue-form-item :label="null">
      <sue-space>
        <sue-button type="primary" html-type="submit">
          Submit
        </sue-button>
        <sue-button html-type="button" @click="handleFill">
          Fill
        </sue-button>
      </sue-space>
    </sue-form-item>
  </sue-form>
</template>
```
### Watch Hooks
Watch form values with Vue reactivity.
```vue
<script setup lang="ts">
import { computed, reactive, watch } from 'vue'

const model = reactive({
  username: 'Antdv Next',
  age: 18,
})

const watched = computed(() => ({
  username: model.username,
  age: model.age,
}))

watch(
  () => ({ ...model }),
  (val) => {
    console.log('form values changed:', val)
  },
)
</script>

<template>
  <sue-form layout="vertical" :model="model" style="max-width: 600px">
    <sue-form-item name="username" label="Username">
      <sue-input v-model:value="model.username" />
    </sue-form-item>
    <sue-form-item name="age" label="Age">
      <sue-input-number v-model:value="model.age" style="width: 100%" />
    </sue-form-item>
    <sue-form-item label="Watched Values">
      <pre style="margin: 0">{{ JSON.stringify(watched, null, 2) }}</pre>
    </sue-form-item>
  </sue-form>
</template>
```
### Validate Trigger
Configure validate trigger timing for fields.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  blurInput: '',
  changeInput: '',
})
</script>

<template>
  <sue-form layout="vertical" :model="model" style="max-width: 600px">
    <sue-form-item
      name="blurInput"
      label="Validate on Blur"
      validate-trigger="blur"
      :rules="[{ required: true, message: 'Please input on blur.' }]"
    >
      <sue-input v-model:value="model.blurInput" placeholder="blur to validate" />
    </sue-form-item>
    <sue-form-item
      name="changeInput"
      label="Validate on Change"
      validate-trigger="change"
      :rules="[{ required: true, message: 'Please input on change.' }]"
    >
      <sue-input v-model:value="model.changeInput" placeholder="change to validate" />
    </sue-form-item>
  </sue-form>
</template>
```
### Validate Only
Validate only without triggering UI status updates.
```vue
<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'
import { reactive, shallowRef } from 'vue'

const formRef = shallowRef<FormInstance>()
const model = reactive({
  username: '',
  password: '',
})

async function handleValidateOnly() {
  try {
    await formRef.value?.validateFields?.(['username', 'password'], { validateOnly: true })
    message.success('Validate only success')
  }
  catch {
    message.error('Validate only failed')
  }
}
</script>

<template>
  <sue-form ref="formRef" layout="vertical" :model="model" style="max-width: 600px">
    <sue-form-item name="username" label="Username" :rules="[{ required: true }]">
      <sue-input v-model:value="model.username" placeholder="username" />
    </sue-form-item>
    <sue-form-item name="password" label="Password" :rules="[{ required: true }]">
      <sue-input-password v-model:value="model.password" placeholder="password" />
    </sue-form-item>
    <sue-form-item :label="null">
      <sue-space>
        <sue-button type="primary" html-type="submit">
          Submit
        </sue-button>
        <sue-button html-type="button" @click="handleValidateOnly">
          Validate Only
        </sue-button>
      </sue-space>
    </sue-form-item>
  </sue-form>
</template>
```
### Path Prefix
Use nested paths for field names.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  user: {
    name: '',
    contact: {
      email: '',
    },
  },
  addresses: [
    { city: '', street: '' },
  ],
})
</script>

<template>
  <sue-form layout="vertical" :model="model" style="max-width: 600px">
    <sue-form-item :name="['user', 'name']" label="User Name" :rules="[{ required: true }]">
      <sue-input v-model:value="model.user.name" />
    </sue-form-item>
    <sue-form-item :name="['user', 'contact', 'email']" label="Email" :rules="[{ type: 'email' }]">
      <sue-input v-model:value="model.user.contact.email" />
    </sue-form-item>
    <sue-form-item label="Address">
      <sue-space direction="vertical" style="width: 100%">
        <sue-form-item :name="['addresses', 0, 'city']" label="City" :rules="[{ required: true }]">
          <sue-input v-model:value="model.addresses[0].city" />
        </sue-form-item>
        <sue-form-item :name="['addresses', 0, 'street']" label="Street">
          <sue-input v-model:value="model.addresses[0].street" />
        </sue-form-item>
      </sue-space>
    </sue-form-item>
  </sue-form>
</template>
```
### Dynamic Form Item
Add and remove form items dynamically.
```vue
<script setup lang="ts">
import { MinusCircleOutlined, PlusOutlined } from '@sue/design-web-vue'
import { reactive } from 'vue'

const model = reactive({
  names: [''],
})

const formItemLayout = {
  labelCol: { xs: { span: 24 }, sm: { span: 4 } },
  wrapperCol: { xs: { span: 24 }, sm: { span: 20 } },
}

const formItemLayoutWithoutLabel = {
  wrapperCol: { xs: { span: 24, offset: 0 }, sm: { span: 20, offset: 4 } },
}

function addField(value = '') {
  model.names.push(value)
}

function addFieldAtHead() {
  model.names.unshift('The head item')
}

function removeField(index: number) {
  model.names.splice(index, 1)
}

function handleFinish(values: any) {
  console.log('Received values of form:', values)
}
</script>

<template>
  <sue-form
    name="dynamic_form_item"
    :model="model"
    style="max-width: 600px"
    @finish="handleFinish"
  >
    <template v-for="(item, index) in model.names" :key="`passenger-${index}`">
      <sue-form-item
        v-bind="index === 0 ? formItemLayout : formItemLayoutWithoutLabel"
        :label="index === 0 ? 'Passengers' : ''"
        :name="['names', index]"
        :rules="[{ required: true, message: 'Please input passenger\'s name or delete this field.' }]"
      >
        <sue-input v-model:value="model.names[index]" placeholder="passenger name" style="width: 60%" />
        <MinusCircleOutlined
          v-if="model.names.length > 1"
          class="dynamic-delete-button"
          style="margin-left: 8px"
          @click="removeField(index)"
        />
      </sue-form-item>
    </template>

    <sue-form-item v-bind="formItemLayoutWithoutLabel">
      <sue-space direction="vertical" style="width: 60%">
        <sue-button type="dashed" block @click="addField()">
          <template #icon>
            <PlusOutlined />
          </template>
          Add field
        </sue-button>
        <sue-button type="dashed" block @click="addFieldAtHead">
          <template #icon>
            <PlusOutlined />
          </template>
          Add field at head
        </sue-button>
      </sue-space>
    </sue-form-item>

    <sue-form-item v-bind="formItemLayoutWithoutLabel">
      <sue-button type="primary" html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### Dynamic Form nest Items
Dynamic nested form items.
```vue
<script setup lang="ts">
import { MinusCircleOutlined, PlusOutlined } from '@sue/design-web-vue'
import { reactive } from 'vue'

const model = reactive({
  users: [
    { first: '', last: '' },
  ],
})

function addUser() {
  model.users.push({ first: '', last: '' })
}

function removeUser(index: number) {
  model.users.splice(index, 1)
}

function handleFinish(values: any) {
  console.log('Received values of form:', values)
}
</script>

<template>
  <sue-form
    name="dynamic_form_nest_item"
    :model="model"
    style="max-width: 600px"
    auto-complete="off"
    @finish="handleFinish"
  >
    <sue-space v-for="(user, index) in model.users" :key="`user-${index}`" align="baseline" style="display: flex; margin-bottom: 8px">
      <sue-form-item
        :name="['users', index, 'first']"
        :rules="[{ required: true, message: 'Missing first name' }]"
      >
        <sue-input v-model:value="user.first" placeholder="First Name" />
      </sue-form-item>
      <sue-form-item
        :name="['users', index, 'last']"
        :rules="[{ required: true, message: 'Missing last name' }]"
      >
        <sue-input v-model:value="user.last" placeholder="Last Name" />
      </sue-form-item>
      <MinusCircleOutlined @click="removeUser(index)" />
    </sue-space>

    <sue-form-item>
      <sue-button type="dashed" block @click="addUser">
        <template #icon>
          <PlusOutlined />
        </template>
        Add field
      </sue-button>
    </sue-form-item>

    <sue-form-item>
      <sue-button type="primary" html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### Complex Dynamic Form Item
Complex nested dynamic form items.
```vue
<script setup lang="ts">
import { CloseOutlined } from '@sue/design-web-vue'
import { reactive } from 'vue'

interface SubItem { first: string, second: string }

interface Item { name: string, list: SubItem[] }

const model = reactive<{ items: Item[] }>({
  items: [
    { name: '', list: [{ first: '', second: '' }] },
  ],
})

function addItem() {
  model.items.push({ name: '', list: [{ first: '', second: '' }] })
}

function removeItem(index: number) {
  model.items.splice(index, 1)
}

function addSubItem(index: number) {
  model.items[index].list.push({ first: '', second: '' })
}

function removeSubItem(itemIndex: number, subIndex: number) {
  model.items[itemIndex].list.splice(subIndex, 1)
}
</script>

<template>
  <sue-form
    name="dynamic_form_complex"
    :model="model"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 18 }"
    style="max-width: 600px"
  >
    <div style="display: flex; row-gap: 16px; flex-direction: column">
      <sue-card
        v-for="(item, index) in model.items"
        :key="`item-${index}`"
        size="small"
        :title="`Item ${index + 1}`"
        :extra="null"
      >
        <template #extra>
          <CloseOutlined @click="removeItem(index)" />
        </template>

        <sue-form-item :name="['items', index, 'name']" label="Name">
          <sue-input v-model:value="item.name" />
        </sue-form-item>

        <sue-form-item label="List">
          <div style="display: flex; flex-direction: column; row-gap: 16px">
            <sue-space
              v-for="(subItem, subIndex) in item.list"
              :key="`sub-${index}-${subIndex}`"
              align="baseline"
            >
              <sue-form-item no-style :name="['items', index, 'list', subIndex, 'first']">
                <sue-input v-model:value="subItem.first" placeholder="first" />
              </sue-form-item>
              <sue-form-item no-style :name="['items', index, 'list', subIndex, 'second']">
                <sue-input v-model:value="subItem.second" placeholder="second" />
              </sue-form-item>
              <CloseOutlined @click="removeSubItem(index, subIndex)" />
            </sue-space>
            <sue-button type="dashed" block @click="addSubItem(index)">
              + Add Sub Item
            </sue-button>
          </div>
        </sue-form-item>
      </sue-card>

      <sue-button type="dashed" block @click="addItem">
        + Add Item
      </sue-button>
    </div>

    <sue-form-item no-style>
      <div>
        <pre>{{ JSON.stringify(model, null, 2) }}</pre>
      </div>
    </sue-form-item>
  </sue-form>
</template>
```
### Nest
Nested fields with custom validation messages.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  user: {
    name: '',
    email: '',
    age: undefined as number | undefined,
    website: '',
    introduction: '',
  },
})

const validateMessages = {
  required: '${label} is required!',
  types: {
    email: '${label} is not a valid email!',
    number: '${label} is not a valid number!',
  },
  number: {
    range: '${label} must be between ${min} and ${max}',
  },
}

function handleFinish(values: any) {
  console.log(values)
}
</script>

<template>
  <sue-form
    name="nest-messages"
    :model="model"
    :label-col="{ span: 8 }"
    :wrapper-col="{ span: 16 }"
    style="max-width: 600px"
    :validate-messages="validateMessages"
    @finish="handleFinish"
  >
    <sue-form-item :name="['user', 'name']" label="Name" :rules="[{ required: true }]">
      <sue-input v-model:value="model.user.name" />
    </sue-form-item>
    <sue-form-item :name="['user', 'email']" label="Email" :rules="[{ type: 'email' }]">
      <sue-input v-model:value="model.user.email" />
    </sue-form-item>
    <sue-form-item :name="['user', 'age']" label="Age" :rules="[{ type: 'number', min: 0, max: 99 }]">
      <sue-input-number v-model:value="model.user.age" style="width: 100%" />
    </sue-form-item>
    <sue-form-item :name="['user', 'website']" label="Website">
      <sue-input v-model:value="model.user.website" />
    </sue-form-item>
    <sue-form-item :name="['user', 'introduction']" label="Introduction">
      <sue-textarea v-model:value="model.user.introduction" />
    </sue-form-item>
    <sue-form-item :label="null">
      <sue-button type="primary" html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### complex form control
Combine multiple controls in one line.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  username: '',
  address: {
    province: undefined as string | undefined,
    street: '',
  },
  year: '',
  month: '',
})

const provinceOptions = [
  { label: 'Zhejiang', value: 'Zhejiang' },
  { label: 'Jiangsu', value: 'Jiangsu' },
]

function handleFinish(values: any) {
  console.log('Received values of form: ', values)
}
</script>

<template>
  <sue-form
    name="complex-form"
    :model="model"
    :label-col="{ span: 8 }"
    :wrapper-col="{ span: 16 }"
    style="max-width: 600px"
    @finish="handleFinish"
  >
    <sue-form-item label="Username">
      <sue-space>
        <sue-form-item
          name="username"
          no-style
          :rules="[{ required: true, message: 'Username is required' }]"
        >
          <sue-input v-model:value="model.username" style="width: 160px" placeholder="Please input" />
        </sue-form-item>
        <sue-tooltip title="Useful information">
          <a href="#API">
            Need Help?
          </a>
        </sue-tooltip>
      </sue-space>
    </sue-form-item>

    <sue-form-item label="Address">
      <sue-space-compact block>
        <sue-form-item
          :name="['address', 'province']"
          no-style
          :rules="[{ required: true, message: 'Province is required' }]"
        >
          <sue-select v-model:value="model.address.province" placeholder="Select province" :options="provinceOptions" />
        </sue-form-item>
        <sue-form-item
          :name="['address', 'street']"
          no-style
          :rules="[{ required: true, message: 'Street is required' }]"
        >
          <sue-input v-model:value="model.address.street" style="width: 50%" placeholder="Input street" />
        </sue-form-item>
      </sue-space-compact>
    </sue-form-item>

    <sue-form-item label="BirthDate" style="margin-bottom: 0">
      <sue-form-item
        name="year"
        :rules="[{ required: true }]"
        style="display: inline-block; width: calc(50% - 8px)"
      >
        <sue-input v-model:value="model.year" placeholder="Input birth year" />
      </sue-form-item>
      <sue-form-item
        name="month"
        :rules="[{ required: true }]"
        style="display: inline-block; width: calc(50% - 8px); margin: 0 8px"
      >
        <sue-input v-model:value="model.month" placeholder="Input birth month" />
      </sue-form-item>
    </sue-form-item>

    <sue-form-item :label="null">
      <sue-button type="primary" html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### Customized Form Controls
Customized form controls.
```vue
<script setup lang="ts">
import type { PropType } from 'vue'
import { InputNumber, Select } from '@sue/design-web-vue'
import { defineComponent, h, reactive, ref, watch } from 'vue'

type Currency = 'rmb' | 'dollar'

interface PriceValue {
  number?: number
  currency?: Currency
}

const PriceInput = defineComponent({
  name: 'PriceInput',
  props: {
    value: {
      type: Object as PropType<PriceValue>,
      default: () => ({}),
    },
  },
  emits: ['update:value'],
  setup(props, { emit }) {
    const number = ref<number>(props.value?.number ?? 0)
    const currency = ref<Currency>(props.value?.currency ?? 'rmb')

    watch(
      () => props.value,
      (val) => {
        if (!val)
          return
        if (val.number !== undefined)
          number.value = val.number
        if (val.currency)
          currency.value = val.currency
      },
      { deep: true },
    )

    const triggerChange = (changedValue: Partial<PriceValue>) => {
      emit('update:value', {
        number: number.value,
        currency: currency.value,
        ...props.value,
        ...changedValue,
      })
    }

    const onNumberChange = (value: number | null) => {
      const newNumber = value ?? 0
      number.value = newNumber
      triggerChange({ number: newNumber })
    }

    const onCurrencyChange = (value: Currency) => {
      currency.value = value
      triggerChange({ currency: value })
    }

    return () => h(
      'span',
      { style: { display: 'inline-flex', alignItems: 'center' } },
      [
        h(InputNumber, {
          'value': props.value?.number ?? number.value,
          'onUpdate:value': onNumberChange,
          'style': { width: '100px' },
        }),
        h(Select, {
          'value': props.value?.currency ?? currency.value,
          'onUpdate:value': onCurrencyChange,
          'style': { width: '80px', margin: '0 8px' },
          'options': [
            { label: 'RMB', value: 'rmb' },
            { label: 'Dollar', value: 'dollar' },
          ],
        }),
      ],
    )
  },
})

const model = reactive({
  price: { number: 0, currency: 'rmb' as Currency },
})

function checkPrice(_rule: any, value: PriceValue) {
  if ((value?.number ?? 0) > 0) {
    return Promise.resolve()
  }
  return Promise.reject(new Error('Price must be greater than zero!'))
}

function handleFinish(values: any) {
  console.log('Received values from form: ', values)
}
</script>

<template>
  <sue-form name="customized_form_controls" layout="inline" :model="model" @finish="handleFinish">
    <sue-form-item name="price" label="Price" :rules="[{ validator: checkPrice }]">
      <PriceInput v-model:value="model.price" />
    </sue-form-item>
    <sue-form-item>
      <sue-button type="primary" html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### Store Form Data into Upper Component
Store form data in outer reactive state.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  username: 'Antdv Next',
})
</script>

<template>
  <sue-form name="global_state" layout="inline" :model="model">
    <sue-form-item
      name="username"
      label="Username"
      :rules="[{ required: true, message: 'Username is required!' }]"
    >
      <sue-input v-model:value="model.username" />
    </sue-form-item>
  </sue-form>
  <sue-editable-paragraph style="max-width: 440px; margin-top: 24px">
    <pre style="border: none">{{ JSON.stringify(model, null, 2) }}</pre>
  </sue-editable-paragraph>
</template>
```
### Control between forms
Coordinate data between multiple forms.
```vue
<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { SmileOutlined, UserOutlined } from '@sue/design-web-vue'
import { reactive, ref, shallowRef } from 'vue'

interface UserType { name: string, age: number }

const open = ref(false)
const users = ref<UserType[]>([])

const mainForm = reactive({
  group: '',
})

const userForm = reactive({
  name: '',
  age: undefined as number | undefined,
})

const userFormRef = shallowRef<FormInstance>()

function showUserModal() {
  open.value = true
}

function hideUserModal() {
  open.value = false
  userFormRef.value?.resetFields?.()
}

function handleUserFinish(values: any) {
  users.value = [...users.value, values as UserType]
  hideUserModal()
}

function handleFinish(values: any) {
  console.log('Finish:', values)
}
</script>

<template>
  <sue-form
    name="basicForm"
    :model="mainForm"
    :label-col="{ span: 8 }"
    :wrapper-col="{ span: 16 }"
    style="max-width: 600px"
    @finish="handleFinish"
  >
    <sue-form-item name="group" label="Group Name" :rules="[{ required: true }]">
      <sue-input v-model:value="mainForm.group" />
    </sue-form-item>

    <sue-form-item label="User List">
      <sue-flex v-if="users.length" vertical gap="8">
        <sue-space v-for="user in users" :key="`${user.name}-${user.age}`">
          <sue-avatar>
            <UserOutlined />
          </sue-avatar>
          {{ `${user.name} - ${user.age}` }}
        </sue-space>
      </sue-flex>
      <sue-editable-text v-else type="secondary" class="ant-form-text">
        (<SmileOutlined /> No user yet.)
      </sue-editable-text>
    </sue-form-item>

    <sue-form-item :wrapper-col="{ offset: 8, span: 16 }">
      <sue-button html-type="submit" type="primary">
        Submit
      </sue-button>
      <sue-button html-type="button" style="margin-left: 8px" @click="showUserModal">
        Add User
      </sue-button>
    </sue-form-item>
  </sue-form>

  <sue-modal
    v-model:open="open"
    title="Add User"
    ok-text="Create"
    cancel-text="Cancel"
    @cancel="hideUserModal"
    @ok="userFormRef?.submit?.()"
  >
    <sue-form ref="userFormRef" layout="vertical" name="userForm" :model="userForm" @finish="handleUserFinish">
      <sue-form-item name="name" label="User Name" :rules="[{ required: true }]">
        <sue-input v-model:value="userForm.name" />
      </sue-form-item>
      <sue-form-item name="age" label="User Age" :rules="[{ required: true }]">
        <sue-input-number v-model:value="userForm.age" style="width: 100%" />
      </sue-form-item>
    </sue-form>
  </sue-modal>
</template>
```
### Inline Login Form
Inline login form.
```vue
<script setup lang="ts">
import { LockOutlined, UserOutlined } from '@sue/design-web-vue'
import { reactive } from 'vue'

const model = reactive({
  username: '',
  password: '',
})

function handleFinish(values: any) {
  console.log('Finish:', values)
}
</script>

<template>
  <sue-form name="horizontal_login" layout="inline" :model="model" @finish="handleFinish">
    <sue-form-item name="username" :rules="[{ required: true, message: 'Please input your username!' }]">
      <sue-input v-model:value="model.username" placeholder="Username">
        <template #prefix>
          <UserOutlined />
        </template>
      </sue-input>
    </sue-form-item>
    <sue-form-item name="password" :rules="[{ required: true, message: 'Please input your password!' }]">
      <sue-input v-model:value="model.password" type="password" placeholder="Password">
        <template #prefix>
          <LockOutlined />
        </template>
      </sue-input>
    </sue-form-item>
    <sue-form-item>
      <sue-button type="primary" html-type="submit">
        Log in
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### Login Form
Login form example.
```vue
<script setup lang="ts">
import { LockOutlined, UserOutlined } from '@sue/design-web-vue'
import { reactive } from 'vue'

const model = reactive({
  username: '',
  password: '',
  remember: true,
})

function handleFinish(values: any) {
  console.log('Received values of form: ', values)
}
</script>

<template>
  <sue-form name="login" :model="model" style="max-width: 360px" @finish="handleFinish">
    <sue-form-item
      name="username"
      :rules="[{ required: true, message: 'Please input your Username!' }]"
    >
      <sue-input v-model:value="model.username" placeholder="Username">
        <template #prefix>
          <UserOutlined />
        </template>
      </sue-input>
    </sue-form-item>
    <sue-form-item
      name="password"
      :rules="[{ required: true, message: 'Please input your Password!' }]"
    >
      <sue-input v-model:value="model.password" type="password" placeholder="Password">
        <template #prefix>
          <LockOutlined />
        </template>
      </sue-input>
    </sue-form-item>
    <sue-form-item>
      <sue-flex justify="space-between" align="center">
        <sue-form-item name="remember" no-style>
          <sue-checkbox v-model:checked="model.remember">
            Remember me
          </sue-checkbox>
        </sue-form-item>
        <a href="">
          Forgot password
        </a>
      </sue-flex>
    </sue-form-item>

    <sue-form-item>
      <sue-button block type="primary" html-type="submit">
        Log in
      </sue-button>
      or <a href="">Register now!</a>
    </sue-form-item>
  </sue-form>
</template>
```
### Registration
Registration form example.
```vue
<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { computed, reactive, ref, shallowRef, watch } from 'vue'

const formRef = shallowRef<FormInstance>()

const model = reactive({
  email: '',
  password: '',
  confirm: '',
  nickname: '',
  residence: ['zhejiang', 'hangzhou', 'xihu'],
  phone: '',
  prefix: '86',
  amount: '',
  currency: 'USD',
  website: '',
  intro: '',
  gender: 'male',
  agreement: false,
})

const residences = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
]

const prefixOptions = [
  { label: '+86', value: '86' },
  { label: '+87', value: '87' },
]

const donationOptions = [
  { label: '$', value: 'USD' },
  { label: '¥', value: 'CNY' },
]

const genderOptions = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
  { label: 'Other', value: 'other' },
]

const autoCompleteResult = ref<string[]>([])

function onWebsiteChange(value: string) {
  autoCompleteResult.value = value
    ? ['.com', '.org', '.net'].map(domain => `${value}${domain}`)
    : []
}

const websiteOptions = computed(() =>
  autoCompleteResult.value.map(website => ({ value: website })),
)

watch(
  () => model.password,
  () => {
    if (model.confirm) {
      formRef.value?.validateFields?.(['confirm'])
    }
  },
)

const confirmRules = [
  { required: true, message: 'Please confirm your password!' },
  {
    validator: async (_rule: any, value: string) => {
      if (!value || value === model.password) {
        return Promise.resolve()
      }
      return Promise.reject(new Error('The new password that you entered do not match!'))
    },
  },
]

function handleFinish(values: any) {
  console.log('Received values of form: ', values)
}
</script>

<template>
  <sue-form
    ref="formRef"
    name="register"
    :model="model"
    :label-col="{ xs: { span: 24 }, sm: { span: 8 } }"
    :wrapper-col="{ xs: { span: 24 }, sm: { span: 16 } }"
    style="max-width: 600px"
    scroll-to-first-error
    @finish="handleFinish"
  >
    <sue-form-item
      name="email"
      label="E-mail"
      :rules="[
        { type: 'email', message: 'The input is not valid E-mail!' },
        { required: true, message: 'Please input your E-mail!' },
      ]"
    >
      <sue-input v-model:value="model.email" />
    </sue-form-item>

    <sue-form-item
      name="password"
      label="Password"
      :rules="[{ required: true, message: 'Please input your password!' }]"
      has-feedback
    >
      <sue-input-password v-model:value="model.password" />
    </sue-form-item>

    <sue-form-item name="confirm" label="Confirm Password" :rules="confirmRules" has-feedback>
      <sue-input-password v-model:value="model.confirm" />
    </sue-form-item>

    <sue-form-item
      name="nickname"
      label="Nickname"
      tooltip="What do you want others to call you?"
      :rules="[{ required: true, message: 'Please input your nickname!' }]"
    >
      <sue-input v-model:value="model.nickname" />
    </sue-form-item>

    <sue-form-item
      name="residence"
      label="Habitual Residence"
      :rules="[{ required: true, message: 'Please select your habitual residence!' }]"
    >
      <sue-cascader v-model:value="model.residence" :options="residences" />
    </sue-form-item>

    <sue-form-item name="phone" label="Phone Number" :rules="[{ required: true, message: 'Please input your phone number!' }]">
      <sue-space-compact block>
        <sue-select v-model:value="model.prefix" style="width: 70px" :options="prefixOptions" />
        <sue-input v-model:value="model.phone" style="width: 100%" />
      </sue-space-compact>
    </sue-form-item>

    <sue-form-item name="donation" label="Donation" :rules="[{ required: true, message: 'Please input donation amount!' }]">
      <sue-space-compact block>
        <sue-input-number v-model:value="model.amount" style="width: 100%" />
        <sue-select v-model:value="model.currency" style="width: 70px" :options="donationOptions" />
      </sue-space-compact>
    </sue-form-item>

    <sue-form-item name="website" label="Website" :rules="[{ required: true, message: 'Please input website!' }]">
      <sue-auto-complete
        v-model:value="model.website"
        placeholder="website"
        :options="websiteOptions"
        @change="onWebsiteChange"
      />
    </sue-form-item>

    <sue-form-item
      name="intro"
      label="Intro"
      :rules="[{ required: true, message: 'Please input Intro' }]"
    >
      <sue-textarea show-count :max-length="100" />
    </sue-form-item>

    <sue-form-item name="gender" :required="true" label="Gender" :rules="[{ required: true, message: 'Please select your gender' }]">
      <sue-select v-model:value="model.gender" placeholder="Please select gender!" :options="genderOptions" />
    </sue-form-item>

    <sue-form-item label="Captcha" extra="We must make sure that your are a human.">
      <sue-row :gutter="8">
        <sue-col :span="12">
          <sue-form-item
            name="captcha"
            no-style
            :rules="[{ required: true, message: 'Please input the captcha you got!' }]"
          >
            <sue-input />
          </sue-form-item>
        </sue-col>
        <sue-col :span="12">
          <sue-button>Get captcha</sue-button>
        </sue-col>
      </sue-row>
    </sue-form-item>

    <sue-form-item name="agreement" :wrapper-col="{ xs: { span: 24, offset: 0 }, sm: { span: 16, offset: 8 } }">
      <sue-checkbox v-model:checked="model.agreement">
        I have read the <a href="">agreement</a>
      </sue-checkbox>
    </sue-form-item>

    <sue-form-item :wrapper-col="{ xs: { span: 24, offset: 0 }, sm: { span: 16, offset: 8 } }">
      <sue-button type="primary" html-type="submit">
        Register
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### Advanced search
Advanced search form with expand/collapse.
```vue
<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'
import { computed, reactive, ref, shallowRef } from 'vue'

const formRef = shallowRef<FormInstance>()
const expand = ref(false)
const model = reactive<Record<string, string>>({})

const fieldCount = computed(() => (expand.value ? 10 : 6))

const selectOptions = [
  {
    value: '1',
    label: 'longlonglonglonglonglonglonglonglonglonglonglonglonglonglonglong',
  },
  {
    value: '2',
    label: '222',
  },
]

function handleFinish(values: any) {
  console.log('Received values of form:', values)
}

function handleReset() {
  formRef.value?.resetFields?.()
}
</script>

<template>
  <sue-form
    ref="formRef"
    name="advanced_search"
    :model="model"
    style="max-width: none; background: #fafafa; border-radius: 8px; padding: 24px"
    @finish="handleFinish"
  >
    <sue-row :gutter="24">
      <sue-col v-for="i in fieldCount" :key="i" :span="8">
        <sue-form-item
          v-if="i % 3 !== 1"
          :name="`field-${i - 1}`"
          :label="`Field ${i - 1}`"
          :rules="[{ required: true, message: 'Input something!' }]"
        >
          <sue-input v-model:value="model[`field-${i - 1}`]" placeholder="placeholder" />
        </sue-form-item>
        <sue-form-item
          v-else
          :name="`field-${i - 1}`"
          :label="`Field ${i - 1}`"
          :rules="[{ required: true, message: 'Select something!' }]"
        >
          <sue-select
            v-model:value="model[`field-${i - 1}`]"
            :options="selectOptions"
            placeholder="Select"
          />
        </sue-form-item>
      </sue-col>
    </sue-row>

    <div style="text-align: end">
      <sue-space size="small">
        <sue-button type="primary" html-type="submit">
          Search
        </sue-button>
        <sue-button html-type="button" @click="handleReset">
          Clear
        </sue-button>
        <sue-button type="link" size="small" @click="expand = !expand">
          <DownOutlined :style="{ transform: expand ? 'rotate(180deg)' : undefined }" />
          {{ expand ? 'Collapse' : 'Expand' }}
        </sue-button>
      </sue-space>
    </div>
  </sue-form>

  <div style="line-height: 200px; text-align: center; background: #fafafa; border-radius: 8px; margin-top: 16px">
    Search Result List
  </div>
</template>
```
### Form in Modal to Create
Use form inside modal.
```vue
<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { reactive, ref, shallowRef } from 'vue'

interface Values {
  title?: string
  description?: string
  modifier?: string
}

const formRef = shallowRef<FormInstance>()
const open = ref(false)
const formValues = ref<Values>()

const model = reactive({
  title: '',
  description: '',
  modifier: 'public',
})

function handleCreate(values: Values) {
  console.log('Received values of form: ', values)
  formValues.value = values
  open.value = false
}
</script>

<template>
  <sue-space direction="vertical" style="width: 100%">
    <sue-button type="primary" @click="open = true">
      New Collection
    </sue-button>
    <pre>{{ JSON.stringify(formValues, null, 2) }}</pre>
  </sue-space>

  <sue-modal
    v-model:open="open"
    title="Create a new collection"
    ok-text="Create"
    cancel-text="Cancel"
    :ok-button-props="{ autoFocus: true, htmlType: 'submit' }"
    @cancel="open = false"
    @ok="formRef?.submit?.()"
  >
    <sue-form
      ref="formRef"
      layout="vertical"
      name="form_in_modal"
      :model="model"
      clear-on-destroy
      @finish="handleCreate"
    >
      <sue-form-item
        name="title"
        label="Title"
        :rules="[{ required: true, message: 'Please input the title of collection!' }]"
      >
        <sue-input v-model:value="model.title" />
      </sue-form-item>
      <sue-form-item name="description" label="Description">
        <sue-textarea v-model:value="model.description" />
      </sue-form-item>
      <sue-form-item name="modifier" class="collection-create-form_last-form-item">
        <sue-radio-group v-model:value="model.modifier">
          <sue-radio value="public">
            Public
          </sue-radio>
          <sue-radio value="private">
            Private
          </sue-radio>
        </sue-radio-group>
      </sue-form-item>
    </sue-form>
  </sue-modal>
</template>
```
### Time-related Controls
Time-related controls with validation and submit.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  datePicker: null as any,
  dateTimePicker: null as any,
  monthPicker: null as any,
  rangePicker: [] as any[],
  rangeTimePicker: [] as any[],
  timePicker: null as any,
})

const itemRules = [{ type: 'object' as const, required: true, message: 'Please select time!' }]
const rangeRules = [{ type: 'array' as const, required: true, message: 'Please select time!' }]

function handleFinish(values: any) {
  const rangeValue = values.rangePicker || []
  const rangeTimeValue = values.rangeTimePicker || []
  const result = {
    ...values,
    datePicker: values.datePicker?.format('YYYY-MM-DD'),
    dateTimePicker: values.dateTimePicker?.format('YYYY-MM-DD HH:mm:ss'),
    monthPicker: values.monthPicker?.format('YYYY-MM'),
    rangePicker: rangeValue.map((v: any) => v.format('YYYY-MM-DD')),
    rangeTimePicker: rangeTimeValue.map((v: any) => v.format('YYYY-MM-DD HH:mm:ss')),
    timePicker: values.timePicker?.format('HH:mm:ss'),
  }
  console.log('Received values of form: ', result)
}
</script>

<template>
  <sue-form
    name="time_related_controls"
    :model="model"
    :label-col="{ xs: { span: 24 }, sm: { span: 8 } }"
    :wrapper-col="{ xs: { span: 24 }, sm: { span: 16 } }"
    style="max-width: 600px"
    @finish="handleFinish"
  >
    <sue-form-item name="datePicker" label="DatePicker" :rules="itemRules">
      <sue-date-picker v-model:value="model.datePicker" style="width: 100%" />
    </sue-form-item>
    <sue-form-item name="dateTimePicker" label="DatePicker[showTime]" :rules="itemRules">
      <sue-date-picker v-model:value="model.dateTimePicker" show-time format="YYYY-MM-DD HH:mm:ss" style="width: 100%" />
    </sue-form-item>
    <sue-form-item name="monthPicker" label="MonthPicker" :rules="itemRules">
      <sue-date-picker v-model:value="model.monthPicker" picker="month" style="width: 100%" />
    </sue-form-item>
    <sue-form-item name="rangePicker" label="RangePicker" :rules="rangeRules">
      <sue-range-picker v-model:value="model.rangePicker" style="width: 100%" />
    </sue-form-item>
    <sue-form-item name="rangeTimePicker" label="RangePicker[showTime]" :rules="rangeRules">
      <sue-range-picker v-model:value="model.rangeTimePicker" show-time format="YYYY-MM-DD HH:mm:ss" style="width: 100%" />
    </sue-form-item>
    <sue-form-item name="timePicker" label="TimePicker" :rules="itemRules">
      <sue-time-picker v-model:value="model.timePicker" style="width: 100%" />
    </sue-form-item>
    <sue-form-item :label="null">
      <sue-button type="primary" html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### Handle Form Data Manually
Handle validation manually without form binding.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const tips = 'A prime is a natural number greater than 1 that has no positive divisors other than 1 and itself.'

type LocalValidateStatus = 'success' | 'warning' | 'error' | 'validating' | ''

const state = reactive<{ value: number, validateStatus?: LocalValidateStatus, errorMsg?: string | null }>({
  value: 11,
})

function validatePrimeNumber(number: number) {
  if (number === 11) {
    state.validateStatus = 'success'
    state.errorMsg = null
    return
  }
  state.validateStatus = 'error'
  state.errorMsg = 'The prime between 8 and 12 is 11!'
}

function handleChange(value: number | null) {
  state.value = value ?? 0
  validatePrimeNumber(state.value)
}

validatePrimeNumber(state.value)
</script>

<template>
  <sue-form style="max-width: 600px">
    <sue-form-item
      :label-col="{ span: 7 }"
      :wrapper-col="{ span: 12 }"
      label="Prime between 8 & 12"
      :validate-status="state.validateStatus"
      :help="state.errorMsg || tips"
    >
      <sue-input-number :min="8" :max="12" :value="state.value" @change="handleChange" />
    </sue-form-item>
  </sue-form>
</template>
```
### Customized Validation
Custom validation status display.
```vue
<script setup lang="ts">
import { SmileOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-form
    :label-col="{ xs: { span: 24 }, sm: { span: 6 } }"
    :wrapper-col="{ xs: { span: 24 }, sm: { span: 14 } }"
    style="max-width: 600px"
  >
    <sue-form-item
      label="Fail"
      validate-status="error"
      help="Should be combination of numbers & alphabets"
    >
      <sue-input placeholder="unavailable choice" />
    </sue-form-item>

    <sue-form-item label="Warning" validate-status="warning">
      <sue-input placeholder="Warning">
        <template #prefix>
          <SmileOutlined />
        </template>
      </sue-input>
    </sue-form-item>

    <sue-form-item
      label="Validating"
      has-feedback
      validate-status="validating"
      help="The information is being validated..."
    >
      <sue-input placeholder="I'm the content is being validated" />
    </sue-form-item>

    <sue-form-item label="Success" has-feedback validate-status="success">
      <sue-input placeholder="I'm the content" />
    </sue-form-item>

    <sue-form-item label="Error" has-feedback validate-status="error">
      <sue-date-picker style="width: 100%" />
    </sue-form-item>

    <sue-form-item label="Warning" has-feedback validate-status="warning">
      <sue-select
        placeholder="I'm Select"
        :options="[
          { label: 'Option 1', value: '1' },
          { label: 'Option 2', value: '2' },
        ]"
      />
    </sue-form-item>

    <sue-form-item label="Success" has-feedback validate-status="success">
      <sue-input-number style="width: 100%" />
    </sue-form-item>

    <sue-form-item label="Fail" validate-status="error" has-feedback>
      <sue-textarea allow-clear show-count />
    </sue-form-item>
  </sue-form>
</template>
```
### Dynamic Rules
Toggle validation rules dynamically.
```vue
<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { reactive, ref, shallowRef, watch } from 'vue'

const formRef = shallowRef<FormInstance>()
const checkNick = ref(false)
const model = reactive({
  username: '',
  nickname: '',
})

watch(checkNick, () => {
  formRef.value?.validateFields?.(['nickname'])
})

async function handleCheck() {
  try {
    const values = await formRef.value?.validateFields?.()
    console.log('Success:', values)
  }
  catch (errorInfo) {
    console.log('Failed:', errorInfo)
  }
}
</script>

<template>
  <sue-form ref="formRef" name="dynamic_rule" :model="model" style="max-width: 600px">
    <sue-form-item
      :label-col="{ span: 4 }"
      :wrapper-col="{ span: 8 }"
      name="username"
      label="Name"
      :rules="[{ required: true, message: 'Please input your name' }]"
    >
      <sue-input v-model:value="model.username" placeholder="Please input your name" />
    </sue-form-item>
    <sue-form-item
      :label-col="{ span: 4 }"
      :wrapper-col="{ span: 8 }"
      name="nickname"
      label="Nickname"
      :rules="[{ required: checkNick, message: 'Please input your nickname' }]"
    >
      <sue-input v-model:value="model.nickname" placeholder="Please input your nickname" />
    </sue-form-item>
    <sue-form-item :label-col="{ span: 4 }" :wrapper-col="{ span: 8, offset: 4 }">
      <sue-checkbox v-model:checked="checkNick">
        Nickname is required
      </sue-checkbox>
    </sue-form-item>
    <sue-form-item :label-col="{ span: 4 }" :wrapper-col="{ span: 8, offset: 4 }">
      <sue-button type="primary" @click="handleCheck">
        Check
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### Dependencies
Validate fields based on other field values.
```vue
<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { reactive, shallowRef, watch } from 'vue'

const formRef = shallowRef<FormInstance>()
const model = reactive({
  password: '',
  password2: '',
})

watch(
  () => model.password,
  () => {
    if (model.password2) {
      formRef.value?.validateFields?.(['password2'])
    }
  },
)

const confirmRules = [
  { required: true },
  {
    validator: async (_rule: any, value: string) => {
      if (!value || value === model.password) {
        return Promise.resolve()
      }
      return Promise.reject(new Error('The new password that you entered do not match!'))
    },
  },
]
</script>

<template>
  <sue-form
    ref="formRef"
    name="dependencies"
    :model="model"
    auto-complete="off"
    style="max-width: 600px"
    layout="vertical"
  >
    <sue-alert title="Try modify `Password2` and then modify `Password`" type="info" show-icon />

    <sue-form-item label="Password" name="password" :rules="[{ required: true }]">
      <sue-input v-model:value="model.password" />
    </sue-form-item>

    <sue-form-item label="Confirm Password" name="password2" :rules="confirmRules">
      <sue-input v-model:value="model.password2" />
    </sue-form-item>

    <div>
      <p>
        Only update when <code>password2</code> changed:
      </p>
      <pre>{{ JSON.stringify(model, null, 2) }}</pre>
    </div>
  </sue-form>
</template>
```
### getValueProps + normalize
Transform values with computed getters/setters.
```vue
<script setup lang="ts">
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import { computed, reactive } from 'vue'

const dateTimestamp = dayjs('2024-01-01').valueOf()

const model = reactive({
  date: String(dateTimestamp),
})

const dateValue = computed<Dayjs | null>({
  get: () => (model.date ? dayjs(Number(model.date)) : null),
  set: (val) => {
    model.date = val ? String(val.valueOf()) : ''
  },
})

function handleFinish(values: any) {
  console.log('Success:', values)
}
</script>

<template>
  <sue-form
    name="getValueProps"
    :model="model"
    :label-col="{ span: 8 }"
    :wrapper-col="{ span: 16 }"
    style="max-width: 600px"
    @finish="handleFinish"
  >
    <sue-form-item label="Date" name="date" :rules="[{ required: true }]">
      <sue-date-picker v-model:value="dateValue" style="width: 100%" />
    </sue-form-item>

    <sue-form-item :label="null">
      <sue-button type="primary" html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### Slide to error field
When validation fails or manually scroll to the error field.
```vue
<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { reactive, shallowRef } from 'vue'

const formRef = shallowRef<FormInstance>()

const model = reactive({
  username: '',
  occupation: '',
  motto: '',
  bio: '',
})
</script>

<template>
  <sue-form
    ref="formRef"
    :model="model"
    :scroll-to-first-error="{ behavior: 'instant', block: 'end', focus: true }"
    style="padding-block: 32px"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 14 }"
  >
    <sue-form-item>
      <sue-button @click="() => formRef?.scrollToField?.('bio')">
        Scroll to Bio
      </sue-button>
    </sue-form-item>
    <sue-form-item name="username" label="Username" :rules="[{ required: true }]">
      <sue-input v-model:value="model.username" />
    </sue-form-item>
    <sue-form-item label="Occupation" name="occupation">
      <sue-select
        v-model:value="model.occupation"
        class="w-full" :options="[
          { label: 'Designer', value: 'designer' },
          { label: 'Developer', value: 'developer' },
          { label: 'Product Manager', value: 'product-manager' },
        ]"
      />
    </sue-form-item>
    <sue-form-item label="Motto" name="motto">
      <sue-textarea v-model:value="model.motto" :rows="4" />
    </sue-form-item>
    <sue-form-item label="Bio" name="bio" :rules="[{ required: true }]">
      <sue-textarea v-model:value="model.bio" :rows="6" />
    </sue-form-item>
    <sue-form-item>
      <sue-flex gap="small">
        <sue-button type="primary" html-type="submit">
          Submit
        </sue-button>
        <sue-button danger @click="() => formRef?.resetFields?.()">
          Reset
        </sue-button>
      </sue-flex>
    </sue-form-item>
  </sue-form>
</template>
```
### Other Form Controls
Validation with other form controls.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  select: undefined as string | undefined,
  selectMultiple: [] as string[],
  inputNumber: 3,
  switch: false,
  slider: 30,
  radioGroup: 'a',
  radioButton: 'a',
  checkboxGroup: ['A', 'B'],
  rate: 3.5,
})

const selectOptions = [
  { label: 'China', value: 'china' },
  { label: 'U.S.A', value: 'usa' },
]

const colorOptions = [
  { label: 'Red', value: 'red' },
  { label: 'Green', value: 'green' },
  { label: 'Blue', value: 'blue' },
]

const checkboxOptions = [
  { label: 'A', value: 'A' },
  { label: 'B', value: 'B', disabled: true },
  { label: 'C', value: 'C' },
  { label: 'D', value: 'D' },
  { label: 'E', value: 'E' },
  { label: 'F', value: 'F' },
]

function handleFinish(values: any) {
  console.log('Received values of form: ', values)
}
</script>

<template>
  <sue-form
    name="validate_other"
    :model="model"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 14 }"
    style="max-width: 600px"
    @finish="handleFinish"
  >
    <sue-form-item label="Plain Text">
      <span class="ant-form-text">China</span>
    </sue-form-item>
    <sue-form-item
      name="select"
      label="Select"
      has-feedback
      :rules="[{ required: true, message: 'Please select your country!' }]"
    >
      <sue-select v-model:value="model.select" placeholder="Please select a country" :options="selectOptions" />
    </sue-form-item>

    <sue-form-item
      name="selectMultiple"
      label="Select[multiple]"
      :rules="[{ required: true, message: 'Please select your favourite colors!', type: 'array' }]"
    >
      <sue-select v-model:value="model.selectMultiple" mode="multiple" placeholder="Please select favourite colors" :options="colorOptions" />
    </sue-form-item>

    <sue-form-item label="InputNumber">
      <sue-form-item name="inputNumber" no-style>
        <sue-input-number v-model:value="model.inputNumber" :min="1" :max="10" />
      </sue-form-item>
      <span class="ant-form-text" style="margin-inline-start: 8px">machines</span>
    </sue-form-item>

    <sue-form-item name="switch" label="Switch">
      <sue-switch v-model:checked="model.switch" />
    </sue-form-item>

    <sue-form-item name="slider" label="Slider">
      <sue-slider v-model:value="model.slider" :marks="{ 0: 'A', 20: 'B', 40: 'C', 60: 'D', 80: 'E', 100: 'F' }" />
    </sue-form-item>

    <sue-form-item name="radioGroup" label="Radio.Group">
      <sue-radio-group v-model:value="model.radioGroup">
        <sue-radio value="a">
          item 1
        </sue-radio>
        <sue-radio value="b">
          item 2
        </sue-radio>
        <sue-radio value="c">
          item 3
        </sue-radio>
      </sue-radio-group>
    </sue-form-item>

    <sue-form-item
      name="radioButton"
      label="Radio.Button"
      :rules="[{ required: true, message: 'Please pick an item!' }]"
    >
      <sue-radio-group v-model:value="model.radioButton">
        <sue-radio-button value="a">
          item 1
        </sue-radio-button>
        <sue-radio-button value="b">
          item 2
        </sue-radio-button>
        <sue-radio-button value="c">
          item 3
        </sue-radio-button>
      </sue-radio-group>
    </sue-form-item>

    <sue-form-item name="checkboxGroup" label="Checkbox.Group">
      <sue-checkbox-group v-model:value="model.checkboxGroup" :options="checkboxOptions" />
    </sue-form-item>

    <sue-form-item name="rate" label="Rate">
      <sue-rate v-model:value="model.rate" />
    </sue-form-item>

    <sue-form-item :label="null">
      <sue-button type="primary" html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Form by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { FormProps } from '@sue/design-web-vue'
import { reactive } from 'vue'

const classes = {
  root: 'form-demo-root',
}

const stylesObject: FormProps['styles'] = {
  label: {
    textAlign: 'end',
    color: '#333',
    fontWeight: 500,
  },
  content: {
    paddingInlineStart: '12px',
  },
}

const stylesFunction: FormProps['styles'] = (info) => {
  if (info.props.variant === 'filled') {
    return {
      root: {
        border: '1px solid #1677FF',
      },
      label: {
        textAlign: 'end',
        color: '#1677FF',
      },
      content: {
        paddingInlineStart: '12px',
      },
    } satisfies FormProps['styles']
  }
  return {}
}

const model = reactive({
  username: '',
  email: '',
})

const sharedProps: FormProps = {
  labelCol: { span: 4 },
  wrapperCol: { span: 20 },
  autoComplete: 'off',
  classes,
}
</script>

<template>
  <sue-form
    :model="model"
    v-bind="sharedProps"
    :styles="stylesObject"
  >
    <sue-form-item label="UserName" name="username" :rules="[{ required: true, message: 'Please enter username!' }]">
      <sue-input v-model:value="model.username" placeholder="Please enter username" />
    </sue-form-item>
    <sue-form-item label="Email" name="email" :rules="[{ required: true, message: 'Please enter email!' }]">
      <sue-input v-model:value="model.email" placeholder="Please enter email" />
    </sue-form-item>
    <sue-form-item :label="null">
      <sue-space>
        <sue-button type="primary" html-type="submit">
          Submit
        </sue-button>
        <sue-button html-type="reset">
          Reset
        </sue-button>
      </sue-space>
    </sue-form-item>
  </sue-form>
  <sue-form
    :model="model"
    v-bind="sharedProps"
    :styles="stylesFunction"
    variant="filled"
  >
    <sue-form-item label="UserName" name="username" :rules="[{ required: true, message: 'Please enter username!' }]">
      <sue-input v-model:value="model.username" placeholder="Please enter username" />
    </sue-form-item>
    <sue-form-item label="Email" name="email" :rules="[{ required: true, message: 'Please enter email!' }]">
      <sue-input v-model:value="model.email" placeholder="Please enter email" />
    </sue-form-item>
    <sue-form-item :label="null">
      <sue-space>
        <sue-button type="primary" html-type="submit">
          Submit
        </sue-button>
        <sue-button html-type="reset">
          Reset
        </sue-button>
      </sue-space>
    </sue-form-item>
  </sue-form>
</template>

<style scoped>
.form-demo-root {
  padding: var(--sue-padding);
  max-width: 800px;
  margin-top: 32px;
  background-color: var(--sue-color-bg-container);
  border-radius: var(--sue-border-radius);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>
```
### Col 24 debug
Test col 24 usage.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const modelA = reactive({
  username: '',
  password: '',
  select: ['bamboo'],
})

const modelB = reactive({
  username: '',
  password: '',
})

const modelC = reactive({
  select: ['bamboo'],
  col12: '',
})

const selectOptions = [
  { label: 'Bamboo', value: 'bamboo' },
  { label: 'Little', value: 'little' },
  { label: 'Light', value: 'light' },
]

function handleFinish(values: any) {
  console.log('Success:', values)
}

function handleFinishFailed(errorInfo: any) {
  console.log('Failed:', errorInfo)
}
</script>

<template>
  <sue-form
    name="col-24-debug"
    :model="modelA"
    :label-col="{ span: 24 }"
    :wrapper-col="{ span: 24 }"
    style="max-width: 600px"
    @finish="handleFinish"
    @finish-failed="handleFinishFailed"
  >
    <sue-form-item
      label="Username"
      name="username"
      :rules="[{ required: true, message: 'Please input your username!' }]"
    >
      <sue-input v-model:value="modelA.username" />
    </sue-form-item>

    <sue-form-item
      label="Password"
      name="password"
      :rules="[{ required: true, message: 'Please input your password!' }]"
    >
      <sue-input-password v-model:value="modelA.password" />
    </sue-form-item>

    <sue-form-item label="Select" name="select" style="box-shadow: 0 0 3px red">
      <sue-select v-model:value="modelA.select" mode="multiple" style="width: 70%" :options="selectOptions" />
    </sue-form-item>

    <sue-form-item>
      <sue-button type="primary" html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>

  <sue-form
    name="responsive"
    :model="modelB"
    :label-col="{ sm: 24, xl: 24 }"
    :wrapper-col="{ sm: 24, xl: 24 }"
    @finish="handleFinish"
    @finish-failed="handleFinishFailed"
  >
    <sue-form-item
      label="Username"
      name="username"
      :rules="[{ required: true, message: 'Please input your username!' }]"
    >
      <sue-input v-model:value="modelB.username" />
    </sue-form-item>

    <sue-form-item
      label="Password"
      name="password"
      :rules="[{ required: true, message: 'Please input your password!' }]"
    >
      <sue-input-password v-model:value="modelB.password" />
    </sue-form-item>

    <sue-form-item>
      <sue-button type="primary" html-type="submit">
        Submit
      </sue-button>
    </sue-form-item>
  </sue-form>

  <sue-divider />

  <sue-form layout="vertical" :model="modelC">
    <sue-form-item label="Select" name="select" style="box-shadow: 0 0 3px red">
      <sue-select v-model:value="modelC.select" mode="multiple" style="width: 70%" :options="selectOptions" />
    </sue-form-item>

    <sue-form-item label="col12" name="col12" :label-col="{ span: 12 }" :wrapper-col="{ span: 12 }">
      <sue-input v-model:value="modelC.col12" />
    </sue-form-item>
  </sue-form>
</template>
```
### Disabled input debug
Disabled state debug.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  username: 'Antdv Next',
  level: 'normal',
  count: 2,
})

const levelOptions = [
  { label: 'Normal', value: 'normal' },
  { label: 'Admin', value: 'admin' },
]
</script>

<template>
  <sue-form
    :model="model"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 14 }"
    disabled
    style="max-width: 600px"
  >
    <sue-form-item label="Username" name="username">
      <sue-input v-model:value="model.username" />
    </sue-form-item>
    <sue-form-item label="Level" name="level">
      <sue-select v-model:value="model.level" :options="levelOptions" />
    </sue-form-item>
    <sue-form-item label="Count" name="count">
      <sue-input-number v-model:value="model.count" style="width: 100%" />
    </sue-form-item>
    <sue-form-item label="Button">
      <sue-button>Button</sue-button>
    </sue-form-item>
  </sue-form>
</template>
```
### Label ellipsis debug
Label ellipsis debug.
```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  username: '',
  password: '',
})
</script>

<template>
  <sue-form
    name="label-ellipsis"
    :model="model"
    :label-col="{ span: 8 }"
    :wrapper-col="{ span: 16 }"
    style="max-width: 600px"
  >
    <sue-form-item name="username">
      <template #label>
        <sue-editable-text ellipsis>
          longtextlongtextlongtextlongtextlongtextlongtextlongtext
        </sue-editable-text>
      </template>
      <sue-input v-model:value="model.username" />
    </sue-form-item>

    <sue-form-item name="password">
      <template #label>
        <sue-editable-text ellipsis>
          longtext longtext longtext longtext longtext longtext longtext
        </sue-editable-text>
      </template>
      <sue-input-password v-model:value="model.password" />
    </sue-form-item>
  </sue-form>
</template>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Form

### Props {#form-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | FormClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | FormStylesType | - | - |
| colon | Configure the default value of `colon` for Form.Item. Indicates whether the colon after the label is displayed (only effective when prop layout is horizontal) | boolean | true | - |
| name | Form name. Will be the prefix of Field `id` | string | - | - |
| layout | Form layout | FormLayout | `horizontal` | - |
| labelAlign | The text align of label of all items | FormLabelAlign | `right` | - |
| labelWrap | whether label can be wrap | boolean | false | - |
| labelCol | Label layout, like `Col` component. Set `span` `offset` value like `{span: 3, offset: 12}` or `sm: {span: 3, offset: 12}` | ColProps | - | - |
| wrapperCol | The layout for input controls, same as `labelCol` | ColProps | - | - |
| feedbackIcons | Can be passed custom icons while `Form.Item` element has `hasFeedback` | FeedbackIcons | - | - |
| size | Set field component size (antd components only) | SizeType | - | - |
| disabled | Set form component disable, only available for antd components | boolean | false | - |
| scrollToFirstError | Auto scroll to first failed field when submit | ScrollFocusOptions \| boolean | false | - |
| requiredMark | Required mark style. Can use required mark or optional mark. You can not config to single Form.Item since this is a Form level config | RequiredMark | true | - |
| variant | Variant of components inside form | Variant | `outlined` | - |
| validateMessages | Validation prompt template, description [see below](#validatemessages) | ValidateMessages | - | - |
| model | Form model | Record&lt;string, any&gt; | - | - |
| rules | Form rules | Record&lt;string, Rule[]&gt; | - | - |
| validateTrigger | Config field validate trigger. When set to `false`, all interaction-driven validation is disabled even if a rule declares `trigger` or `validateTrigger`; `validateFields` and submit validation still run | string \| string[] \| false | `change` | - |
| preserve | Keep field value even when field removed. You can get the preserve field value by `getFieldsValue(true)` | boolean | true | - |
| clearOnDestroy | Clear form values when the form is uninstalled | boolean | false | - |
| validateOnRuleChange | Automatically revalidates the form when `Form.rules` changes | boolean | false | - |
| rootClass | Root container class | string | - | - |
| prefixCls | Prefix class name | string | - | - |

### Events {#form-events}

Vue event names omit the React `on` prefix. For example, React `onValuesChange` maps to Vue `@valuesChange`.

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| finish | Trigger after submitting the form and verifying data successfully | (values: Record&lt;string, any&gt;) =&gt; void | - |
| finishFailed | Trigger after submitting the form and verifying data failed | (errorInfo: ValidateErrorEntity) =&gt; void | - |
| submit | Triggered on native form submit before internal validation starts | (e: Event) =&gt; void | - |
| reset | Triggered on native form reset | (e: Event) =&gt; void | - |
| validate | Triggered when a single field finishes validation. Returns the field path, pass status, and error messages | (name: InternalNamePath, status: boolean, errors: any[] \| null) =&gt; void | - |
| valuesChange | Trigger when value updated | (changedValues: Record&lt;string, any&gt;, values: Record&lt;string, any&gt;) =&gt; void | - |
| fieldsChange | Trigger when field updated | (changedFields: FieldData[], allFields: FieldData[]) =&gt; void | - |

### Methods {#form-methods}

```ts
import { FormInstance } from '@sue/design-web-vue'

const formRef = ref<FormInstance>()
```

| Method | Description | Type | Version |
| --- | --- | --- | --- |
| getFieldValue | Get the value of a single field | (name: NamePath) =&gt; StoreValue | - |
| getFieldsValue | Get values of a group of fields. Pass `true` to return values of all currently collected fields | (nameList?: NamePath[] \| true) =&gt; Record&lt;string, any&gt; | - |
| getFieldError | Get error messages of a single field | (name: NamePath) =&gt; string[] | - |
| getFieldsError | Get field error info list, including `errors` and `warnings` | (nameList?: NamePath[]) =&gt; FieldError[] | - |
| getFieldWarning | Get warning messages of a single field | (name: NamePath) =&gt; string[] | - |
| isFieldsTouched | Check whether fields have been operated on. When `allFieldsTouched` is `true`, all fields must be touched | (nameList?: NamePath[] \| boolean, allFieldsTouched?: boolean) =&gt; boolean | - |
| isFieldTouched | Check whether a single field has been operated on | (name: NamePath) =&gt; boolean | - |
| isFieldsValidating | Check whether fields are validating | (nameList?: NamePath[]) =&gt; boolean | - |
| isFieldValidating | Check whether a single field is validating | (name: NamePath) =&gt; boolean | - |
| resetFields | Reset field values, status, and validation results. Resets all fields when omitted | (nameList?: NamePath[]) =&gt; void | - |
| clearValidate | Clear validation results without changing field values | (nameList?: NamePath[]) =&gt; void | - |
| setFields | Set field state and values directly. Useful for writing `errors`, `warnings`, `touched`, and similar meta manually | (data: FieldData[]) =&gt; void | - |
| setFieldValue | Set the value of a single field | (name: NamePath, value: any) =&gt; void | - |
| setFieldsValue | Set values of multiple fields in batch | (values: Record&lt;string, any&gt;) =&gt; void | - |
| validateFields | Validate fields and return the corresponding field values | (nameList?: NamePath[], options?: ValidateOptions) =&gt; Promise&lt;Record&lt;string, any&gt;&gt; | - |
| validate | Alias of `validateFields()` for validating the whole form | () =&gt; Promise&lt;Record&lt;string, any&gt;&gt; | - |
| submit | Submit the form. Equivalent to triggering form `submit` | () =&gt; void | - |
| nativeElement | Root `form` element | HTMLFormElement \| undefined | - |
| scrollToField | Scroll to the specified field. By default it will also try to focus the field | (name: NamePath, options?: ScrollFocusOptions \| boolean) =&gt; void | - |
| focusField | Focus the DOM element of the specified field | (name: NamePath) =&gt; void | - |
| getFieldInstance | Get the registered field instance | (name: NamePath) =&gt; any | - |

### FormItem {#form-item}

#### Props {#form-item-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| name | Field name | NamePath | - | - |
| label | Label text | VueNode | - | - |
| labelAlign | The text align of label | FormLabelAlign | `right` | - |
| labelCol | The layout of label. If both Form and Form.Item exists, use Item first | ColProps | - | - |
| wrapperCol | The layout for input controls, same as `labelCol` | ColProps | - | - |
| colon | Used with `label`, whether to display `:` after label text | boolean | true | - |
| extra | The extra prompt message | VueNode | - | - |
| help | The prompt message. If not provided, the prompt message will be generated by the validation rule | VueNode | - | - |
| hasFeedback | Display validation status icon | boolean \| \{ icons: FeedbackIcons \} | false | - |
| validateStatus | The validation status | ValidateStatus | - | - |
| required | Display required style. It will be generated by the validation rule | boolean | false | - |
| rules | Rules for field validation | Rule[] | - | - |
| validateTrigger | When to validate the value of children node. When set to `false`, all interaction-driven validation for the field is disabled even if a rule declares `trigger` or `validateTrigger`; explicit `validateFields` and submit validation still run | string \| string[] \| false | `change` | - |
| validateDebounce | Delay milliseconds to start validation | number | - | - |
| validateFirst | Whether stop validate on first rule of error for this field. Will parallel validate when `parallel` configured | boolean \| `parallel` | false | - |
| noStyle | No style for `true`, used as a pure field control | boolean | false | - |
| id | Set sub label `htmlFor` | string | - | - |
| hidden | Whether to hide Form.Item (still collect and validate value) | boolean | false | - |
| messageVariables | The default validate field info | Record&lt;string, string&gt; | - | - |
| tooltip | Config tooltip info | VueNode \| TooltipProps & \{ icon: VueNode \} | - | - |
| layout | Form item layout | `horizontal` \| `vertical` | - | - |
| rootClass | Root container class | string | - | - |
| prefixCls | Prefix class name | string | - | - |

#### Slots {#form-item-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| default | Form control content | () =&gt; any | - |
| label | Custom label content (higher priority than `label` prop) | () =&gt; any | - |
| tooltip | Custom label tooltip content. The slot arg is the current `tooltip` config; when `tooltip` is an options object, returning an object from slot will be merged into it | (tooltip?: VueNode \| TooltipProps & &#123; icon: VueNode &#125;) =&gt; any | - |
| extra | Custom extra message (higher priority than `extra` prop) | () =&gt; any | - |
| help | Custom help/error message (higher priority than `help` prop) | () =&gt; any | - |

## Types

### Rule {#rule}

`rules` can be declared on `Form` for multiple fields or on `Form.Item` for a single field. The main supported types are:

```ts
type RuleType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'method'
  | 'regexp'
  | 'integer'
  | 'float'
  | 'object'
  | 'enum'
  | 'date'
  | 'url'
  | 'hex'
  | 'email'
  | 'tel'

type TriggerType = 'change' | 'blur' | 'focus'

type Validator = (
  rule: RuleObject,
  value: any,
  callback: (error?: string) => void,
) => Promise<void | any> | void

interface RuleObject {
  warningOnly?: boolean
  enum?: any[]
  len?: number
  max?: number
  message?: string | Component
  min?: number
  pattern?: RegExp
  required?: boolean
  transform?: (value: any) => any
  type?: RuleType | 'array'
  whitespace?: boolean
  trigger?: TriggerType | TriggerType[]
  validateTrigger?: TriggerType | TriggerType[]
  validator?: Validator
  defaultField?: RuleObject
}

type RuleRender = (form: FormInstance) => RuleObject
type Rule = RuleObject | RuleRender
```

Notes:

- `Form.rules` is typed as `Record<string, Rule[]>`
- `Form.Item.rules` is typed as `Rule[]`
- `validateTrigger` has higher priority than `trigger`
- When `type: 'array'` is used, `defaultField` can define rules for array items

### validateMessages

Form provides default validation error messages. You can modify the template by configuring `validateMessages` property:

```ts
const validateMessages = {
  required: '\'${name}\' is required!',
}
```

```vue
<template>
  <sue-form :validate-messages="validateMessages">
    ...
  </sue-form>
</template>
```

ConfigProvider also provides a global configuration scheme that allows for uniform configuration error notification templates.

```vue
<template>
  <sue-config-provider :form="{ validateMessages }">
    <sue-form />
  </sue-config-provider>
</template>
```

> Note: Vue version does not provide `Form.List`. You can use `v-for` with reactive arrays to build dynamic form items.

## Semantic DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>


## Design Token {#design-token}

<ComponentTokenTable component="Form"></ComponentTokenTable>

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
