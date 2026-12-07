# Popover

## 何时使用 {#when-to-use}

当目标元素有进一步的描述和相关操作时，可以收纳到卡片中，根据用户的操作行为进行展现。

和 `Tooltip` 的区别是，用户可以对浮层上的元素进行操作，因此它可以承载更复杂的内容，比如链接或按钮等。

## 代码演示 {#examples}

### 基本
最简单的用法，浮层的大小由内容区域决定。
```vue
<template>
  <sue-popover title="Title">
    <template #content>
      <div>
        <p>Content</p>
        <p>Content</p>
      </div>
    </template>
    <sue-button type="primary">
      Hover me
    </sue-button>
  </sue-popover>
</template>

<style scoped>
:global(.sue-popover-content p) {
  margin: 0;
}
</style>
```
### 三种触发方式
鼠标移入、聚集、点击。
```vue
<template>
  <sue-space wrap>
    <sue-popover title="Title" trigger="hover">
      <template #content>
        <div>
          <p>Content</p>
          <p>Content</p>
        </div>
      </template>
      <sue-button>Hover me</sue-button>
    </sue-popover>
    <sue-popover title="Title" trigger="focus">
      <template #content>
        <div>
          <p>Content</p>
          <p>Content</p>
        </div>
      </template>
      <sue-button>Focus me</sue-button>
    </sue-popover>
    <sue-popover title="Title" trigger="click">
      <template #content>
        <div>
          <p>Content</p>
          <p>Content</p>
        </div>
      </template>
      <sue-button>Click me</sue-button>
    </sue-popover>
  </sue-space>
</template>
```
### 位置
位置有十二个方向。
```vue
<script setup lang="ts">
import { h } from 'vue'

const title = 'Title'
const content = h('div', [
  h('p', 'Content'),
  h('p', 'Content'),
])
const buttonWidth = 80
</script>

<template>
  <sue-config-provider :button="{ style: { width: `${buttonWidth}px`, margin: '4px' } }">
    <sue-flex vertical justify="center" align="center" class="demo">
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-popover placement="topLeft" :title="title" :content="content">
          <sue-button>TL</sue-button>
        </sue-popover>
        <sue-popover placement="top" :title="title" :content="content">
          <sue-button>Top</sue-button>
        </sue-popover>
        <sue-popover placement="topRight" :title="title" :content="content">
          <sue-button>TR</sue-button>
        </sue-popover>
      </sue-flex>
      <sue-flex :style="{ width: `${buttonWidth * 5 + 32}px` }" justify="space-between" align="center">
        <sue-flex align="center" vertical>
          <sue-popover placement="leftTop" :title="title" :content="content">
            <sue-button>LT</sue-button>
          </sue-popover>
          <sue-popover placement="left" :title="title" :content="content">
            <sue-button>Left</sue-button>
          </sue-popover>
          <sue-popover placement="leftBottom" :title="title" :content="content">
            <sue-button>LB</sue-button>
          </sue-popover>
        </sue-flex>
        <sue-flex align="center" vertical>
          <sue-popover placement="rightTop" :title="title" :content="content">
            <sue-button>RT</sue-button>
          </sue-popover>
          <sue-popover placement="right" :title="title" :content="content">
            <sue-button>Right</sue-button>
          </sue-popover>
          <sue-popover placement="rightBottom" :title="title" :content="content">
            <sue-button>RB</sue-button>
          </sue-popover>
        </sue-flex>
      </sue-flex>
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-popover placement="bottomLeft" :title="title" :content="content">
          <sue-button>BL</sue-button>
        </sue-popover>
        <sue-popover placement="bottom" :title="title" :content="content">
          <sue-button>Bottom</sue-button>
        </sue-popover>
        <sue-popover placement="bottomRight" :title="title" :content="content">
          <sue-button>BR</sue-button>
        </sue-popover>
      </sue-flex>
    </sue-flex>
  </sue-config-provider>
</template>
```
### 箭头展示
通过 `arrow` 属性隐藏箭头。
```vue
<script setup lang="ts">
import type { PopoverProps } from '@w-sue/design-web-vue'
import { computed, h, shallowRef } from 'vue'

const buttonWidth = shallowRef(80)
const arrow = shallowRef<'Show' | 'Hide' | 'Center'>('Show')
const mergedArrow = computed<PopoverProps['arrow']>(() => {
  if (arrow.value === 'Hide') {
    return false
  }
  if (arrow.value === 'Show') {
    return true
  }
  return { pointAtCenter: true }
})

const title = 'Title'
const content = h('div', [
  h('p', 'Content'),
  h('p', 'Content'),
])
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
        <sue-popover placement="topLeft" :title="title" :content="content" :arrow="mergedArrow">
          <sue-button>TL</sue-button>
        </sue-popover>
        <sue-popover placement="top" :title="title" :content="content" :arrow="mergedArrow">
          <sue-button>Top</sue-button>
        </sue-popover>
        <sue-popover placement="topRight" :title="title" :content="content" :arrow="mergedArrow">
          <sue-button>TR</sue-button>
        </sue-popover>
      </sue-flex>
      <sue-flex :style="{ width: `${buttonWidth * 5 + 32}px` }" justify="space-between" align="center">
        <sue-flex align="center" vertical>
          <sue-popover placement="leftTop" :title="title" :content="content" :arrow="mergedArrow">
            <sue-button>LT</sue-button>
          </sue-popover>
          <sue-popover placement="left" :title="title" :content="content" :arrow="mergedArrow">
            <sue-button>Left</sue-button>
          </sue-popover>
          <sue-popover placement="leftBottom" :title="title" :content="content" :arrow="mergedArrow">
            <sue-button>LB</sue-button>
          </sue-popover>
        </sue-flex>
        <sue-flex align="center" vertical>
          <sue-popover placement="rightTop" :title="title" :content="content" :arrow="mergedArrow">
            <sue-button>RT</sue-button>
          </sue-popover>
          <sue-popover placement="right" :title="title" :content="content" :arrow="mergedArrow">
            <sue-button>Right</sue-button>
          </sue-popover>
          <sue-popover placement="rightBottom" :title="title" :content="content" :arrow="mergedArrow">
            <sue-button>RB</sue-button>
          </sue-popover>
        </sue-flex>
      </sue-flex>
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-popover placement="bottomLeft" :title="title" :content="content" :arrow="mergedArrow">
          <sue-button>BL</sue-button>
        </sue-popover>
        <sue-popover placement="bottom" :title="title" :content="content" :arrow="mergedArrow">
          <sue-button>Bottom</sue-button>
        </sue-popover>
        <sue-popover placement="bottomRight" :title="title" :content="content" :arrow="mergedArrow">
          <sue-button>BR</sue-button>
        </sue-popover>
      </sue-flex>
    </sue-flex>
  </sue-config-provider>
</template>
```
### 贴边偏移
当 Popover 贴边时，自动偏移并且调整箭头位置。当超出过多时，则一同滚出屏幕。
```vue
<script setup lang="ts">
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
    <sue-popover content="Thanks for using Sue Design. Have a nice day !" :open="open">
      <sue-button type="primary">
        Scroll The Window
      </sue-button>
    </sue-popover>
  </div>
</template>
```
### 从浮层内关闭
使用 `open` 属性控制浮层显示。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)

