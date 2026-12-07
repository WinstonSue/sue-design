# Splitter

## 何时使用

提供可拖动的分割面板，用于创建复杂的多列或多行布局。

## 代码演示 {#examples}

### 基础用法
通过 `defaultSize` 设置默认大小，使用 `min` 和 `max` 限制面板的大小。
```vue
<template>
  <sue-splitter style="height: 200px;box-shadow: 0 0 10px rgba(0,0,0,0.1)">
    <sue-splitter-panel default-size="40%" min="20%" max="70%">
      <sue-flex justify="center" align="center" style="height: 100%">
        <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
          First
        </sue-editable-text>
      </sue-flex>
    </sue-splitter-panel>
    <sue-splitter-panel>
      <sue-flex justify="center" align="center" style="height: 100%">
        <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Second
        </sue-editable-text>
      </sue-flex>
    </sue-splitter-panel>
  </sue-splitter>
</template>
```
### 垂直
垂直分割面板。
```vue
<template>
  <sue-splitter orientation="vertical" style="height: 300px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)">
    <sue-splitter-panel>
      <sue-flex justify="center" align="center" style="height: 100%">
        <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
          First
        </sue-editable-text>
      </sue-flex>
    </sue-splitter-panel>
    <sue-splitter-panel>
      <sue-flex justify="center" align="center" style="height: 100%">
        <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Second
        </sue-editable-text>
      </sue-flex>
    </sue-splitter-panel>
  </sue-splitter>
</template>
```
### 受控模式
通过 `size` 和 `onResize` 控制面板大小。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const sizes = ref<(number | string)[]>(['50%', '50%'])
const enabled = ref(true)

function handleResize(newSizes: number[]) {
  sizes.value = newSizes
}

function handleReset() {
  sizes.value = ['50%', '50%']
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-splitter
      style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)"
      @resize="handleResize"
    >
      <sue-splitter-panel :size="sizes[0]" :resizable="enabled">
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            First
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
      <sue-splitter-panel :size="sizes[1]">
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Second
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
    </sue-splitter>
    <sue-flex gap="middle" justify="space-between">
      <sue-switch
        v-model:checked="enabled"
        checked-children="Enabled"
        un-checked-children="Disabled"
      />
      <sue-button @click="handleReset">
        Reset
      </sue-button>
    </sue-flex>
  </sue-flex>
</template>
```
### 可折叠
可折叠的面板。
```vue
<template>
  <sue-flex vertical gap="middle">
    <sue-splitter style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)">
      <sue-splitter-panel collapsible min="20%">
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            First
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
      <sue-splitter-panel collapsible>
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Second
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
    </sue-splitter>
    <sue-splitter
      orientation="vertical"
      style="height: 300px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)"
    >
      <sue-splitter-panel collapsible min="20%">
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            First
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
      <sue-splitter-panel collapsible>
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Second
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
    </sue-splitter>
  </sue-flex>
