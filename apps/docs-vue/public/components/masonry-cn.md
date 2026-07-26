# Masonry

瀑布流布局组件，用于展示不同高度的内容。

## 何时使用 {#when-to-use}

- 展示不规则高度的图片或卡片时
- 需要按照列数均匀分布内容时
- 需要响应式调整列数时

## 代码演示 {#examples}

### 基础用法
基础用法。
```vue
<script setup lang="ts">
const heights = [150, 50, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150, 60, 50, 80].map((height, index) => {
  return {
    key: `item-${index}`,
    data: height,
  }
})
</script>

<template>
  <sue-masonry :columns="4" :gutter="16" :items="heights">
    <template #itemRender="{ index, data }">
      <template v-if="index === 4">
        <sue-card size="small">
          <template #cover>
            <img
              alt="food"
              src="https://images.unsplash.com/photo-1491961865842-98f7befd1a60?w=523&auto=format"
            >
          </template>
          <sue-card-meta title="I'm Special" description="Let's have a meal" />
        </sue-card>
      </template>
      <template v-else>
        <sue-card size="small" :style="{ height: `${data}px` }">
          {{ index + 1 }}
        </sue-card>
      </template>
    </template>
  </sue-masonry>
</template>
```
### 响应式
通过设置 `columns` 和 `gutter` 属性为响应式配置对象，实现不同屏幕尺寸下的瀑布流布局。
```vue
<script setup lang="ts">
const heights = [120, 55, 85, 160, 95, 140, 75, 110, 65, 130, 90, 145, 55, 100, 80]

const items = heights.map((height, index) => ({
  key: `item-${index}`,
  data: height,
  index,
}))
</script>

<template>
  <sue-masonry
    :columns="{ xs: 1, sm: 2, md: 3, lg: 4 }"
    :gutter="{ xs: 8, sm: 12, md: 16 }"
    :items="items"
  >
    <template #itemRender="item">
      <sue-card size="small" :style="{ height: `${item.data}px` }">
        {{ item.index + 1 }}
      </sue-card>
    </template>
  </sue-masonry>
</template>
```
### 图片
使用瀑布流展示图片列表。
```vue
<script setup lang="ts">
const imageList = [
  'https://images.unsplash.com/photo-1510001618818-4b4e3d86bf0f',
  'https://images.unsplash.com/photo-1507513319174-e556268bb244',
  'https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2',
  'https://images.unsplash.com/photo-1492778297155-7be4c83960c7',
  'https://images.unsplash.com/photo-1508062878650-88b52897f298',
  'https://images.unsplash.com/photo-1506158278516-d720e72406fc',
  'https://images.unsplash.com/photo-1552203274-e3c7bd771d26',
  'https://images.unsplash.com/photo-1528163186890-de9b86b54b51',
  'https://images.unsplash.com/photo-1727423304224-6d2fd99b864c',
  'https://images.unsplash.com/photo-1675090391405-432434e23595',
  'https://images.unsplash.com/photo-1554196967-97a8602084d9',
  'https://images.unsplash.com/photo-1491961865842-98f7befd1a60',
  'https://images.unsplash.com/photo-1721728613411-d56d2ddda959',
  'https://images.unsplash.com/photo-1731901245099-20ac7f85dbaa',
  'https://images.unsplash.com/photo-1617694455303-59af55af7e58',
  'https://images.unsplash.com/photo-1709198165282-1dab551df890',
]

const items = imageList.map((img, index) => ({
  key: `item-${index}`,
  data: img,
}))
</script>

<template>
  <sue-masonry :columns="4" :gutter="16" :items="items">
    <template #itemRender="{ data }">
      <img :src="`${data}?w=523&auto=format`" alt="sample" style="width: 100%">
    </template>
  </sue-masonry>
</template>
```
### 动态更新
动态添加和删除项。通过 `layoutChange` 事件可以获取到每个项的列信息。
```vue
<script setup lang="ts">
import { CloseOutlined } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'
import { ref } from 'vue'

const { token } = theme.useToken()

const heights = [150, 50, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150, 70, 50, 80]

interface ItemType {
  key: number
  column?: number
  data: number
}

const items = ref<ItemType[]>(
  heights.map((height, index) => ({
    key: index,
    column: index % 4,
    data: height,
  })),
)

function removeItem(removeKey: number) {
  items.value = items.value.filter(({ key }) => key !== removeKey)
}

function addItem() {
  const lastItem = items.value[items.value.length - 1]
  items.value = [
    ...items.value,
    {
      key: lastItem ? lastItem.key + 1 : 0,
      data: Math.floor(Math.random() * 100) + 50,
    },
  ]
}

function handleLayoutChange(sortedItems: ItemType[]) {
  items.value = items.value.map((item) => {
    const matchItem = sortedItems.find(sortedItem => sortedItem.key === item.key)
    return matchItem
      ? {
          ...item,
          column: matchItem.column,
        }
      : item
  })
}
</script>

<template>
  <sue-flex vertical :gap="16">
    <sue-masonry
      :columns="4"
      :gutter="16"
      :items="items"
      @layout-change="handleLayoutChange"
    >
      <template #itemRender="{ data, key }">
        <sue-card size="small" :style="{ height: `${data}px` }">
          {{ Number(key) + 1 }}
          <sue-button
            :style="{
              position: 'absolute',
              insetBlockStart: `${token.paddingSM}px`,
              insetInlineEnd: `${token.paddingSM}px`,
            }"
            size="small"
            @click="() => removeItem(key as any)"
          >
            <template #icon>
              <CloseOutlined />
            </template>
          </sue-button>
        </sue-card>
      </template>
    </sue-masonry>
    <sue-button block @click="addItem">
      Add Item
    </sue-button>
  </sue-flex>
</template>
```
### 自定义语义结构的样式和类
自定义语义化结构的样式和类名。支持对象和函数两种形式。
```vue
<script setup lang="ts">
import type { MasonryProps } from '@sue/design-web-vue'

interface MasonryItemType<T = any> {
  key: string
  data: T
}

const items = [120, 80, 100, 60, 140, 90, 110, 70].map<MasonryItemType<number>>(
  (height, index) => ({
    key: `item-${index}`,
    data: height,
  }),
)

const classes = {
  root: 'custom-masonry-root',
  item: 'custom-masonry-item',
}

const styles: MasonryProps['styles'] = {
  root: {
    borderRadius: '12px',
    padding: '20px',
    height: '260px',
    backgroundColor: 'rgba(250,250,250,0.5)',
  },
  item: {
    transform: 'scale(0.98)',
    transition: 'transform 0.2s ease',
    border: '1px solid #ccc',
  },
}

const stylesFn: MasonryProps['styles'] = (info) => {
  const { props } = info
  return {
    root: {
      border: `2px solid ${typeof props.columns === 'number' && props.columns > 2 ? '#1890ff' : '#52c41a'}`,
      padding: '20px',
      height: '280px',
      backgroundColor: 'rgba(240,248,255,.6)',
    },
    item: {
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      border: '1px solid #1890ff',
    },
  } satisfies MasonryProps['styles']
}
</script>

<template>
  <sue-flex vertical :gap="24">
    <div>
      <sue-editable-text :level="4">
        classNames and styles Object
      </sue-editable-text>
      <sue-masonry
        :columns="4"
        :gutter="16"
        :items="items"
        :classes="classes"
        :styles="styles"
      >
        <template #itemRender="{ data, index }">
          <sue-card size="small" :style="{ height: `${data}px` }">
            {{ index + 1 }}
          </sue-card>
        </template>
      </sue-masonry>
    </div>
    <sue-divider />
    <div>
      <sue-editable-text :level="4">
        classNames and styles Function
      </sue-editable-text>
      <sue-masonry
        :columns="3"
        :gutter="12"
        :items="items.slice(0, 6)"
        :classes="classes"
        :styles="stylesFn"
      >
        <template #itemRender="{ data, index }">
          <sue-card size="small" :style="{ height: `${data}px` }">
            {{ index + 1 }}
          </sue-card>
        </template>
      </sue-masonry>
    </div>
  </sue-flex>
</template>

<style scoped>
:deep(.custom-masonry-root) {
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  padding: 16px;
  height: 260px;
  background-color: #fafafa;
}

:deep(.custom-masonry-item) {
  transform: scale(0.98);
  transition: transform 0.2s ease;
  border-radius: 12px;
  border: 1px solid #ccc;
  overflow: hidden;
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| styles | 语义化结构 style，支持对象和函数形式 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| columns | 列数，可以是固定值或响应式配置 | number \| &#123; xs?: number; sm?: number; md?: number; lg?: number; xl?: number; xxl?: number &#125; | `3` | - |
| fresh | 是否持续监听子项尺寸变化 | boolean | `false` | - |
| gutter | 间距，可以是固定值、响应式配置或水平垂直间距配置 | [Gap](#gap) \| [[Gap](#gap), [Gap](#gap)] | `0` | - |
| items | 瀑布流项 | [MasonryItem](#masonryitem)[] | - | - |
| itemRender | 自定义项渲染 | (item: MasonryItem) =&gt; VueNode | - | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| layoutChange | 列排序回调 | (sortInfo: &#123; key: Key; column: number &#125;[]) =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| itemRender | 自定义项渲染插槽 | (itemInfo: MasonryItem & &#123; index: number &#125;) =&gt; VueNode | - |

## 类型 {#types}

### MasonryItem

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| key | 唯一标识 | string \| number | - |
| height | 高度 | number | - |
| column | 自定义所在列 | number | - |
| data | 自定义存储数据 | T | - |
| children | 自定义展示内容，相对 `itemRender` 具有更高优先级 | VueNode | - |

### Gap

Gap 是项之间的间距，可以是固定值，也可以是响应式配置。

```ts
type Gap = undefined | number | Partial<Record<'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl', number>>
```

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>


## 主题变量（Design Token）

<ComponentTokenTable component="Masonry" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
