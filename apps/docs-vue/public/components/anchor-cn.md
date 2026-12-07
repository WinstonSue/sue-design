# Anchor

## 何时使用 {#when-to-use}

需要展现当前页面上可供跳转的锚点链接，以及快速在锚点之间跳转。

## 代码演示 {#examples}

### 基本
最简单的用法。
```vue
<template>
  <sue-row>
    <sue-col :span="16">
      <div id="part-1" style="height: 100vh;background: rgba(255,0,0,0.02)" />
      <div id="part-2" style="height: 100vh;background: rgba(0,255,0,0.02)" />
      <div id="part-3" style="height: 100vh;background: rgba(0,0,255,0.02)" />
    </sue-col>
    <sue-col :span="8">
      <sue-anchor
        :items="[
          {
            key: 'part-1',
            href: '#part-1',
            title: 'Part 1',
          },
          {
            key: 'part-2',
            href: '#part-2',
            title: 'Part 2',
          },
          {
            key: 'part-3',
            href: '#part-3',
            title: 'Part 3',
          },
        ]"
      />
    </sue-col>
  </sue-row>
</template>
```
### 横向 Anchor
横向 Anchor。
```vue
<template>
  <div>
    <div style="padding: 20px">
      <sue-anchor
        direction="horizontal"
        :items="[
          {
            key: 'part-1',
            href: '#part-1',
            title: 'Part 1',
          },
          {
            key: 'part-2',
            href: '#part-2',
            title: 'Part 2',
          },
          {
            key: 'part-3',
            href: '#part-3',
            title: 'Part 3',
          },
        ]"
      />
    </div>
    <div>
      <div
        id="part-1"
        style="width: 100vw; height: 100vh; text-align: center; background: rgba(0, 255, 0, 0.02)"
      />
      <div
        id="part-2"
        style="width: 100vw; height: 100vh; text-align: center; background: rgba(0, 0, 255, 0.02)"
      />
      <div
        id="part-3"
        style="width: 100vw; height: 100vh; text-align: center; background: #fffbe9"
      />
    </div>
  </div>
</template>
```
### 静态位置
不浮动，状态不随页面滚动变化。
```vue
<template>
  <sue-anchor
    :affix="false"
    :items="[
      {
        key: '1',
        href: '#anchor-demo-basic',
        title: 'Basic demo',
      },
      {
        key: '2',
        href: '#anchor-demo-static',
        title: 'Static demo',
      },
      {
        key: '3',
        href: '#api',
        title: 'API',
        children: [
          {
            key: '4',
            href: '#anchor-props',
            title: 'Anchor Props',
          },
          {
            key: '5',
            href: '#link-props',
            title: 'Link Props',
          },
        ],
      },
    ]"
  />
</template>
```
### 自定义 onClick 事件
点击锚点不记录历史。
```vue
<script setup lang="ts">
function handleClick(e: MouseEvent, link: {
  title: any
  href: string
}) {
  e.preventDefault()
  console.log(link)
}
</script>

<template>
  <sue-anchor
    :affix="false"
    :items="[
      {
        key: '1',
        href: '#anchor-demo-basic',
        title: 'Basic demo',
      },
      {
        key: '2',
        href: '#anchor-demo-static',
        title: 'Static demo',
      },
      {
        key: '3',
        href: '#api',
        title: 'API',
        children: [
          {
            key: '4',
            href: '#anchor-props',
            title: 'Anchor Props',
          },
          {
            key: '5',
            href: '#link-props',
            title: 'Link Props',
          },
        ],
      },
    ]"
    @click="handleClick"
  />
</template>
```
### 自定义锚点高亮
自定义锚点高亮。
```vue
<script setup lang="ts">
const getCurrentAnchor = () => '#anchor-demo-static'
</script>

<template>
  <sue-anchor
    :affix="false"
    :get-current-anchor="getCurrentAnchor"
    :items="[
      {
        key: '1',
        href: '#anchor-demo-basic',
        title: 'Basic demo',
      },
      {
        key: '2',
        href: '#anchor-demo-static',
        title: 'Static demo',
      },
      {
        key: '3',
        href: '#api',
        title: 'API',
        children: [
          {
            key: '4',
            href: '#anchor-props',
            title: 'Anchor Props',
          },
          {
            key: '5',
            href: '#link-props',
            title: 'Link Props',
          },
        ],
      },

    ]"
  />
</template>
```
### 设置锚点滚动偏移量
锚点目标滚动到屏幕正中间。
```vue
<script setup lang="ts">
import { onMounted, ref } from 'vue'

const topRef = ref<HTMLDivElement>()
const targetOffset = ref<number>()

const style = {
  height: '30vh',
  backgroundColor: 'rgba(0, 0, 0, 0.85)',
  position: 'fixed',
  top: 0,
  insetInlineStart: 0,
  width: '75%',
  color: '#fff',
} as const

onMounted(() => {
  targetOffset.value = topRef.value?.clientHeight
})
</script>

<template>
  <div>
    <sue-row>
      <sue-col :span="18">
        <div
          id="part-1"
          style="height: 100vh; background: rgba(255, 0, 0, 0.02); margin-top: 30vh"
        >
          Part 1
        </div>
        <div id="part-2" style="height: 100vh; background: rgba(0, 255, 0, 0.02)">
          Part 2
        </div>
        <div id="part-3" style="height: 100vh; background: rgba(0, 0, 255, 0.02)">
          Part 3
        </div>
      </sue-col>
      <sue-col :span="6">
        <sue-anchor
          :target-offset="targetOffset"
          :items="[
            { key: 'part-1', href: '#part-1', title: 'Part 1' },
            { key: 'part-2', href: '#part-2', title: 'Part 2' },
            { key: 'part-3', href: '#part-3', title: 'Part 3' },
          ]"
        />
      </sue-col>
    </sue-row>
    <div ref="topRef" :style="style">
      <div>Fixed Top Block</div>
    </div>
  </div>
</template>
```
### 监听锚点链接改变
监听锚点链接改变
```vue
<script setup lang="ts">
function onChange(link: string) {
  console.log('Anchor:OnChange', link)
}
</script>

<template>
  <sue-anchor
    :affix="false"
    :items="[
      {
        key: '1',
        href: '#anchor-demo-basic',
        title: 'Basic demo',
      },
      {
        key: '2',
        href: '#anchor-demo-static',
        title: 'Static demo',
      },
      {
        key: '3',
        href: '#api',
        title: 'API',
        children: [
          {
            key: '4',
            href: '#anchor-props',
            title: 'Anchor Props',
          },
          {
            key: '5',
            href: '#link-props',
            title: 'Link Props',
          },
        ],
      },
    ]"
    @change="onChange"
  />
</template>
```
### 替换历史中的 href
替换浏览器历史记录中的路径，后退按钮将返回到上一页而不是上一个锚点。
```vue
<template>
  <sue-row>
    <sue-col :span="16">
      <div id="part-1" style="height: 100vh; background: rgba(255, 0, 0, 0.02)" />
      <div id="part-2" style="height: 100vh; background: rgba(0, 255, 0, 0.02)" />
      <div id="part-3" style="height: 100vh; background: rgba(0, 0, 255, 0.02)" />
    </sue-col>
    <sue-col :span="8">
      <sue-anchor
        replace
        :items="[
          {
            key: 'part-1',
            href: '#part-1',
            title: 'Part 1',
          },
          {
            key: 'part-2',
            href: '#part-2',
            title: 'Part 2',
          },
          {
            key: 'part-3',
            href: '#part-3',
            title: 'Part 3',
          },
        ]"
      />
    </sue-col>
  </sue-row>
</template>
```
### 自定义语义结构的样式和类
您可以通过 `classes` 和 `styles` 传入对象/函数可以自定义 Anchor 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { AnchorProps } from '@w-sue/design-web-vue'