</template>
```
### 折叠图标
通过 `showCollapsibleIcon` 控制折叠图标的显示。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const showIconMode = ref<'auto' | boolean>(true)

const options = [
  { label: 'Auto', value: 'auto' },
  { label: 'True', value: true },
  { label: 'False', value: false },
]
</script>

<template>
  <sue-flex vertical :gap="20">
    <sue-flex :gap="5">
      <p>ShowCollapsibleIcon:</p>
      <sue-radio-group v-model:value="showIconMode" :options="options" />
    </sue-flex>
    <sue-splitter style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)">
      <sue-splitter-panel
        :collapsible="{ start: true, end: true, showCollapsibleIcon: showIconMode }"
        min="20%"
      >
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            First
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
      <sue-splitter-panel
        :collapsible="{ start: true, end: true, showCollapsibleIcon: showIconMode }"
      >
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Second
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
      <sue-splitter-panel
        :collapsible="{ start: true, end: true, showCollapsibleIcon: showIconMode }"
      >
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Third
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
    </sue-splitter>
  </sue-flex>
</template>
```
### 多面板
多个面板分割。
```vue
<script setup lang="ts">
</script>

<template>
  <sue-splitter style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)">
    <sue-splitter-panel collapsible>
      <sue-flex justify="center" align="center" style="height: 100%">
        <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Panel 1
        </sue-editable-text>
      </sue-flex>
    </sue-splitter-panel>
    <sue-splitter-panel :collapsible="{ start: true }">
      <sue-flex justify="center" align="center" style="height: 100%">
        <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Panel 2
        </sue-editable-text>
      </sue-flex>
    </sue-splitter-panel>
    <sue-splitter-panel>
      <sue-flex justify="center" align="center" style="height: 100%">
        <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Panel 3
        </sue-editable-text>
      </sue-flex>
    </sue-splitter-panel>
  </sue-splitter>
</template>
```
### 布局组合
嵌套使用 Splitter 实现复杂布局。
```vue
<script setup lang="ts">
</script>

<template>
  <sue-splitter style="height: 300px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)">
    <sue-splitter-panel collapsible>
      <sue-flex justify="center" align="center" style="height: 100%">
        <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Left
        </sue-editable-text>
      </sue-flex>
    </sue-splitter-panel>
    <sue-splitter-panel>
      <sue-splitter orientation="vertical">
        <sue-splitter-panel>
          <sue-flex justify="center" align="center" style="height: 100%">
            <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
              Top
            </sue-editable-text>
          </sue-flex>
        </sue-splitter-panel>
        <sue-splitter-panel>
          <sue-flex justify="center" align="center" style="height: 100%">
            <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
              Bottom
            </sue-editable-text>
          </sue-flex>
        </sue-splitter-panel>
      </sue-splitter>
    </sue-splitter-panel>
  </sue-splitter>
</template>
```
### 尺寸混合
混合使用像素和百分比来设置面板大小。
```vue
<script setup lang="ts">
import { computed, ref } from 'vue'

const sizeBucket = ref(1)

interface SizeBucket {
  defaultSize?: number | string
  min: number | string
  max?: number | string
}

const SIZE_BUCKETS_1: SizeBucket[] = [
  {
    defaultSize: 100,
    min: 100,
    max: 200,
  },
  {
    min: 100,
    max: 200,
  },
  {
    min: '20%',
  },
]

const SIZE_BUCKETS_2: SizeBucket[] = [
  {
    min: 300,
  },
  {
    min: 100,
    max: 200,
  },
  {
    min: 600,
  },
]

const SIZE_BUCKETS = computed(() => sizeBucket.value === 1 ? SIZE_BUCKETS_1 : SIZE_BUCKETS_2)
</script>

<template>
  <div>
    <sue-radio-group
      v-model:value="sizeBucket"
      style="margin-bottom: 16px"
    >
      <sue-radio-button :value="1">
        Size Bucket 1
      </sue-radio-button>
      <sue-radio-button :value="2">
        Size Bucket 2
      </sue-radio-button>
    </sue-radio-group>
    <sue-splitter
      :key="sizeBucket"
      style="height: 300px;  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)"
    >
      <sue-splitter-panel
        :default-size="SIZE_BUCKETS?.[0]?.defaultSize"
        :min="SIZE_BUCKETS[0]?.min"
        :max="SIZE_BUCKETS?.[0]?.max"
      >
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            First
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
      <sue-splitter-panel
        :min="SIZE_BUCKETS?.[1]?.min"
        :max="SIZE_BUCKETS?.[1]?.max"
      >
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Second
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
      <sue-splitter-panel :min="SIZE_BUCKETS?.[2]?.min">
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Third
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
    </sue-splitter>
  </div>
</template>
```
### 延迟渲染
延迟渲染模式，只有在鼠标移动时才会更新面板大小。适用于大型页面，避免频繁重渲染导致卡顿。
```vue
<template>
  <sue-space vertical style="width: 100%">
    <sue-splitter lazy style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)">
      <sue-splitter-panel default-size="40%" min="20%" max="70%">
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            First
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
      <sue-splitter-panel>
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Second
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
    </sue-splitter>
    <sue-splitter
      lazy
      orientation="vertical"
      style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)"
    >
      <sue-splitter-panel default-size="40%" min="30%" max="70%">
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            First
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
      <sue-splitter-panel>
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Second
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
    </sue-splitter>
  </sue-space>
</template>
```
### 双击重置
双击拖拽条 Splitter.Panel 重置为默认大小。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const defaultSizes = ['30%', '40%', '30%']
const sizes = ref<(number | string)[]>([...defaultSizes])

function handleResize(newSizes: number[]) {
  sizes.value = newSizes
}

function handleDoubleClick() {
  sizes.value = [...defaultSizes]
}
</script>

<template>
  <sue-splitter
    style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)"
    @resize="handleResize"
    @dragger-double-click="handleDoubleClick"
  >
    <sue-splitter-panel :size="sizes[0]">
      <sue-flex justify="center" align="center" style="height: 100%">
        <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Panel 1
        </sue-editable-text>
      </sue-flex>
    </sue-splitter-panel>

    <sue-splitter-panel :size="sizes[1]">
      <sue-flex justify="center" align="center" style="height: 100%">
        <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Panel 2
        </sue-editable-text>
      </sue-flex>
    </sue-splitter-panel>

    <sue-splitter-panel :size="sizes[2]">
      <sue-flex justify="center" align="center" style="height: 100%">
        <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Panel 3
        </sue-editable-text>
      </sue-flex>
    </sue-splitter-panel>
  </sue-splitter>
