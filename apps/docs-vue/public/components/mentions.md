# Mentions

## When To Use {#when-to-use}

When you need to mention someone or something.

## Examples {#examples}

### Basic
Basic usage.
```vue
<script setup lang="ts">
import type { MentionsOptionProps } from '@w-sue/design-web-vue'
import { ref } from 'vue'

const value = ref<string>('@afc163')
function onChange(value: string) {
  console.log('Change:', value)
}

function onSelect(option: MentionsOptionProps) {
  console.log('select', option)
}
</script>

<template>
  <sue-mentions
    v-model:value="value"
    style="width: 100%"
    :options="[
      {
        value: 'afc163',
        label: 'afc163',
      },
      {
        value: 'zombieJ',
        label: 'zombieJ',
      },
      {
        value: 'yesmeck',
        label: 'yesmeck',
      },
    ]"
    @change="onChange"
    @select="onSelect"
  />
</template>
```
### Size
Configure size via `size` property.
```vue
<template>
  <sue-flex vertical gap="middle">
    <sue-mentions size="large" placeholder="large size" />
    <sue-mentions placeholder="medium size" />
    <sue-mentions size="small" placeholder="small size" />
  </sue-flex>
</template>
```
### Variants
Variants of Mentions, there are four variants: `outlined` `filled` `borderless` and `underlined`.
```vue
<template>
  <sue-flex vertical gap="middle">
    <sue-mentions placeholder="Outlined" />
    <sue-mentions placeholder="Filled" variant="filled" />
    <sue-mentions placeholder="Borderless" variant="borderless" />
    <sue-mentions placeholder="Underlined" variant="underlined" />
  </sue-flex>
</template>
```
### Asynchronous loading
async.
```vue
<script setup lang="ts">
import type { MentionsOptionProps } from '@w-sue/design-web-vue'
import { debounce } from 'es-toolkit'
import { computed, shallowRef } from 'vue'

interface SearchUser {
  login: string
  avatar_url: string
}

const loading = shallowRef(false)
const users = shallowRef<SearchUser[]>([])
let fetchId = 0

const MOCK_USERS: SearchUser[] = [
  { login: 'alice', avatar_url: '/demo/avatar.svg' },
  { login: 'bob', avatar_url: '/demo/avatar-2.svg' },
  { login: 'carol', avatar_url: '/demo/avatar-3.svg' },
  { login: 'david', avatar_url: '/demo/avatar.svg' },
  { login: 'ellen', avatar_url: '/demo/avatar-2.svg' },
]

async function fetchUsers(search: string): Promise<SearchUser[]> {
  const keyword = search.toLowerCase()
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(MOCK_USERS.filter(user => user.login.includes(keyword)))
    }, 240)
  })
}

const debounceFetcher = debounce((search: string) => {
  fetchId += 1
  const currentFetchId = fetchId
  loading.value = true
  users.value = []

  fetchUsers(search)
    .then((items) => {
      if (currentFetchId !== fetchId) {
        return
      }
      loading.value = false
      users.value = items
    })
    .catch(() => {
      if (currentFetchId !== fetchId) {
        return
      }
      loading.value = false
      users.value = []
    })
}, 800)

const options = computed<MentionsOptionProps[]>(() => {
  return users.value.map(({ login, avatar_url: avatar }) => ({
    key: login,
    value: login,
    class: 'mentions-demo-dynamic-option',
    label: avatar,
  }))
})

function handleSearch(search: string) {
  if (!search) {
    loading.value = false
    users.value = []
    return
  }
  debounceFetcher(search)
}
</script>

<template>
  <sue-mentions
    style="width: 100%"
    :loading="loading"
    :options="options"
    @search="handleSearch"
  >
    <template #labelRender="{ option }">
      <img :draggable="false" :src="option.label as string" :alt="option.value">
      <span>{{ option.value }}</span>
    </template>
  </sue-mentions>
</template>

<style>
.mentions-demo-dynamic-option-content {
  display: inline-flex;
  align-items: center;
}

.mentions-demo-dynamic-option img {
  width: 20px;
  height: 20px;
  margin-inline-end: 8px;
}
</style>
```
### With Form
Controlled mode, for example, to work with `Form`.
```vue
<script setup lang="ts">
import type { FormInstance } from '@w-sue/design-web-vue'
import { Mentions } from '@w-sue/design-web-vue'
import { reactive, shallowRef } from 'vue'

const model = reactive({
  coders: '',
  bio: '',
})

const formRef = shallowRef<FormInstance>()

const options = [
  {
    value: 'afc163',
    label: 'afc163',
  },
  {
    value: 'zombieJ',
    label: 'zombieJ',
  },
  {
    value: 'yesmeck',
    label: 'yesmeck',
  },
]

function handleFinish(values: any) {
  console.log('Submit:', values)
}

function handleFinishFailed(errorInfo: any) {
  console.log('Error:', errorInfo)
}

function handleReset() {
  formRef.value?.resetFields?.()
}

async function checkMention(_rule: any, value: string) {
  const mentions = Mentions.getMentions(value || '')
  if (mentions.length < 2) {
    throw new Error('More than one must be selected!')
  }
}
</script>

<template>
  <sue-form
    ref="formRef"
    :model="model"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 16 }"
    @finish="handleFinish"
    @finish-failed="handleFinishFailed"
  >
    <sue-form-item name="coders" label="Top coders" :rules="[{ validator: checkMention }]">
      <sue-mentions v-model:value="model.coders" :rows="1" :options="options" />
    </sue-form-item>
    <sue-form-item name="bio" label="Bio" :rules="[{ required: true, message: 'Please enter your bio!' }]">
      <sue-mentions
        v-model:value="model.bio"
        :rows="3"
        placeholder="You can use @ to ref user here"
        :options="options"
      />
    </sue-form-item>
    <sue-form-item :label="null">
      <sue-space wrap>
        <sue-button type="primary" html-type="submit">
          Submit
        </sue-button>
        <sue-button html-type="button" @click="handleReset">
          Reset
        </sue-button>
      </sue-space>
    </sue-form-item>
  </sue-form>
</template>
```
### Customize Trigger Token
Customize Trigger Token by `prefix` props. Default to `@`, `Array<string>` also supported.
```vue
<script setup lang="ts">
import type { MentionsEmits } from '@w-sue/design-web-vue'
import { computed, ref } from 'vue'

const mockData = {
  '@': ['afc163', 'zombiej', 'yesmeck'],
  '#': ['1.0', '2.0', '3.0'],
}

type PrefixType = keyof typeof mockData

const prefix = ref<PrefixType>('@')

const handleSearch: MentionsEmits['search'] = (_text, newPrefix) => {
  prefix.value = (newPrefix as PrefixType) || '@'
}

const options = computed(() => {
  const data = mockData[prefix.value] || []
  return data.map(value => ({
    key: value,
    value,
    label: value,
  }))
})
</script>

<template>
  <sue-mentions
    style="width: 100%"
    placeholder="input @ to mention people, # to mention tag"
    :prefix="['@', '#']"
    :options="options"
    @search="handleSearch"
  />
</template>
```
### disabled or readOnly
Configure `disabled` and `readOnly`.
```vue
<script setup lang="ts">
import type { MentionsProps } from '@w-sue/design-web-vue'

const options: MentionsProps['options'] = ['afc163', 'zombiej', 'yesmeck'].map(value => ({
  value,
  key: value,
  label: value,
}))
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-mentions
      style="width: 100%"
      placeholder="this is disabled Mentions"
      disabled
      :options="options"
    />
    <sue-mentions
      style="width: 100%"
      placeholder="this is readOnly Mentions"
      readonly
      :options="options"
    />
  </sue-flex>
</template>
```
### Placement
Change the suggestions placement.
```vue
<script setup lang="ts">
import type { MentionsProps } from '@w-sue/design-web-vue'

const options: MentionsProps['options'] = [
  {
    value: 'afc163',
    label: 'afc163',
  },
  {
    value: 'zombieJ',
    label: 'zombieJ',
  },
  {
    value: 'yesmeck',
    label: 'yesmeck',
  },
]
</script>

<template>
  <sue-mentions style="width: 100%" placement="top" :options="options" />
</template>
```
### With clear icon
Customize clear button.
```vue
<script setup lang="ts">

import { SquareX } from '@lucide/vue'
import { h, ref } from 'vue'

const value = ref('hello world')
const customAllowClear = {
  clearIcon: h(SquareX),
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-mentions v-model:value="value" allow-clear />
    <sue-mentions v-model:value="value" :allow-clear="customAllowClear" />
    <sue-mentions v-model:value="value" allow-clear :rows="3" />
  </sue-flex>
</template>
```
### autoSize
Height autoSize.
```vue
<script setup lang="ts">
import type { MentionsProps } from '@w-sue/design-web-vue'

const options: MentionsProps['options'] = [
  {
    value: 'afc163',
    label: 'afc163',
  },
  {
    value: 'zombieJ',
    label: 'zombieJ',
  },
  {
    value: 'yesmeck',
    label: 'yesmeck',
  },
]
</script>

<template>
  <sue-mentions auto-size style="width: 100%" :options="options" />
</template>
```
### Status
Add status to Mentions with `status`, which could be `error` or `warning`.
```vue
<script setup lang="ts">
import type { MentionsEmits, MentionsProps } from '@w-sue/design-web-vue'

const options: MentionsProps['options'] = [
  {
    value: 'afc163',
    label: 'afc163',
  },
  {
    value: 'zombieJ',
    label: 'zombieJ',
  },
  {
    value: 'yesmeck',
    label: 'yesmeck',
  },
]

const handleChange: MentionsEmits['change'] = (value) => {
  console.log('Change:', value)
}

const handleSelect: MentionsEmits['select'] = (option) => {
  console.log('select', option)
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-mentions
      default-value="@afc163"
      status="error"
      :options="options"
      @change="handleChange"
      @select="handleSelect"
    />
    <sue-mentions
      default-value="@afc163"
      status="warning"
      :options="options"
      @change="handleChange"
      @select="handleSelect"
    />
  </sue-flex>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Mentions by passing objects/functions through `classes` and `styles`. For example, set the textarea to be resizable.
```vue
<script setup lang="ts">
import type { MentionsProps } from '@w-sue/design-web-vue'

