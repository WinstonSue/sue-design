# Flex

## When To Use

- Good for setting spacing between elements.
- Suitable for setting various horizontal and vertical alignments.

### Difference with Space component

- Space is used to set the spacing between inline elements. It will add a wrapper element for each child element for inline alignment. Suitable for equidistant arrangement of multiple child elements in rows and columns.
- Flex is used to set the layout of block-level elements. It does not add a wrapper element. Suitable for layout of child elements in vertical or horizontal direction, and provides more flexibility and control.

## Examples

### basic
The basic usage.
```vue
<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { ref } from 'vue'

const value = ref('horizontal')
const baseStyle: CSSProperties = {
  width: '25%',
  height: '54px',
}
</script>

<template>
  <sue-flex gap="middle" vertical>
    <sue-radio-group v-model:value="value">
      <sue-radio value="horizontal">
        horizontal
      </sue-radio>
      <sue-radio value="vertical">
        vertical
      </sue-radio>
    </sue-radio-group>
    <sue-flex :vertical="value === 'vertical'">
      <div
        v-for="(item, index) in new Array(4)"
        :key="item"
        :style="{ ...baseStyle, background: `${index % 2 ? '#1677ff' : '#1677ffbf'}` }"
      />
    </sue-flex>
  </sue-flex>
</template>
```
### align
Set align.
```vue
<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { ref } from 'vue'

const justifyOptions = [
  'flex-start',
  'center',
  'flex-end',
  'space-between',
  'space-around',
  'space-evenly',
]

const alignOptions = ['flex-start', 'center', 'flex-end']
const justify = ref(justifyOptions[0])
const alignItems = ref(alignOptions[0])
const boxStyle: CSSProperties = {
  width: '100%',
  height: '120px',
  borderRadius: '6px',
  border: '1px solid #40a9ff',
}
</script>

<template>
  <sue-flex gap="middle" align="start" vertical>
    <p>Select justify :</p>
    <sue-segmented v-model:value="justify" :options="justifyOptions" />
    <p>Select align :</p>
    <sue-segmented v-model:value="alignItems" :options="alignOptions" />
    <sue-flex :style="{ ...boxStyle }" :justify="justify" :align="alignItems">
      <sue-button type="primary">
        Primary
      </sue-button>
      <sue-button type="primary">
        Primary
      </sue-button>
      <sue-button type="primary">
        Primary
      </sue-button>
      <sue-button type="primary">
        Primary
      </sue-button>
    </sue-flex>
  </sue-flex>
</template>
```
### gap
Set the `gap` between elements. The `small`, `middle`, and `large` presets map to the global `paddingXS`, `padding`, and `paddingLG` tokens. You can also customize the gap size.
```vue
<script setup lang="ts">
import { ref } from 'vue'

type SizeType = 'small' | 'medium' | 'large' | undefined

const gapSize = ref<SizeType | 'customize'>('small')

const customGapSize = ref<number>(0)
</script>

<template>
  <sue-flex gap="middle" vertical>
    <sue-radio-group v-model:value="gapSize">
      <sue-radio value="small">
        small
      </sue-radio>
      <sue-radio value="medium">
      medium
    </sue-radio>
      <sue-radio value="large">
        large
      </sue-radio>
      <sue-radio value="customize">
        customize
      </sue-radio>
    </sue-radio-group>
    <template v-if="gapSize === 'customize'">
      <sue-slider v-model:value="customGapSize" />
    </template>
    <sue-flex :gap="gapSize !== 'customize' ? gapSize : customGapSize">
      <sue-button type="primary">
        Primary
      </sue-button>
      <sue-button>Default</sue-button>
      <sue-button type="dashed">
        Dashed
      </sue-button>
      <sue-button type="link">
        Link
      </sue-button>
    </sue-flex>
  </sue-flex>
</template>
```
### container
Use `container` to control the size and flex behavior of the Flex root container.
```vue
<template>
  <sue-flex vertical gap="middle">
    <sue-flex gap="middle" class="demo-flex-shell">
      <sue-flex container="fixed" align="center" justify="center" class="demo-flex-panel demo-flex-fixed">
        fixed
      </sue-flex>
      <sue-flex container="fill" align="center" justify="center" class="demo-flex-panel demo-flex-fill">
        fill
      </sue-flex>
    </sue-flex>

    <div class="demo-flex-outer">
      <sue-flex container="full" align="center" justify="center" class="demo-flex-panel demo-flex-full">
        full
      </sue-flex>
    </div>
  </sue-flex>
</template>

<style scoped>
.demo-flex-shell {
  height: 96px;
  padding: 8px;
  border: 1px solid #d9d9d9;
}

.demo-flex-outer {
  width: 100%;
  height: 96px;
  padding: 8px;
  border: 1px dashed #91caff;
}

.demo-flex-panel {
  padding: 12px;
  border: 1px solid #91caff;
  border-radius: 6px;
  background: #e6f4ff;
}

.demo-flex-fixed {
  width: 120px;
  background: #fff7e6;
  border-color: #ffd591;
}

.demo-flex-fill {
  background: #e6f4ff;
}

.demo-flex-full {
  background: #f6ffed;
  border-color: #b7eb8f;
}
</style>
```
### wrap
Auto wrap line.
```vue
<template>
  <sue-flex wrap="wrap" gap="small">
    <sue-button v-for="item in new Array(24)" :key="item" type="primary">
      Button
    </sue-button>
  </sue-flex>
</template>
```
### combination
Nesting can achieve more complex layouts.
```vue
<script setup lang="ts">
import type { CSSProperties } from 'vue'

const cardStyle: CSSProperties = {
  width: '620px',
}
const imgStyle: CSSProperties = {
  display: 'block',
  width: '273px',
}
</script>

<template>
  <sue-card :style="cardStyle" :styles="{ body: { padding: 0, overflow: 'hidden' } }">
    <sue-flex justify="space-between">
      <img
        alt="avatar"
        src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
        :style="imgStyle"
      >
      <sue-flex vertical align="flex-end" justify="space-between" :style="{ padding: '32px' }">
        <div>
          <sue-editable-text :level="3">
            “antd is an enterprise-class UI design language and Vue UI library.”
          </sue-editable-text>
        </div>
        <sue-button type="primary" href="https://antdv.com" target="_blank">
          Get Start
        </sue-button>
      </sue-flex>
    </sue-flex>
  </sue-card>
</template>
```

