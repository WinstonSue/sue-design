# ColorPicker

## 何时使用 {#when-to-use}

当用户需要自定义颜色选择的时候使用。

## 代码演示 {#examples}

### 基本使用
最简单的使用方法。
```vue
<template>
  <sue-color-picker default-value="#1677ff" />
</template>
```
### 触发器尺寸大小
触发器有大、中、小三种尺寸。

通过设置 `size` 为 `large` `small` 分别把触发器设为大、小尺寸。若不设置 `size`，则尺寸默认为中。
```vue
<template>
  <sue-space>
    <sue-space vertical>
      <sue-color-picker default-value="#1677ff" size="small" />
      <sue-color-picker default-value="#1677ff" />
      <sue-color-picker default-value="#1677ff" size="large" />
    </sue-space>
    <sue-space vertical>
      <sue-color-picker default-value="#1677ff" size="small" show-text />
      <sue-color-picker default-value="#1677ff" show-text />
      <sue-color-picker default-value="#1677ff" size="large" show-text />
    </sue-space>
  </sue-space>
</template>
```
### 受控模式
通过 `value` 和 `onChange` 设置组件为受控模式，如果通过 `onChangeComplete` 受控则会锁定展示颜色。
```vue
<script setup lang="ts">
import type { Color, ColorValueType } from '@w-sue/design-web-vue'
import { shallowRef } from 'vue'

const color = shallowRef<ColorValueType>('#1677ff')

function handleChangeComplete(value: Color) {
  color.value = value
}
</script>

<template>
  <sue-space>
    <sue-color-picker v-model:value="color" />
    <sue-color-picker :value="color" @change-complete="handleChangeComplete" />
  </sue-space>
</template>
```
### 渐变色
通过 `mode` 设置颜色为单一颜色还是渐变色。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const DEFAULT_COLOR = [
  {
    color: 'rgb(16, 142, 233)',
    percent: 0,
  },
  {
    color: 'rgb(135, 208, 104)',
    percent: 100,
  },
]

const color = shallowRef(DEFAULT_COLOR.map(item => ({ ...item })))
const gradientOnly = shallowRef(DEFAULT_COLOR.map(item => ({ ...item })))

function handleChangeComplete(value: any) {
  console.log(value.toCssString())
}
</script>

<template>
  <sue-space vertical>
    <sue-color-picker
      v-model:value="color"
      allow-clear
      show-text
      :mode="['single', 'gradient']"
      @change-complete="handleChangeComplete"
    />
    <sue-color-picker
      v-model:value="gradientOnly"
      allow-clear
      show-text
      mode="gradient"
      @change-complete="handleChangeComplete"
    />
  </sue-space>
</template>
```
### 渲染触发器文本
渲染触发器的默认文本，`showText` 为 `true` 时生效。自定义文本时，可以使用 `showText` 为函数的方式，返回自定义的文本。
```vue
<script setup lang="ts">

import { ChevronDown } from '@lucide/vue'
import { shallowRef } from 'vue'

const value = shallowRef('#1677ff')
const customTextColor = shallowRef('#1677ff')
const iconColor = shallowRef('#1677ff')
const open = shallowRef(false)
</script>

<template>
  <sue-space vertical>
    <sue-color-picker v-model:value="value" show-text allow-clear />
    <sue-color-picker v-model:value="customTextColor">
      <template #showText="{ color }">
        <span>Custom Text ({{ color?.toHexString?.() }})</span>
      </template>
    </sue-color-picker>
    <sue-color-picker
      v-model:value="iconColor"
      v-model:open="open"
    >
      <template #showText>
        <ChevronDown :rotate="open ? 180 : 0" style="color: rgba(0, 0, 0, 0.25)" />
      </template>
    </sue-color-picker>
  </sue-space>
</template>
```
### 禁用
设置为禁用状态。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const color = shallowRef('#1677ff')
</script>

<template>
  <sue-color-picker v-model:value="color" show-text disabled />
</template>
```
### 禁用透明度
禁用颜色透明度。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const color = shallowRef('#1677ff')
</script>

<template>
  <sue-color-picker v-model:value="color" disabled-alpha />
