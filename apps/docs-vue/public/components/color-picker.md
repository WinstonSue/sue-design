# ColorPicker

## When To Use {#when-to-use}

Used when the user needs to make a customized color selection.

## Examples {#examples}

### Basic Usage
Basic Usage.
```vue
<template>
  <sue-color-picker default-value="#1677ff" />
</template>
```
### Trigger size
Sue Design supports three trigger sizes: small, medium and large.

If a large or small trigger is desired, set the `size` property to either `large` or `small` respectively. Omit the `size` property for a trigger with the medium size.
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
### controlled mode
Set the component to controlled mode. Will lock the display color if controlled by `onChangeComplete`.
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
### Line Gradient
Set the color to a single or a gradient color via `mode`.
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
### Rendering Trigger Text
Renders the default text of the trigger, effective when `showText` is `true`. When customizing text, you can use `showText` as a function to return custom text.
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
### Disable
Set to disabled state.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const color = shallowRef('#1677ff')
</script>

<template>
  <sue-color-picker v-model:value="color" show-text disabled />
</template>
```
### Disabled Alpha
Disabled color alpha.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const color = shallowRef('#1677ff')
</script>

<template>
  <sue-color-picker v-model:value="color" disabled-alpha />
</template>
```
### Clear Color
Clear Color.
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
### Custom Trigger
Triggers for customizing color panels.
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
### Custom Trigger Event
Triggers event for customizing color panels, provide options `click` and `hover`.
```vue
<template>
  <sue-color-picker default-value="#1677ff" trigger="hover" />
</template>
```
### Color Format
Encoding formats, support `HEX`, `HSB`, `RGB`.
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
### Value Format
Use `valueFormat` to define the output value type of color, supporting `hex`, `rgb`, and `hsb`.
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
### Preset Colors
Set the presets color of the color picker.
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
### Custom Render Panel
Rendering of the free control panel via `panelRender`.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of ColorPicker by passing objects or functions through `classes` and `styles`.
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

Common props ref：[Common props](/docs/vue/common-props)

### Props

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| allowClear | Allow clearing color selected | boolean | false | - |
| arrow | Configuration for popup arrow | boolean \| &#123; pointAtCenter: boolean &#125; | true | - |
| autoAdjustOverflow | Auto adjust placement when popup is invisible | boolean \| AdjustOverflow | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | ColorPickerClassNamesType | - | - |
| defaultFormat | Default format of color | ColorFormatType | `hex` | - |
| defaultValue | Default value of color | [ColorValueType](#colorvaluetype) | - | - |
| destroyOnHidden | Whether destroy dom when close | boolean | false | - |
| disabled | Disable ColorPicker | boolean | false | - |
| disabledAlpha | Disable Alpha | boolean | false | - |
| disabledFormat | Disable format of color | boolean | false | - |
| format | Format of color, support `v-model:format` | ColorFormatType | - | - |
| getPopupContainer | Specify container for popup | (triggerNode: HTMLElement) => HTMLElement | - | - |
| mode | Configure single or gradient color | ModeType \| ModeType[] | `single` | - |
| open | Whether to show popup, support `v-model:open` | boolean | - | - |
| placement | Placement of popup | TriggerPlacement | `bottomLeft` | - |
| presets | Preset colors | [PresetsItem](#presetsitem)[] | - | - |
| panelRender | Custom Render Panel | (params: &#123; panel: any, extra: &#123; components: &#123; Picker: any, Presets: any &#125; &#125; &#125;) => any | - | - |
| rootClass | Root container class | string | - | - |
| showText | Show color text | boolean \| ((params: &#123; color: Color &#125;) => any) | false | - |
| size | Setting the trigger size | SizeType | `medium` | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | ColorPickerStylesType | - | - |
| trigger | ColorPicker trigger mode | TriggerType | `click` | - |
| valueFormat | Set the output format of color value, supporting `hex`, `rgb`, and `hsb`. After setting, `v-model:value` returns strings in the selected format. Demo: [Value Format](#color-picker-demo-value-format) | ColorFormatType | - | - |
| value | Value of color, support `v-model:value` | [ColorValueType](#colorvaluetype) | - | - |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Callback when `value` is changed | (value: Color, css: string) => void | - |
| clear | Called when clear | () => void | - |
| changeComplete | Called when color pick ends | (value: Color) => void | - |
| openChange | Callback when `open` is changed | (open: boolean) => void | - |
| formatChange | Callback when `format` is changed | (format?: ColorFormatType) => void | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| default | Trigger content | () => any | - |
| panelRender | Custom Render Panel | (params: &#123; panel: any, extra: &#123; components: &#123; Picker: any, Presets: any &#125; &#125; &#125;) => any | - |
| showText | Custom text rendering | (params: &#123; color: Color &#125;) => any | - |

## Types

#### ColorValueType

```ts
type ColorValueType
  = | string
    | Color
    | { color: string | Color, percent: number }[]
    | null
```

#### PresetsItem

```ts
interface PresetsItem {
  label: VueNode
  colors: ColorValueType[]
  defaultOpen?: boolean
  key?: Key
}
```

### Color

| Property | Description | Type | Version |
| --- | --- | --- | --- |
| toCssString | Convert to CSS support format | () => string | - |
| toHex | Convert to `hex` format characters, the return type like: `1677ff` | () => string | - |
| toHexString | Convert to `hex` format color string, the return type like: `#1677ff` | () => string | - |
| toHsb | Convert to `hsb` object | () => &#123; h: number, s: number, b: number, a: number &#125; | - |
| toHsbString | Convert to `hsb` format color string, the return type like: `hsb(215, 91%, 100%)` | () => string | - |
| toRgb | Convert to `rgb` object | () => &#123; r: number, g: number, b: number, a: number &#125; | - |
| toRgbString | Convert to `rgb` format color string, the return type like: `rgb(22, 119, 255)` | () => string | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="ColorPicker"></ComponentTokenTable>

## FAQ

### Questions about color assignment {#faq-color-assignment}

The value of the color selector supports both string color values and selector-generated `Color` objects. However, since there is a precision error when converting color strings of different formats to each other, it is recommended to use selector-generated `Color` objects for assignment operations in controlled scenarios, so that the precision problem can be avoided and the values are guaranteed to be accurate and the selector can work as expected.
