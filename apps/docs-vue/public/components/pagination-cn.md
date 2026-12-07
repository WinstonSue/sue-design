# Pagination

## 何时使用 {#when-to-use}

- 当加载/渲染所有数据将花费很多时间时；
- 可切换页码浏览数据。

## 代码演示 {#examples}

### 基本
基础分页。
```vue
<template>
  <sue-pagination :default-current="1" :total="50" />
</template>
```
### 对齐
通过 `align` 设置分页对齐方式。
```vue
<template>
  <sue-space direction="vertical" size="medium" style="width: 100%">
    <sue-pagination align="start" :default-current="1" :total="50" />
    <sue-pagination align="center" :default-current="1" :total="50" />
    <sue-pagination align="end" :default-current="1" :total="50" />
  </sue-space>
</template>
```
### 更多
更多分页。
```vue
<template>
  <sue-pagination :default-current="6" :total="500" />
</template>
```
### 改变
改变每页显示条目数。
```vue
<script setup lang="ts">
import type { PaginationEmits } from '@w-sue/design-web-vue'

const handleShowSizeChange: PaginationEmits['showSizeChange'] = (current, pageSize) => {
  console.log(current, pageSize)
}
</script>

<template>
  <sue-space direction="vertical" size="medium" style="width: 100%">
    <sue-pagination
      show-size-changer
      :default-current="3"
      :total="500"
      @show-size-change="handleShowSizeChange"
    />
    <sue-pagination
      show-size-changer
      :default-current="3"
      :total="500"
      disabled
      @show-size-change="handleShowSizeChange"
    />
  </sue-space>
</template>
```
### 跳转
快速跳转到某一页。
```vue
<script setup lang="ts">
import type { PaginationEmits } from '@w-sue/design-web-vue'

const handleChange: PaginationEmits['change'] = (pageNumber) => {
  console.log('Page: ', pageNumber)
}
</script>

<template>
  <sue-space direction="vertical" size="medium" style="width: 100%">
    <sue-pagination
      show-quick-jumper
      :default-current="2"
      :total="500"
      @change="handleChange"
    />
    <sue-pagination
      show-quick-jumper
      :default-current="2"
      :total="500"
      disabled
      @change="handleChange"
    />
  </sue-space>
</template>
```
### 迷你
迷你版本。
```vue
<script setup lang="ts">
import type { PaginationProps } from '@w-sue/design-web-vue'

const showTotal: PaginationProps['showTotal'] = total => `Total ${total} items`
</script>

<template>
  <sue-space direction="vertical" size="medium" style="width: 100%">
    <sue-pagination size="small" :total="50" />
    <sue-pagination size="small" :total="50" show-size-changer show-quick-jumper />
    <sue-pagination size="small" :total="50" :show-total="showTotal" />
    <sue-pagination
      size="small"
      :total="50"
      disabled
      :show-total="showTotal"
      show-size-changer
      show-quick-jumper
    />
  </sue-space>
</template>
```
### 简洁
简单的翻页。
```vue
<template>
  <sue-space direction="vertical" size="medium" style="width: 100%">
    <sue-pagination simple :default-current="2" :total="50" />
    <sue-pagination :simple="{ readOnly: true }" :default-current="2" :total="50" />
    <sue-pagination simple :default-current="2" :total="50" disabled />
  </sue-space>
</template>
```
### 受控
受控制的页码。
```vue
<script setup lang="ts">
import type { PaginationEmits } from '@w-sue/design-web-vue'
import { ref } from 'vue'

const current = ref(3)

const handleChange: PaginationEmits['change'] = (page) => {
  console.log(page)
  current.value = page
}
</script>

<template>
  <sue-pagination :current="current" :total="50" @change="handleChange" />
</template>
```
### 总数
通过设置 `showTotal` 展示总共有多少数据。
```vue
<script setup lang="ts">
import type { PaginationProps } from '@w-sue/design-web-vue'

const showTotal: PaginationProps['showTotal'] = total => `Total ${total} items`
const showRangeTotal: PaginationProps['showTotal'] = (total, range) => `${range[0]}-${range[1]} of ${total} items`
</script>

<template>
  <sue-space direction="vertical" size="medium" style="width: 100%">
    <sue-pagination
      :total="85"
      :show-total="showTotal"
      :default-page-size="20"
      :default-current="1"
    />
    <sue-pagination
      :total="85"
      :show-total="showRangeTotal"
      :default-page-size="20"
      :default-current="1"
    />
  </sue-space>
</template>
```
### 全部展示
展示所有配置选项。
```vue
<script setup lang="ts">
import type { PaginationProps } from '@w-sue/design-web-vue'

const showTotal: PaginationProps['showTotal'] = total => `Total ${total} items`
</script>

<template>
  <sue-pagination
    :total="85"
    show-size-changer
    show-quick-jumper
    :show-total="showTotal"
  />
</template>
```
### 上一步和下一步
修改上一步和下一步为文字链接。
```vue
<script setup lang="ts">
import type { PaginationProps } from '@w-sue/design-web-vue'
import { h } from 'vue'

const itemRender: PaginationProps['itemRender'] = (_, type, originalElement) => {
  if (type === 'prev') {
    return h('a', 'Previous')
  }
  if (type === 'next') {
    return h('a', 'Next')
  }
  return originalElement
}
</script>

<template>
  <sue-pagination :total="500" :item-render="itemRender" />
</template>
```
### 语义化样式
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Pagination 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { PaginationProps } from '@w-sue/design-web-vue'
import { useCssModule } from 'vue'