</template>
```
### 清除颜色
清除已选择的颜色。
```vue
<script setup lang="ts">
import type { ColorValueType } from '@w-sue/design-web-vue'
import { shallowRef } from 'vue'

const color = shallowRef<ColorValueType>('#1677ff')
</script>

<template>
  <sue-color-picker v-model:value="color" allow-clear />
</template>
```
### 自定义触发器
自定义颜色面板的触发器。
```vue
<script setup lang="ts">
import type { ColorValueType } from '@w-sue/design-web-vue'
import { computed, shallowRef } from 'vue'

type Color = Extract<ColorValueType, string | { cleared: any }>

const color = shallowRef<Color>('#1677ff')

const bgColor = computed(() => {
  return typeof color.value === 'string'
    ? color.value
    : color.value?.toHexString?.() ?? '#1677ff'
})
</script>

<template>
  <sue-color-picker v-model:value="color">
    <sue-button type="primary" :style="{ backgroundColor: bgColor }">
      open
    </sue-button>
  </sue-color-picker>
</template>
```
### 自定义触发事件
自定义颜色面板的触发事件，提供 `click` 和 `hover` 两个选项。
```vue
<template>
  <sue-color-picker default-value="#1677ff" trigger="hover" />
</template>
```
### 颜色编码
编码格式，支持 `HEX`、`HSB`、`RGB`。
```vue
<script setup lang="ts">
import type { ColorPickerProps, ColorValueType } from '@w-sue/design-web-vue'
import { computed, shallowRef } from 'vue'

type Color = Extract<ColorValueType, string | { cleared: any }>

type FormatType = ColorPickerProps['format']

const colorHex = shallowRef<Color>('#1677ff')
const formatHex = shallowRef<FormatType>('hex')

const hexString = computed(() => {
  return typeof colorHex.value === 'string' ? colorHex.value : colorHex.value?.toHexString?.() ?? ''
})

const colorHsb = shallowRef<Color>('hsb(215, 91%, 100%)')
const formatHsb = shallowRef<FormatType>('hsb')

const hsbString = computed(() => {
  return typeof colorHsb.value === 'string' ? colorHsb.value : colorHsb.value?.toHsbString?.() ?? ''
})

const colorRgb = shallowRef<Color>('rgb(22, 119, 255)')
const formatRgb = shallowRef<FormatType>('rgb')

const rgbString = computed(() => {
  return typeof colorRgb.value === 'string' ? colorRgb.value : colorRgb.value?.toRgbString?.() ?? ''
})
</script>

<template>
  <sue-space vertical size="medium" style="display: flex">
    <sue-space>
      <sue-color-picker
        v-model:value="colorHex"
        v-model:format="formatHex"
      />
      <span>HEX: {{ hexString }}</span>
    </sue-space>
    <sue-space>
      <sue-color-picker
        v-model:value="colorHsb"
        v-model:format="formatHsb"
      />
      <span>HSB: {{ hsbString }}</span>
    </sue-space>
    <sue-space>
      <sue-color-picker
        v-model:value="colorRgb"
        v-model:format="formatRgb"
      />
      <span>RGB: {{ rgbString }}</span>
    </sue-space>
  </sue-space>