const classesObject: AnchorProps['classes'] = {
  root: 'demo-anchor-root',
  item: 'demo-anchor-item',
  itemTitle: 'demo-anchor-title',
  indicator: 'demo-anchor-indicator',
}

const stylesFn: AnchorProps['styles'] = (info) => {
  if (info.props.direction === 'vertical') {
    return {
      root: {
        backgroundColor: 'rgba(255,251,230,0.5)',
        height: '100vh',
      },
    }
  }
  return {}
}

const items: NonNullable<AnchorProps['items']> = [
  {
    key: 'part-1',
    href: '#part-1',
    title: 'Part 1',
  },
  {
    key: 'part-2',
    href: '#part-2',
    title: 'Part 2',
  },
  {
    key: 'part-3',
    href: '#part-3',
    title: 'Part 3',
  },
]
</script>

<template>
  <sue-row>
    <sue-col :span="16">
      <div id="part-1" style="height: 100vh; background: rgba(255, 0, 0, 0.08)" />
      <div id="part-2" style="height: 100vh; background: rgba(0, 255, 0, 0.08)" />
      <div id="part-3" style="height: 100vh; background: rgba(0, 0, 255, 0.08)" />
    </sue-col>
    <sue-col :span="8">
      <sue-anchor replace :items="items" :styles="stylesFn" :classes="classesObject" />
    </sue-col>
  </sue-row>