</template>
```
### 自定义语义结构的样式和类
自定义语义化结构的样式和类名。支持对象和函数两种形式。
```vue
<script setup lang="ts">
import type { SplitterProps } from '@w-sue/design-web-vue'

const stylesObject: SplitterProps['styles'] = {
  root: { backgroundColor: '#fffbe6' },
  dragger: { backgroundColor: 'rgba(194,223,252,0.4)' },
}

const stylesFn: SplitterProps['styles'] = ({ props }) => {
  if (props.orientation === 'horizontal') {
    return {
      root: {
        borderWidth: '2px',
        borderStyle: 'dashed',
        marginBottom: '10px',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="large">
    <sue-splitter
      style="height: 200px"
      root-class="shadow-secondary"
      :styles="stylesObject"
    >
      <sue-splitter-panel>
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="color: #000">
            First
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
      <sue-splitter-panel>
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5" style="color: #000">
            Second
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
    </sue-splitter>
    <sue-splitter
      style="height: 200px"
      root-class="shadow-secondary"
      :styles="stylesFn"
    >
      <sue-splitter-panel>
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5">
            First
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
      <sue-splitter-panel>
        <sue-flex justify="center" align="center" style="height: 100%">
          <sue-editable-text type="secondary" :level="5">
            Second
          </sue-editable-text>
        </sue-flex>
      </sue-splitter-panel>
    </sue-splitter>
  </sue-flex>
</template>

<style scoped>
.shadow-secondary {
  box-shadow:
    0 6px 16px 0 rgba(0, 0, 0, 0.08),
    0 3px 6px -4px rgba(0, 0, 0, 0.12),
    0 9px 28px 8px rgba(0, 0, 0, 0.05);
}
</style>
```

## 键盘与读屏

Tab 聚焦可调整的分隔条，方向键调整尺寸，Shift 将步进从容器的 1% 放大到 10%。分隔条指向前一个逻辑面板。给面板传入 `id` 可复用已有标识，缺省时自动生成。通过 `draggerAccessibility({ index, value, min, max })` 返回可访问名称、标题 ID 或值文本，索引从 0 开始，数值为该面板占容器的百分比。

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### Splitter

#### 属性 {#splitter-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| collapsibleIcon | 自定义折叠图标 | &#123; start?: VueNode; end?: VueNode &#125; | - | 6.0.0 |
| draggerIcon | 自定义拖拽图标 | VueNode | - | 6.0.0 |
| draggerAccessibility | 分隔条可访问名称和数值文本 | `SplitterDraggerAccessibility` | - | - |
| lazy | 延迟渲染模式 | boolean | false | 5.23.0 |
| orientation | 布局方向 | `vertical` \| `horizontal` | `horizontal` | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| vertical | 排列方向，与 `orientation` 同时存在，以 `orientation` 优先 | boolean | false | - |

#### 事件 {#splitter-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| collapse | 展开-收起时回调 | (collapsed: boolean[], sizes: number[]) =&gt; void | 5.28.0 |
| resize | 面板大小变化回调 | (sizes: number[]) =&gt; void | - |
| resizeEnd | 拖拽结束回调 | (sizes: number[]) =&gt; void | - |
| resizeStart | 开始拖拽之前回调 | (sizes: number[]) =&gt; void | - |

#### 插槽 {#splitter-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| collapsibleIconEnd | 自定义折叠结束图标 | () =&gt; VueNode | - |
| collapsibleIconStart | 自定义折叠开始图标 | () =&gt; VueNode | - |
| draggerIcon | 自定义拖拽图标 | () =&gt; VueNode | 6.0.0 |

### SplitterPanel

#### 属性 {#splitter-panel-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| collapsible | 启用折叠 | boolean \| &#123; start?: boolean; end?: boolean; showCollapsibleIcon?: boolean \| 'auto' &#125; | false | 5.28.0 |
| defaultSize | 面板初始大小，支持像素和百分比 | number \| string | - | - |
| max | 最大阈值，支持像素和百分比 | number \| string | - | - |
| id | 面板元素 ID | `string` | - | - |
| min | 最小阈值，支持像素和百分比 | number \| string | - | - |
| resizable | 是否启用拉伸 | boolean | true | - |
| size | 受控面板大小，支持像素和百分比 | number \| string | - | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）

<ComponentTokenTable component="Splitter" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