</template>
```
### 值格式化
通过 `valueFormat` 指定颜色值的输出类型，支持 `hex`、`rgb` 和 `hsb`。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const hexValue = shallowRef('#1677ff')
const rgbValue = shallowRef('rgb(22, 119, 255)')
const hsbValue = shallowRef('hsb(215, 91%, 100%)')
</script>

<template>
  <sue-space wrap size="large">
    <sue-space direction="vertical" :size="8">
      <span>HEX String</span>
      <sue-color-picker v-model:value="hexValue" value-format="hex" />
      <span>value: {{ hexValue }}</span>
    </sue-space>

    <sue-space direction="vertical" :size="8">
      <span>RGB String</span>
      <sue-color-picker v-model:value="rgbValue" value-format="rgb" />
      <span>value: {{ rgbValue }}</span>
    </sue-space>

    <sue-space direction="vertical" :size="8">
      <span>HSB String</span>
      <sue-color-picker v-model:value="hsbValue" value-format="hsb" />
      <span>value: {{ hsbValue }}</span>
    </sue-space>
  </sue-space>
</template>
```
### 预设颜色
设置颜色选择器的预设颜色。
```vue
<script setup lang="ts">
import { generate, green, presetPalettes, red } from '@ant-design/colors'
import { theme } from '@w-sue/design-web-vue'
import { computed, shallowRef } from 'vue'

const { useToken } = theme
const { token } = useToken()

const color = shallowRef('#1677ff')

function genPresets(presets = presetPalettes) {
  return Object.entries(presets).map(([label, colors]) => ({
    label,
    colors,
    key: label,
  }))
}

const presets = computed(() => genPresets({
  primary: generate(token.value.colorPrimary),
  red,
  green,
}) as any[])
</script>

<template>
  <sue-color-picker v-model:value="color" :presets="presets" />
</template>
```
### 自定义面板
通过 `panelRender` 自由控制面板的渲染。
```vue
<script setup lang="ts">
import { cyan, generate, green, presetPalettes, red } from '@ant-design/colors'
import { theme } from '@w-sue/design-web-vue'
import { computed, shallowRef } from 'vue'

const { useToken } = theme
const { token } = useToken()

const color = shallowRef('#1677ff')
const layoutColor = shallowRef(token.value.colorPrimary)

function genPresets(presets = presetPalettes) {
  return Object.entries(presets).map(([label, colors]) => ({
    label,
    colors,
    key: label,
  }))
}

const presets = computed<any[]>(() => genPresets({
  primary: generate(token.value.colorPrimary),
  red,
  green,
  cyan,
}))
</script>

<template>
  <sue-space vertical>
    <sue-space>
      <span>Add title:</span>
      <sue-color-picker v-model:value="color">
        <template #panelRender="{ panel }">
          <div class="custom-panel">
            <div style="font-size: 12px;color: rgba(0,0,0,.88);line-height: 20px;margin-bottom: 8px">
              Color Picker
            </div>
            <component :is="panel" />
          </div>
        </template>
      </sue-color-picker>
    </sue-space>
    <sue-space>
      <span>Horizontal layout:</span>
      <sue-color-picker
        v-model:value="layoutColor"
        :styles="{ popupOverlayInner: { width: '480px' } }"
        :presets="presets"
      >
        <template #panelRender="{ extra: { components } }">
          <sue-row justify="space-between" :wrap="false">
            <sue-col :span="12">
              <component :is="components.Presets" />
            </sue-col>
            <sue-divider vertical style="height: auto" />
            <sue-col flex="auto">
              <component :is="components.Picker" />
            </sue-col>
          </sue-row>
        </template>
      </sue-color-picker>
    </sue-space>
  </sue-space>
</template>

<style>
.custom-panel {
  width: 100%;
}
</style>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象或函数可以自定义 ColorPicker 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const classes = { root: 'custom-color-picker' }

const color = shallowRef('#1677ff')
const colorLarge = shallowRef('#722ed1')

const stylesObject = {
  popup: {
    root: {
      border: '1px solid #fff',
    },
  },
}

function stylesFn(info: any) {
  if (info?.props?.size === 'large') {
    return {
      popup: {
        root: {
          border: '1px solid #722ed1',
        },
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-space size="medium" wrap>
    <sue-color-picker
      v-model:value="color"
      :classes="classes"
      :styles="stylesObject"
      :arrow="false"
    />
    <sue-color-picker
      v-model:value="colorLarge"
      size="large"
      :classes="classes"
      :styles="stylesFn"
      :arrow="false"
    />
  </sue-space>
</template>

<style>
.custom-color-picker {
  border-radius: 8px;
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| allowClear | 允许清除选择的颜色 | boolean | false | - |
| arrow | 配置弹出的箭头 | boolean \| &#123; pointAtCenter: boolean &#125; | true | - |
| autoAdjustOverflow | 弹窗不可见时自动调整位置 | boolean \| AdjustOverflow | - | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | ColorPickerClassNamesType | - | - |
| defaultFormat | 颜色格式默认的值 | ColorFormatType | `hex` | - |
| defaultValue | 颜色默认的值 | [ColorValueType](#colorvaluetype) | - | - |
| destroyOnHidden | 关闭后是否销毁弹窗 | boolean | false | - |
| disabled | 禁用颜色选择器 | boolean | false | - |
| disabledAlpha | 禁用透明度 | boolean | false | - |
| disabledFormat | 禁用选择颜色格式 | boolean | false | - |
| format | 颜色格式，支持 `v-model:format` | ColorFormatType | - | - |
| getPopupContainer | 指定弹层挂载的节点 | (triggerNode: HTMLElement) => HTMLElement | - | - |
| mode | 选择器模式，用于配置单色与渐变 | ModeType \| ModeType[] | `single` | - |
| open | 是否显示弹出窗口，支持 `v-model:open` | boolean | - | - |
| placement | 弹出窗口的位置 | TriggerPlacement | `bottomLeft` | - |
| presets | 预设的颜色 | [PresetsItem](#presetsitem)[] | - | - |
| panelRender | 自定义渲染面板 | (params: &#123; panel: any, extra: &#123; components: &#123; Picker: any, Presets: any &#125; &#125; &#125;) => any | - | - |
| rootClass | 根容器 class | string | - | - |
| showText | 显示颜色文本 | boolean \| ((params: &#123; color: Color &#125;) => any) | false | - |
| size | 设置触发器大小 | SizeType | `medium` | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | ColorPickerStylesType | - | - |
| trigger | 颜色选择器的触发模式 | TriggerType | `click` | - |
| valueFormat | 设置颜色值的输出格式，支持 `hex`、`rgb`、`hsb`。设置后 `v-model:value` 返回对应格式的字符串。示例：[值格式化](#color-picker-demo-value-format) | ColorFormatType | - | - |
| value | 颜色的值，支持 `v-model:value` | [ColorValueType](#colorvaluetype) | - | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 颜色变化的回调 | (value: Color, css: string) => void | - |
| clear | 清除的回调 | () => void | - |
| changeComplete | 颜色选择完成的回调 | (value: Color) => void | - |
| openChange | 当 `open` 被改变时的回调 | (open: boolean) => void | - |
| formatChange | 颜色格式变化的回调 | (format?: ColorFormatType) => void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| default | 触发器内容 | () => any | - |
| panelRender | 自定义渲染面板 | (params: &#123; panel: any, extra: &#123; components: &#123; Picker: any, Presets: any &#125; &#125; &#125;) => any | - |
| showText | 自定义文字渲染 | (params: &#123; color: Color &#125;) => any | - |

## 类型 {#types}

### ColorValueType

```ts
type ColorValueType
  = | string
    | Color
    | { color: string | Color, percent: number }[]
    | null