function hide() {
  open.value = false
}
</script>

<template>
  <sue-popover v-model:open="open" title="Title" trigger="click">
    <template #content>
      <a href="" @click.prevent="hide">Close</a>
    </template>
    <sue-button type="primary">
      Click me
    </sue-button>
  </sue-popover>
</template>
```
### 悬停点击弹出窗口
以下示例显示如何创建可悬停和单击的弹出窗口。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const clicked = ref(false)
const hovered = ref(false)

function hide() {
  clicked.value = false
  hovered.value = false
}

function handleHoverChange(value: boolean) {
  hovered.value = value
  if (value) {
    clicked.value = false
  }
}

function handleClickChange(value: boolean) {
  clicked.value = value
  if (value) {
    hovered.value = false
  }
}
</script>

<template>
  <sue-popover
    title="Hover title"
    trigger="hover"
    :open="hovered"
    :style="{ width: '500px' }"
    @open-change="handleHoverChange"
  >
    <template #content>
      <div>This is hover content.</div>
    </template>
    <sue-popover
      title="Click title"
      trigger="click"
      :open="clicked"
      @open-change="handleClickChange"
    >
      <template #content>
        <div>
          This is click content.
          <a href="" @click.prevent="hide">Close</a>
        </div>
      </template>
      <sue-button>Hover and click</sue-button>
    </sue-popover>
  </sue-popover>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Popover 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { PopoverProps } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'

const { token } = theme.useToken()

const classes: PopoverProps['classes'] = {
  container: 'demo-popover-container',
}

const stylesObject: PopoverProps['styles'] = {
  container: {
    backgroundColor: '#eee',
    boxShadow: 'inset 5px 5px 3px #fff, inset -5px -5px 3px #ddd, 0 0 3px rgba(0,0,0,0.2)',
  },
  title: {
    color: '#262626',
  },
  content: {
    color: '#262626',
  },
}

const stylesFn: PopoverProps['styles'] = (info) => {
  if (info?.props?.arrow === false) {
    return {
      container: {
        backgroundColor: 'rgba(53, 71, 125, 0.8)',
        padding: '12px',
        borderRadius: '4px',
      },
      title: {
        color: '#fff',
      },
      content: {
        color: '#fff',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex gap="middle">
    <sue-popover
      content="Object text"
      :classes="classes"
      :styles="stylesObject"
      :arrow="false"
    >
      <sue-button>Object Style</sue-button>
    </sue-popover>
    <sue-popover
      content="Function text"
      :classes="classes"
      :styles="stylesFn"
      :arrow="false"
    >
      <sue-button type="primary">
        Function Style
      </sue-button>
    </sue-popover>
  </sue-flex>
</template>

<style>
.demo-popover-container {
  padding: v-bind('`${token.paddingXS}px`');
  border: 1px dashed v-bind('token.colorBorder');
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| title | 卡片标题 | VueNode | - | - |
| content | 卡片内容 | VueNode | - | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | PopoverClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | PopoverStylesType | - | - |

Popover 还支持 Tooltip 的所有属性，详见 [Tooltip](/components/tooltip-cn#api)。

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| openChange | 显隐变化时回调 | (open: boolean, e?: MouseEvent \| KeyboardEvent) =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| title | 卡片标题 | () =&gt; any | - |
| content | 卡片内容 | () =&gt; any | - |

## 注意 {#note}

请确保 `Popover` 的子元素能接受 `mouseenter`、`mouseleave`、`focus`、`click` 事件。

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Popover" />

参考 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。

## FAQ

更多问题，请参考 [Tooltip FAQ](/components/tooltip-cn#faq)。