## API

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| vertical | Is direction of the flex vertical, use `flex-direction: column` | boolean | `false` | - |
| wrap | Set whether the element is displayed in a single line or in multiple lines | boolean \| CSSProperties['flexWrap'] | nowrap | boolean: 5.17.0 |
| justify | Sets the alignment of elements in the direction of the main axis | CSSProperties['justifyContent'] | normal | - |
| align | Sets the alignment of elements in the direction of the cross axis | CSSProperties['alignItems'] | normal | - |
| flex | flex CSS shorthand properties | CSSProperties['flex'] | normal | - |
| gap | Sets the gap between elements. Preset values refer to [spacing preset tokens](/docs/vue/customize-theme#spacing-presets) | CSSProperties['gap'] \| SizeType | - | - |
| container | Sets the size and flex behavior of the Flex root container | `full` \| `fixed` \| `fill` | - | - |

### Container {#container}

| Value | Style effect | Use case |
| --- | --- | --- |
| `full` | `width: 100%; height: 100%` | A container sized by its parent |
| `fixed` | `flex-grow: 0; flex-shrink: 0` | A flex item that keeps its own size without growing or shrinking |
| `fill` | `width: 100%; height: 100%; flex: 1 1 content; min-width: 0; min-height: 0` | A flex item that fills the remaining space |

## Design Token

<ComponentTokenTable component="Flex" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
