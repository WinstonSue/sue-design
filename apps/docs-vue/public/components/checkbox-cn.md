# Checkbox

## 何时使用 {#when-to-use}

## 示例 {#examples}

### 基本用法
简单的 checkbox。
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
### 失效
checkbox 不可用。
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
### 受控的 Checkbox
联动 checkbox。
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
### Checkbox 组
方便的从数组生成 Checkbox 组。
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
### 全选
在实现全选效果时，你可能会用到 `indeterminate` 属性。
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
### 布局
CheckboxGroup 内嵌 Checkbox 并与 Grid 组件一起使用，可以实现灵活的布局。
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
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Checkbox 的[语义化结构](#semantic-dom)样式。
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

通用属性参考：[通用属性](/docs/vue/common-props)

### Checkbox

#### 属性 {#checkbox-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| checked | 指定当前是否选中，支持 `v-model:checked` | string \| number \| boolean \| object | false | - |
| checkedValue | 选中时的值 | string \| number \| boolean \| object | true | - |
| defaultChecked | 初始是否选中 | string \| number \| boolean \| object | false | - |
| disabled | 失效状态 | boolean | false | - |
| indeterminate | 设置 indeterminate 状态，只负责样式控制 | boolean | false | - |
| unCheckedValue | 非选中时的值 | string \| number \| boolean \| object | false | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: \{ props \})=&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: \{ props \})=&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |

#### 事件 {#checkbox-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 变化时的回调函数 | (e: CheckboxChangeEvent) =&gt; void | - |
| focus | 获得焦点时的回调 | function() | - |
| blur | 失去焦点时的回调 | function() | - |

### CheckboxGroup

#### 属性 {#checkboxgroup-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| options | 指定可选项 | string\[] \| number\[] \| Option\[] | \[] | - |
| disabled | 整组失效 | boolean | false | - |
| name | CheckboxGroup 下所有 `input[type="checkbox"]` 的 `name` 属性 | string | - | - |
| value | 指定选中的选项，支持 `v-model:value` | (string \| number \| boolean)\[] | \[] | - |
| labelRender | - | (params: &#123; item: CheckboxOptionType, index: number &#125;) =&gt; any | - | - |

#### 事件 {#checkboxgroup-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 变化时的回调函数 | (checkedValue: T[]) =&gt; void | - |

#### 插槽 {#checkboxgroup-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| labelRender | - | (params: &#123; item: CheckboxOptionType, index: number &#125;) =&gt; any | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）

<ComponentTokenTable component="Checkbox" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
