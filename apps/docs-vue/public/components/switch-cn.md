# Switch

## 何时使用 {#when-to-use}

- 需要表示开关状态/两种状态之间的切换时；
- 和 `checkbox` 的区别是，切换 `switch` 会直接触发状态改变，而 `checkbox` 一般用于状态标记，需要和提交操作配合。

## 示例 {#examples}

### 基本
最简单的用法。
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
### 不可用
Switch 失效状态。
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
### 文字和图标
带有文字和图标。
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
### 两种大小
`size="small"` 表示小号开关。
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
### 加载中
标识开关操作仍在执行中。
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
### 自定义组件 Token
自定义组件 Token。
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
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Switch 的[语义化结构](#semantic-dom)样式。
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

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| autoFocus | 组件挂载时自动获取焦点 | boolean | false | - |
| checked | 指定当前是否选中，支持 `v-model:checked` | string \| number \| boolean \| object | false | - |
| checkedChildren | 选中时的内容 | VueNode | - | - |
| checkedValue | 选中时的值 | string \| number \| boolean \| object | true | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | SwitchClassNamesType | - | - |
| defaultChecked | 初始是否选中 | string \| number \| boolean \| object | false | - |
| defaultValue | `defaultChecked` 的别名 | string \| number \| boolean \| object | - | 5.12.0 |
| disabled | 是否禁用 | boolean | false | - |
| loading | 加载中的开关 | boolean | false | - |
| size | 开关大小，可选值：`medium` `small` | `medium` \| `small` | `medium` | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | SwitchStylesType | - | - |
| unCheckedChildren | 非选中时的内容 | VueNode | - | - |
| unCheckedValue | 非选中时的值 | string \| number \| boolean \| object | false | - |
| value | `checked` 的别名，支持 `v-model:value` | string \| number \| boolean \| object | - | 5.12.0 |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 变化时的回调函数 | (checked: boolean, event: Event) =&gt; void | - |
| click | 点击时的回调函数 | (checked: boolean, event: Event) =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| checkedChildren | 选中时的内容 | () =&gt; VueNode | - |
| unCheckedChildren | 非选中时的内容 | () =&gt; VueNode | - |

### 方法 {#methods}

| 名称 | 说明 | 版本 |
| --- | --- | --- |
| blur() | 移除焦点 | - |
| focus() | 获取焦点 | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Switch"></ComponentTokenTable>

## FAQ

### 为什么在 Form.Item 下不能绑定数据？ {#faq-binding-data}

Form.Item 默认绑定值属性到 `value` 上，而 Switch 的值属性为 `checked`。你可以通过 `v-model:checked` 来修改绑定的值属性。

```vue
<sue-form-item name="fieldA">
  <sue-switch v-model:checked="form.fieldA" />
</sue-form-item>
```