const moduleStyles = useCssModule()

const classes: PaginationProps['classes'] = {
  root: moduleStyles.root,
}

const stylesObject: PaginationProps['styles'] = {
  item: {
    borderRadius: '999px',
  },
}

const stylesFn: PaginationProps['styles'] = ({ props }) => {
  if (props.size === 'small') {
    return {
      item: {
        backgroundColor: 'rgba(200, 200, 200, 0.3)',
        marginInlineEnd: '4px',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-pagination :total="500" :classes="classes" :styles="stylesObject" />
    <sue-pagination :total="500" size="small" :classes="classes" :styles="stylesFn" />
  </sue-flex>
</template>

<style module>
.root {
  border: 2px dashed #ccc;
  padding: 8px;
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| align | 对齐方式 | `start` \| `center` \| `end` | - | - |
| classes | 自定义组件内部各语义化结构的类名，支持对象或函数 | PaginationClassNamesType | - | - |
| current | 当前页数 | number | - | - |
| defaultCurrent | 默认的当前页数 | number | 1 | - |
| defaultPageSize | 默认的每页条数 | number | 10 | - |
| disabled | 禁用分页 | boolean | - | - |
| hideOnSinglePage | 只有一页时是否隐藏分页器 | boolean | false | - |
| itemRender | 用于自定义页码内容 | (page: number, type: 'page' \| 'prev' \| 'next' \| 'jump-prev' \| 'jump-next', element: VueNode) => VueNode | - | - |
| pageSize | 每页条数 | number | - | - |
| pageSizeOptions | 指定每页可以显示多少条 | (string \| number)[] | ['10', '20', '50', '100'] | - |
| responsive | 当 size 未指定时，根据屏幕宽度自动调整尺寸 | boolean | - | - |
| rootClass | 根节点样式类 | string | - | - |
| showLessItems | 是否显示较少页面内容 | boolean | false | - |
| showQuickJumper | 是否可以快速跳转至某页 | boolean \| \{ goButton?: VueNode \} | false | - |
| showSizeChanger | 是否展示 `pageSize` 切换器 | boolean \| SelectProps | - | - |
| totalBoundaryShowSizeChanger | 当 `total` 大于该值时，`showSizeChanger` 默认为 true | number | 50 | - |
| showTitle | 是否显示原生 tooltip 页码提示 | boolean | true | - |
| showTotal | 用于显示数据总量和当前数据顺序 | (total: number, range: [number, number]) => VueNode | - | - |
| simple | 当添加该属性时，显示为简单分页 | boolean \| \{ readOnly?: boolean \} | - | - |
| size | 设置分页尺寸 | `small` \| `medium` \| `large` | `medium` | - |
| styles | 自定义组件内部各语义化结构的内联样式，支持对象或函数 | PaginationStylesType | - | - |
| total | 数据总数 | number | 0 | - |
| locale | 分页文案配置 | PaginationLocale | - | - |
| prevIcon | 自定义上一页图标 | VueNode | - | - |
| nextIcon | 自定义下一页图标 | VueNode | - | - |
| jumpPrevIcon | 自定义向前跳转图标 | VueNode | - | - |
| jumpNextIcon | 自定义向后跳转图标 | VueNode | - | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 页码或 `pageSize` 改变的回调 | (page: number, pageSize: number) => void | - |
| showSizeChange | pageSize 变化的回调 | (current: number, size: number) => void | - |
| update:current | 更新当前页 | (page: number) => void | - |
| update:pageSize | 更新每页条数 | (pageSize: number) => void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| itemRender | 自定义页码内容 | (ctx: { page: number; type: 'page' \| 'prev' \| 'next' \| 'jump-prev' \| 'jump-next'; element: VueNode }) => any | - |
| showTotal | 自定义总数展示 | (ctx: { total: number; range: [number, number] }) => any | - |
| prevIcon | 自定义上一页图标 | () => any | - |
| nextIcon | 自定义下一页图标 | () => any | - |
| jumpPrevIcon | 自定义向前跳转图标 | () => any | - |
| jumpNextIcon | 自定义向后跳转图标 | () => any | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Pagination"></ComponentTokenTable>

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
