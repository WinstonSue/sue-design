# Flex

## 何时使用 {#when-to-use}

- 适合设置元素之间的间距。
- 适合设置各种水平、垂直对齐方式。

### 与 Space 组件的区别 {#difference-with-space}

- Space 为内联元素提供间距，其本身会为每一个子元素添加包裹元素用于内联对齐。适用于行、列中多个子元素的等距排列。
- Flex 为块级元素提供间距，其本身不会添加包裹元素。适用于垂直或水平方向上的子元素布局，并提供了更多的灵活性和控制能力。

## 代码演示 {#examples}

### 基本布局
最基本的用法。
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
### 对齐方式
设置对齐方式。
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
### 设置间隙
使用 `gap` 设置元素之间的间距，预设了 `small`、`middle`、`large` 三种尺寸，对应全局 token `paddingXS`、`padding`、`paddingLG`，也可以自定义间距。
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
### 容器模式
使用 `container` 控制 Flex 根容器的尺寸与伸缩行为。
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
### 自动换行
自动换行。
```vue
<template>
  <sue-flex wrap="wrap" gap="small">
    <sue-button v-for="item in new Array(24)" :key="item" type="primary">
      Button
    </sue-button>
  </sue-flex>
</template>
```
### 组合使用
嵌套使用，可以实现更复杂的布局。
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

### 属性 {#props}

通用属性参考：[通用属性](/docs/vue/common-props)

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| vertical | flex 主轴的方向是否垂直，使用 `flex-direction: column` | boolean | `false` | - |
| wrap | 设置元素单行显示还是多行显示 | boolean \| CSSProperties['flexWrap'] | nowrap | boolean: 5.17.0 |
| justify | 设置元素在主轴方向上的对齐方式 | CSSProperties['justifyContent'] | normal | - |
| align | 设置元素在交叉轴方向上的对齐方式 | CSSProperties['alignItems'] | normal | - |
| flex | flex CSS 简写属性 | CSSProperties['flex'] | normal | - |
| gap | 设置元素之间的间隙，预设值参考 [间距预设与全局 Token](/docs/vue/customize-theme#spacing-presets) | CSSProperties['gap'] \| SizeType | - | - |
| container | 设置 Flex 根容器的尺寸和伸缩模式 | `full` \| `fixed` \| `fill` | - | - |

### 容器模式 {#container}

| 值 | 样式效果 | 使用场景 |
| --- | --- | --- |
| `full` | `width: 100%; height: 100%` | 作为被外部尺寸撑开的容器 |
| `fixed` | `flex-grow: 0; flex-shrink: 0` | 作为 flex 子项时保持自身尺寸，不被拉伸或压缩 |
| `fill` | `width: 100%; height: 100%; flex: 1 1 content; min-width: 0; min-height: 0` | 作为 flex 子项时占满剩余空间 |

## 主题变量（Design Token）

<ComponentTokenTable component="Flex" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
