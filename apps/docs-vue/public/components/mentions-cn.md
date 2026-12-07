# Mentions

## 何时使用 {#when-to-use}

用于在输入中提及某人或某事，常用于发布、聊天或评论功能。

## 示例 {#examples}

### 基本使用
基本使用。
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
### 尺寸
通过 `size` 属性配置大小。
```vue
<template>
  <sue-flex vertical gap="middle">
    <sue-mentions size="large" placeholder="large size" />
    <sue-mentions placeholder="medium size" />
    <sue-mentions size="small" placeholder="small size" />
  </sue-flex>
</template>
```
### 形态变体
Mentions 形态变体，可选 `outlined` `filled` `borderless` `underlined` 四种形态。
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
### 异步加载
匹配内容列表为异步返回时。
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
### 配合 Form 使用
受控模式，例如配合 Form 使用。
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
### 自定义触发字符
通过 `prefix` 属性自定义触发字符。默认为 `@`, 可以定义为数组。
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
### 无效或只读
通过 `disabled` 属性设置是否生效。通过 `readOnly` 属性设置是否只读。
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
### 向上展开
向上展开建议。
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
### 带移除图标
自定义清除按钮。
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
### 自动大小
自适应内容高度。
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
### 自定义状态
使用 `status` 为 Mentions 添加状态。可选 `error` 或者 `warning`。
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
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Mentions 的[语义化结构](#semantic-dom)样式，例如设置文本框可缩放。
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
### autoSize 调试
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

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| loading | - | boolean | - | - |
| status | 设置校验状态 | InputStatus | - | - |
| options | 选项配置 | MentionsOptionProps[] | [] | - |
| variant | 形态变体 | Variant | `outlined` | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | MentionsClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | MentionsStylesType | - | - |
| size | - | SizeType | - | - |
| labelRender | - | (ctx: &#123; option: MentionsOptionProps, index: number &#125;) =&gt; any | - | - |
| allowClear | 可以点击清除图标删除内容 | boolean \| &#123;     clearIcon?: VueNode   &#125; | false | - |
| disabled | - | boolean | - | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| focus | 获得焦点时触发 | (event: FocusEvent) =&gt; void | - |
| blur | 失去焦点时触发 | (event: FocusEvent) =&gt; void | - |
| change | 值改变时触发 | (value: string) =&gt; void | - |
| select | 选择选项时触发 | (option: MentionsOptionProps, prefix: string) =&gt; void | - |
| popupScroll | 滚动时触发 | (event: Event) =&gt; void | - |
| search | 搜索时触发 | (text: string, prefix: string) =&gt; void | - |
| update:value | - | (value: string) =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| suffix | - | () =&gt; any | - |
| labelRender | - | (ctx: &#123; option: MentionsOptionProps, index: number &#125;) =&gt; any | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）

<ComponentTokenTable component="Mentions" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
