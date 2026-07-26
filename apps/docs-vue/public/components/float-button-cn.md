# FloatButton

## 何时使用 {#when-to-use}

- 用于网站上的全局功能；
- 无论浏览到何处都可以看见的按钮。

## 代码演示 {#examples}

### 基本
最简单的用法。
```vue
<template>
  <sue-float-button @click="() => console.log('onClick')" />
</template>
```
### 类型
通过 `type` 改变悬浮按钮的类型。
```vue
<script setup lang="ts">
import { QuestionCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-float-button type="primary" style="inset-inline-end: 24px;">
    <template #icon>
      <QuestionCircleOutlined />
    </template>
  </sue-float-button>
  <sue-float-button type="default" style="inset-inline-end: 94px;">
    <template #icon>
      <QuestionCircleOutlined />
    </template>
  </sue-float-button>
</template>
```
### 形状
通过 `shape` 设置不同的形状。
```vue
<script setup lang="ts">
import { CustomerServiceOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-float-button shape="circle" type="primary" style="inset-inline-end: 94px">
    <template #icon>
      <CustomerServiceOutlined />
    </template>
  </sue-float-button>
  <sue-float-button shape="square" type="primary" style="inset-inline-end: 24px">
    <template #icon>
      <CustomerServiceOutlined />
    </template>
  </sue-float-button>
</template>
```
### 描述
可以通过 `content` 设置文字内容。

