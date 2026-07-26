# Badge

## 何时使用 {#when-to-use}

一般出现在通知图标或头像的右上角，用于显示需要处理的消息条数，通过醒目视觉形式吸引用户注意力。

## 示例 {#examples}

### 基本
简单的徽章展示，当 `count` 为 `0` 时，默认不显示，但是可以使用 `showZero` 修改为显示。
```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-space size="medium">
    <sue-badge :count="5">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge :count="0" show-zero>
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge>
      <template #count>
        <ClockCircleOutlined style="color: #f5222d" />
      </template>
      <sue-avatar shape="square" size="large" />
    </sue-badge>
  </sue-space>
</template>
```
### 独立使用
不包裹任何元素即是独立使用，可自定样式展现。
> 在右上角的 badge 则限定为红色。
```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const show = ref(true)
</script>

<template>
  <sue-space>
    <sue-switch v-model:checked="show" />
    <sue-badge :count="show ? 11 : 0" show-zero color="#faad14" />
    <sue-badge :count="show ? 25 : 0" />
    <sue-badge :count="show ? 1 : 0">
      <template #count>
        <ClockCircleOutlined style="color: #f5222d" />
      </template>
    </sue-badge>
    <sue-badge
      class="site-badge-count-109"
      :count="show ? 109 : 0"
      :style="{ backgroundColor: '#52c41a' }"
    />
  </sue-space>
</template>
```
### 封顶数字
超过 `overflowCount` 的会显示为 `${overflowCount}+`，默认的 `overflowCount` 为 `99`。
```vue
<script setup lang="ts">
</script>

<template>
  <sue-space size="large">
    <sue-badge :count="99">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge :count="100">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge :count="99" :overflow-count="10">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge :count="1000" :overflow-count="999">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
  </sue-space>
</template>
```
### 讨嫌的小红点
没有具体的数字。
```vue
<script setup lang="ts">
import { NotificationOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-space>
    <sue-badge dot>
      <NotificationOutlined style="font-size: 16px" />
    </sue-badge>
    <sue-badge dot>
      <a href="#">Link something</a>
    </sue-badge>
  </sue-space>
</template>
```
### 动态
展示动态变化的效果。
```vue
<script setup lang="ts">
import { MinusOutlined, PlusOutlined, QuestionOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const count = ref(5)
const show = ref(true)

function increase() {
  count.value++
}

function decline() {
  let newCount = count.value - 1
  if (newCount < 0) {
    newCount = 0
  }
  count.value = newCount
}

function random() {
  const newCount = Math.floor(Math.random() * 100)
  count.value = newCount
}
</script>

<template>
  <sue-space vertical>
    <sue-space size="large">
      <sue-badge :count="count">
        <sue-avatar shape="square" size="large" />
      </sue-badge>
      <sue-space-compact>
        <sue-button @click="decline">
          <template #icon>
            <MinusOutlined />
          </template>
        </sue-button>
        <sue-button @click="increase">
          <template #icon>
            <PlusOutlined />
          </template>
        </sue-button>
        <sue-button @click="random">
          <template #icon>
            <QuestionOutlined />
          </template>
        </sue-button>
      </sue-space-compact>
    </sue-space>
    <sue-space size="large">
      <sue-badge :dot="show">
        <sue-avatar shape="square" size="large" />
      </sue-badge>
      <sue-switch v-model:checked="show" />
    </sue-space>
  </sue-space>
</template>
```
### 可点击
用 a 标签进行包裹即可。
```vue
<script setup lang="ts">
</script>

<template>
  <a href="#">
    <sue-badge :count="5">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
  </a>
</template>
```
### 位置偏移
设置状态点的位置偏移，格式为 `[left, top]`，表示状态点距默认位置左侧、上方的偏移量。
```vue
<script setup lang="ts">
</script>

<template>
  <sue-badge :count="5" :offset="[10, 10]">
    <sue-avatar shape="square" size="large" />
  </sue-badge>
</template>
```
### 大小
可以设置有数字徽标的大小。
```vue
<script setup lang="ts">
</script>

<template>
  <sue-space size="medium">
    <sue-badge size="medium" :count="5">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge size="small" :count="5">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
  </sue-space>
</template>
```
### 状态点
用于表示状态的小圆点。
```vue
<script setup lang="ts">
</script>

<template>
  <sue-space>
    <sue-badge status="success" />
    <sue-badge status="error" />
    <sue-badge status="default" />
    <sue-badge status="processing" />
    <sue-badge status="warning" />
  </sue-space>
  <br>
  <sue-space vertical>
    <sue-badge status="success" text="Success" />
    <sue-badge status="error" text="Error" />
    <sue-badge status="default" text="Default" />
    <sue-badge status="processing" text="Processing" />
    <sue-badge status="warning" text="Warning" />
  </sue-space>
</template>
```
### 多彩徽标
我们添加了多种预设色彩的徽标样式，用作不同场景使用。如果预设值不能满足你的需求，可以设置为具体的色值。
```vue
<script setup lang="ts">
const colors = [
  'magenta',
  'red',
  'yellow',
  'orange',
  'cyan',
  'green',
  'blue',
  'purple',
  'geekblue',
  'magenta',
  'volcano',
  'gold',
  'lime',
]
</script>

<template>
  <sue-divider orientation="left">
    Presets
  </sue-divider>
  <sue-space vertical>
    <sue-badge v-for="color in colors" :key="color" :color="color" :text="color" />
  </sue-space>
  <sue-divider orientation="left">
    Custom
  </sue-divider>
  <sue-space vertical>
    <sue-badge color="#f50" text="#f50" />
    <sue-badge color="rgb(45, 183, 245)" text="rgb(45, 183, 245)" />
    <sue-badge color="hsl(102, 53%, 61%)" text="hsl(102, 53%, 61%)" />
    <sue-badge color="hwb(205 6% 9%)" text="hwb(205 6% 9%)" />
  </sue-space>
</template>
```
### 缎带
使用缎带型的徽标。
```vue
<script setup lang="ts">
</script>

<template>
  <sue-space vertical size="medium" style="width: 100%">
    <sue-badge-ribbon text="Hippies">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
    <sue-badge-ribbon text="Hippies" color="magenta">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
    <sue-badge-ribbon text="Hippies" color="red">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
    <sue-badge-ribbon text="Hippies" color="cyan">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
    <sue-badge-ribbon text="Hippies" color="green">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
    <sue-badge-ribbon text="Hippies" color="purple">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
    <sue-badge-ribbon text="Hippies" color="volcano">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
    <sue-badge-ribbon text="Hippies" color="magenta">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
  </sue-space>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Badge 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
const badgeClasses = {
  indicator: 'custom-badge-indicator',
}

const ribbonClasses = {
  root: 'custom-ribbon-root',
}

const badgeStyles = {
  root: {
    borderRadius: '8px',
  },
}

const ribbonStyles = {
  indicator: {
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
}

function badgeStylesFn(info: any) {
  if (info.props.size === 'medium') {
    return {
      indicator: {
        fontSize: '14px',
        backgroundColor: '#696FC7',
      },
    }
  }
  return {}
}

function ribbonStylesFn(info: any) {
  if (info.props.color === '#696FC7') {
    return {
      content: {
        fontWeight: 'bold',
      },
      indicator: {
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-space size="large" vertical>
    <sue-flex gap="middle">
      <sue-badge size="small" :count="5" :classes="badgeClasses" :styles="badgeStyles">
        <sue-avatar shape="square" size="large" />
      </sue-badge>
      <sue-badge :count="5" :classes="badgeClasses" :styles="badgeStylesFn">
        <sue-avatar shape="square" size="large" />
      </sue-badge>
    </sue-flex>
    <sue-flex vertical gap="middle">
      <sue-badge-ribbon text="Custom Ribbon" :classes="ribbonClasses" :styles="ribbonStyles">
        <sue-card title="Card with custom ribbon" size="small">
          This card has a customized ribbon with semantic classNames and styles.
        </sue-card>
      </sue-badge-ribbon>
      <sue-badge-ribbon
        text="Custom Ribbon"
        color="#696FC7"
        :classes="ribbonClasses"
        :styles="ribbonStylesFn"
      >
        <sue-card title="Card with custom ribbon" size="small">
          This card has a customized ribbon with semantic classNames and styles.
        </sue-card>
      </sue-badge-ribbon>
    </sue-flex>
  </sue-space>
</template>

<style>
.custom-badge-indicator {
  font-size: 10px;
}
.custom-ribbon-root {
  width: 400px;
  border: 1px solid #d9d9d9;
  border-radius: 10px;
}
</style>
```
### 自定义标题
设置鼠标放在状态点上时显示的文字。
```vue
<script setup lang="ts">
</script>

<template>
  <sue-space size="large">
    <sue-badge :count="5" title="Custom hover text">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge :count="-5" title="Negative">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
  </sue-space>
</template>
```

