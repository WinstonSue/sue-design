# Transfer

## 何时使用 {#when-to-use}

- 需要在多个可选项中进行多选时。
- 比起 Select 和 TreeSelect，穿梭框占据更大的空间，可以展示可选项的更多信息。

穿梭选择框用直观的方式在两栏中移动元素，完成选择行为。

选择一个或以上的选项后，点击对应的方向键，可以把选中的选项移动到另一栏。其中，左边一栏为 `source`，右边一栏为 `target`，API 的设计也反映了这两个概念。

> 注意：穿梭框组件只支持受控使用，不支持非受控模式。

## 示例 {#examples}

### 基本用法
最基本的用法，展示了 `dataSource`、`targetKeys`、每行的渲染函数 `render` 以及回调函数 `change` `selectChange` `scroll` 的用法。
```vue
<script setup lang="ts">
import type { TransferEmits, TransferProps } from '@sue/design-web-vue'
import { ref } from 'vue'

interface RecordType {
  key: string
  title: string
  description: string
}

const mockData = Array.from({ length: 20 }).map<RecordType>((_, i) => ({
  key: i.toString(),
  title: `content${i + 1}`,
  description: `description of content${i + 1}`,
}))

const initialTargetKeys = mockData.filter(item => Number(item.key) > 10).map(item => item.key)

const targetKeys = ref<TransferProps['targetKeys']>(initialTargetKeys)
const selectedKeys = ref<TransferProps['targetKeys']>([])

const handleChange: TransferEmits['change'] = (nextTargetKeys, direction, moveKeys) => {
  console.log('targetKeys:', nextTargetKeys)
  console.log('direction:', direction)
  console.log('moveKeys:', moveKeys)
  targetKeys.value = nextTargetKeys
}

const handleSelectChange: TransferEmits['selectChange'] = (sourceSelectedKeys, targetSelectedKeys) => {
  console.log('sourceSelectedKeys:', sourceSelectedKeys)
  console.log('targetSelectedKeys:', targetSelectedKeys)
  selectedKeys.value = [...sourceSelectedKeys, ...targetSelectedKeys]
}

const handleScroll: TransferEmits['scroll'] = (direction, e) => {
  console.log('direction:', direction)
  console.log('target:', (e.target as HTMLElement | null)?.className)
}
</script>

<template>
  <sue-transfer
    v-model:target-keys="targetKeys"
    v-model:selected-keys="selectedKeys"
    :data-source="mockData"
    :titles="['Source', 'Target']"
    :render="(item: RecordType) => item.title"
    @change="handleChange"
    @select-change="handleSelectChange"
    @scroll="handleScroll"
  />
</template>
```
### 单向样式
通过 `oneWay` 将 Transfer 转为单向样式。
```vue
<script setup lang="ts">
import type { TransferEmits } from '@sue/design-web-vue'
import { ref } from 'vue'

interface RecordType {
  key: string
  title: string
  description: string
  disabled: boolean
}

const mockData = Array.from({ length: 20 }).map<RecordType>((_, i) => ({
  key: i.toString(),
  title: `content${i + 1}`,
  description: `description of content${i + 1}`,
  disabled: i % 3 < 1,
}))

const oriTargetKeys = mockData.filter(item => Number(item.key) % 3 > 1).map(item => item.key)

const targetKeys = ref(oriTargetKeys)
const selectedKeys = ref<string[]>([])
const disabled = ref(false)

const handleChange: TransferEmits['change'] = (newTargetKeys, direction, moveKeys) => {
  targetKeys.value = newTargetKeys
  console.log('targetKeys: ', newTargetKeys)
  console.log('direction: ', direction)
  console.log('moveKeys: ', moveKeys)
}

const handleSelectChange: TransferEmits['selectChange'] = (sourceSelectedKeys, targetSelectedKeys) => {
  selectedKeys.value = [...sourceSelectedKeys, ...targetSelectedKeys] as string[]
  console.log('sourceSelectedKeys: ', sourceSelectedKeys)
  console.log('targetSelectedKeys: ', targetSelectedKeys)
}

const handleScroll: TransferEmits['scroll'] = (direction, e) => {
  console.log('direction:', direction)
  console.log('target:', (e.target as HTMLElement | null)?.className)
}
</script>

<template>
  <div>
    <sue-transfer
      v-model:target-keys="targetKeys"
      v-model:selected-keys="selectedKeys"
      :data-source="mockData"
      :titles="['Source', 'Target']"
      :render="(item: RecordType) => item.title"
      :disabled="disabled"
      one-way
      @change="handleChange"
      @select-change="handleSelectChange"
      @scroll="handleScroll"
    />
    <sue-switch
      v-model:checked="disabled"
      checked-children="disabled"
      un-checked-children="disabled"
      style="margin-top: 16px"
    />
  </div>
</template>
```
### 带搜索框
带搜索框的穿梭框，可以自定义搜索函数。
```vue
<script setup lang="ts">
import type { TransferEmits, TransferProps } from '@sue/design-web-vue'
import { onMounted, ref } from 'vue'

interface RecordType {
  key: string
  title: string
  description: string
  chosen: boolean
}

const mockData = ref<RecordType[]>([])
const targetKeys = ref<TransferProps['targetKeys']>([])

function getMock() {
  const tempTargetKeys: string[] = []
  const tempMockData: RecordType[] = []
  for (let i = 0; i < 20; i++) {
    const data = {
      key: i.toString(),
      title: `content${i + 1}`,
      description: `description of content${i + 1}`,
      chosen: i % 2 === 0,
    }
    if (data.chosen) {
      tempTargetKeys.push(data.key)
    }
    tempMockData.push(data)
  }
  mockData.value = tempMockData
  targetKeys.value = tempTargetKeys
}

onMounted(() => {
  getMock()
})

function filterOption(inputValue: string, option: RecordType) {
  return option.description.includes(inputValue)
}

const handleChange: TransferEmits['change'] = (newTargetKeys) => {
  targetKeys.value = newTargetKeys
}

const handleSearch: TransferEmits['search'] = (direction, value) => {
  console.log('search:', direction, value)
}
</script>

<template>
  <sue-transfer
    v-model:target-keys="targetKeys"
    :data-source="mockData"
    show-search
    :filter-option="filterOption"
    :render="(item: RecordType) => item.title"
    @change="handleChange"
    @search="handleSearch"
  />
</template>
```
### 高级用法
穿梭框高级用法，可配置操作文案，可定制宽高，可对底部进行自定义渲染。
```vue
<script setup lang="ts">
import type { TransferEmits, TransferProps } from '@sue/design-web-vue'
import { onMounted, ref } from 'vue'

interface RecordType {
  key: string
  title: string
  description: string
  chosen: boolean
}

const mockData = ref<RecordType[]>([])
const targetKeys = ref<TransferProps['targetKeys']>([])

function getMock() {
  const tempTargetKeys: string[] = []
  const tempMockData: RecordType[] = []
  for (let i = 0; i < 20; i++) {
    const data = {
      key: i.toString(),
      title: `content${i + 1}`,
      description: `description of content${i + 1}`,
      chosen: i % 2 === 0,
    }
    if (data.chosen) {
      tempTargetKeys.push(data.key)
    }
    tempMockData.push(data)
  }
  mockData.value = tempMockData
  targetKeys.value = tempTargetKeys
}

onMounted(() => {
  getMock()
})

const handleChange: TransferEmits['change'] = (newTargetKeys) => {
  targetKeys.value = newTargetKeys
}

const panelStyles: TransferProps['styles'] = {
  section: {
    width: 250,
    height: 300,
  },
}
</script>

<template>
  <sue-transfer
    v-model:target-keys="targetKeys"
    :data-source="mockData"
    show-search
    :styles="panelStyles"
    :actions="['to right', 'to left']"
    :render="(item: RecordType) => `${item.title}-${item.description}`"
    @change="handleChange"
  >
    <template #footer="{ info }">
      <sue-button
        v-if="info?.direction === 'left'"
        size="small"
        style="display: flex; margin: 8px; margin-inline-end: auto"
        @click="getMock"
      >
        Left button reload
      </sue-button>
      <sue-button
        v-else
        size="small"
        style="display: flex; margin: 8px; margin-inline-start: auto"
        @click="getMock"
      >
        Right button reload
      </sue-button>
    </template>
  </sue-transfer>
</template>
```
### 自定义渲染
自定义渲染每一个 Transfer Item，可用于渲染复杂数据。
```vue
<script setup lang="ts">
import type { TransferEmits, TransferProps } from '@sue/design-web-vue'
import { h, onMounted, ref } from 'vue'

interface RecordType {
  key: string
  title: string
  description: string
  chosen: boolean
}

const mockData = ref<RecordType[]>([])
const targetKeys = ref<TransferProps['targetKeys']>([])

function getMock() {
  const tempTargetKeys: string[] = []
  const tempMockData: RecordType[] = []
  for (let i = 0; i < 20; i++) {
    const data = {
      key: i.toString(),
      title: `content${i + 1}`,
      description: `description of content${i + 1}`,
      chosen: i % 2 === 0,
    }
    if (data.chosen) {
      tempTargetKeys.push(data.key)
    }
    tempMockData.push(data)
  }
  mockData.value = tempMockData
  targetKeys.value = tempTargetKeys
}

onMounted(() => {
  getMock()
})

const handleChange: TransferEmits['change'] = (newTargetKeys, direction, moveKeys) => {
  console.log(newTargetKeys, direction, moveKeys)
  targetKeys.value = newTargetKeys
}

function renderItem(item: RecordType) {
  const customLabel = h('span', { class: 'transfer-custom-item' }, `${item.title} - ${item.description}`)
  return {
    label: customLabel,
    value: item.title,
  }
}

const panelStyles: TransferProps['styles'] = {
  section: {
    width: '300px',
    height: '300px',
  },
}
</script>

<template>
  <sue-transfer
    v-model:target-keys="targetKeys"
    :data-source="mockData"
    :styles="panelStyles"
    :render="renderItem"
    @change="handleChange"
  />
</template>

<style scoped>
.transfer-custom-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
</style>
```
### 自定义操作
使用 `actions` 属性可以自定义操作按钮。

