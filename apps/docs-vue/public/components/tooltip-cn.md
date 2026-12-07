# Tooltip

## 何时使用 {#when-to-use}

- 鼠标移入则显示提示，移出消失，气泡浮层不承载复杂文本和操作。
- 可用来代替系统默认的 `title` 提示，提供一个 `按钮/文字/操作` 的文案解释。

## 代码演示 {#examples}

### 基本
最简单的用法。
```vue
<template>
  <sue-tooltip title="prompt text">
    <span>Tooltip will show on mouse enter.</span>
  </sue-tooltip>
</template>
```
### 平滑过渡
通过 [ConfigProvider 全局配置](#config-provider-tooltip-unique) 实现同一时间只显示一个 Tooltip 的平滑过渡效果。
```vue
<script lang="ts" setup>
import SharedButton from './components/shared-button.vue'
</script>

<template>
  <sue-config-provider
    :tooltip="{
      unique: true,
    }"
  >
    <sue-flex vertical gap="small">
      <sue-flex gap="small" justify="center">
        <SharedButton />
        <SharedButton />
      </sue-flex>
      <sue-flex gap="small" justify="center">
        <SharedButton placement="bottom" />
        <SharedButton placement="bottom" />
      </sue-flex>
    </sue-flex>
  </sue-config-provider>
</template>
```
### 位置
位置有 12 个方向。
```vue
<script setup lang="ts">
const text = 'prompt text'
const buttonWidth = 80
</script>

<template>
  <sue-config-provider :button="{ style: { width: `${buttonWidth}px`, margin: '4px' } }">
    <sue-flex vertical justify="center" align="center" class="demo">
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-tooltip placement="topLeft" :title="text">
          <sue-button>TL</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="top" :title="text">
          <sue-button>Top</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="topRight" :title="text">
          <sue-button>TR</sue-button>
        </sue-tooltip>
      </sue-flex>
      <sue-flex :style="{ width: `${buttonWidth * 5 + 32}px` }" justify="space-between" align="center">
        <sue-flex align="center" vertical>
          <sue-tooltip placement="leftTop" :title="text">
            <sue-button>LT</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="left" :title="text">
            <sue-button>Left</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="leftBottom" :title="text">
            <sue-button>LB</sue-button>
          </sue-tooltip>
        </sue-flex>
        <sue-flex align="center" vertical>
          <sue-tooltip placement="rightTop" :title="text">
            <sue-button>RT</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="right" :title="text">
            <sue-button>Right</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="rightBottom" :title="text">
            <sue-button>RB</sue-button>
          </sue-tooltip>
        </sue-flex>
      </sue-flex>
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-tooltip placement="bottomLeft" :title="text">
          <sue-button>BL</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="bottom" :title="text">
          <sue-button>Bottom</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="bottomRight" :title="text">
          <sue-button>BR</sue-button>
        </sue-tooltip>
      </sue-flex>
    </sue-flex>
  </sue-config-provider>
</template>
```
### 箭头展示
支持显示、隐藏以及将箭头保持居中定位。
```vue
<script setup lang="ts">
import type { TooltipProps } from '@w-sue/design-web-vue'
import { computed, shallowRef } from 'vue'

const buttonWidth = shallowRef(80)
const arrow = shallowRef<'Show' | 'Hide' | 'Center'>('Show')
const mergedArrow = computed<TooltipProps['arrow']>(() => {
  if (arrow.value === 'Show') {
    return true
  }
  else if (arrow.value === 'Hide') {
    return false
  }
  return { pointAtCenter: true }
})
</script>

<template>
  <sue-config-provider :button="{ style: { width: `${buttonWidth}px`, margin: '4px' } }">
    <sue-segmented
      v-model:value="arrow"
      :options="['Show', 'Hide', 'Center']"
      style="margin-bottom: 24px"
    />
    <sue-flex vertical justify="center" align="center" class="demo">
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-tooltip placement="topLeft" title="prompt text" :arrow="mergedArrow">
          <sue-button>TL</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="top" title="prompt text" :arrow="mergedArrow">
          <sue-button>Top</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="topRight" title="prompt text" :arrow="mergedArrow">
          <sue-button>TR</sue-button>
        </sue-tooltip>
      </sue-flex>
      <sue-flex :style="{ width: `${buttonWidth * 5 + 32}px` }" justify="space-between" align="center">
        <sue-flex align="center" vertical>
          <sue-tooltip placement="leftTop" title="prompt text" :arrow="mergedArrow">
            <sue-button>LT</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="left" title="prompt text" :arrow="mergedArrow">
            <sue-button>Left</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="leftBottom" title="prompt text" :arrow="mergedArrow">
            <sue-button>LB</sue-button>
          </sue-tooltip>
        </sue-flex>
        <sue-flex align="center" vertical>
          <sue-tooltip placement="rightTop" title="prompt text" :arrow="mergedArrow">
            <sue-button>RT</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="right" title="prompt text" :arrow="mergedArrow">
            <sue-button>Right</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="rightBottom" title="prompt text" :arrow="mergedArrow">
            <sue-button>RB</sue-button>
          </sue-tooltip>
        </sue-flex>
      </sue-flex>
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-tooltip placement="bottomLeft" title="prompt text" :arrow="mergedArrow">
          <sue-button>BL</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="bottom" title="prompt text" :arrow="mergedArrow">
          <sue-button>Bottom</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="bottomRight" title="prompt text" :arrow="mergedArrow">
          <sue-button>BR</sue-button>
        </sue-tooltip>
      </sue-flex>
    </sue-flex>
  </sue-config-provider>
</template>
```
### 贴边偏移
当 Tooltip 贴边时，自动偏移并且调整箭头位置。当超出过多时，则一同滚出屏幕。
```vue
<script lang="ts" setup>
import { onMounted, ref } from 'vue'

const open = ref(false)

onMounted(() => {
  setTimeout(() => {
    document.documentElement.scrollTop = document.documentElement.clientHeight
    document.documentElement.scrollLeft = document.documentElement.clientWidth

    requestAnimationFrame(() => {
      open.value = true
    })
  }, 10)
})
</script>

<template>
  <div class="h-300vh w-300vw flex items-center justify-center">
    <sue-tooltip title="Thanks for using Sue Design. Have a nice day !" :open="open">
      <sue-button type="primary">
        Scroll The Window
      </sue-button>
    </sue-tooltip>
  </div>
</template>
```
### 多彩文字提示
我们添加了多种预设色彩的文字提示样式，用作不同场景使用。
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
const customColors = ['#f50', '#2db7f5', '#87d068', '#108ee9']
</script>

<template>
  <sue-divider title-placement="start">
    Presets
  </sue-divider>
  <sue-space wrap>
    <template v-for="color in colors" :key="color">
      <sue-tooltip :color="color" title="prompt text">
        <sue-button>{{ color }}</sue-button>
      </sue-tooltip>
    </template>
  </sue-space>
  <sue-divider title-placement="start">
    Custom
  </sue-divider>
  <sue-space wrap>
    <template v-for="color in customColors" :key="color">
      <sue-tooltip :color="color" title="prompt text">
        <sue-button>{{ color }}</sue-button>
      </sue-tooltip>
    </template>
  </sue-space>
</template>
```
### 禁用
通过设置 `:title="null"` 或者 `title=""` 可以禁用 Tooltip。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const disabled = ref(true)

function toggleDisabled() {
  disabled.value = !disabled.value
}
</script>

<template>
  <sue-tooltip :title="disabled ? null : 'prompt text'">
    <sue-button @click="toggleDisabled">
      {{ disabled ? 'Enable' : 'Disable' }}
    </sue-button>
  </sue-tooltip>
</template>
```
### 自定义子组件
与自定义组件一起使用.
```vue
<script setup lang="ts">
import { defineComponent, h } from 'vue'

const ComponentWithEvents = defineComponent({
  name: 'ComponentWithEvents',
  inheritAttrs: false,
  setup(_, { attrs }) {
    return () => h('span', { ...attrs }, 'This text is inside a component with the necessary events exposed.')
  },
})
</script>

<template>
  <sue-tooltip title="prompt text">
    <ComponentWithEvents />
  </sue-tooltip>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Tooltip 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { TooltipProps } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'

const { token } = theme.useToken()

const classes: TooltipProps['classes'] = {
  container: 'demo-tooltip-container',
}

const stylesObject: TooltipProps['styles'] = {
  container: {
    borderRadius: '12px',
    boxShadow: 'inset 0 0 8px #ccc',
  },
}

const stylesFn: TooltipProps['styles'] = (info) => {
  if (info?.props?.arrow === false) {
    return {
      container: {
        backgroundColor: 'rgba(53, 71, 125, 0.8)',
        padding: '12px',
        color: '#fff',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex gap="middle">
    <sue-tooltip title="Object text" :classes="classes" :styles="stylesObject" :arrow="false">
      <sue-button>Object Style</sue-button>
    </sue-tooltip>
    <sue-tooltip title="Function text" :classes="classes" :styles="stylesFn" :arrow="false">
      <sue-button type="primary">
        Function Style
      </sue-button>
    </sue-tooltip>
  </sue-flex>
</template>

<style>
.demo-tooltip-container {
  padding: v-bind('`${token.paddingXS}px`');
  border: 1px dashed v-bind('token.colorBorder');
}
</style>
```

## API

### 属性 {#props}

通用属性参考：[通用属性](/docs/vue/common-props)

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| align | 浮层对齐方式配置 | AlignType | - | - |
| arrow | 支持显示、隐藏以及将箭头保持居中定位 | boolean \| &#123; pointAtCenter?: boolean &#125; | - | - |
| autoAdjustOverflow | 气泡框不可见时自动调整位置 | boolean \| AdjustOverflow | - | - |
| color | 设置背景颜色，使用该属性后内部文字颜色将自适应 | LiteralUnion&lt;PresetColorType&gt; | - | - |
| open | 是否显示 | boolean | - | - |
| defaultOpen | 默认是否显示 | boolean | false | - |
| getPopupContainer | 浮层渲染父节点 | (triggerNode: HTMLElement) =&gt; HTMLElement | - | - |
| destroyOnHidden | 隐藏后是否销毁 | boolean | - | - |
| zIndex | 设置浮层 z-index | number | - | - |
| placement | 气泡框位置 | TooltipPlacement | top | - |
| trigger | 触发行为 | ActionType \| ActionType[] | - | - |
| fresh | 在隐藏状态也更新内容 | boolean | - | - |
| mouseEnterDelay | 鼠标移入后显示延时，单位秒 | number | 0.1 | - |
| mouseLeaveDelay | 鼠标移出后隐藏延时，单位秒 | number | 0.1 | - |
| classes | 语义化结构 class，支持对象或函数 | TooltipClassNamesType | - | - |
| styles | 语义化结构 style，支持对象或函数 | TooltipStylesType | - | - |
| getTooltipContainer | `getPopupContainer` 的兼容别名 | (node: HTMLElement) =&gt; HTMLElement | - | - |
| motion | 浮层动画配置 | VcTooltipProps['motion'] | - | - |
| afterOpenChange | 显隐变化后的回调 | (open: boolean) =&gt; void | - | - |
| builtinPlacements | 内置位置配置 | typeof Placements | - | - |
| title | 提示文字 | VueNode | - | - |
| overlay | `title` 的兼容别名 | VueNode | - | - |
| openClass | 气泡显示时附加在子元素上的 class | string | - | - |
| unique | 在 `SueUniqueProvider`/ConfigProvider 中启用唯一显示 | boolean | - | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| openChange | 显隐变化时回调 | (open: boolean) =&gt; void | - |
| update:open | 显隐变化时触发 | (open: boolean) =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| title | 提示文字 |  =&gt; any | - |

### 方法 {#methods}

| 方法 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| forceAlign | 强制重新对齐 | VoidFunction | - |
| nativeElement | 包裹的 DOM 元素，子元素不支持 ref 时可能不可用 | HTMLElement | - |
| popupElement | 浮层 DOM 元素 | HTMLDivElement | - |

### ConfigProvider - tooltip.unique {#config-provider-tooltip-unique}

可以通过 ConfigProvider 全局配置 Tooltip 的唯一性显示。当 `unique` 设置为 `true` 时，同一时间 ConfigProvider 下的 Tooltip 只会显示一个，提供更好的用户体验和平滑的过渡效果。

注意：配置后 `getPopupContainer`、`arrow` 等属性将会失效。

```vue
<template>
  <sue-config-provider :tooltip="{ unique: true }">
    <sue-space>
      <sue-tooltip title="第一个提示">
        <sue-button>按钮 1</sue-button>
      </sue-tooltip>
      <sue-tooltip title="第二个提示">
        <sue-button>按钮 2</sue-button>
      </sue-tooltip>
    </sue-space>
  </sue-config-provider>
</template>
```

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Tooltip"></ComponentTokenTable>

参考 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。

## FAQ

### 为何有时候 HOC 组件无法生效？ {#faq-hoc-component}

请确保 `Tooltip` 的子元素能接受 `mouseenter`、`mouseleave`、`pointerenter`、`pointerleave`、`focus`、`click` 事件。

请查看 

### 为何 Tooltip 的内容在关闭时不会更新？ {#faq-content-not-update}

Tooltip 默认在关闭时会缓存内容，以防止内容更新时出现闪烁：

```vue
<sue-tooltip :open="user" :title="user?.name" />
```

<div>
<img alt="no blink" height="50" src="https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*KVx7QLOYwVsAAAAAAAAAAAAADrJ8AQ/original" />
</div>

如果需要在关闭时也更新内容，可以设置 `fresh` 属性（例如 [#44830] 中的场景）：

```vue
<sue-tooltip :open="user" :title="user?.name" fresh />
```

<div>
<img alt="no blink" height="50" src="https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*rUbsR4xWpMsAAAAAAAAAAAAADrJ8AQ/original" />
</div>