## API

### 属性 {#props}

通用属性参考：[通用属性](/docs/vue/common-props)

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| count | 展示的数字，大于 overflowCount 时显示为 `$&#123;overflowCount&#125;+`，为 0 时隐藏 | VueNode | - | - |
| showZero | 当数值为 0 时，是否展示 Badge | boolean | false | - |
| overflowCount | 展示封顶的数字值 | number | 99 | - |
| dot | 不展示数字，只有一个小红点 | boolean | false | - |
| scrollNumberPrefixCls | - | string | - | - |
| status | 设置 Badge 为状态点 | PresetStatusColorType | - | - |
| color | 自定义小圆点的颜色 | LiteralUnion&lt;PresetColorKey&gt; | - | - |
| text | 在设置了 `status` 的前提下有效，设置状态点的文本 | VueNode | - | - |
| size | 在设置了 `count` 的前提下有效，设置小圆点的大小 | 'medium' \| 'small' | `medium` | - |
| offset | 设置状态点的位置偏移 | [number \| string, number \| string] | - | - |
| title | 设置鼠标放在状态点上时显示的文字 | string | - | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | BadgeClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | BadgeStylesType | - | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| count | 展示的数字，大于 overflowCount 时显示为 `$&#123;overflowCount&#125;+`，为 0 时隐藏 | () =&gt; any | - |
| text | 在设置了 `status` 的前提下有效，设置状态点的文本 | () =&gt; any | - |

## 语义化 DOM

### Badge

<demo src="./demo/_semantic.vue" simplify></demo>

### BadgeRibbon

<demo src="./demo/_semantic_ribbon.vue" simplify></demo>

## 主题变量（Design Token）

<ComponentTokenTable component="Badge" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
