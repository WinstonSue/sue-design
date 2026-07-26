# Breadcrumb

## 何时使用 {#when-to-use}

- 当系统拥有超过两级以上的层级结构时；
- 当需要告知用户『你在哪里』时；
- 当需要向上导航的功能时。

## 代码演示 {#examples}

### 基本
最简单的用法。
```vue
<script setup lang="ts">
const items = [
  {
    title: 'Home',
  },
  {
    title: 'Application Center',
    href: '',
  },
  {
    title: 'Application List',
    href: '',
  },
  {
    title: 'An Application',
  },
]
</script>

<template>
  <sue-breadcrumb :items="items" />
</template>
```
### 带有图标的
图标放在文字前面。
```vue
<script lang="ts" setup>
import type { BreadcrumbItemType } from '@sue/design-web-vue'
import { HomeOutlined, UserOutlined } from '@sue/design-web-vue'

const items: BreadcrumbItemType[] = [
  {
    href: '',
  },
  {
    href: '',
  },
  {
    title: 'Application',
  },
]
</script>

<template>
  <sue-breadcrumb :items="items">
    <template #titleRender="{ index }">
      <template v-if="index === 0">
        <HomeOutlined />
      </template>
      <template v-if="index === 1">
        <UserOutlined />
        <span>Application List</span>
      </template>
    </template>
  </sue-breadcrumb>
</template>
```
### 带有参数的
带有路由参数的。
```vue
<script setup lang="ts">
import type { BreadcrumbItemType } from '@sue/design-web-vue'

const items: BreadcrumbItemType[] = [
  {
    title: 'Users',
  },
  {
    title: ':id',
    href: '',
  },
]
</script>

<template>
  <sue-breadcrumb :items="items" :params="{ id: 1 }" />
</template>
```
### 分隔符
使用 `separator=">"` 可以自定义分隔符。
```vue
<script setup lang="ts">
const items = [
  {
    title: 'Home',
  },
  {
    title: 'Application Center',
    href: '',
  },
  {
    title: 'Application List',
    href: '',
  },
  {
    title: 'An Application',
  },
]
</script>

<template>
  <sue-breadcrumb separator=">" :items="items" />
</template>
```
### 带下拉菜单的面包屑
面包屑支持下拉菜单。
```vue
<script setup lang="ts">
import { h } from 'vue'

const menuItems = [
  {
    key: '1',
    label: h('a', { target: '_blank', rel: 'noopener noreferrer', href: 'http://www.alipay.com/' }, 'General'),
  },
  {
    key: '2',
    label: h('a', { target: '_blank', rel: 'noopener noreferrer', href: 'http://www.taobao.com/' }, 'Layout'),
  },
  {
    key: '3',
    label: h('a', { target: '_blank', rel: 'noopener noreferrer', href: 'http://www.tmall.com/' }, 'Navigation'),
  },
]

const items = [
  {
    title: 'Antdv Next',
  },
  {
    title: 'Component',
    href: '',
  },
  {
    title: 'General',
    href: '',
    menu: { items: menuItems },
  },
  {
    title: 'Button',
  },
]
</script>

<template>
  <sue-breadcrumb :items="items" />
</template>
```
### 独立的分隔符
自定义单独的分隔符。
```vue
<script setup lang="ts">
import type { BreadcrumbItemType } from '@sue/design-web-vue'

const items: BreadcrumbItemType[] = [
  {
    title: 'Location',
  },
  {
    type: 'separator',
    separator: ':',
  },
  {
    href: '',
    title: 'Application Center',
  },
  {
    type: 'separator',
  },
  {
    href: '',
    title: 'Application List',
  },
  {
    type: 'separator',
  },
  {
    title: 'An Application',
  },
]
</script>

<template>
  <sue-breadcrumb separator="" :items="items" />
</template>
```
### SFC 模式
支持 SFC 模式，使用 `sue-breadcrumb-item` 与 `sue-breadcrumb-separator` 组合并支持下拉菜单。
```vue
<script setup lang="ts">
import { h } from 'vue'

const menuItems = [
  {
    key: '1',
    label: h('a', { target: '_blank', rel: 'noopener noreferrer', href: 'http://www.alipay.com/' }, 'General'),
  },
  {
    key: '2',
    label: h('a', { target: '_blank', rel: 'noopener noreferrer', href: 'http://www.taobao.com/' }, 'Layout'),
  },
  {
    key: '3',
    label: h('a', { target: '_blank', rel: 'noopener noreferrer', href: 'http://www.tmall.com/' }, 'Navigation'),
  },
]
</script>

<template>
  <sue-breadcrumb separator="">
    <sue-breadcrumb-item>
      Antdv Next
    </sue-breadcrumb-item>
    <sue-breadcrumb-separator>
      >
    </sue-breadcrumb-separator>
    <sue-breadcrumb-item href="">
      Component
    </sue-breadcrumb-item>
    <sue-breadcrumb-separator />
    <sue-breadcrumb-item href="" :menu="{ items: menuItems }">
      General
    </sue-breadcrumb-item>
    <sue-breadcrumb-separator />
    <sue-breadcrumb-item>
      Button
    </sue-breadcrumb-item>
  </sue-breadcrumb>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Breadcrumb 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { BreadcrumbProps } from '@sue/design-web-vue'

const classesObject = {
  root: 'demo-breadcrumb-root',
  item: 'demo-breadcrumb-item',
  separator: 'demo-breadcrumb-separator',
}

const stylesObject: BreadcrumbProps['styles'] = {
  root: { border: '1px solid #f0f0f0', padding: '8px', borderRadius: '4px' },
  item: { color: '#1890ff' },
  separator: { color: 'rgba(0, 0, 0, 0.45)' },
}

const stylesFn: BreadcrumbProps['styles'] = (info) => {
  const items = info.props.items || []
  if (items.length > 2) {
    return {
      root: { border: '1px solid #F5EFFF', padding: '8px', borderRadius: '4px' },
      item: { color: '#8F87F1' },
    }
  }
  return {}
}

const items = [
  { title: 'Antdv Next' },
  { title: 'Component' },
  { title: 'Breadcrumb' },
]
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-breadcrumb
      :classes="classesObject"
      :items="items.slice(0, 2)"
      :styles="stylesObject"
      aria-label="Breadcrumb with Object"
    />
    <sue-breadcrumb
      :classes="classesObject"
      :items="items"
      :styles="stylesFn"
      aria-label="Breadcrumb with Function"
    />
  </sue-flex>
</template>

<style scoped>
.demo-breadcrumb-root {
  padding: 8px;
  border-radius: 4px;
}

.demo-breadcrumb-item {
  color: #1890ff;
}

.demo-breadcrumb-separator {
  color: rgba(0, 0, 0, 0.45);
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: \{ props \})=> Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| dropdownIcon | 自定义下拉图标 | VueNode | `<DownOutlined />` | - |
| itemRender | 自定义链接函数，和 vue-router 配置使用 | (route, params, routes, paths) =&gt; VueNode | - | - |
| params | 路由的参数 | object | - | - |
| items | 路由栈信息 | [ItemType\[\]](#itemtype) | - | - |
| separator | 分隔符自定义 | VueNode | `/` | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: \{ props \})=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| clickItem | 点击面包屑项目时触发 | (item: ItemType, event: MouseEvent) =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| itemRender | 自定义链接函数，和 vue-router 配置使用 | (route: ItemType, params: AnyObject, routes: ItemType[], paths: string[]) =&gt; any | - |
| titleRender | 自定义标题渲染 | (params: \{ item: ItemType, index: number \}) =&gt; any | - |
| separator | 分隔符自定义 | () =&gt; any | - |
| menuLabelRender | 自定义菜单标签渲染 | (params: \{ item: ItemType, index: number, menu: MenuItem \}) =&gt; any | - |
| menuExtraRender | 自定义菜单额外内容渲染 | (params: \{ item: ItemType, index: number, menu: MenuItem \}) =&gt; any | - |

## 类型 {#types}

### ItemType {#itemtype}

> type ItemType = Omit&lt;RouteItemType, 'title' | 'path'&gt; | SeparatorType

### RouteItemType {#routeitemtype}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| dropdownProps | 弹出下拉菜单的自定义配置 | [Dropdown](/components/dropdown) | - | - |
| href | 链接的目的地，不能和 `path` 共用 | string | - | - |
| path | 拼接路径，每一层都会拼接前一个 `path` 信息。不能和 `href` 共用 | string | - | - |
| menu | 菜单配置项 | [MenuProps](/components/menu#api) | - | - |
| onClick | 单击事件 | (e: MouseEvent) =&gt; void | - | - |
| title | 名称 | VueNode | - | - |

### SeparatorType {#separatortype}

```ts
const item = {
  type: 'separator', // Must have
  separator: '/',
}
```

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| type | 标记为分隔符 | `separator` | - | - |
| separator | 要显示的分隔符 | VueNode | `/` | - |

## 和 vue-router 配置 {#use-with-vue-router}

和 vue-router 一起使用时，默认生成的链接是 `#`，你可以使用 `itemRender` 属性定义面包屑链接。

```vue
<script setup lang="ts">
import type { BreadcrumbProps } from '@sue/design-web-vue'
import { RouterLink } from 'vue-router'

const items: BreadcrumbProps['items'] = [
  {
    path: '/index',
    title: 'home',
  },
  {
    path: '/first',
    title: 'first',
  },
  {
    path: '/second',
    title: 'second',
  },
]
</script>

<template>
  <sue-breadcrumb :items="items">
    <template #itemRender="{ route, paths }">
      <RouterLink v-if="paths.length > 0" :to="`/${paths.join('/')}`">
        {{ route.title }}
      </RouterLink>
      <span v-else>{{ route.title }}</span>
    </template>
  </sue-breadcrumb>
</template>
```

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token） {#design-token}

<ComponentTokenTable component="Breadcrumb" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
