# Input

## 何时使用 {#when-to-use}

- 需要用户输入表单域内容时。
- 提供组合型输入框，带搜索的输入框，还可以进行大小选择。

## 示例 {#examples}

### 基本使用
基本使用。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <sue-input v-model:value="value" placeholder="Basic usage" />
</template>
```
### 三种大小
我们为 `<Input />` 输入框定义了三种尺寸（大、中、小），高度分别为 `40px`、`32px` 和 `24px`。
```vue
<script setup lang="ts">
import { UserOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-input v-model:value="value" size="large" placeholder="large size">
      <template #prefix>
        <UserOutlined />
      </template>
    </sue-input>
    <sue-input v-model:value="value" placeholder="medium size">
      <template #prefix>
        <UserOutlined />
      </template>
    </sue-input>
    <sue-input v-model:value="value" size="small" placeholder="small size">
      <template #prefix>
        <UserOutlined />
      </template>
    </sue-input>
  </sue-flex>
</template>
```
### 形态变体
Input 形态变体，可选 `outlined` `filled` `borderless` `underlined` 四种形态。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <sue-flex vertical :gap="12">
    <sue-input v-model:value="value" placeholder="Outlined" />
    <sue-input v-model:value="value" placeholder="Filled" variant="filled" />
    <sue-input v-model:value="value" placeholder="Borderless" variant="borderless" />
    <sue-input v-model:value="value" placeholder="Underlined" variant="underlined" />
    <sue-input-search v-model:value="value" placeholder="Filled" variant="filled" />
  </sue-flex>
</template>
```
### 紧凑模式
使用 Space.Compact 创建紧凑模式，更多请查看 [Space.Compact](/components/space-cn#spacecompact) 文档。
```vue
<script setup lang="ts">
import { SearchOutlined } from '@sue/design-web-vue'

// const options = [
//   {
//     value: 'zhejiang',
//     label: 'Zhejiang',
//   },
//   {
//     value: 'jiangsu',
//     label: 'Jiangsu',
//   },
// ]
</script>

<template>
  <sue-space direction="vertical" size="medium">
    <sue-space-compact>
      <sue-input default-value="26888888" />
    </sue-space-compact>
    <sue-space-compact>
      <sue-input style="width: 20%;" default-value="0571" />
      <sue-input style="width: 80%;" default-value="26888888" />
    </sue-space-compact>
    <sue-space-compact>
      <sue-space-addon>https://</sue-space-addon>
      <sue-input-search placeholder="input search text" allow-clear />
    </sue-space-compact>
    <sue-space-compact style="width: 100%;">
      <sue-input default-value="Combine input and button" />
      <sue-button type="primary">
        Submit
      </sue-button>
    </sue-space-compact>
    <!-- <sue-space-compact>
      <sue-select default-value="Zhejiang" :options="options" />
      <sue-input default-value="Xihu District, Hangzhou" />
    </sue-space-compact> -->
    <sue-space-compact size="large">
      <sue-space-addon>
        <SearchOutlined />
      </sue-space-addon>
      <sue-input placeholder="large size" />
      <sue-input placeholder="another input" />
    </sue-space-compact>
  </sue-space>
</template>
```
### 搜索框
带有搜索按钮的输入框。
```vue
<script setup lang="ts">
import { AudioOutlined } from '@sue/design-web-vue'

function onSearch(value: string, _e?: Event, info?: { source?: string }) {
  console.log(info?.source, value)
}
</script>

<template>
  <sue-space direction="vertical">
    <sue-input-search placeholder="input search text" style="width: 200px;" @search="onSearch" />
    <sue-input-search placeholder="input search text" allow-clear style="width: 200px;" @search="onSearch" />
    <sue-space-compact>
      <sue-space-addon>https://</sue-space-addon>
      <sue-input-search placeholder="input search text" allow-clear @search="onSearch" />
    </sue-space-compact>

    <sue-input-search placeholder="input search text" enter-button @search="onSearch" />
    <sue-input-search
      placeholder="input search text"
      allow-clear
      enter-button="Search"
      size="large"
      @search="onSearch"
    />
    <sue-input-search
      placeholder="input search text"
      enter-button="Search"
      size="large"
      @search="onSearch"
    >
      <template #suffix>
        <AudioOutlined style="font-size: 16px; color: #1677ff;" />
      </template>
    </sue-input-search>
  </sue-space>
</template>
```
### 搜索框 loading
用于 `onSearch` 的时候展示 `loading`。
```vue
<template>
  <div>
    <sue-input-search placeholder="input search loading default" loading />
    <br>
    <br>
    <sue-input-search placeholder="input search loading with enterButton" loading enter-button />
    <br>
    <br>
    <sue-input-search placeholder="input search text" enter-button="Search" size="large" loading />
  </div>
</template>
```
### 文本域
用于多行输入。
```vue
<template>
  <sue-textarea :rows="4" />
  <br>
  <br>
  <sue-textarea :rows="4" placeholder="maxLength is 6" :maxlength="6" />
</template>
```
### 适应文本高度的文本域
`autoSize` 属性适用于 `textarea` 节点，并且只有高度会自动变化。另外 `autoSize` 可以设定为一个对象，指定最小行数和最大行数。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <div>
    <sue-textarea placeholder="Autosize height based on content lines" auto-size />
    <div style="margin: 24px 0;" />
    <sue-textarea
      placeholder="Autosize height with minimum and maximum number of lines"
      :auto-size="{ minRows: 2, maxRows: 6 }"
    />
    <div style="margin: 24px 0;" />
    <sue-textarea
      v-model:value="value"
      placeholder="Controlled autosize"
      :auto-size="{ minRows: 3, maxRows: 5 }"
    />
  </div>
</template>
```
### 一次性密码框
一次性密码输入框。
```vue
<script setup lang="ts">
function onChange(text: string) {
  console.log('onChange:', text)
}

function onInput(value: string) {
  console.log('onInput:', value)
}
</script>

<template>
  <sue-flex gap="middle" align="flex-start" vertical>
    <sue-editable-text :level="5">
      With formatter (Upcase)
    </sue-editable-text>
    <sue-input-otp :formatter="(str: string) => str.toUpperCase()" @change="onChange" @input="onInput" />

    <sue-editable-text :level="5">
      With Disabled
    </sue-editable-text>
    <sue-input-otp disabled @change="onChange" @input="onInput" />

    <sue-editable-text :level="5">
      With Length (8)
    </sue-editable-text>
    <sue-input-otp :length="8" @change="onChange" @input="onInput" />

    <sue-editable-text :level="5">
      With variant
    </sue-editable-text>
    <sue-input-otp variant="filled" @change="onChange" @input="onInput" />

    <sue-editable-text :level="5">
      With custom display character
    </sue-editable-text>
    <sue-input-otp mask="🔒" @change="onChange" @input="onInput" />

    <sue-editable-text :level="5">
      With custom ReactNode separator
    </sue-editable-text>
    <sue-input-otp @change="onChange" @input="onInput">
      <template #separator>
        <span>/</span>
      </template>
    </sue-input-otp>

    <sue-editable-text :level="5">
      With custom function separator
    </sue-editable-text>
    <sue-input-otp @change="onChange" @input="onInput">
      <template #separator="{ index }">
        <span :style="{ color: index & 1 ? 'red' : 'blue' }">—</span>
      </template>
    </sue-input-otp>
  </sue-flex>
</template>
```
### 输入时格式化展示
结合 [Tooltip](/components/tooltip-cn) 组件，实现一个数值输入框，方便内容超长时的全量展现。
```vue
<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const value = ref('')
const inputValue = ref('')

function formatNumber(val: number) {
  return new Intl.NumberFormat().format(val)
}

watch(inputValue, (newVal) => {
  const reg = /^-?\d*(\.\d*)?$/
  if (reg.test(newVal) || newVal === '' || newVal === '-') {
    value.value = newVal
  }
  else {
    // 恢复为有效值
    inputValue.value = value.value
  }
})

function handleBlur() {
  let valueTemp = value.value
  if (value.value.charAt(value.value.length - 1) === '.' || value.value === '-') {
    valueTemp = value.value.slice(0, -1)
  }
  value.value = valueTemp.replace(/0*(\d+)/, '$1')
  inputValue.value = value.value
}

const title = computed(() => {
  if (value.value) {
    return value.value !== '-' ? formatNumber(Number(value.value)) : '-'
  }
  return 'Input a number'
})
</script>

<template>
  <sue-tooltip :trigger="['focus']" :title="title" placement="topLeft" root-class="numeric-input">
    <sue-input
      v-model:value="inputValue"
      style="width: 120px;"
      placeholder="Input a number"
      :maxlength="16"
      @blur="handleBlur"
    />
  </sue-tooltip>
</template>
```
### 前缀和后缀
在输入框上添加前缀或后缀图标。
```vue
<script setup lang="ts">
import { InfoCircleOutlined, LockOutlined, UserOutlined } from '@sue/design-web-vue'
</script>

<template>
  <div>
    <sue-input placeholder="Enter your username">
      <template #prefix>
        <UserOutlined style="color: rgba(0, 0, 0, 0.25);" />
      </template>
      <template #suffix>
        <sue-tooltip title="Extra information">
          <InfoCircleOutlined style="color: rgba(0, 0, 0, 0.45);" />
        </sue-tooltip>
      </template>
    </sue-input>
    <br>
    <br>
    <sue-input prefix="￥" suffix="RMB" />
    <br>
    <br>
    <sue-input prefix="￥" suffix="RMB" disabled />
    <br>
    <br>
    <sue-input-password placeholder="input password support suffix">
      <template #suffix>
        <LockOutlined />
      </template>
    </sue-input-password>
  </div>
</template>
```
### 密码框
密码框。
```vue
<script setup lang="ts">
import { EyeInvisibleOutlined, EyeTwoTone } from '@sue/design-web-vue'
import { ref } from 'vue'

const passwordVisible = ref(false)
</script>

<template>
  <sue-space direction="vertical">
    <sue-input-password placeholder="input password" />
    <sue-input-password placeholder="input password">
      <template #iconRender="{ visible }">
        <EyeTwoTone v-if="visible" />
        <EyeInvisibleOutlined v-else />
      </template>
    </sue-input-password>
    <sue-space>
      <sue-input-password
        placeholder="input password"
        :visibility-toggle="{ visible: passwordVisible, onVisibleChange: (v: boolean) => passwordVisible = v }"
      />
      <sue-button style="width: 80px;" @click="passwordVisible = !passwordVisible">
        {{ passwordVisible ? 'Hide' : 'Show' }}
      </sue-button>
    </sue-space>
    <sue-input-password disabled placeholder="disabled input password" />
  </sue-space>
</template>
```
### 带移除图标
带移除图标的输入框，点击图标删除所有内容。
```vue
<template>
  <sue-input allow-clear placeholder="input with clear icon" />
  <br>
  <br>
  <sue-textarea allow-clear placeholder="textarea with clear icon" />
</template>
```
### 带字数提示
展示字数提示。
```vue
<script setup lang="ts">
function onChange(e: Event) {
  const target = e.target as HTMLInputElement | HTMLTextAreaElement
  console.log('Change:', target.value)
}
</script>

<template>
  <sue-flex vertical :gap="32">
    <sue-input show-count :maxlength="20" @change="onChange" />
    <sue-textarea show-count :maxlength="100" placeholder="can resize" @change="onChange" />
    <sue-textarea
      show-count
      :max-length="100"
      placeholder="disable resize"
      style="height: 120px; resize: none;"
      @change="onChange"
    />
  </sue-flex>
</template>
```
### 定制计数能力
在某些场景下，需要定制计数能力（例如 emoji 长度以 1 计算），可以通过 `count` 属性来实现。在该模式下，通过 `count.max` 属性来超出原生 `maxLength` 的限制。
```vue
<script setup lang="ts">
import { ref } from 'vue'
import runes from './advance-count-runes'

const value1 = ref('Hello, antdv!')
const value2 = ref('🔥🔥🔥')
const value3 = ref('🔥antdv')
</script>

<template>
  <sue-flex vertical gap="16">
    <div>
      <div>
        <sue-editable-text :level="5">
          Exceed Max
        </sue-editable-text>
      </div>
      <sue-input v-model:value="value1" :count="{ show: true, max: 10 }" />
    </div>
    <div>
      <div>
        <sue-editable-text :level="5">
          Exceed Max
        </sue-editable-text>
      </div>
      <sue-input v-model:value="value2" :count="{ show: true, strategy: (txt) => runes(txt).length }" />
    </div>
    <div>
      <div>
        <sue-editable-text :level="5">
          Exceed Max
        </sue-editable-text>
      </div>
      <sue-input
        v-model:value="value3"
        :count="{
          show: true,
          max: 6,
          strategy: (txt) => runes(txt).length,
          exceedFormatter: (txt, { max }) => runes(txt).slice(0, max).join(''),
        }"
      />
    </div>
  </sue-flex>
</template>
```
### 自定义状态
使用 `status` 为 Input 添加状态，可选 `error` 或者 `warning`。
```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-space direction="vertical" style="width: 100%;">
    <sue-input status="error" placeholder="Error" />
    <sue-input status="warning" placeholder="Warning" />
    <sue-input status="error" placeholder="Error with prefix">
      <template #prefix>
        <ClockCircleOutlined />
      </template>
    </sue-input>
    <sue-input status="warning" placeholder="Warning with prefix">
      <template #prefix>
        <ClockCircleOutlined />
      </template>
    </sue-input>
  </sue-space>
</template>
```
### 聚焦
聚焦额外配置属性。
```vue
<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'

const value = ref(999)
const inputRef = useTemplateRef('input')
function handleFocus(options: unknown) {
  inputRef.value?.focus(options)
}
</script>

<template>
  <sue-space vertical style="width: 100%;">
    <sue-space wrap>
      <sue-button @click="() => handleFocus({ cursor: 'start' })">
        Focus at first
      </sue-button>
      <sue-button @click="() => handleFocus({ cursor: 'end' })">
        Focus at last
      </sue-button>
      <sue-button @click="() => handleFocus({ cursor: 'all' })">
        Focus to select all
      </sue-button>
      <sue-button @click="() => handleFocus({ preventScroll: true })">
        Focus prevent scroll
      </sue-button>
    </sue-space>
    <sue-input-number ref="input" v-model:value="value" style="width: 100%;" />
  </sue-space>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Input 的[语义化结构](#semantic-input)样式。
```vue
<script setup lang="ts">
import type { InputOTPProps, InputPasswordProps, InputProps, InputSearchProps, TextAreaProps } from '@sue/design-web-vue'

const classes: InputProps['classes'] = {
  root: 'effect',
}

const stylesFn: InputProps['styles'] = (info) => {
  if (info.props.size === 'medium') {
    return {
      root: {
        borderColor: '#696FC7',
      },
    } satisfies InputProps['styles']
  }
  return {}
}

const stylesFnTextArea: TextAreaProps['styles'] = (info) => {
  if (info.props.showCount) {
    return {
      root: { borderColor: '#BDE3C3' },
      textarea: { resize: 'none' },
      count: { color: '#BDE3C3' },
    } satisfies TextAreaProps['styles']
  }
  return {}
}

const stylesFnPassword: InputPasswordProps['styles'] = (info) => {
  if (info.props.size === 'medium') {
    return {
      root: {
        borderColor: '#F5D3C4',
      },
    } satisfies InputPasswordProps['styles']
  }
  return {}
}

const stylesFnOTP: InputOTPProps['styles'] = (info) => {
  if (info.props.size === 'medium') {
    return {
      input: {
        borderColor: '#6E8CFB',
        width: '32px',
      },
    } satisfies InputOTPProps['styles']
  }
  return {}
}

const stylesFnSearch: InputSearchProps['styles'] = (info) => {
  if (info.props.size === 'large') {
    return {
      root: { color: '#4DA8DA' },
      input: { color: '#4DA8DA', borderColor: '#4DA8DA' },
      prefix: { color: '#4DA8DA' },
      suffix: { color: '#4DA8DA' },
      count: { color: '#4DA8DA' },
      button: {
        root: { color: '#4DA8DA', borderColor: '#4DA8DA' },
        icon: { color: '#4DA8DA' },
      },
    } satisfies InputSearchProps['styles']
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="large">
    <sue-input :classes="classes" placeholder="Object" name="input-object" />
    <sue-input :classes="classes" :styles="stylesFn" placeholder="Function" size="medium" name="input-fn" />
    <sue-textarea :classes="classes" :styles="stylesFnTextArea" placeholder="Textarea" show-count name="textarea-fn" />
    <sue-input-password :classes="classes" :styles="stylesFnPassword" placeholder="Password" size="medium" name="password-fn" />
    <sue-input-otp :classes="classes" :styles="stylesFnOTP" size="medium" :length="6" separator="*" name="otp-fn" />
    <sue-input-search :classes="classes" :styles="stylesFnSearch" placeholder="Search" size="large" name="search-fn" />
  </sue-flex>
</template>

<style scoped>
.effect {
  border-width: 1px;
  border-radius: 6px;
  -webkit-transition: box-shadow 0.2s;
  transition: box-shadow 0.2s;
}
.effect:focus-visible {
  border-color: lab(66.128% 0 0);
  box-shadow: 0 0 0 4px color-mix(in oklab, lab(66.128% 0 0) 50%, transparent);
}
.effect:hover {
  border-radius: 1px solid #d9d9d9;
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### Input

#### Props {#input-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| ~~addonAfter~~ | 带标签的 input，设置后置标签，请使用 Space.Compact 替换 | VueNode | - | - |
| ~~addonBefore~~ | 带标签的 input，设置前置标签，请使用 Space.Compact 替换 | VueNode | - | - |
| allowClear | 可以点击清除图标删除内容 | boolean \| &#123; clearIcon: VueNode &#125; | - | - |
| ~~bordered~~ | 是否有边框, 请使用 `variant` 替换 | boolean | true | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-input), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-input), string&gt; | - | - |
| count | 字符计数配置 | [CountConfig](#countconfig) | - | - |
| disabled | 是否禁用状态，默认为 false | boolean | false | - |
| id | 输入框的 id | string | - | - |
| maxlength | 最大长度 | number | - | - |
| prefix | 带有前缀图标的 input | VueNode | - | - |
| showCount | 是否展示字数 | boolean \| &#123; formatter: (info: &#123; value: string, count: number, maxLength?: number &#125;) =&gt; VueNode &#125; | false | - |
| status | 设置校验状态 | 'error' \| 'warning' | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-input), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-input), CSSProperties&gt; | - | - |
| size | 控件大小。注：标准表单内的输入框大小限制为 `medium` | `large` \| `medium` \| `small` | - | - |
| suffix | 带有后缀图标的 input | - | - | - |
| type | 声明 input 类型，同原生 input 标签的 type 属性，见：[MDN](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/input#属性)(请直接使用 `Input.TextArea` 代替 `type="textarea"`) | string | `text` | - |
| value | 输入框内容，支持 `v-model:value` | string | - | - |
| variant | 形态变体 | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | - |

> 如果 `Input` 在 `Form.Item` 内，并且 `Form.Item` 设置了 `id` 属性，则 `value` `defaultValue` 和 `id` 属性会被自动设置。

Input 的其他属性和 Vue 自带的 [input](https://cn.vuejs.org/guide/essentials/forms.html) 一致。

#### 事件 {#input-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 输入框内容变化时的回调 | function(e) | - |
| pressEnter | 按下回车的回调 | function(e) | - |
| clear | 按下清除按钮的回调 | () =&gt; void | - |

#### 方法 {#input-methods}

| 名称 | 说明 | 参数 | 版本 |
| --- | --- | --- | --- |
| blur | 取消焦点 | - | - |
| focus | 获取焦点 | (option?: &#123; preventScroll?: boolean, cursor?: 'start' \| 'end' \| 'all' &#125;) | - |

#### 插槽 {#input-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| prefix | 自定义前缀图标 | - | - |
| suffix | 自定义后缀图标 | - | - |
| clearIcon | 自定义清除图标（需搭配allowClear属性使用） | - | - |

### TextArea {#input-textarea}

#### 属性 {#input-textarea-props}

同 Input 属性，外加：

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| autoSize | 自适应内容高度，可设置为 true \| false 或对象：&#123; minRows: 2, maxRows: 6 &#125; | boolean \| object | false | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-textarea), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-textarea), string&gt; | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-textarea), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-textarea), CSSProperties&gt; | - | - |

`Input.TextArea` 的其他属性和浏览器自带的 [textarea](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/textarea) 一致。

### InputSearch {#input-search}

#### 属性 {#input-search-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-search), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-search), string&gt; | - | - |
| enterButton | 是否有确认按钮，可设为按钮文字。该属性会与 `addonAfter` 冲突。 | VueNode | false | - |
| loading | 搜索 loading | boolean | false | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-search), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-search), CSSProperties&gt; | - | - |

其余属性和 Input 一致。

#### 事件 {#input-search-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| search | 点击搜索图标、清除图标，或按下回车键时的回调 | function(value, event, &#123; source: "input" \| "clear" &#125;) | - |

### InputPassword {#input-password}

#### 属性 {#input-password-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 语义化结构 class | Record&lt;[SemanticDOM](#semantic-password), string&gt; | - | - |
| iconRender | 自定义切换按钮 | (visible) =&gt; VueNode | (visible) =&gt; (visible ? &lt;EyeOutlined /> : &lt;EyeInvisibleOutlined />) | - |
| styles | 语义化结构 style | Record&lt;[SemanticDOM](#semantic-password), CSSProperties&gt; | - | - |
| visibilityToggle | 是否显示切换按钮或者控制密码显隐 | boolean \| [VisibilityToggle](#visibilitytoggle) | true | - |

### InputOTP {#input-otp}

`5.16.0` 新增。

> 开发者注意事项：
>
> 当 `mask` 属性的类型为 string 时，我们强烈推荐接收单个字符或单个 emoji，如果传入多个字符或多个 emoji，则会在控制台抛出警告。

#### 属性 {#input-otp-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-otp), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-otp), string&gt; | - | - |
| disabled | 是否禁用 | boolean | false | - |
| formatter | 格式化展示，留空字段会被 ` ` 填充 | (value: string) =&gt; string | - | - |
| separator | 分隔符，在指定索引的输入框后渲染分隔符 | VueNode \| ((i: number) =&gt; VueNode) | - | - |
| mask | 自定义展示，和 `formatter` 的区别是不会修改原始值 | boolean \| string | `false` | - |
| length | 输入元素数量 | number | 6 | - |
| status | 设置校验状态 | 'error' \| 'warning' | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-otp), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-otp), CSSProperties&gt; | - | - |
| size | 输入框大小 | `small` \| `medium` \| `large` | `medium` | - |
| variant | 形态变体 | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | - |
| value | 输入框内容 | string | - | - |

#### 事件 {#input-otp-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 当输入框内容全部填充时触发回调 | (value: string) =&gt; void | - |
| input | 输入值变化时触发的回调 | (value: string[]) =&gt; void | - |

### Types {#types}

#### CountConfig

```tsx
interface CountConfig {
  // 最大字符数，不同于原生 `maxLength`，超出后标红但不会截断
  max?: number
  // 自定义字符计数，例如标准 emoji 长度大于 1，可以自定义计数策略将其改为 1
  strategy?: (value: string) => number
  // 同 `showCount`
  show?: boolean | ((args: { value: string, count: number, maxLength?: number }) => VueNode)
  // 当字符数超出 `count.max` 时的自定义裁剪逻辑，不配置时不进行裁剪
  exceedFormatter?: (value: string, config: { max: number }) => string
}
```

#### VisibilityToggle

```tsx
interface VisibilityToggle {
  // 用于手动控制密码显隐
  visible?: boolean
  // 显隐密码的回调
  onVisibleChange?: (visible: boolean) => void
}
```

## 语义化 DOM

### Input {#semantic-input}

<demo src="./demo/_semantic.vue" simplify></demo>

### TextArea {#semantic-textarea}

<demo src="./demo/_semantic-textarea.vue" simplify></demo>

### InputSearch {#semantic-search}

<demo src="./demo/_semantic-search.vue" simplify></demo>

### InputPassword {#semantic-password}

<demo src="./demo/_semantic-password.vue" simplify></demo>

### InputOTP {#semantic-otp}

<demo src="./demo/_semantic-otp.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Input"></ComponentTokenTable>

## FAQ

### 为什么我动态改变 `prefix/suffix/showCount` 时，Input 会失去焦点？ {#faq-lose-focus}

当 Input 动态添加或者删除 `prefix/suffix/showCount` 时，Vue 会重新创建 DOM 结构而新的 input 是没有焦点的。你可以预设一个空的 `<span />` 来保持 DOM 结构不变：

```vue
<template>
  <sue-input>
    <template #suffix>
      <template v-if="condition">
        <Icon type="smile" />
      </template>
      <template v-else>
        <span />
      </template>
    </template>
  </sue-input>
</template>
```

### 为何 TextArea 受控时，`value` 可以超过 `maxLength`？ {#faq-textarea-exceed-max}

受控时，组件应该按照受控内容展示。以防止在表单组件内使用时显示值和提交值不同的问题。
