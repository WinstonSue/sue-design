# Input

## When To Use {#when-to-use}

- A user input in a form field is needed.
- A search input is required.

## Examples {#examples}

### Basic usage
Basic usage example.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <sue-input v-model:value="value" placeholder="Basic usage" />
</template>
```
### Three sizes of Input
There are three sizes of an Input box: `large` (40px), `medium` (32px) and `small` (24px).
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
### Variants
Variants of Input, there are four variants: `outlined` `filled` `borderless` and `underlined`.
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
### Compact Style
Use Space.Compact create compact style, See the [Space.Compact](/components/space#spacecompact) documentation for more.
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
### Search box
Example of creating a search box by grouping a standard input with a search button.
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
### Search box with loading
Search loading when onSearch.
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
### TextArea
For multi-line input.
```vue
<template>
  <sue-textarea :rows="4" />
  <br>
  <br>
  <sue-textarea :rows="4" placeholder="maxLength is 6" :maxlength="6" />
</template>
```
### Autosizing the height to fit the content
`autoSize` prop for a `textarea` type of `Input` makes the height to automatically adjust based on the content. An option object can be provided to `autoSize` to specify the minimum and maximum number of lines the textarea will automatically adjust.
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
### OTP
One time password input.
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
### Format Tooltip Input
You can use the Input in conjunction with [Tooltip](/components/tooltip) component to create a Numeric Input, which can provide a good experience for extra-long content display.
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
### prefix and suffix
Add a prefix or suffix icons inside input.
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
### Password box
Input type of password.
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
### With clear icon
Input box with the remove icon, click the icon to delete everything.
```vue
<template>
  <sue-input allow-clear placeholder="input with clear icon" />
  <br>
  <br>
  <sue-textarea allow-clear placeholder="textarea with clear icon" />
