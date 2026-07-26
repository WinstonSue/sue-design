# Radio

## 何时使用 {#when-to-use}

- 用于在多个备选项中选中单个状态。
- 和 Select 的区别是，Radio 所有选项默认可见，方便用户在比较中选择，因此选项不宜过多。

```vue
<script lang="ts" setup>
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <!-- 使用 Radio.Group 组件时，推荐的写法 ✅ -->
  <sue-radio-group
    v-model:value="value"
    :options="[
      { value: 1, label: 'A' },
      { value: 2, label: 'B' },
      { value: 3, label: 'C' },
    ]"
  />
  <!-- 不推荐的写法 🙅🏻‍♀️ -->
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

## 代码演示 {#examples}

### 基本
最简单的用法。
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
### 不可用
Radio 不可用。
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
### 单选组合
一组互斥的 Radio 配合使用。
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
### Radio.Group 垂直
垂直的 Radio.Group，配合更多输入框选项。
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
### Block 单选组合
`block` 属性将使 Radio.Group 撑满父容器。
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
### Radio.Group 组合 - 配置方式
通过配置 `options` 参数来渲染单选框。也可通过 `optionType` 参数来设置 Radio 类型。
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
### 按钮样式
按钮样式的单选组合。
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
### 单选组合 - 配合 name 使用
可以为 Radio.Group 配置 `name` 参数，为组合内的 input 元素赋予相同的 `name` 属性，使浏览器把 Radio.Group 下的 Radio 真正看作是一组（例如可以通过方向键始终**在同一组内**更改选项）。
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
### 大小
大中小三种组合，可以和表单输入框进行对应配合。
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
### 填底的按钮样式
实色填底的单选按钮样式。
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

通用属性参考：[通用属性](/docs/vue/common-props)

### Radio/RadioButton {#radio}

#### Props {#radio-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| checked | 指定当前是否选中，支持 `v-model:checked` | boolean | false | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| disabled | 禁用 Radio | boolean | false | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| value | 根据 value 进行比较，判断是否选中 | any | - | - |

#### 方法 {#radio-methods}

| 名称 | 说明 |
| --- | --- |
| blur() | 移除焦点 |
| focus() | 获取焦点 |

### RadioGroup {#radiogroup}

单选框组合，用于包裹一组 `Radio`。

#### Props {#radiogroup-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| block | 将 RadioGroup 宽度调整为其父宽度的选项 | boolean | false | - |
| buttonStyle | RadioButton 的风格样式，目前有描边和填色两种风格 | `outline` \| `solid` | `outline` | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| defaultValue | 默认选中的值 | any | - | - |
| disabled | 禁选所有子单选器 | boolean | false | - |
| name | RadioGroup 下所有 `input[type="radio"]` 的 `name` 属性。若未设置，则将回退到随机生成的名称 | string | - | - |
| options | 以配置形式设置子元素 | string\[] \| number\[] \| Array&lt;[CheckboxOptionType](#checkboxoptiontype)&gt; | - | - |
| optionType | 用于设置 Radio `options` 类型 | `default` \| `button` | `default` | - |
| orientation | 排列方向 | `horizontal` \| `vertical` | `horizontal` | - |
| size | 大小，只对按钮样式生效 | `large` \| `medium` \| `small` | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| value | 用于设置当前选中的值，支持 `v-model:value` | any | - | - |
| vertical | 值为 true，Radio Group 为垂直方向。与 `orientation` 同时存在，以 `orientation` 优先 | boolean | false | - |

#### Events {#radiogroup-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 选项变化时的回调函数 | (e: RadioChangeEvent) =&gt; void | - |

#### Slots {#radiogroup-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| labelRender | label 渲染插槽 | (params: &#123; item: CheckboxOptionType, index: number &#125;) =&gt; any | - |

## Types

### CheckboxOptionType

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| label | 用于作为 Radio 选项展示的文本 | `string` | - | - |
| value | 关联 Radio 选项的值 | `string` \| `number` \| `boolean` | - | - |
| style | 应用到 Radio 选项的 style | `CSSProperties` | - | - |
| class | Radio 选项的类名 | `string` | - | - |
| disabled | 指定 Radio 选项是否要禁用 | `boolean` | `false` | - |
| title | 添加 Title 属性值 | `string` | - | - |
| id | 添加 Radio Id 属性值 | `string` | - | - |
| onChange | 当 Radio Group 的值发送改变时触发 | `(e: CheckboxChangeEvent) => void;` | - | - |
| required | 指定 Radio 选项是否必填 | `boolean` | `false` | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Radio"></ComponentTokenTable>