</template>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### Anchor

#### 属性 {#anchor-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| affix | 固定模式 | boolean \| Omit&lt;AffixProps, 'offsetTop' \| 'target' \| 'children'&gt; | true | |
| bounds | 锚点区域边界 | number | 5 | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| getContainer | 指定滚动的容器 |  =&gt; HTMLElement |  =&gt; window | - |
| getCurrentAnchor | 自定义高亮的锚点 | (activeLink: string) =&gt; string | - | - |
| offsetTop | 距离窗口顶部达到指定偏移量后触发 | number | - | - |
| showInkInFixed | `affix={false}` 时是否显示小方块 | boolean | false | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| targetOffset | 锚点滚动偏移量，默认与 offsetTop 相同，[例子](#anchor-demo-targetoffset) | number | - | - |
| items | 数据化配置选项内容，支持通过 children 嵌套 | &#123; key, href, title, target, children &#125;\[] [具体见](#anchoritem) | - | |
| direction | 设置导航方向 | `vertical` \| `horizontal` | `vertical` | |
| replace | 替换浏览器历史记录中项目的 href 而不是推送它 | boolean | false |  |

#### 事件 {#anchor-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| click | `click` 事件的 handler | (e: MouseEvent, link: &#123; title: VueNode, href: string &#125;) =&gt; void | - |
| change | 监听锚点链接改变 | (currentActiveLink: string) =&gt; void | - |

#### 插槽 {#anchor-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| item | 自定义锚点项的渲染 | (item: AnchorItem) =&gt; any | - |

## 类型 {#types}

### AnchorItem

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| key | 唯一标志 | string \| number | - | - |
| href | 锚点链接 | string | - | - |
| target | 该属性指定在何处显示链接的资源 | string | - | - |
| title | 文字内容 | VueNode | - | - |
| children | 嵌套的 Anchor Link，`注意：水平方向该属性不支持` | [AnchorItem](#anchoritem)\[] | - | - |
| replace | 替换浏览器历史记录中的项目 href 而不是推送它 | boolean | false | |

#### AnchorItemLink

建议使用 items 形式。

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| href | 锚点链接 | string | - | - |
| target | 该属性指定在何处显示链接的资源 | string | - | - |
| title | 文字内容 | VueNode | - | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token） {#design-token}

<ComponentTokenTable component="Anchor" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。

## FAQ

### 在 `5.25.0+` 版本中，锚点跳转后，目标元素的 `:target` 伪类未按预期生效 {#faq-target-pseudo-class}

出于页面性能优化考虑，锚点跳转的实现方式从 `window.location.href` 调整为 `window.history.pushState/replaceState`。由于 `pushState/replaceState` 不会触发页面重载，因此浏览器不会自动更新 `:target` 伪类的匹配状态。可以手动构造完整URL：`href = window.location.origin + window.location.pathname + '#xxx'` 来解决这问题。

相关issues：[#53143] [#54255]