</template>
```
### With character counting
Show character counting.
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
### Custom count logic
It is necessary to customize the counting ability in some scenarios (such as emoji length is counted as 1), which can be achieved through the `count` attribute. Use `count.max` attribute exceeds the limit of the native `maxLength`.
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
### Status
Add status to Input with `status`, which could be `error` or `warning`.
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
### Focus
Focus with additional option.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-input) style of Input by passing objects/functions through `classes` and `styles`.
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

Common props ref：[Common props](/docs/vue/common-props)

### Input

#### Props {#input-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| allowClear | If allow to remove input content with clear icon | boolean \| &#123; clearIcon: VueNode &#125; | false | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-input), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-input), string&gt; | - | - |
| count | Character count config | [CountConfig](#countconfig) | - | - |
| defaultValue | The initial input content | string | - | - |
| disabled | Whether the input is disabled | boolean | false | - |
| id | The ID for input | string | - | - |
| maxlength | The maximum number of characters in Input | number | - | - |
| prefix | The prefix icon for the Input | VueNode | - | - |
| showCount | Whether to show character count | boolean \| &#123; formatter: (info: &#123; value: string, count: number, maxLength?: number &#125;) =&gt; VueNode &#125; | false | - |
| status | Set validation status | 'error' \| 'warning' | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-input), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-input), CSSProperties&gt; | - | - |
| size | The size of the input box. Note: in the context of a form, the `medium` size is used | `large` \| `medium` \| `small` | - | - |
| suffix | The suffix icon for the Input | VueNode | - | - |
| type | The type of input, see: [MDN](https://developer.mozilla.org/docs/Web/HTML/Element/input#Form_%3Cinput%3E_types)( use `Input.TextArea` instead of `type="textarea"`) | string | `text` | - |
| value | The input content value, support `v-model:value` | string | - | - |
| variant | Variants of Input | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | - |

> When `Input` is used in a `Form.Item` context, if the `Form.Item` has the `id` props defined then `value`, `defaultValue`, and `id` props of `Input` are automatically set.

The rest of the props of Input are exactly the same as the original [input](https://cn.vuejs.org/guide/essentials/forms.html).

#### Events {#input-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Callback when user input | function(e) | - |
| pressEnter | The callback function that is triggered when Enter key is pressed | function(e) | - |
| clear | Callback when click the clear button | () =&gt; void | - |

#### Methods {#input-methods}

| Name | Description | Parameters | Version |
| --- | --- | --- | --- |
| blur | Remove focus | - | - |
| focus | Get focus | (option?: &#123; preventScroll?: boolean, cursor?: 'start' \| 'end' \| 'all' &#125;) | - |

#### Slots {#input-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| prefix | Customize prefix icon | - | - |
| suffix | Customize suffix icon | - | - |
| clearIcon | Customize clear icon (to be used with allowClear attribute) | - | - |

### TextArea {#input-textarea}

#### Props {#input-textarea-props}

Same as Input, and more:

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| autoSize | Height auto size feature, can be set to true \| false or an object &#123; minRows: 2, maxRows: 6 &#125; | boolean \| object | false | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-textarea), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-textarea), string&gt; | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-textarea), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-textarea), CSSProperties&gt; | - | - |

The rest of the props of `Input.TextArea` are the same as the original [textarea](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/textarea).

### InputSearch {#input-search}

#### Props {#input-search-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-search), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-search), string&gt; | - | - |
| enterButton | false displays the default button color, true uses the primary color, or you can provide a custom button. Conflicts with addonAfter. | VueNode | false | - |
| loading | Search box with loading | boolean | false | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-search), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-search), CSSProperties&gt; | - | - |

Supports all props of `Input`.

#### Events {#input-search-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| search | The callback function triggered when you click on the search-icon, the clear-icon or press the Enter key | function(value, event, &#123; source: "input" \| "clear" &#125;) | - |

### InputPassword {#input-password}

#### Props {#input-password-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Semantic DOM class | Record&lt;[SemanticDOM](#semantic-password), string&gt; | - | - |
| iconRender | Custom toggle button | (visible) =&gt; VueNode | (visible) =&gt; (visible ? &lt;EyeOutlined /> : &lt;EyeInvisibleOutlined />) | - |
| styles | Semantic DOM style | Record&lt;[SemanticDOM](#semantic-password), CSSProperties&gt; | - | - |
| visibilityToggle | Whether show toggle button or control password visible | boolean \| [VisibilityToggle](#visibilitytoggle) | true | - |

### InputOTP {#input-otp}

Added in `5.16.0`.

> Notes for developers
>
> When the `mask` prop is string, we recommend receiving a single character or a single emoji. If multiple characters or multiple emoji are passed, a warning will be thrown.

#### Props {#input-otp-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-otp), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-otp), string&gt; | - | - |
| defaultValue | Default value | string | - | - |
| disabled | Whether the input is disabled | boolean | false | - |
| formatter | Format display, blank fields will be filled with ` ` | (value: string) =&gt; string | - | - |
| separator | render the separator after the input box of the specified index | VueNode \| ((i: number) =&gt; VueNode) | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-otp), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-otp), CSSProperties&gt; | - | - |
| mask | Custom display, the original value will not be modified | boolean \| string | `false` | - |
| length | The number of input elements | number | 6 | - |
| status | Set validation status | 'error' \| 'warning' | - | - |
| size | The size of the input box | `small` \| `medium` \| `large` | `medium` | - |
| variant | Variants of Input | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | - |
| value | The input content value | string | - | - |

#### Events {#input-otp-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Trigger when all the fields are filled | (value: string) =&gt; void | - |
| input | Trigger when the input value changes | (value: string[]) =&gt; void | - |

### Types {#types}

#### CountConfig

```tsx
interface CountConfig {
  // Max character count. Different from the native `maxLength`, it will be marked warning but not truncated
  max?: number
  // Custom character count, for example, the standard emoji length is greater than 1, you can customize the counting strategy to change it to 1
  strategy?: (value: string) => number
  // Same as `showCount`
  show?: boolean | ((args: { value: string, count: number, maxLength?: number }) => VueNode)
  // Custom clipping logic when the number of characters exceeds `count.max`, no clipping when not configured
  exceedFormatter?: (value: string, config: { max: number }) => string
}
```

#### VisibilityToggle

```tsx
interface VisibilityToggle {
  // Whether the password is show or hide
  visible?: boolean
  // Callback executed when visibility of the password is changed
  onVisibleChange?: (visible: boolean) => void
}
```

## Semantic DOM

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
