# Pagination

## When To Use {#when-to-use}

- When it will take a long time to load/render all items.
- If you want to browse the data by navigating through pages.

## Examples {#examples}

### Basic
Basic pagination.
```vue
<template>
  <sue-pagination :default-current="1" :total="50" />
</template>
```
### Align
Set pagination alignment with `align`.
```vue
<template>
  <sue-space direction="vertical" size="medium" style="width: 100%">
    <sue-pagination align="start" :default-current="1" :total="50" />
    <sue-pagination align="center" :default-current="1" :total="50" />
    <sue-pagination align="end" :default-current="1" :total="50" />
  </sue-space>
</template>
```
### More
More pages.
```vue
<template>
  <sue-pagination :default-current="6" :total="500" />
</template>
```
### Changer
Change `pageSize`.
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
### Jumper
Jump to a page directly.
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
### Mini size
Mini size pagination.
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
### Simple mode
Simple mode.
```vue
<template>
  <sue-space direction="vertical" size="medium" style="width: 100%">
    <sue-pagination simple :default-current="2" :total="50" />
    <sue-pagination :simple="{ readOnly: true }" :default-current="2" :total="50" />
    <sue-pagination simple :default-current="2" :total="50" disabled />
  </sue-space>
</template>
```
### Controlled
Controlled page number.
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
### Total number
You can show the total number of data by setting `showTotal`.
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
### Show All
Show all configured prop.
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
### Prev and next
Use text link for prev and next button.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Pagination by passing objects/functions through `classes` and `styles`.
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

Common props ref：[Common props](/docs/vue/common-props)

### Props

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| align | Alignment of pagination | `start` \| `center` \| `end` | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function | PaginationClassNamesType | - | - |
| current | Current page number | number | - | - |
| defaultCurrent | Default initial page number | number | 1 | - |
| defaultPageSize | Default number of data items per page | number | 10 | - |
| disabled | Disable pagination | boolean | - | - |
| hideOnSinglePage | Whether to hide pager on single page | boolean | false | - |
| itemRender | To customize item's innerHTML | (page: number, type: 'page' \| 'prev' \| 'next' \| 'jump-prev' \| 'jump-next', element: VueNode) => VueNode | - | - |
| pageSize | Number of data items per page | number | - | - |
| pageSizeOptions | Specify the sizeChanger options | (string \| number)[] | ['10', '20', '50', '100'] | - |
| responsive | If `size` is not specified, `Pagination` would resize according to the width of the window | boolean | - | - |
| rootClass | Root container class | string | - | - |
| showLessItems | Show less page items | boolean | false | - |
| showQuickJumper | Determine whether you can jump to pages directly | boolean \| \{ goButton?: VueNode \} | false | - |
| showSizeChanger | Determine whether to show `pageSize` select | boolean \| SelectProps | - | - |
| totalBoundaryShowSizeChanger | When `total` larger than it, `showSizeChanger` will be true | number | 50 | - |
| showTitle | Show page item's title | boolean | true | - |
| showTotal | To display the total number and range | (total: number, range: [number, number]) => VueNode | - | - |
| simple | Whether to use simple mode | boolean \| \{ readOnly?: boolean \} | - | - |
| size | Specify the size of `Pagination` | `small` \| `medium` \| `large` | `medium` | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | PaginationStylesType | - | - |
| total | Total number of data items | number | 0 | - |
| locale | Pagination locale | PaginationLocale | - | - |
| prevIcon | Custom previous icon | VueNode | - | - |
| nextIcon | Custom next icon | VueNode | - | - |
| jumpPrevIcon | Custom jump-prev icon | VueNode | - | - |
| jumpNextIcon | Custom jump-next icon | VueNode | - | - |

### Events {#events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Called when the page number or `pageSize` is changed | (page: number, pageSize: number) => void | - |
| showSizeChange | Called when `pageSize` is changed | (current: number, size: number) => void | - |
| update:current | Update current page | (page: number) => void | - |
| update:pageSize | Update page size | (pageSize: number) => void | - |

### Slots {#slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| itemRender | Customize page item | (ctx: { page: number; type: 'page' \| 'prev' \| 'next' \| 'jump-prev' \| 'jump-next'; element: VueNode }) => any | - |
| showTotal | Customize total display | (ctx: { total: number; range: [number, number] }) => any | - |
| prevIcon | Custom previous icon | () => any | - |
| nextIcon | Custom next icon | () => any | - |
| jumpPrevIcon | Custom jump-prev icon | () => any | - |
| jumpNextIcon | Custom jump-next icon | () => any | - |

## Semantic DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

| Name | Description |
| --- | --- |
| root | Root element, set flex layout, alignment, wrap and list styles |
| item | Item element, set size, padding, border, background color, hover and active styles |

## Design Token {#design-token}

<ComponentTokenTable component="Pagination"></ComponentTokenTable>

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