> 仅当 `shape` 属性为 `square` 时支持。由于空间较小，推荐使用比较精简的双数文字。
```vue
<script setup lang="ts">
import { FileTextOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-float-button
    shape="square"
    content="HELP INFO"
    style="inset-inline-end: 24px;"
  >
    <template #icon>
      <FileTextOutlined />
    </template>
  </sue-float-button>
  <sue-float-button
    shape="square"
    content="HELP INFO"
    style="inset-inline-end: 94px;"
  />
  <sue-float-button
    shape="square"
    content="HELP"
    style="inset-inline-end: 164px;"
  >
    <template #icon>
      <FileTextOutlined />
    </template>
  </sue-float-button>
</template>
```
### 含有气泡卡片的悬浮按钮
设置 tooltip 属性，即可开启气泡卡片。
```vue
<template>
  <sue-float-button
    style="inset-block-end: 108px;"
    :tooltip="{
      title: 'Since 5.25.0+',
      color: 'blue',
      placement: 'top',
    }"
  />
  <sue-float-button>
    <template #tooltip>
      <div>Documents</div>
    </template>
  </sue-float-button>
</template>
```
### 浮动按钮组
按钮组合使用时，推荐使用 `<sue-float-button-group />`，并通过设置 `shape` 属性改变悬浮按钮组的形状。悬浮按钮组的 `shape` 会覆盖内部 FloatButton 的 `shape` 属性。
```vue
<script setup lang="ts">
import { QuestionCircleOutlined, SyncOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-float-button-group shape="circle" style="inset-inline-end: 24px;">
    <sue-float-button>
      <template #icon>
        <QuestionCircleOutlined />
      </template>
    </sue-float-button>
    <sue-float-button />
    <sue-float-back-top :visibility-height="0" />
  </sue-float-button-group>
  <sue-float-button-group shape="square" style="inset-inline-end: 94px;">
    <sue-float-button>
      <template #icon>
        <QuestionCircleOutlined />
      </template>
    </sue-float-button>
    <sue-float-button />
    <sue-float-button>
      <template #icon>
        <SyncOutlined />
      </template>
    </sue-float-button>
    <sue-float-back-top :visibility-height="0" />
  </sue-float-button-group>
</template>
```
### 菜单模式
设置 `trigger` 属性即可开启菜单模式。提供 `hover` 和 `click` 两种触发方式。
```vue
<script setup lang="ts">
import { CommentOutlined, CustomerServiceOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-float-button-group
    trigger="click"
    type="primary"
    shape="square"
    style="inset-inline-end: 24px"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <sue-float-button />
    <sue-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </sue-float-button>
  </sue-float-button-group>

  <sue-float-button-group
    trigger="hover"
    type="primary"
    style="inset-inline-end: 94px"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <sue-float-button />
    <sue-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </sue-float-button>
  </sue-float-button-group>
</template>

<style scoped>

</style>
```
### 受控模式
通过 `open` 设置组件为受控模式，需要配合 `trigger` 一起使用。
```vue
<script setup lang="ts">
import { CommentOutlined, CustomerServiceOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const open = ref(true)
</script>

<template>
  <sue-switch v-model:checked="open" style="margin: 16px;" />
  <sue-float-button-group
    :open="open"
    trigger="click"
    style="inset-inline-end: 24px;"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <sue-float-button />
    <sue-float-button />
    <sue-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </sue-float-button>
  </sue-float-button-group>
  <sue-float-button-group
    :open="open"
    shape="square"
    trigger="click"
    style="inset-inline-end: 88px;"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <sue-float-button />
    <sue-float-button />
    <sue-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </sue-float-button>
  </sue-float-button-group>
</template>
```
### 弹出方向
自定义弹出位置，提供了四个预设值：`top`、`right`、`bottom`、`left`，默认值为 `top`。
```vue
<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { CommentOutlined, DownOutlined, LeftOutlined, RightOutlined, UpOutlined } from '@sue/design-web-vue'

const BOX_SIZE = 100
const BUTTON_SIZE = 40

const wrapperStyle: CSSProperties = {
  width: '100%',
  height: '100vh',
  overflow: 'hidden',
  position: 'relative',
}

const boxStyle: CSSProperties = {
  width: `${BOX_SIZE}px`,
  height: `${BOX_SIZE}px`,
  position: 'relative',
}

const insetInlineEnd = [
  (BOX_SIZE - BUTTON_SIZE) / 2,
  -(BUTTON_SIZE / 2),
  (BOX_SIZE - BUTTON_SIZE) / 2,
  BOX_SIZE - BUTTON_SIZE / 2,
]

const bottom = [
  BOX_SIZE - BUTTON_SIZE / 2,
  (BOX_SIZE - BUTTON_SIZE) / 2,
  -BUTTON_SIZE / 2,
  (BOX_SIZE - BUTTON_SIZE) / 2,
]

const placements = ['top', 'right', 'bottom', 'left'] as const
const icons = [UpOutlined, RightOutlined, DownOutlined, LeftOutlined]
</script>

<template>
  <sue-flex justify="space-evenly" align="center" :style="wrapperStyle">
    <div :style="boxStyle">
      <sue-float-button-group
        v-for="(placement, i) in placements"
        :key="placement"
        trigger="click"
        :placement="placement"
        :style="{
          position: 'absolute',
          insetInlineEnd: `${insetInlineEnd[i]}px`,
          bottom: `${bottom[i]}px`,
        }"
      >
        <template #icon>
          <component :is="icons[i]" />
        </template>
        <sue-float-button />
        <sue-float-button>
          <template #icon>
            <CommentOutlined />
          </template>
        </sue-float-button>
      </sue-float-button-group>
    </div>
  </sue-flex>
</template>
```
### 回到顶部
返回页面顶部的操作按钮。
```vue
<template>
  <div class="h-300vh p-10px">
    <div>Scroll to bottom</div>
    <div>Scroll to bottom</div>
    <div>Scroll to bottom</div>
    <div>Scroll to bottom</div>
    <div>Scroll to bottom</div>
    <div>Scroll to bottom</div>
    <div>Scroll to bottom</div>
    <sue-float-back-top />
  </div>
</template>
```
### 徽标数
右上角附带圆形徽标数字的悬浮按钮。
```vue
<script setup lang="ts">
import { QuestionCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-float-button shape="circle" style="inset-inline-end: calc(24px + 70px + 70px)" :badge="{ dot: true }" />
  <sue-float-button-group shape="circle" style="inset-inline-end: calc(24px + 70px)">
    <sue-float-button href="https://antdv-next.com" :badge="{ count: 5, color: 'blue' }">
      <template #tooltip>
        <div>Custom badge color</div>
      </template>
    </sue-float-button>
    <sue-float-button :badge="{ count: 5 }" />
  </sue-float-button-group>
  <sue-float-button-group shape="circle">
    <sue-float-button :badge="{ count: 12 }">
      <template #icon>
        <QuestionCircleOutlined />
      </template>
    </sue-float-button>
    <sue-float-button :badge="{ count: 123, overflowCount: 999 }" />
    <sue-float-back-top :visibility-height="0" />
  </sue-float-button-group>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 FloatButton 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { FloatButtonProps } from '@sue/design-web-vue'
import { QuestionCircleOutlined } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'

const { token } = theme.useToken()

const classes: FloatButtonProps['classes'] = {
  root: 'demo-float-button-root',
  content: 'demo-float-button-content',
}

const stylesObject: FloatButtonProps['styles'] = {
  root: {
    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)',
  },
}

const stylesFn: FloatButtonProps['styles'] = (info) => {
  if (info?.props?.type === 'primary') {
    return {
      root: {
        backgroundColor: '#171717',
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
  <sue-float-button-group shape="circle" style="inset-inline-end: 94px;">
    <sue-float-button
      type="primary"
      :classes="classes"
      href="https://ant.design/index-cn"
      :styles="stylesFn"
    >
      <template #tooltip>
        <div>custom style class</div>
      </template>
    </sue-float-button>
    <sue-float-button
      type="default"
      :classes="classes"
      :styles="stylesObject"
    >
      <template #icon>
        <QuestionCircleOutlined />
      </template>
    </sue-float-button>
  </sue-float-button-group>
</template>

<style>
.demo-float-button-root {
  border: 1px solid v-bind('token.colorBorder');
  border-radius: v-bind('`${token.borderRadius}px`');
  padding: v-bind('`${token.paddingXS}px`') v-bind('`${token.padding}px`');
  height: auto;
}

.demo-float-button-content {
  color: v-bind('token.colorText');
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### FloatButtonGroup

#### 属性 {#floatbuttongroup-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| shape | 设置包含的 FloatButton 按钮形状 | `circle` \| `square` | `circle` | - |
| trigger | 触发方式（有触发方式为菜单模式） | `click` \| `hover` | - | - |
| open | 受控展开，需配合 trigger 一起使用 | boolean | - | - |
| closeIcon | 自定义关闭按钮 | VueNode | `<CloseOutlined />` | - |
| placement | 自定义菜单弹出位置 | `top` \| `left` \| `right` \| `bottom` | `top` | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |

#### 事件 {#floatbuttongroup-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| update:open | 展开收起时的回调，需配合 trigger 一起使用 | (open: boolean) =&gt; void | - |
| click | 点击按钮时的回调（仅在菜单模式中有效） | (e: MouseEvent) =&gt; void | - |

#### 插槽 {#floatbuttongroup-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| default | 子按钮内容 | () =&gt; any | - |
| icon | 触发按钮的图标 | () =&gt; any | - |
| closeIcon | 自定义关闭按钮 | () =&gt; any | - |

### FloatButton

#### 属性 {#floatbutton-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| icon | 自定义图标 | VueNode | - | - |
| content | 文字及其它内容 | VueNode | - | - |
| ~~description~~ | 请使用 `content` 代替 | VueNode | - | - |
| tooltip | 气泡卡片的内容 | VueNode \| TooltipProps | - | - |
| type | 设置按钮类型 | `default` \| `primary` | `default` | - |
| shape | 设置按钮形状 | `circle` \| `square` | `circle` | - |
| href | 点击跳转的地址，指定此属性 button 的行为和 a 链接一致 | string | - | - |
| target | 相当于 a 标签的 target 属性，href 存在时生效 | string | - | - |
| htmlType | 设置 `button` 原生的 `type` 值，可选值请参考 [HTML 标准](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/button#type) | `submit` \| `reset` \| `button` | `button` | - |
| badge | 带徽标数字的悬浮按钮（不支持 `status` 以及相关属性） | [BadgeProps](/components/badge-cn#api) | - | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |

#### 事件 {#floatbutton-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| click | 点击按钮时的回调 | (e: MouseEvent) =&gt; void | - |

#### 插槽 {#floatbutton-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| default | 按钮内容 | () =&gt; any | - |
| icon | 自定义图标 | () =&gt; any | - |
| tooltip | 气泡卡片的内容 | (props?: TooltipProps) =&gt; any | - |

### FloatBackTop {#floatbacktop}

#### 属性 {#floatbacktop-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| duration | 回到顶部所需时间（ms） | number | 450 | - |
| target | 设置需要监听其滚动事件的元素 | () =&gt; HTMLElement | () =&gt; window | - |
| visibilityHeight | 滚动高度达到此参数值才出现 BackTop | number | 400 | - |
| target | 相当于 a 标签的 target 属性，href 存在时生效 | '_self' \| '_blank' \| '_parent' \| '_top' \| string | - | - |
| badge | 带徽标数字的悬浮按钮（不支持 `status` 以及相关属性） | FloatButtonBadgeProps & &#123; class?: string &#125; | - | 5.4.0 |
| htmlType | 设置 `button` 原生的 `type` 值，可选值请参考 [HTML 标准](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/button#type) | ButtonHTMLType | `button` | 5.21.0 |
| ariaLabel | - | string | - | - |
| style | - | CSSProperties | - | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | FloatButtonClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | FloatButtonStylesType | - | - |

#### 事件 {#floatbacktop-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| click | 点击按钮的回调函数 | () =&gt; void | - |


## 语义化 DOM {#semantic-dom}

### FloatButton

<demo src="./demo/_semantic.vue" simplify></demo>


### FloatButtonGroup

<demo src="./demo/_semantic_group.vue" simplify></demo>

查看 [Semantic DOM](#semantic-dom) 说明以了解语义化结构的详细信息。


## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="FloatButton" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