```

### PresetsItem

```ts
interface PresetsItem {
  label: VueNode
  colors: ColorValueType[]
  defaultOpen?: boolean
  key?: Key
}
```

### Color

| 参数 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| toCssString | 转换成 CSS 支持的格式 | () => string | - |
| toHex | 转换成 `hex` 格式字符，返回格式如：`1677ff` | () => string | - |
| toHexString | 转换成 `hex` 格式颜色字符串，返回格式如：`#1677ff` | () => string | - |
| toHsb | 转换成 `hsb` 对象 | () => &#123; h: number, s: number, b: number, a: number &#125; | - |
| toHsbString | 转换成 `hsb` 格式颜色字符串，返回格式如：`hsb(215, 91%, 100%)` | () => string | - |
| toRgb | 转换成 `rgb` 对象 | () => &#123; r: number, g: number, b: number, a: number &#125; | - |
| toRgbString | 转换成 `rgb` 格式颜色字符串，返回格式如：`rgb(22, 119, 255)` | () => string | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="ColorPicker"></ComponentTokenTable>

## FAQ

### 关于颜色赋值的问题 {#faq-color-assignment}

颜色选择器的值同时支持字符串色值和选择器生成的 `Color` 对象，但由于不同格式的颜色字符串互相转换会有精度误差问题，所以受控场景推荐使用选择器生成的 `Color` 对象来进行赋值操作，这样可以避免精度问题，保证取值是精准的，选择器也可以按照预期工作。