const options: MentionsProps['options'] = [
  { value: 'afc163', label: 'afc163' },
  { value: 'zombieJ', label: 'zombieJ' },
  { value: 'meet-student', label: 'meet-student' },
  { value: 'thinkasany', label: 'thinkasany' },
]

const classes: MentionsProps['classes'] = {
  root: 'mentions-demo-root',
}

const stylesObject: MentionsProps['styles'] = {
  textarea: {
    fontSize: '14px',
    resize: 'vertical',
    fontWeight: 200,
  },
}

const stylesFn: MentionsProps['styles'] = ({ props }) => {
  if (props.variant === 'filled') {
    return {
      root: {
        border: '1px solid #722ed1',
      },
      popup: {
        border: '1px solid #722ed1',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-mentions
      :options="options"
      :classes="classes"
      :styles="stylesObject"
      placeholder="Object"
      :rows="2"
    />
    <sue-mentions
      :options="options"
      :classes="classes"
      :styles="stylesFn"
      variant="filled"
      placeholder="Function"
    />
  </sue-flex>
</template>

<style scoped>
:deep(.mentions-demo-root) {
  border: 1px solid #1677ff;
  border-radius: 8px;
  width: 300px;
}
</style>
```
### autoSize debug
autoSize debug
```vue
<script setup lang="ts">
import type { MentionsEmits, MentionsProps } from '@w-sue/design-web-vue'

const options: MentionsProps['options'] = [
  {
    value: 'afc163',
    label: 'afc163',
  },
  {
    value: 'zombieJ',
    label: 'zombieJ',
  },
  {
    value: 'yesmeck',
    label: 'yesmeck',
  },
]

const handleChange: MentionsEmits['change'] = (value) => {
  console.log('Change:', value)
}

const handleSelect: MentionsEmits['select'] = (option) => {
  console.log('select', option)
}
</script>

<template>
  <sue-flex vertical gap="large">
    <sue-mentions
      placeholder="can resize"
      :options="options"
      @change="handleChange"
      @select="handleSelect"
    />
    <sue-mentions
      placeholder="disable resize"
      :options="options"
      :style="{ resize: 'none' }"
      @change="handleChange"
      @select="handleSelect"
    />
  </sue-flex>
</template>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Props

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| loading | - | boolean | - | - |
| status | Set validation status | InputStatus | - | - |
| options | Option Configuration | MentionsOptionProps[] | \[] | - |
| variant | Variants of Input | Variant | `outlined` | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | MentionsClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | MentionsStylesType | - | - |
| size | - | SizeType | - | - |
| labelRender | - | (ctx: &#123; option: MentionsOptionProps, index: number &#125;) =&gt; any | - | - |
| allowClear | If allow to remove mentions content with clear icon | boolean \| &#123;     clearIcon?: VueNode   &#125; | false | - |
| disabled | - | boolean | - | - |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| focus | Trigger when mentions get focus | (event: FocusEvent) =&gt; void | - |
| blur | Trigger when mentions lose focus | (event: FocusEvent) =&gt; void | - |
| change | Trigger when value changed | (value: string) =&gt; void | - |
| select | Trigger when user select the option | (option: MentionsOptionProps, prefix: string) =&gt; void | - |
| popupScroll | Trigger when mentions scroll | (event: Event) =&gt; void | - |
| search | Trigger when prefix hit | (text: string, prefix: string) =&gt; void | - |
| update:value | - | (value: string) =&gt; void | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| suffix | - | () =&gt; any | - |
| labelRender | - | (ctx: &#123; option: MentionsOptionProps, index: number &#125;) =&gt; any | - |

## Semantic DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Mentions" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