当 `actions` 传入字符串数组时，会使用默认的 Button 组件，并将字符串作为按钮文本。

当 `actions` 传入 VueNode 数组时，会直接使用这些元素作为操作按钮，这样你可以使用自定义的按钮组件，如本例中的带有加载状态的按钮。

注意：

1. 当使用自定义按钮时，Transfer 组件会自动处理按钮的禁用状态和点击事件。
2. 你可以在自定义按钮上添加 `disabled` 属性来控制按钮的禁用状态。
3. 你可以在自定义按钮上添加 `onClick` 事件处理函数，它会与 Transfer 组件的内部处理函数合并执行。
```vue
<script setup lang="ts">
import type { TransferEmits } from '@sue/design-web-vue'
import { DoubleLeftOutlined, DoubleRightOutlined } from '@sue/design-web-vue'
import { Button, message } from '@sue/design-web-vue'
import { computed, h, ref } from 'vue'

interface RecordType {
  key: string
  title: string
  description: string
}

const mockData = Array.from({ length: 20 }).map<RecordType>((_, i) => ({
  key: i.toString(),
  title: `Content ${i + 1}`,
  description: `Description ${i + 1}`,
}))

const initialTargetKeys = mockData.filter(item => Number(item.key) > 10).map(item => item.key)

const targetKeys = ref<string[]>(initialTargetKeys)
const selectedKeys = ref<string[]>([])
const loadingRight = ref(false)
const loadingLeft = ref(false)

const handleChange: TransferEmits['change'] = (newTargetKeys, direction, moveKeys) => {
  targetKeys.value = newTargetKeys as string[]

  if (direction === 'right') {
    loadingRight.value = true
    setTimeout(() => {
      loadingRight.value = false
      message.success(`Successfully added ${moveKeys.length} items to the right`)
    }, 1000)
  }
  else {
    loadingLeft.value = true
    setTimeout(() => {
      loadingLeft.value = false
      message.success(`Successfully added ${moveKeys.length} items to the left`)
    }, 1000)
  }
}

const handleSelectChange: TransferEmits['selectChange'] = (sourceSelectedKeys, targetSelectedKeys) => {
  selectedKeys.value = [...sourceSelectedKeys, ...targetSelectedKeys] as string[]
}

const rightButtonDisabled = computed(() =>
  selectedKeys.value.length === 0 || selectedKeys.value.every(key => targetKeys.value.includes(key)),
)

const leftButtonDisabled = computed(() =>
  selectedKeys.value.length === 0 || selectedKeys.value.every(key => !targetKeys.value.includes(key)),
)

function handleRightButtonClick(event: MouseEvent) {
  console.log('Right button clicked', event)
}

function handleLeftButtonClick(event: MouseEvent) {
  console.log('Left button clicked', event)
}

const actions = computed(() => [
  h(
    Button,
    {
      type: 'primary',
      icon: h(DoubleRightOutlined),
      loading: loadingRight.value,
      disabled: rightButtonDisabled.value,
      onClick: handleRightButtonClick,
    },
    { default: () => 'Move To Right' },
  ),
  h(
    Button,
    {
      type: 'primary',
      icon: h(DoubleLeftOutlined),
      loading: loadingLeft.value,
      disabled: leftButtonDisabled.value,
      onClick: handleLeftButtonClick,
    },
    { default: () => 'Move To Left' },
  ),
])
</script>

<template>
  <sue-transfer
    v-model:target-keys="targetKeys"
    v-model:selected-keys="selectedKeys"
    :data-source="mockData"
    :actions="actions"
    :render="(item: RecordType) => item.title"
    @change="handleChange"
    @select-change="handleSelectChange"
  />
</template>
```
### 分页
大数据下使用分页。
```vue
<script setup lang="ts">
import type { TransferEmits } from '@sue/design-web-vue'
import { onMounted, ref } from 'vue'

interface RecordType {
  key: string
  title: string
  description: string
  chosen: boolean
}

const oneWay = ref(false)
const mockData = ref<RecordType[]>([])
const targetKeys = ref<string[]>([])

onMounted(() => {
  const newTargetKeys: string[] = []
  const newMockData: RecordType[] = []
  for (let i = 0; i < 2000; i++) {
    const data = {
      key: i.toString(),
      title: `content${i + 1}`,
      description: `description of content${i + 1}`,
      chosen: i % 2 === 0,
    }
    if (data.chosen) {
      newTargetKeys.push(data.key)
    }
    newMockData.push(data)
  }
  targetKeys.value = newTargetKeys
  mockData.value = newMockData
})

const handleChange: TransferEmits['change'] = (newTargetKeys, direction, moveKeys) => {
  console.log(newTargetKeys, direction, moveKeys)
  targetKeys.value = newTargetKeys
}
</script>

<template>
  <div>
    <sue-transfer
      v-model:target-keys="targetKeys"
      :data-source="mockData"
      :render="(item: RecordType) => item.title"
      :one-way="oneWay"
      pagination
      @change="handleChange"
    />
    <sue-switch
      v-model:checked="oneWay"
      checked-children="one way"
      un-checked-children="one way"
      style="margin-top: 16px"
    />
  </div>
</template>
```
### 表格穿梭框
使用 Table 组件作为自定义渲染列表。
```vue
<script setup lang="ts">
import type { TableProps, TransferEmits, TransferProps } from '@sue/design-web-vue'
import { Table } from '@sue/design-web-vue'
import { ref } from 'vue'

interface DataType {
  key: string
  title: string
  description: string
  tag: string
  disabled?: boolean
}

const mockTags = ['cat', 'dog', 'bird'] as const

const mockData: DataType[] = Array.from({ length: 20 }, (_, i) => ({
  key: String(i),
  title: `content${i + 1}`,
  description: `description of content${i + 1}`,
  tag: mockTags[i % 3]!,
}))

const targetKeys = ref<string[]>([])

const interactionEnabled = ref(false)

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'title', key: 'title' },
  { title: 'Tag', dataIndex: 'tag', key: 'tag' },
  { title: 'Description', dataIndex: 'description', key: 'description' },
]

const filterOption: NonNullable<TransferProps['filterOption']> = (input: string, item: DataType) => {
  const q = input.trim().toLowerCase()
  if (!q)
    return true
  return item.title!.toLowerCase().includes(q)
}

const handleChange: TransferEmits['change'] = (keys) => {
  targetKeys.value = keys as string[]
}

const panelStyles: TransferProps['styles'] = {
  section: {
    width: 420,
    minHeight: 520,
  },
}

const tablePagination: TableProps['pagination'] = {
  pageSize: 10,
  showSizeChanger: false,
  hideOnSinglePage: false,
}

interface ListSlotProps {
  direction: 'left' | 'right'
  disabled: boolean
  filteredItems: DataType[]
  selectedKeys: string[]
  onItemSelect: (key: string, selected: boolean) => void
  onItemSelectAll: (keys: string[], checkAll: boolean | 'replace') => void
}

function tableRowSelection(slot: ListSlotProps): TableProps['rowSelection'] {
  return {
    getCheckboxProps: record => ({
      disabled: slot.disabled || Boolean((record as DataType).disabled),
    }),
    onChange: (selectedRowKeys) => {
      slot.onItemSelectAll(selectedRowKeys as string[], 'replace')
    },
    selectedRowKeys: slot.selectedKeys,
    selections: [Table.SELECTION_ALL, Table.SELECTION_INVERT, Table.SELECTION_NONE],
  }
}

function tableOnRow(slot: ListSlotProps): TableProps['onRow'] {
  return (record) => {
    const row = record as DataType
    return {
      onClick: (e: MouseEvent) => {
        if (slot.disabled || row.disabled)
          return
        const el = e.target as HTMLElement | null
        if (!el)
          return
        if (el.closest('.sue-table-selection-column'))
          return
        const key = row.key
        const selected = slot.selectedKeys.includes(key)
        slot.onItemSelect(key, !selected)
      },
      style: { cursor: slot.disabled || row.disabled ? undefined : 'pointer' },
    }
  }
}
</script>

<template>
  <div>
    <sue-transfer
      v-model:target-keys="targetKeys"
      :data-source="mockData"
      :disabled="interactionEnabled"
      :show-select-all="false"
      show-search
      :filter-option="filterOption"
      :styles="panelStyles"
      :render="(item: DataType) => item.title"
      @change="handleChange"
    >
      <template #default="slotProps">
        <sue-table
          size="small"
          :row-selection="tableRowSelection(slotProps as ListSlotProps)"
          :on-row="tableOnRow(slotProps as ListSlotProps)"
          :columns="columns"
          :data-source="slotProps.filteredItems"
          :pagination="tablePagination"
        >
          <template #bodyCell="{ column, text }">
            <template v-if="column.key === 'tag'">
              <sue-tag color="cyan">
                {{ String(text).toUpperCase() }}
              </sue-tag>
            </template>
          </template>
        </sue-table>
      </template>
    </sue-transfer>
    <sue-space align="center" style="margin-top: 12px">
      <sue-switch
        v-model:checked="interactionEnabled"
        checked-children="disabled"
        un-checked-children="disabled"
      />
    </sue-space>
  </div>
</template>
```
### 树形穿梭框
使用 Tree 组件作为自定义渲染列表。
```vue
<script setup lang="ts">
import type { TransferEmits } from '@sue/design-web-vue'
import { ref } from 'vue'

interface TreeNode {
  key: string
  title: string
  children?: TreeNode[]
}

const treeData: TreeNode[] = [
  { key: '0-0', title: '0-0' },
  {
    key: '0-1',
    title: '0-1',
    children: [
      { key: '0-1-0', title: '0-1-0' },
      { key: '0-1-1', title: '0-1-1' },
    ],
  },
  { key: '0-2', title: '0-2' },
  { key: '0-3', title: '0-3' },
  { key: '0-4', title: '0-4' },
]

const targetKeys = ref<string[]>([])

function flattenData(list: TreeNode[] = [], result: TreeNode[] = []) {
  list.forEach((item) => {
    result.push(item)
    if (item.children) {
      flattenData(item.children, result)
    }
  })
  return result
}

const transferDataSource = flattenData(treeData, []).map(item => ({
  key: item.key,
  title: item.title,
}))

const isChecked = (selectedKeys: string[], eventKey: string) => selectedKeys.includes(eventKey)

function generateTree(treeNodes: TreeNode[] = [], checkedKeys: string[] = []): TreeNode[] {
  return treeNodes.map(({ children, ...props }) => ({
    ...props,
    disabled: checkedKeys.includes(props.key),
    children: children ? generateTree(children, checkedKeys) : undefined,
  }))
}

const handleChange: TransferEmits['change'] = (keys) => {
  targetKeys.value = keys as string[]
}
</script>

<template>
  <sue-transfer
    v-model:target-keys="targetKeys"
    class="tree-transfer"
    :data-source="transferDataSource"
    :render="(item) => item.title"
    :show-select-all="false"
    @change="handleChange"
  >
    <template #default="{ direction, selectedKeys, onItemSelect }">
      <div v-if="direction === 'left'" style="padding: 8px">
        <sue-tree
          block-node
          checkable
          check-strictly
          default-expand-all
          :checked-keys="[...selectedKeys, ...targetKeys]"
          :tree-data="generateTree(treeData, targetKeys)"
          @check="(_, info) => onItemSelect(info.node.key, !isChecked([...selectedKeys, ...targetKeys], info.node.key))"
          @select="(_, info) => onItemSelect(info.node.key, !isChecked([...selectedKeys, ...targetKeys], info.node.key))"
        />
      </div>
    </template>
  </sue-transfer>
</template>

<style scoped>
:deep(.tree-transfer .sue-transfer-list:first-child) {
  flex: none;
  width: 50%;
}
</style>
```
### 状态
使用 `status` 为 Transfer 添加状态，可选 `error` 或者 `warning`。
```vue
<script setup lang="ts">
const emptyData: any[] = []
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-transfer :data-source="emptyData" status="error" />
    <sue-transfer :data-source="emptyData" status="warning" show-search />
  </sue-flex>
</template>
```
### 语义化样式
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Transfers 的语义化结构样式。
```vue
<script setup lang="ts">
import type { TransferProps } from '@sue/design-web-vue'
import { ref } from 'vue'

const mockData = Array.from({ length: 20 }).map<any>((_, i) => ({
  key: i.toString(),
  title: `content${i + 1}`,
  description: `description of content${i + 1}`,
}))

const initialTargetKeys = mockData.filter(item => Number(item.key) > 10).map(item => item.key)

const targetKeysError = ref(initialTargetKeys)
const targetKeysWarning = ref(initialTargetKeys)

const classes: TransferProps['classes'] = {
  section: 'transfer-demo-section',
  header: 'transfer-demo-header',
  actions: 'transfer-demo-actions',
}

const stylesObject: TransferProps['styles'] = {
  header: { fontWeight: 'bold' },
}

const stylesFn: TransferProps['styles'] = (info) => {
  if (info.props.status === 'warning') {
    return {
      section: { backgroundColor: 'rgba(246,255,237, 0.6)', borderColor: '#b7eb8f' },
      header: { color: '#8DBCC7', fontWeight: 'normal' },
    } as TransferProps['styles']
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="large" style="width: 100%">
    <sue-transfer
      v-model:target-keys="targetKeysError"
      :data-source="mockData"
      :render="(item) => item.title"
      status="error"
      :classes="classes"
      :styles="stylesObject"
    />
    <sue-transfer
      v-model:target-keys="targetKeysWarning"
      :data-source="mockData"
      :render="(item) => item.title"
      status="warning"
      :classes="classes"
      :styles="stylesFn"
    />
  </sue-flex>
</template>

<style scoped>
.transfer-demo-section {
  background-color: rgba(250, 250, 250, 0.5);
}

.transfer-demo-header {
  color: var(--sue-color-primary);
}

.transfer-demo-actions button {
  background-color: rgba(255, 242, 232, 0.6);
}
</style>
```
### 自定义全选文案
自定义穿梭框全选按钮的文字。
```vue
<script setup lang="ts">
import type { TransferEmits, TransferProps } from '@sue/design-web-vue'
import { ref } from 'vue'

interface RecordType {
  key: string
  title: string
  description: string
}

const mockData = Array.from({ length: 10 }).map<RecordType>((_, i) => ({
  key: i.toString(),
  title: `content${i + 1}`,
  description: `description of content${i + 1}`,
}))

const oriTargetKeys = mockData.filter(item => Number(item.key) % 3 > 1).map(item => item.key)

const selectAllLabels: TransferProps['selectAllLabels'] = [
  'Select All',
  ({ selectedCount, totalCount }) => `${selectedCount}/${totalCount}`,
]

const targetKeys = ref(oriTargetKeys)

const handleChange: TransferEmits['change'] = (newTargetKeys) => {
  targetKeys.value = newTargetKeys
}
</script>

<template>
  <sue-transfer
    v-model:target-keys="targetKeys"
    :data-source="mockData"
    :render="(item: RecordType) => item.title"
    :select-all-labels="selectAllLabels"
    @change="handleChange"
  />
</template>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| actions | 操作文案集合，顺序从上至下。当为字符串数组时使用默认的按钮，当为 VueNode 数组时直接使用自定义元素 | VueNode[] | [`>`, `<`] | 6.0.0 |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | TransferClassNamesType | - | - |
| dataSource | 数据源，其中的数据将会被渲染到左边一栏中，`targetKeys` 中指定的除外 | TransferItem[] | [] | - |
| disabled | 是否禁用 | boolean | false | - |
| filterOption | 根据搜索内容进行筛选，接收 `inputValue` `option` `direction` 三个参数，当 `option` 符合筛选条件时，应返回 true，反之则返回 false | (inputValue: string, option: TransferItem, direction: `left` \| `right`) =&gt; boolean | - | - |
| footer | 底部渲染函数 | (props: TransferListProps, direction: `left` \| `right`) =&gt; VueNode | - | - |
| locale | 各种语言 | TransferLocale | - | - |
| oneWay | 展示为单向样式 | boolean | false | - |
| pagination | 使用分页样式，自定义渲染列表下无效 | boolean \| &#123; pageSize: number; simple: boolean; showSizeChanger?: boolean; showLessItems?: boolean &#125; | false | - |
| render | 每行数据渲染函数，该函数的入参为 `dataSource` 中的项，返回值为 VueNode。或者返回一个普通对象，其中 `label` 字段为 VueNode，`value` 字段为 title | (record: TransferItem) =&gt; VueNode | - | - |
| rowKey | 数据列的主键 | (record: TransferItem) =&gt; string | - | - |
| selectAllLabels | 自定义顶部多选框标题的集合 | (VueNode \| (info: &#123; selectedCount: number; totalCount: number &#125;) =&gt; VueNode)[] | - | - |
| selectedKeys | 设置哪些项应该被选中，支持 `v-model:selected-keys` | string[] | [] | - |
| selectionsIcon | 自定义下拉菜单图标 | VueNode | - | - |
| showSearch | 是否显示搜索框，或可对两侧搜索框进行配置 | boolean \| &#123; placeholder?: string; defaultValue?: string &#125; | false | - |
| showSelectAll | 是否展示全选勾选框 | boolean | true | - |
| status | 设置校验状态 | `error` \| `warning` | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | TransferStylesType | - | - |
| targetKeys | 显示在右侧框数据的 key 集合，支持 `v-model:target-keys` | string[] | [] | - |
| titles | 标题集合，顺序从左至右 | VueNode[] | - | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 选项在两栏之间转移时的回调函数 | (targetKeys: string[], direction: `left` \| `right`, moveKeys: string[]) =&gt; void | - |
| scroll | 选项列表滚动时的回调函数 | (direction: `left` \| `right`, event: Event) =&gt; void | - |
| search | 搜索框内容时改变时的回调函数 | (direction: `left` \| `right`, value: string) =&gt; void | - |
| selectChange | 选中项发生改变时的回调函数 | (sourceSelectedKeys: string[], targetSelectedKeys: string[]) =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| actions | 自定义操作按钮 | (direction: `left` \| `right`) =&gt; VueNode | - |
| footer | 自定义底部 | (props: TransferListProps, direction: `left` \| `right`) =&gt; VueNode | - |
| render | 自定义渲染项 | (item: TransferItem) =&gt; VueNode | - |
| notFoundContent | 自定义空内容 | (direction: `left` \| `right`) =&gt; VueNode | - |
| selectAllLabels | 自定义全选标签 | (info: &#123; selectedCount: number; totalCount: number; direction: `left` \| `right` &#125;) =&gt; VueNode | - |

## 类型 {#types}

### Render Props

Transfer 支持接收 `children` 自定义渲染列表，并返回以下参数：

| 参数 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| direction | 渲染列表的方向 | `left` \| `right` | - |
| disabled | 是否禁用列表 | boolean | - |
| filteredItems | 过滤后的数据 | TransferItem[] | - |
| selectedKeys | 选中的条目 | string[] | - |
| onItemSelect | 勾选条目 | (key: string, selected: boolean) =&gt; void | - |
| onItemSelectAll | 勾选一组条目 | (keys: string[], selected: boolean) =&gt; void | - |

## 注意

按照 Vue 的规范，所有的组件数组必须绑定 key。在 Transfer 中，`dataSource` 里的数据值需要指定 `key` 值。对于 `dataSource` 默认将每列数据的 `key` 属性作为唯一的标识。

如果你的数据没有这个属性，务必使用 `rowKey` 来指定数据列的主键。

```vue
<!-- 比如你的数据主键是 uid -->
<sue-transfer :row-key="(record) => record.uid" />
```

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Transfer"></ComponentTokenTable>

## FAQ

### 怎样让 Transfer 穿梭框列表支持异步数据加载 {#faq-async-data-loading}

为了保持页码同步，在勾选时可以不移除选项而以禁用代替。
