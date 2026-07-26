# Tabs

## 何时使用 {#when-to-use}

提供平级的区域将大块内容进行收纳和展现，保持界面整洁。

Antdv Next 依次提供了三级选项卡，分别用于不同的场景。

- 卡片式的页签，提供可关闭的样式，常用于容器顶部。
- 既可用于容器顶部，也可用于容器内部，是最通用的 Tabs。
- [Radio.Button](/components/radio-cn/#radio-demo-radiobutton) 可作为更次级的页签来使用。

## 示例 {#examples}

### 基本
默认选中第一项。
```vue
<script setup lang="ts">
import type { TabsProps } from '@sue/design-web-vue'

const items: TabsProps['items'] = [
  {
    key: '1',
    label: 'Tab 1',
    content: 'Content of Tab Pane 1',
  },
  {
    key: '2',
    label: 'Tab 2',
    content: 'Content of Tab Pane 2',
  },
  {
    key: '3',
    label: 'Tab 3',
    content: 'Content of Tab Pane 3',
  },
]
</script>

<template>
  <sue-tabs :items="items" />
</template>
```
### 禁用
禁用某一项。
```vue
<script setup lang="ts">
import type { TabsProps } from '@sue/design-web-vue'

const items: TabsProps['items'] = [
  {
    key: '1',
    label: 'Tab 1',
    content: 'Tab 1',
  },
  {
    key: '2',
    label: 'Tab 2',
    content: 'Tab 2',
    disabled: true,
  },
  {
    key: '3',
    label: 'Tab 3',
    content: 'Tab 3',
  },
]
</script>

<template>
  <sue-tabs default-active-key="1" :items="items" />
</template>
```
### 居中
标签居中展示。
```vue
<script setup lang="ts">
import type { TabsProps } from '@sue/design-web-vue'

const items: TabsProps['items'] = Array.from({ length: 3 }).map((_, i) => {
  const id = String(i + 1)
  return {
    key: id,
    label: `Tab ${id}`,
    content: `Content of Tab Pane ${id}`,
  }
})
</script>

<template>
  <sue-tabs centered :items="items" />
</template>
```
### 图标
有图标的标签。
```vue
<script setup lang="ts">
import type { TabsProps } from '@sue/design-web-vue'
import { AndroidOutlined, AppleOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const icons = [AppleOutlined, AndroidOutlined]

const items: TabsProps['items'] = icons.map((Icon, i) => {
  const id = String(i + 1)
  return {
    key: id,
    label: `Tab ${id}`,
    content: `Tab ${id}`,
    icon: () => h(Icon),
  }
})
</script>

<template>
  <sue-tabs default-active-key="2" :items="items" />
</template>
```
### 指示条
设置 `indicator` 属性，自定义指示条宽度和对齐方式。
```vue
<script setup lang="ts">
import type { TabsProps } from '@sue/design-web-vue'
import { ref } from 'vue'

const items: TabsProps['items'] = [
  { key: '1', label: 'Tab 1', content: 'Content of Tab Pane 1' },
  { key: '2', label: 'Tab 2', content: 'Content of Tab Pane 2' },
  { key: '3', label: 'Tab 3', content: 'Content of Tab Pane 3' },
]

type Align = 'start' | 'center' | 'end'

const alignValue = ref<Align>('center')

function onChange(key: string) {
  console.log(key)
}
</script>

<template>
  <div>
    <sue-segmented
      v-model:value="alignValue"
      style="margin-bottom: 8px;"
      :options="['start', 'center', 'end']"
    />
    <sue-tabs
      default-active-key="1"
      :items="items"
      :indicator="{ size: (origin: number) => origin - 20, align: alignValue }"
      @change="onChange"
    />
  </div>
</template>
```
### 滑动
可以左右、上下滑动，容纳更多标签。
```vue
<script setup lang="ts">
import { ref } from 'vue'

type TabPlacement = 'top' | 'left'

interface TabItem {
  key: string
  label: string
  content: string
  disabled?: boolean
}

const mode = ref<TabPlacement>('top')

const items: TabItem[] = Array.from({ length: 30 }, (_, i) => {
  const id = String(i)
  return {
    key: id,
    label: `Tab-${id}`,
    content: `Content of tab ${id}`,
    disabled: i === 28,
  }
})

const activeKey = ref('0')
</script>

<template>
  <div>
    <sue-radio-group v-model:value="mode" style="margin-bottom: 8px;">
      <sue-radio-button value="top">
        Horizontal
      </sue-radio-button>
      <sue-radio-button value="left">
        Vertical
      </sue-radio-button>
    </sue-radio-group>
    <sue-tabs
      v-model:active-key="activeKey"
      :tab-placement="mode"
      style="height: 220px;"
      :items="items"
    />
  </div>
</template>
```
### 附加内容
可以在页签两边添加附加操作。
```vue
<script setup lang="ts">
import type { TabsProps } from '@sue/design-web-vue'
import { computed, h, ref, resolveComponent } from 'vue'

type PositionType = 'left' | 'right'

const options = ['left', 'right']

const items: TabsProps['items'] = Array.from({ length: 3 }).map((_, i) => {
  const id = String(i + 1)
  return {
    key: id,
    label: `Tab ${id}`,
    content: `Content of tab ${id}`,
  }
})

const position = ref<PositionType[]>(['left', 'right'])

const slot = computed(() => {
  if (position.value.length === 0) {
    return null
  }
  const result: Record<string, boolean> = {}
  position.value.forEach((dir) => {
    result[dir] = true
  })
  return result
})

const extraContent = computed(() =>
  h(resolveComponent('sue-button') as any, null, { default: () => 'Extra Action' }),
)
</script>

<template>
  <div>
    <sue-tabs :items="items" :tab-bar-extra-content="extraContent" />
    <br>
    <br>
    <br>
    <div>You can also specify its direction or both side</div>
    <sue-divider />
    <sue-checkbox-group v-model:value="position" :options="options" />
    <br>
    <br>
    <sue-tabs :items="items">
      <template v-if="slot?.left" #leftExtra>
        <sue-button class="tabs-extrsue-demo-button">
          Left Extra Action
        </sue-button>
      </template>
      <template v-if="slot?.right" #rightExtra>
        <sue-button>Right Extra Action</sue-button>
      </template>
    </sue-tabs>
  </div>
</template>

<style scoped>
.tabs-extra-demo-button {
  margin-inline-end: 16px;
}

.sue-row-rtl .tabs-extra-demo-button {
  margin-inline-end: 0;
  margin-inline-start: 16px;
}
</style>
```
### 大小
大号页签用在页头区域，小号用在弹出框等较狭窄的容器内。
```vue
<script setup lang="ts">
import { ref } from 'vue'

type TabSize = 'small' | 'medium' | 'large'

interface TabItem {
  key: string
  label: string
  content: string
}

const size = ref<TabSize>('small')
const activeKey = ref('1')
const items = ref<TabItem[]>([
  { key: '1', label: 'Tab 1', content: 'Content of editable tab 1' },
  { key: '2', label: 'Tab 2', content: 'Content of editable tab 2' },
  { key: '3', label: 'Tab 3', content: 'Content of editable tab 3' },
])

const staticItems: TabItem[] = Array.from({ length: 3 }).map((_, i) => {
  const id = String(i + 1)
  return {
    key: id,
    label: `Tab ${id}`,
    content: `Content of tab ${id}`,
  }
})

const cardItems: TabItem[] = Array.from({ length: 3 }).map((_, i) => {
  const id = String(i + 1)
  return {
    key: id,
    label: `Card Tab ${id}`,
    content: `Content of card tab ${id}`,
  }
})

function add() {
  const newKey = String(items.value.length + 1)
  items.value.push({
    key: newKey,
    label: `Tab ${newKey}`,
    content: `Content of editable tab ${newKey}`,
  })
  activeKey.value = newKey
}

function remove(targetKey: string) {
  const targetIndex = items.value.findIndex(item => item.key === targetKey)
  const newItems = items.value.filter(item => item.key !== targetKey)

  if (newItems.length && targetKey === activeKey.value) {
    const newIndex = targetIndex === newItems.length ? targetIndex - 1 : targetIndex
    activeKey.value = newItems[newIndex]?.key ?? newItems[0]?.key ?? '1'
  }

  items.value = newItems
}

function onEdit(targetKey: string | MouseEvent | KeyboardEvent, action: 'add' | 'remove') {
  if (action === 'add') {
    add()
  }
  else if (typeof targetKey === 'string') {
    remove(targetKey)
  }
}
</script>

<template>
  <div>
    <sue-radio-group v-model:value="size" style="margin-bottom: 16px;">
      <sue-radio-button value="small">
        Small
      </sue-radio-button>
      <sue-radio-button value="medium">
        Middle
      </sue-radio-button>
      <sue-radio-button value="large">
        Large
      </sue-radio-button>
    </sue-radio-group>
    <sue-tabs
      default-active-key="1"
      :size="size"
      style="margin-bottom: 32px;"
      :items="staticItems"
    />
    <sue-tabs
      default-active-key="1"
      type="card"
      :size="size"
      style="margin-bottom: 32px;"
      :items="cardItems"
    />
    <sue-tabs
      v-model:active-key="activeKey"
      type="editable-card"
      :size="size"
      :items="items"
      @edit="onEdit"
    />
  </div>
</template>
```
### 位置
有四个位置，`tabPlacement="start|end|top|bottom"`。在移动端下，`start|end` 会自动切换成 `top`。
```vue
<script setup lang="ts">
import { ref } from 'vue'

type TabPlacement = 'top' | 'bottom' | 'start' | 'end'

interface TabItem {
  key: string
  label: string
  content: string
}

const tabPlacement = ref<TabPlacement>('start')

const items: TabItem[] = Array.from({ length: 3 }).map((_, i) => {
  const id = String(i + 1)
  return {
    key: id,
    label: `Tab ${id}`,
    content: `Content of Tab ${id}`,
  }
})
</script>

<template>
  <sue-space style="margin-bottom: 24px;">
    Tab placement:
    <sue-radio-group v-model:value="tabPlacement">
      <sue-radio-button value="top">
        top
      </sue-radio-button>
      <sue-radio-button value="bottom">
        bottom
      </sue-radio-button>
      <sue-radio-button value="start">
        start
      </sue-radio-button>
      <sue-radio-button value="end">
        end
      </sue-radio-button>
    </sue-radio-group>
  </sue-space>
  <sue-tabs :tab-placement="tabPlacement" :items="items" />
</template>
```
### 卡片式页签
另一种样式的页签，不提供对应的垂直样式。
```vue
<script setup lang="ts">
import type { TabsProps } from '@sue/design-web-vue'

function onChange(key: string) {
  console.log(key)
}

const items: TabsProps['items'] = Array.from({ length: 3 }).map((_, i) => {
  const id = String(i + 1)
  return {
    key: id,
    label: `Tab ${id}`,
    content: `Content of Tab Pane ${id}`,
  }
})
</script>

<template>
  <sue-tabs default-active-key="1" type="card" :items="items" @change="onChange" />
</template>
```
### 新增和关闭页签
只有卡片样式的页签支持新增和关闭选项。使用 `closable={false}` 禁止关闭。
```vue
<script setup lang="ts">
import { ref } from 'vue'

interface TabItem {
  key: string
  label: string
  content: string
  closable?: boolean
}

const initialItems: TabItem[] = [
  { key: '1', label: 'Tab 1', content: 'Content of Tab 1' },
  { key: '2', label: 'Tab 2', content: 'Content of Tab 2' },
  { key: '3', label: 'Tab 3', content: 'Content of Tab 3', closable: false },
]

const activeKey = ref(initialItems[0]?.key ?? '1')
const items = ref<TabItem[]>([...initialItems])
let newTabIndex = 0

function onChange(newActiveKey: string) {
  activeKey.value = newActiveKey
}

function add() {
  const newActiveKey = `newTab${newTabIndex++}`
  items.value = [...items.value, { key: newActiveKey, label: 'New Tab', content: 'Content of new Tab' }]
  activeKey.value = newActiveKey
}

function remove(targetKey: string) {
  let newActiveKey = activeKey.value
  let lastIndex = -1
  items.value.forEach((item, i) => {
    if (item.key === targetKey) {
      lastIndex = i - 1
    }
  })
  const newPanes = items.value.filter(item => item.key !== targetKey)
  if (newPanes.length && newActiveKey === targetKey) {
    if (lastIndex >= 0 && newPanes[lastIndex]) {
      newActiveKey = newPanes[lastIndex]!.key!
    }
    else if (newPanes[0]) {
      newActiveKey = newPanes[0]!.key!
    }
  }
  items.value = newPanes
  activeKey.value = newActiveKey
}

function onEdit(targetKey: string | MouseEvent | KeyboardEvent, action: 'add' | 'remove') {
  if (action === 'add') {
    add()
  }
  else {
    remove(targetKey as string)
  }
}
</script>

<template>
  <sue-tabs
    v-model:active-key="activeKey"
    type="editable-card"
    :items="items"
    @change="onChange"
    @edit="onEdit"
  />
</template>
```
### 自定义新增页签触发器
隐藏默认的页签增加图标，给自定义触发器绑定事件。
```vue
<script setup lang="ts">
import { ref } from 'vue'

interface TabItem {
  key: string
  label: string
  content: string
}

const defaultPanes: TabItem[] = Array.from({ length: 2 }).map((_, index) => {
  const id = String(index + 1)
  return {
    key: id,
    label: `Tab ${id}`,
    content: `Content of Tab Pane ${index + 1}`,
  }
})

const activeKey = ref(defaultPanes[0]?.key ?? '1')
const items = ref<TabItem[]>([...defaultPanes])
let newTabIndex = 0

function onChange(key: string) {
  activeKey.value = key
}

function add() {
  const newActiveKey = `newTab${newTabIndex++}`
  items.value = [...items.value, { key: newActiveKey, label: 'New Tab', content: 'New Tab Pane' }]
  activeKey.value = newActiveKey
}

function remove(targetKey: string) {
  const targetIndex = items.value.findIndex(pane => pane.key === targetKey)
  const newPanes = items.value.filter(pane => pane.key !== targetKey)
  if (newPanes.length && targetKey === activeKey.value) {
    const nextPane = newPanes[targetIndex === newPanes.length ? targetIndex - 1 : targetIndex]
    if (nextPane) {
      activeKey.value = nextPane.key
    }
  }
  items.value = newPanes
}

function onEdit(targetKey: string | MouseEvent | KeyboardEvent, action: 'add' | 'remove') {
  if (action === 'add') {
    add()
  }
  else {
    remove(targetKey as string)
  }
}
</script>

<template>
  <div>
    <div style="margin-bottom: 16px;">
      <sue-button @click="add">
        ADD
      </sue-button>
    </div>
    <sue-tabs
      v-model:active-key="activeKey"
      type="editable-card"
      hide-add
      :items="items"
      @change="onChange"
      @edit="onEdit"
    />
  </div>
</template>
```
### 自定义页签头
使用 `renderTabBar` 配合吸顶容器实现固定页签头。
```vue
<script setup lang="ts">
import { theme } from '@sue/design-web-vue'
import { ref } from 'vue'

interface TabItem {
  key: string
  label: string
  content: string
  style?: Record<string, any>
}

const items: TabItem[] = Array.from({ length: 3 }).map((_, i) => {
  const id = String(i + 1)
  return {
    key: id,
    label: `Tab ${id}`,
    content: `Content of Tab Pane ${id}`,
    style: i === 0 ? { height: '200px' } : undefined,
  }
})

const { token } = theme.useToken()
const activeKey = ref('1')
</script>

<template>
  <sue-tabs v-model:active-key="activeKey" :items="items">
    <template #renderTabBar="{ TabNavListComponent, props }">
      <div
        style="position: sticky; top: 64px; z-index: 1;"
        :style="{ background: token.colorBgContainer }"
      >
        <component :is="TabNavListComponent" v-bind="props" />
      </div>
    </template>
  </sue-tabs>
</template>
```
### 可拖拽标签
使用 `renderTabBar` 结合拖拽能力实现标签可排序。
```vue
<script setup lang="ts">
import type { TabsProps } from '@sue/design-web-vue'
import { ref } from 'vue'

type TabItem = NonNullable<TabsProps['items']>[number]

const items = ref<TabItem[]>([
  { key: '1', label: 'Tab 1', content: 'Content of Tab Pane 1' },
  { key: '2', label: 'Tab 2', content: 'Content of Tab Pane 2' },
  { key: '3', label: 'Tab 3', content: 'Content of Tab Pane 3' },
])

const draggingKey = ref<string | null>(null)

function getNodeKey(node: any) {
  return String(node?.props?.['data-node-key'] ?? '')
}

function handleDragStart(key: string, event: DragEvent) {
  if (!key) {
    return
  }
  draggingKey.value = key
  event.dataTransfer?.setData('text/plain', key)
  event.dataTransfer?.setDragImage?.(event.currentTarget as Element, 0, 0)
}

function handleDragEnd() {
  draggingKey.value = null
}

function handleDrop(overKey: string, event: DragEvent) {
  const activeKey = event.dataTransfer?.getData('text/plain')
  if (!activeKey || !overKey || activeKey === overKey) {
    return
  }
  const activeIndex = items.value.findIndex(item => String(item.key) === activeKey)
  const overIndex = items.value.findIndex(item => String(item.key) === overKey)
  if (activeIndex < 0 || overIndex < 0) {
    return
  }
  const next = items.value.slice()
  const [moved] = next.splice(activeIndex, 1)
  if (!moved) {
    return
  }
  next.splice(overIndex, 0, moved)
  items.value = next
}
</script>

<template>
  <sue-tabs :items="items" :styles="{ item: { cursor: 'move' } }">
    <template #renderTabBar="{ TabNavListComponent, props }">
      <component :is="TabNavListComponent" v-bind="props">
        <template #default="node">
          <div
            class="draggable-tab" :class="{ 'draggable-tab--dragging': draggingKey === getNodeKey(node) }"
            draggable="true" @dragstart="(event) => handleDragStart(getNodeKey(node), event)" @dragover.prevent
            @drop="(event) => handleDrop(getNodeKey(node), event)" @dragend="handleDragEnd"
          >
            <component :is="node" />
          </div>
        </template>
      </component>
    </template>
  </sue-tabs>
</template>

<style>
.draggable-tab {
  margin-left: var(--sue-tabs-horizontal-item-gutter);
}

.draggable-tab:first-child {
  margin-left: 0;
}

.draggable-tab--dragging {
  opacity: 0.6;
}
</style>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Tabs 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { TabsProps } from '@sue/design-web-vue'

const items: TabsProps['items'] = [
  { key: '1', label: 'Tab 1', content: 'Content of Tab Pane 1' },
  { key: '2', label: 'Tab 2', content: 'Content of Tab Pane 2' },
  { key: '3', label: 'Tab 3', content: 'Content of Tab Pane 3' },
]

const classes: TabsProps['classes'] = {
  root: 'custom-tabs-root',
}

const stylesObject: TabsProps['styles'] = {
  root: { borderWidth: '2px', borderStyle: 'dashed', padding: '16px', marginBottom: '10px' },
  header: { backgroundColor: 'rgba(245,245,245,0.5)' },
  item: { fontWeight: 'bold', color: '#1890ff', padding: `6px 10px` },
  indicator: { backgroundColor: 'rgba(255,77,79, 0.3)', height: '4px' },
  content: { backgroundColor: 'rgba(230,247,255,0.8)', padding: '16px' },
}

const stylesFn: TabsProps['styles'] = (info) => {
  if (info.props.type === 'card') {
    return {
      root: { backgroundColor: 'rgba(250,250,250, 0.8)', borderColor: '#d9d9d9' },
      header: { textAlign: 'start' },
    } satisfies TabsProps['styles']
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-tabs :items="items" :classes="classes" :styles="stylesObject" />
    <sue-tabs type="card" :items="items" :classes="classes" :styles="stylesFn" />
  </sue-flex>
</template>

<style>
.custom-tabs-root {
  border-width: 2px;
  border-style: dashed;
  padding: 16px;
  margin-bottom: 10px;
}
</style>
```

## API

### 属性 {#property}

通用属性参考：[通用属性](/docs/vue/common-props)

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| activeKey | 当前激活 tab 面板的 key，支持 `v-model:active-key` | string | - | - |
| addIcon | 自定义添加按钮，设置 `type="editable-card"` 时有效 | VueNode | `<PlusOutlined />` | - |
| animated | 是否使用动画切换 Tabs | boolean \| \{ inkBar: boolean, tabPane: boolean \} | \{ inkBar: true, tabPane: false \} | - |
| centered | 标签居中展示 | boolean | false | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | TabsClassNamesType | - | - |
| defaultActiveKey | 初始化选中面板的 key，如果没有设置 activeKey | string | `第一个面板的 key` | - |
| hideAdd | 是否隐藏加号图标，在 `type="editable-card"` 时有效 | boolean | false | - |
| indicator | 自定义指示条的长度和对齐方式 | \{ size?: number \| (origin: number) => number; align?: `start` \| `center` \| `end` \} | - | - |
| items | 配置选项卡内容 | TabItemType[] | [] | - |
| more | 自定义折叠菜单属性 | MoreProps | \{ icon: `<EllipsisOutlined />`, trigger: 'hover' \} | - |
| moreIcon | 自定义折叠图标 | VueNode | `<EllipsisOutlined />` | - |
| removeIcon | 自定义删除按钮，设置 `type="editable-card"` 时有效 | VueNode | `<CloseOutlined />` | - |
| renderTabBar | 替换 TabBar，用于二次封装标签头 | (ctx: \{ props: any; TabNavListComponent: any \}) => VueNode | - | - |
| size | 大小，提供 `large` `medium` 和 `small` 三种大小 | `large` \| `medium` \| `small` | `medium` | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | TabsStylesType | - | - |
| tabBarExtraContent | tab bar 上额外的元素 | VueNode \| \{ left?: VueNode, right?: VueNode \} | - | - |
| tabBarGutter | tabs 之间的间隙 | number | - | - |
| tabBarStyle | tab bar 的样式对象 | CSSProperties | - | - |
| tabPlacement | 页签位置，可选值有 `top` `end` `bottom` `start` | `top` \| `end` \| `bottom` \| `start` | `top` | - |
| destroyOnHidden | 被隐藏时是否销毁 DOM 结构 | boolean | false | - |
| type | 页签的基本样式，可选 `line`、`card` `editable-card` 类型 | `line` \| `card` \| `editable-card` | `line` | - |

### TabItemType {#tabitemtype}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| closeIcon | 自定义关闭图标，设置为 `null` 或 `false` 时隐藏关闭按钮 | VueNode | - | - |
| destroyOnHidden | 被隐藏时是否销毁 DOM 结构 | boolean | false | - |
| disabled | 禁用某一项 | boolean | false | - |
| forceRender | 被隐藏时是否渲染 DOM 结构 | boolean | false | - |
| key | 对应 activeKey | string | - | - |
| label | 选项卡头部文字元素 | VueNode | - | - |
| icon | 选项卡头部图标元素 | VueNode | - | - |
| content | 选项卡内容元素 | VueNode | - | - |
| closable | 是否显示选项卡的关闭按钮，在 `type="editable-card"` 时有效 | boolean | true | - |

### MoreProps {#moreprops}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| icon | 自定义折叠图标 | VueNode | - | - |
| DropdownProps | Dropdown 属性 | DropdownProps | - | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 切换面板的回调 | (activeKey: string) => void | - |
| edit | 新增和删除页签的回调，在 `type="editable-card"` 时有效 | (e: MouseEvent \| KeyboardEvent \| string, action: 'add' \| 'remove') => void | - |
| tabClick | tab 被点击的回调 | (key: string, event: MouseEvent) => void | - |
| tabScroll | tab 滚动时触发 | (\{ direction: `left` \| `right` \| `top` \| `bottom` \}) => void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| addIcon | 自定义添加按钮，设置 `type="editable-card"` 时有效 | () => any | - |
| moreIcon | 自定义折叠图标 | () => any | - |
| removeIcon | 自定义删除按钮，设置 `type="editable-card"` 时有效 | () => any | - |
| labelRender | 自定义标签头 | (args: \{ item: TabItemType; index: number \}) => any | - |
| contentRender | 自定义内容 | (args: \{ item: TabItemType; index: number \}) => any | - |
| renderTabBar | 替换 TabBar | (args: \{ props: any; TabNavListComponent: any \}) => any | - |
| rightExtra | 右侧附加内容 | () => any | - |
| leftExtra | 左侧附加内容 | () => any | - |

### 方法 {#methods}

| 方法 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| nativeElement | 根节点 | any | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Tabs"></ComponentTokenTable>

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
