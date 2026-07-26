# Tabs

## When To Use {#when-to-use}

Antdv Next has 3 types of Tabs for different situations.

- Card Tabs: for managing too many closeable views.
- Normal Tabs: for functional aspects of a page.
- [Radio.Button](/components/radio/#radio-demo-radiobutton): for secondary tabs.

## Examples {#examples}

### Basic
Default activate first tab.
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
### Disabled
Disabled a tab.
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
### Centered
Centered tabs.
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
### Icon
The Tab with Icon.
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
### Indicator
Set `indicator` prop to custom indicator size and align.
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
### Slide
In order to fit in more tabs, they can slide left and right (or up and down).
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
### Extra content
You can add extra actions to the right or left or even both side of Tabs.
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
### Size
Large size tabs are usually used in page header, and small size could be used in Modal.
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
### Placement
Tab's placement: start, end, top or bottom. Will auto switch to `top` in mobile.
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
### Card type tab
Another type of Tabs, which doesn't support vertical mode.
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
### Add & close tab
Only card type Tabs support adding & closable. Use `closable={false}` to disable close.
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
### Customized trigger of new tab
Hide default plus icon, and bind event for customized trigger.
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
### Customized bar of tab
Use `renderTabBar` with a sticky container to pin the tab bar.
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
### Draggable Tabs
Use `renderTabBar` with drag support to reorder tabs.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Tabs by passing objects/functions through `classes` and `styles`.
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

### Property {#property}

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| activeKey | Current TabPane's key, support `v-model:active-key` | string | - | - |
| addIcon | Customize add icon, only works with `type="editable-card"` | VueNode | `<PlusOutlined />` | - |
| animated | Whether to change tabs with animation | boolean \| \{ inkBar: boolean, tabPane: boolean \} | \{ inkBar: true, tabPane: false \} | - |
| centered | Centers tabs | boolean | false | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function | TabsClassNamesType | - | - |
| defaultActiveKey | Initial active TabPane's key, if `activeKey` is not set | string | `The key of first tab` | - |
| hideAdd | Hide plus icon or not. Only works while `type="editable-card"` | boolean | false | - |
| indicator | Customize `size` and `align` of indicator | \{ size?: number \| (origin: number) => number; align?: `start` \| `center` \| `end` \} | - | - |
| items | Configure tab content | TabItemType[] | [] | - |
| more | Customize the collapse menu | MoreProps | \{ icon: `<EllipsisOutlined />`, trigger: 'hover' \} | - |
| moreIcon | Custom icon of the collapse menu | VueNode | `<EllipsisOutlined />` | - |
| removeIcon | The custom icon of remove, only works with `type="editable-card"` | VueNode | `<CloseOutlined />` | - |
| renderTabBar | Replace the TabBar | (ctx: \{ props: any; TabNavListComponent: any \}) => VueNode | - | - |
| size | Preset tab bar size | `large` \| `medium` \| `small` | `medium` | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | TabsStylesType | - | - |
| tabBarExtraContent | Extra content in tab bar | VueNode \| \{ left?: VueNode, right?: VueNode \} | - | - |
| tabBarGutter | The gap between tabs | number | - | - |
| tabBarStyle | Tab bar style object | CSSProperties | - | - |
| tabPlacement | Placement of tabs | `top` \| `end` \| `bottom` \| `start` | `top` | - |
| destroyOnHidden | Whether destroy inactive TabPane when change tab | boolean | false | - |
| type | Basic style of tabs | `line` \| `card` \| `editable-card` | `line` | - |

### TabItemType {#tabitemtype}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| closeIcon | Customize close icon in TabPane's head. Setting to `null` or `false` hides the close button | VueNode | - | - |
| destroyOnHidden | Whether destroy inactive TabPane when change tab | boolean | false | - |
| disabled | Set TabPane disabled | boolean | false | - |
| forceRender | Forced render of content in tabs, not lazy render after clicking on tabs | boolean | false | - |
| key | TabPane's key | string | - | - |
| label | Tab header text element | VueNode | - | - |
| icon | Tab header icon element | VueNode | - | - |
| content | Tab content element | VueNode | - | - |
| closable | Whether a close (x) button is visible, only works while `type="editable-card"` | boolean | true | - |

### MoreProps {#moreprops}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| icon | The custom icon | VueNode | - | - |
| DropdownProps | Dropdown props | DropdownProps | - | - |

### Events {#events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Callback executed when active tab is changed | (activeKey: string) => void | - |
| edit | Callback executed when tab is added or removed. Only works while `type="editable-card"` | (e: MouseEvent \| KeyboardEvent \| string, action: 'add' \| 'remove') => void | - |
| tabClick | Callback executed when tab is clicked | (key: string, event: MouseEvent) => void | - |
| tabScroll | Trigger when tab scroll | (\{ direction: `left` \| `right` \| `top` \| `bottom` \}) => void | - |

### Slots {#slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| addIcon | Customize add icon, only works with `type="editable-card"` | () => any | - |
| moreIcon | Custom collapse menu icon | () => any | - |
| removeIcon | The custom icon of remove, only works with `type="editable-card"` | () => any | - |
| labelRender | Custom label render | (args: \{ item: TabItemType; index: number \}) => any | - |
| contentRender | Custom content render | (args: \{ item: TabItemType; index: number \}) => any | - |
| renderTabBar | Replace the TabBar | (args: \{ props: any; TabNavListComponent: any \}) => any | - |
| rightExtra | Extra content on the right | () => any | - |
| leftExtra | Extra content on the left | () => any | - |

### Methods {#methods}

| Method | Description | Type | Version |
| --- | --- | --- | --- |
| nativeElement | Root element | any | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Tabs"></ComponentTokenTable>

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
