# Table

## 何时使用 {#when-to-use}

- 当有大量结构化的数据需要展现时；
- 当需要对数据进行排序、搜索、分页、自定义操作等复杂行为时。

## 如何使用 {#how-to-use}

指定表格的数据源 `dataSource` 为一个数组。

```vue
<script setup lang="ts">
const dataSource = [
  {
    key: '1',
    name: 'Mike',
    age: 32,
    address: '10 Downing Street',
  },
  {
    key: '2',
    name: 'John',
    age: 42,
    address: '10 Downing Street',
  },
]

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
  },
]
</script>

<template>
  <sue-table :data-source="dataSource" :columns="columns" />
</template>
```

## 代码演示 {#examples}

### 基础用法
简单的表格，最后一列是各种操作。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { h } from 'vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
  tags: string[]
}

const columns: TableProps<DataType>['columns'] = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    render: text => h('a', text),
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
  },
  {
    title: 'Tags',
    key: 'tags',
    dataIndex: 'tags',
    render: (_, record) => record.tags,
  },
  {
    title: 'Action',
    key: 'action',
    render: (_, record) => h('span', [`Invite ${record.name}`, ' | ', 'Delete']),
  },
]

const dataSource: DataType[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
    tags: ['nice', 'developer'],
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
    tags: ['loser'],
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
    tags: ['cool', 'teacher'],
  },
]

function tagColor(tag: string) {
  if (tag === 'loser') {
    return 'volcano'
  }
  return tag.length > 5 ? 'geekblue' : 'green'
}
</script>

<template>
  <sue-table :columns="columns" :data-source="dataSource">
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'tags'">
        <sue-space size="small" wrap>
          <sue-tag v-for="tag in record.tags" :key="tag" :color="tagColor(tag)">
            {{ tag.toUpperCase() }}
          </sue-tag>
        </sue-space>
      </template>
      <template v-else-if="column.key === 'action'">
        <sue-space size="medium">
          <a>Invite {{ record.name }}</a>
          <a>Delete</a>
        </sue-space>
      </template>
    </template>
  </sue-table>
</template>
```
### 带边框
添加表格边框线，页头和页脚。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
]

const dataSource: DataType[] = [
  { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park' },
  { key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park' },
  { key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park' },
]
</script>

<template>
  <sue-table :columns="columns" :data-source="dataSource" bordered />
</template>
```
### 异步数据
这个例子通过简单的 ajax 读取方式，演示了如何从服务端读取并展现数据，具有筛选、排序等功能以及页面 loading 效果。开发者可以自行接入其他数据处理方式。

另外，本例也展示了筛选排序功能如何交给服务端实现，列不需要指定具体的 `onFilter` 和 `sorter` 函数，而是在把筛选和排序的参数发到服务端来处理。

当使用 `rowSelection` 时，请设置 `rowSelection.preserveSelectedRowKeys` 属性以保留 `key`。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { reactive, ref } from 'vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const columns: TableProps<DataType>['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
]

const loading = ref(false)
const dataSource = ref<DataType[]>([])

const pagination = reactive({
  current: 1,
  pageSize: 5,
  total: 0,
  showSizeChanger: true,
})

function makeData(page: number, pageSize: number) {
  const data: DataType[] = []
  for (let i = 0; i < pageSize; i++) {
    const index = (page - 1) * pageSize + i + 1
    data.push({
      key: `${index}`,
      name: `Edward ${index}`,
      age: 20 + (index % 10),
      address: `London, Park Lane no. ${index}`,
    })
  }
  return data
}

function fetchData() {
  loading.value = true
  const { current, pageSize } = pagination
  setTimeout(() => {
    dataSource.value = makeData(current, pageSize)
    pagination.total = 46
    loading.value = false
  }, 500)
}

function handleTableChange(pager: any) {
  console.log(pager)
  pagination.current = pager.current
  pagination.pageSize = pager.pageSize
  fetchData()
}

fetchData()
</script>

<template>
  <sue-table
    :columns="columns"
    :data-source="dataSource"
    :pagination="pagination"
    :loading="loading"
    @change="handleTableChange"
  />
</template>
```
### 分页
表格的分页设置。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

type TablePagination = NonNullable<Exclude<TableProps['pagination'], boolean>>
type TablePaginationPlacement = NonNullable<TablePagination['placement']>[number]

interface DataType {
  key: string
  name: string
  age: number
  address: string
  tags: string[]
}

const topOptions = [
  { label: 'topStart', value: 'topStart' },
  { label: 'topCenter', value: 'topCenter' },
  { label: 'topEnd', value: 'topEnd' },
  { label: 'none', value: 'none' },
]

const bottomOptions = [
  { label: 'bottomStart', value: 'bottomStart' },
  { label: 'bottomCenter', value: 'bottomCenter' },
  { label: 'bottomEnd', value: 'bottomEnd' },
  { label: 'none', value: 'none' },
]

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
  { title: 'Tags', dataIndex: 'tags', key: 'tags' },
  { title: 'Action', key: 'action' },
]

const dataSource: DataType[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
    tags: ['nice', 'developer'],
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
    tags: ['loser'],
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
    tags: ['cool', 'teacher'],
  },
]

const top = ref<TablePaginationPlacement>('topStart')
const bottom = ref<TablePaginationPlacement>('bottomEnd')
const pagination = computed<TableProps['pagination']>(() => ({
  placement: [top.value, bottom.value],
}))

function getTagColor(tag: string) {
  if (tag === 'loser') {
    return 'volcano'
  }
  return tag.length > 5 ? 'geekblue' : 'green'
}
</script>

<template>
  <div>
    <div>
      <sue-radio-group
        v-model:value="top"
        style="margin-bottom: 10px"
        :options="topOptions"
      />
    </div>
    <sue-radio-group
      v-model:value="bottom"
      style="margin-bottom: 10px"
      :options="bottomOptions"
    />
    <sue-table
      :columns="columns"
      :data-source="dataSource"
      :pagination="pagination"
    >
      <template #bodyCell="{ column, record, text }">
        <template v-if="column.key === 'name'">
          <a>{{ text }}</a>
        </template>
        <template v-else-if="column.key === 'tags'">
          <sue-space size="small" wrap>
            <sue-tag
              v-for="tag in record.tags"
              :key="tag"
              :color="getTagColor(tag)"
            >
              {{ tag.toUpperCase() }}
            </sue-tag>
          </sue-space>
        </template>
        <template v-else-if="column.key === 'action'">
          <sue-space size="medium">
            <a>Invite {{ record.name }}</a>
            <a>Delete</a>
          </sue-space>
        </template>
      </template>
    </sue-table>
  </div>
</template>
```
### 尺寸
两种紧凑型的列表，小型列表只用于对话框内。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
]

const dataSource: DataType[] = [
  { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park' },
  { key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park' },
  { key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park' },
]
</script>

<template>
  <sue-divider>Medium size table</sue-divider>
  <sue-table :columns="columns" :data-source="dataSource" size="medium" />
  <sue-divider>Small size table</sue-divider>
  <sue-table :columns="columns" :data-source="dataSource" size="small" />
</template>
```
### 粘性表头
对于长表格，需要滚动才能查看表头和滚动条，那么现在可以设置跟随页面固定表头和滚动条。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { ref } from 'vue'

interface DataType {
  key: number
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  {
    title: 'Full Name',
    width: 100,
    dataIndex: 'name',
    key: 'name',
    fixed: 'start',
  },
  {
    title: 'Age',
    width: 100,
    dataIndex: 'age',
    key: 'age',
    fixed: 'start',
  },
  { title: 'Column 1', dataIndex: 'address', key: '1', width: 150 },
  { title: 'Column 2', dataIndex: 'address', key: '2', width: 150 },
  { title: 'Column 3', dataIndex: 'address', key: '3', width: 150 },
  { title: 'Column 4', dataIndex: 'address', key: '4', width: 150 },
  { title: 'Column 5', dataIndex: 'address', key: '5', width: 150 },
  { title: 'Column 6', dataIndex: 'address', key: '6', width: 150 },
  { title: 'Column 7', dataIndex: 'address', key: '7', width: 150 },
  { title: 'Column 8', dataIndex: 'address', key: '8' },
  {
    title: 'Action',
    key: 'operation',
    fixed: 'end',
    width: 100,
  },
]

const dataSource = Array.from({ length: 100 }).map<DataType>((_, i) => ({
  key: i,
  name: `Edward ${i}`,
  age: 32,
  address: `London Park no. ${i}`,
}))

const fixedTop = ref(false)
</script>

<template>
  <sue-table
    :columns="columns"
    :data-source="dataSource"
    :scroll="{ x: 1500 }"
    :sticky="{ offsetHeader: 64 }"
  >
    <template #summary>
      <sue-table-summary :fixed="fixedTop ? 'top' : 'bottom'">
        <sue-table-summary-row>
          <sue-table-summary-cell :index="0" :col-span="2">
            <sue-switch
              v-model:checked="fixedTop"
              checked-children="Fixed Top"
              un-checked-children="Fixed Top"
            />
          </sue-table-summary-cell>
          <sue-table-summary-cell :index="2" :col-span="8">
            Scroll Context
          </sue-table-summary-cell>
          <sue-table-summary-cell :index="10">
            Fix Right
          </sue-table-summary-cell>
        </sue-table-summary-row>
      </sue-table-summary>
    </template>
    <template #bodyCell="{ column }">
      <template v-if="column.key === 'operation'">
        <a>action</a>
      </template>
    </template>
  </sue-table>
</template>
```
### 固定表头
方便一页内展示大量数据。

需要指定 column 的 `width` 属性，否则列头和内容可能不对齐。如果指定 `width` 不生效或出现白色垂直空隙，请尝试建议留一列不设宽度以适应弹性布局，或者检查是否有[超长连续字段破坏布局]。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: number
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name', width: 150 },
  { title: 'Age', dataIndex: 'age', key: 'age', width: 100 },
  { title: 'Address', dataIndex: 'address', key: 'address' },
]

const dataSource: DataType[] = Array.from({ length: 100 }).map((_, i) => ({
  key: i,
  name: `Edward King ${i}`,
  age: 32,
  address: `London, Park Lane no. ${i}`,
}))
</script>

<template>
  <sue-table
    :columns="columns"
    :data-source="dataSource"
    :pagination="{ pageSize: 50 }"
    :scroll="{ y: 275 }"
  />
</template>
```
### 固定列
对于列数很多的数据，可以固定前后的列，横向滚动查看其它数据，需要和 `scroll.x` 配合使用。

> 若列头与内容不对齐或出现列重复，请指定**固定列**的宽度 `width`。如果指定 `width` 不生效或出现白色垂直空隙，请尝试建议留一列不设宽度以适应弹性布局，或者检查是否有[超长连续字段破坏布局]。
>
> 建议指定 `scroll.x` 为大于表格宽度的固定值或百分比。注意，且非固定列宽度之和不要超过 `scroll.x`。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  { title: 'Full Name', dataIndex: 'name', key: 'name', width: 100, fixed: 'start' },
  { title: 'Age', dataIndex: 'age', key: 'age', width: 100, fixed: 'start', sorter: true },
  { title: 'Column 1', dataIndex: 'address', key: '1' },
  { title: 'Column 2', dataIndex: 'address', key: '2' },
  { title: 'Column 3', dataIndex: 'address', key: '3' },
  { title: 'Column 4', dataIndex: 'address', key: '4' },
  { title: 'Column 5', dataIndex: 'address', key: '5' },
  { title: 'Column 6', dataIndex: 'address', key: '6' },
  { title: 'Column 7', dataIndex: 'address', key: '7' },
  { title: 'Column 8', dataIndex: 'address', key: '8' },
  { title: 'Column 9', dataIndex: 'address', key: '9' },
  { title: 'Column 10', dataIndex: 'address', key: '10' },
  { title: 'Column 11', dataIndex: 'address', key: '11' },
  { title: 'Column 12', dataIndex: 'address', key: '12' },
  { title: 'Column 13', dataIndex: 'address', key: '13' },
  { title: 'Column 14', dataIndex: 'address', key: '14' },
  { title: 'Column 15', dataIndex: 'address', key: '15' },
  { title: 'Column 16', dataIndex: 'address', key: '16' },
  { title: 'Column 17', dataIndex: 'address', key: '17' },
  { title: 'Column 18', dataIndex: 'address', key: '18' },
  { title: 'Column 19', dataIndex: 'address', key: '19' },
  { title: 'Column 20', dataIndex: 'address', key: '20' },
  { title: 'Action', key: 'operation', fixed: 'end', width: 100 },
]

const dataSource: DataType[] = [
  { key: '1', name: 'Olivia', age: 32, address: 'New York Park' },
  { key: '2', name: 'Ethan', age: 40, address: 'London Park' },
]
</script>

<template>
  <sue-table
    :columns="columns"
    :data-source="dataSource"
    :pagination="false"
    :scroll="{ x: 'max-content' }"
  >
    <template #bodyCell="{ column }">
      <template v-if="column.key === 'operation'">
        <a>action</a>
      </template>
    </template>
  </sue-table>
</template>
```
### 固定列与表头
适合同时展示有大量数据和数据列。

> 若列头与内容不对齐或出现列重复，请指定**固定列**的宽度 `width`。如果指定 `width` 不生效或出现白色垂直空隙，请尝试建议留一列不设宽度以适应弹性布局，或者检查是否有[超长连续字段破坏布局]。
>
> 建议指定 `scroll.x` 为大于表格宽度的固定值或百分比。注意，且非固定列宽度之和不要超过 `scroll.x`。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: number
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  { title: 'Full Name', dataIndex: 'name', key: 'name', width: 100, fixed: 'start' },
  { title: 'Age', dataIndex: 'age', key: 'age', width: 100, fixed: 'start' },
  { title: 'Column 1', dataIndex: 'address', key: '1', width: 150 },
  { title: 'Column 2', dataIndex: 'address', key: '2', width: 150 },
  { title: 'Column 3', dataIndex: 'address', key: '3', width: 150 },
  { title: 'Column 4', dataIndex: 'address', key: '4', width: 150 },
  { title: 'Column 5', dataIndex: 'address', key: '5', width: 150 },
  { title: 'Column 6', dataIndex: 'address', key: '6', width: 150 },
  { title: 'Column 7', dataIndex: 'address', key: '7', width: 150 },
  { title: 'Column 8', dataIndex: 'address', key: '8' },
  { title: 'Column 9', dataIndex: 'address', key: '9' },
  { title: 'Column 10', dataIndex: 'address', key: '10' },
  { title: 'Column 11', dataIndex: 'address', key: '11' },
  { title: 'Column 12', dataIndex: 'address', key: '12' },
  { title: 'Column 13', dataIndex: 'address', key: '13' },
  { title: 'Column 14', dataIndex: 'address', key: '14' },
  { title: 'Column 15', dataIndex: 'address', key: '15' },
  { title: 'Column 16', dataIndex: 'address', key: '16' },
  { title: 'Column 17', dataIndex: 'address', key: '17' },
  { title: 'Column 18', dataIndex: 'address', key: '18' },
  { title: 'Column 19', dataIndex: 'address', key: '19' },
  { title: 'Column 20', dataIndex: 'address', key: '20' },
  { title: 'Action', key: 'operation', fixed: 'end', width: 100 },
]

const dataSource = Array.from({ length: 100 }).map<DataType>((_, i) => ({
  key: i,
  name: `Edward King ${i}`,
  age: 32,
  address: `London, Park Lane no. ${i}`,
}))
</script>

<template>
  <sue-table
    :columns="columns"
    :data-source="dataSource"
    :scroll="{ x: 'max-content', y: 275 }"
  >
    <template #bodyCell="{ column }">
      <template v-if="column.key === 'operation'">
        <a>action</a>
      </template>
    </template>
  </sue-table>
</template>
```
### 超宽固定列
混合固定列，滚动到一定距离进行堆叠，推荐配合 `bordered` 使用。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  { title: 'Full Name', dataIndex: 'name', key: 'name', width: 100, fixed: 'start' },
  { title: 'Age', dataIndex: 'age', key: 'age', width: 100 },
  { title: 'Column 1', dataIndex: 'address', key: '1', fixed: 'start' },
  { title: 'Column 2', dataIndex: 'address', key: '2' },
  { title: 'Column 3', dataIndex: 'address', key: '3' },
  { title: 'Column 4', dataIndex: 'address', key: '4' },
  { title: 'Column 5', dataIndex: 'address', key: '5' },
  { title: 'Column 6', dataIndex: 'address', key: '6' },
  { title: 'Column 7', dataIndex: 'address', key: '7' },
  { title: 'Column 8', dataIndex: 'address', key: '8' },
  { title: 'Column 9', dataIndex: 'address', key: '9' },
  { title: 'Column 10', dataIndex: 'address', key: '10' },
  { title: 'Column 11', dataIndex: 'address', key: '11' },
  { title: 'Column 12', dataIndex: 'address', key: '12' },
  { title: 'Column 13', dataIndex: 'address', key: '13' },
  { title: 'Column 14', dataIndex: 'address', key: '14' },
  { title: 'Column 15', dataIndex: 'address', key: '15' },
  { title: 'Column 16', dataIndex: 'address', key: '16' },
  { title: 'Column 17', dataIndex: 'address', key: '17' },
  { title: 'Column 18', dataIndex: 'address', key: '18' },
  { title: 'Column 19', dataIndex: 'address', key: '19' },
  { title: 'Column 20', dataIndex: 'address', key: '20' },
  { title: 'Action 1', key: 'action1', fixed: 'end', width: 90 },
  { title: 'Action 2', key: 'action2', width: 90 },
  { title: 'Action 3', key: 'action3', fixed: 'end', width: 90 },
]

const dataSource: DataType[] = [
  { key: '1', name: 'Olivia', age: 32, address: 'New York Park' },
  { key: '2', name: 'Ethan', age: 40, address: 'London Park' },
]
</script>

<template>
  <sue-table
    bordered
    :columns="columns"
    :data-source="dataSource"
    :scroll="{ x: 'max-content' }"
    :pagination="false"
  >
    <template #bodyCell="{ column }">
      <template v-if="column.key === 'action1' || column.key === 'action2' || column.key === 'action3'">
        <a>action</a>
      </template>
    </template>
  </sue-table>
</template>
```
### 窄屏表格
两种紧凑型的列表，小型列表只用于对话框内。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
]

const dataSource: DataType[] = Array.from({ length: 200 }).map((_, key) => ({
  key: String(key),
  name: 'Sample Name',
  age: 30 + (key % 5),
  address: `Sample Address ${key}`,
}))
</script>

<template>
  <div style="width: 300px">
    <sue-table
      :columns="columns"
      :data-source="dataSource"
      size="small"
      :pagination="{ defaultCurrent: 13 }"
    />
  </div>
</template>
```
### 响应式
响应式配置列的展示。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  { title: 'Name (all screens)', dataIndex: 'name', key: 'name' },
  { title: 'Age (medium screen or bigger)', dataIndex: 'age', key: 'age', responsive: ['md'] },
  { title: 'Address (large screen or bigger)', dataIndex: 'address', key: 'address', responsive: ['lg'] },
]

const dataSource: DataType[] = [
  { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park' },
]
</script>

<template>
  <sue-table :columns="columns" :data-source="dataSource">
    <template #bodyCell="{ column, text }">
      <template v-if="column.key === 'name'">
        <a>{{ text }}</a>
      </template>
    </template>
  </sue-table>
</template>
```
### 分组表头
`columns[n]` 可以内嵌 `children`，以渲染分组表头。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: string
  name: string
  age: number
  street: string
  building: string
  number: number
  companyAddress: string
  companyName: string
  gender: string
}

const columns: TableProps['columns'] = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    width: 100,
    fixed: 'start',
    filters: [
      { text: 'Joe', value: 'Joe' },
      { text: 'John', value: 'John' },
    ],
    onFilter: (value, record) => record.name.indexOf(String(value)) === 0,
  },
  {
    title: 'Other',
    children: [
      {
        title: 'Age',
        dataIndex: 'age',
        key: 'age',
        width: 150,
        sorter: (a, b) => a.age - b.age,
      },
      {
        title: 'Address',
        children: [
          { title: 'Street', dataIndex: 'street', key: 'street', width: 150 },
          {
            title: 'Block',
            children: [
              { title: 'Building', dataIndex: 'building', key: 'building', width: 100 },
              { title: 'Door No.', dataIndex: 'number', key: 'number', width: 100 },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Company',
    children: [
      {
        title: 'Company Address',
        dataIndex: 'companyAddress',
        key: 'companyAddress',
        width: 200,
      },
      {
        title: 'Company Name',
        dataIndex: 'companyName',
        key: 'companyName',
      },
    ],
  },
  {
    title: 'Gender',
    dataIndex: 'gender',
    key: 'gender',
    width: 80,
    fixed: 'end',
  },
]

const dataSource: DataType[] = Array.from({ length: 100 }).map((_, i) => ({
  key: String(i),
  name: 'John Brown',
  age: i + 1,
  street: 'Lake Park',
  building: 'C',
  number: 2035,
  companyAddress: 'Lake Street 42',
  companyName: 'SoftLake Co',
  gender: 'M',
}))
</script>

<template>
  <sue-table
    class="custom-table"
    :columns="columns"
    :data-source="dataSource"
    bordered
    size="medium"
    :scroll="{ x: 'calc(700px + 50%)', y: 47 * 5 }"
  />
</template>

<style scoped>
.custom-table :deep(.sue-table .sue-table-container .sue-table-body),
.custom-table :deep(.sue-table .sue-table-container .sue-table-content) {
  scrollbar-width: thin;
  scrollbar-color: #eaeaea transparent;
}
</style>
```
### 合并单元格
表头只支持列合并，使用 column 里的 colSpan 进行设置。

表格支持行/列合并，当 `onCell` 里的单元格属性 `colSpan` 或者 `rowSpan` 设值为 0 时，设置的表格不会渲染。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { h } from 'vue'

interface DataType {
  key: string
  name: string
  age: number
  tel: string
  phone: number
  address: string
}

function sharedOnCell(_: any, index?: number) {
  if (index === 1) {
    return { colSpan: 0 }
  }
  return {}
}

const columns: TableProps['columns'] = [
  {
    title: 'RowHead',
    dataIndex: 'key',
    rowScope: 'row',
  },
  {
    title: 'Name',
    dataIndex: 'name',
    render: text => h('a', text),
    onCell: (_, index) => ({
      colSpan: index === 1 ? 5 : 1,
    }),
  },
  {
    title: 'Age',
    dataIndex: 'age',
    onCell: sharedOnCell,
  },
  {
    title: 'Home phone',
    colSpan: 2,
    dataIndex: 'tel',
    onCell: (_, index) => {
      if (index === 3) {
        return { rowSpan: 2 }
      }
      if (index === 4) {
        return { rowSpan: 0 }
      }
      if (index === 1) {
        return { colSpan: 0 }
      }
      return {}
    },
  },
  {
    title: 'Phone',
    colSpan: 0,
    dataIndex: 'phone',
    onCell: sharedOnCell,
  },
  {
    title: 'Address',
    dataIndex: 'address',
    onCell: sharedOnCell,
  },
]

const dataSource: DataType[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    tel: '0571-22098909',
    phone: 18889898989,
    address: 'New York No. 1 Lake Park',
  },
  {
    key: '2',
    name: 'Jim Green',
    tel: '0571-22098333',
    phone: 18889898888,
    age: 42,
    address: 'London No. 1 Lake Park',
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    tel: '0575-22098909',
    phone: 18900010002,
    address: 'Sydney No. 1 Lake Park',
  },
  {
    key: '4',
    name: 'Jim Red',
    age: 18,
    tel: '0575-22098909',
    phone: 18900010002,
    address: 'London No. 2 Lake Park',
  },
  {
    key: '5',
    name: 'Jake White',
    age: 18,
    tel: '0575-22098909',
    phone: 18900010002,
    address: 'Dublin No. 2 Lake Park',
  },
]
</script>

<template>
  <sue-table :columns="columns" :data-source="dataSource" bordered />
</template>
```
### 汇总行
通过 `summary` 设置总结栏。使用 `Table.Summary.Cell` 同步 Column 的固定状态。你可以通过配置 `Table.Summary` 的 `fixed` 属性使其固定(`4.16.0` 支持)。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: string
  name: string
  borrow: number
  repayment: number
}

interface FixedDataType {
  key: number
  name: string
  description: string
}

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Borrow', dataIndex: 'borrow', key: 'borrow' },
  { title: 'Repayment', dataIndex: 'repayment', key: 'repayment' },
]

const dataSource: DataType[] = [
  { key: '1', name: 'John Brown', borrow: 10, repayment: 33 },
  { key: '2', name: 'Jim Green', borrow: 100, repayment: 0 },
  { key: '3', name: 'Joe Black', borrow: 10, repayment: 10 },
  { key: '4', name: 'Jim Red', borrow: 75, repayment: 45 },
]

const fixedColumns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', fixed: true, width: 100 },
  { title: 'Description', dataIndex: 'description' },
]

const fixedDataSource = Array.from({ length: 20 }).map<FixedDataType>((_, i) => ({
  key: i,
  name: ['Light', 'Bamboo', 'Little'][i % 3]!,
  description: 'Everything that has a beginning, has an end.',
}))
</script>

<template>
  <sue-flex vertical gap="small">
    <sue-table
      bordered
      class="custom-summary-table"
      :columns="columns"
      :data-source="dataSource"
      :pagination="false"
    >
      <template #summary="pageData">
        <sue-table-summary>
          <sue-table-summary-row>
            <sue-table-summary-cell :index="0">
              Total
            </sue-table-summary-cell>
            <sue-table-summary-cell :index="1">
              <sue-editable-text type="danger">
                {{ pageData.reduce((sum, item) => sum + item.borrow, 0) }}
              </sue-editable-text>
            </sue-table-summary-cell>
            <sue-table-summary-cell :index="2">
              <sue-editable-text>
                {{ pageData.reduce((sum, item) => sum + item.repayment, 0) }}
              </sue-editable-text>
            </sue-table-summary-cell>
          </sue-table-summary-row>
          <sue-table-summary-row>
            <sue-table-summary-cell :index="0">
              Balance
            </sue-table-summary-cell>
            <sue-table-summary-cell :index="1" :col-span="2">
              <sue-editable-text type="danger">
                {{ pageData.reduce((sum, item) => sum + item.borrow - item.repayment, 0) }}
              </sue-editable-text>
            </sue-table-summary-cell>
          </sue-table-summary-row>
        </sue-table-summary>
      </template>
    </sue-table>
    <sue-table
      bordered
      class="custom-summary-table"
      :columns="fixedColumns"
      :data-source="fixedDataSource"
      :pagination="false"
      :scroll="{ x: 2000, y: 500 }"
    >
      <template #summary>
        <sue-table-summary fixed>
          <sue-table-summary-row>
            <sue-table-summary-cell :index="0">
              Summary
            </sue-table-summary-cell>
            <sue-table-summary-cell :index="1">
              This is a summary content
            </sue-table-summary-cell>
          </sue-table-summary-row>
        </sue-table-summary>
      </template>
    </sue-table>
  </sue-flex>
</template>

<style>
.custom-summary-table .sue-table-body,
.custom-summary-table .sue-table-content {
  scrollbar-width: thin;
  scrollbar-color: #eaeaea transparent;
}
</style>
```
### 自定义空状态
自定义空状态。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
]
</script>

<template>
  <sue-table :columns="columns" :data-source="[]">
    <template #emptyText>
      <div class="table-empty color-text-tertiary px-8px py-0">
        No data yet
      </div>
    </template>
  </sue-table>
</template>
```
### 自定义筛选
通过 `filterDropdown` 自定义的列筛选功能，并实现一个搜索列的示例。

给函数 `clearFilters` 添加 `boolean` 类型参数 `closeDropdown`，是否关闭筛选菜单，默认为 `true`。添加 `boolean` 类型参数 `confirm`，清除筛选时是否提交已选项，默认 `true`。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { SearchOutlined } from '@sue/design-web-vue'
import { h, nextTick, ref } from 'vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

type DataIndex = keyof DataType

const dataSource: DataType[] = [
  { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park' },
  { key: '2', name: 'Joe Black', age: 42, address: 'London No. 1 Lake Park' },
  { key: '3', name: 'Jim Green', age: 32, address: 'Sydney No. 1 Lake Park' },
  { key: '4', name: 'Jim Red', age: 32, address: 'London No. 2 Lake Park' },
]

const searchText = ref('')
const searchedColumn = ref<DataIndex | ''>('')
const searchInput = ref<any>(null)

function handleSearch(selectedKeys: string[], confirm: any, dataIndex: DataIndex) {
  confirm()
  searchText.value = selectedKeys[0] || ''
  searchedColumn.value = dataIndex
}

function handleReset(clearFilters?: () => void) {
  clearFilters?.()
  searchText.value = ''
}

function highlightText(text: string, keyword: string) {
  if (!keyword) {
    return text
  }
  const lowerText = text.toLowerCase()
  const lowerKey = keyword.toLowerCase()
  const index = lowerText.indexOf(lowerKey)
  if (index === -1) {
    return text
  }
  const before = text.slice(0, index)
  const match = text.slice(index, index + keyword.length)
  const after = text.slice(index + keyword.length)
  return [before, h('mark', { class: 'table-highlight' }, match), after]
}

function getColumnSearchProps(dataIndex: DataIndex): NonNullable<TableProps['columns']>[number] {
  return {
    filterDropdown: () => null,
    filterDropdownProps: {
      onOpenChange(open) {
        if (open) {
          nextTick(() => {
            searchInput.value?.focus?.()
            searchInput.value?.select?.()
          })
        }
      },
    },
    onFilter: (value, record) => String(record[dataIndex]).toLowerCase().includes(String(value).toLowerCase()),
    render: (text) => {
      const raw = text ? String(text) : ''
      if (searchedColumn.value === dataIndex) {
        return highlightText(raw, searchText.value)
      }
      return raw
    },
  }
}

const columns: TableProps['columns'] = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    width: '30%',
    ...getColumnSearchProps('name'),
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
    width: '20%',
    ...getColumnSearchProps('age'),
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
    ...getColumnSearchProps('address'),
    sorter: (a, b) => a.address.length - b.address.length,
    sortDirections: ['descend', 'ascend'],
  },
]

function getDataIndex(column: any): DataIndex | null {
  const dataIndex = column?.dataIndex
  if (typeof dataIndex === 'string') {
    return dataIndex as DataIndex
  }
  return null
}
</script>

<template>
  <sue-table :columns="columns" :data-source="dataSource">
    <template #filterIcon="{ filtered }">
      <SearchOutlined :style="{ color: filtered ? '#1677ff' : undefined }" />
    </template>
    <template #filterDropdown="{ column, setSelectedKeys, selectedKeys, confirm, clearFilters, close }">
      <template v-if="getDataIndex(column)">
        <div class="p-8px" @keydown.stop>
          <sue-input
            ref="searchInput"
            class="mb-8px block"
            :placeholder="`Search111 ${getDataIndex(column)}`"
            :value="String(selectedKeys[0] || '')"
            @update:value="value => setSelectedKeys(value ? [String(value)] : [])"
            @keydown.enter="handleSearch(selectedKeys as string[], confirm, getDataIndex(column)!)"
          />
          <sue-space>
            <sue-button
              type="primary"
              size="small"
              style="width: 90px"
              @click="handleSearch(selectedKeys as string[], confirm, getDataIndex(column)!)"
            >
              Search
            </sue-button>
            <sue-button
              size="small"
              style="width: 90px"
              @click="handleReset(clearFilters)"
            >
              Reset
            </sue-button>
            <sue-button
              type="link"
              size="small"
              @click="() => { confirm({ closeDropdown: false }); searchText = String(selectedKeys[0] || ''); searchedColumn = getDataIndex(column)! }"
            >
              Filter
            </sue-button>
            <sue-button
              type="link"
              size="small"
              @click="close?.()"
            >
              Close
            </sue-button>
          </sue-space>
        </div>
      </template>
    </template>
  </sue-table>
</template>

<style>
.table-highlight {
  background: #ffc069;
  padding: 0;
}
</style>
```
### 筛选搜索
`filterSearch` 用于开启筛选项的搜索，通过 `filterSearch:(input, record) => boolean` 设置自定义筛选方法
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  {
    title: 'Name',
    dataIndex: 'name',
    filters: [
      { text: 'Joe', value: 'Joe' },
      { text: 'Category 1', value: 'Category 1' },
      { text: 'Category 2', value: 'Category 2' },
    ],
    filterMode: 'tree',
    filterSearch: true,
    onFilter: (value, record) => record.name.startsWith(String(value)),
    width: '30%',
  },
  {
    title: 'Age',
    dataIndex: 'age',
    sorter: (a, b) => a.age - b.age,
  },
  {
    title: 'Address',
    dataIndex: 'address',
    filters: [
      { text: 'London', value: 'London' },
      { text: 'New York', value: 'New York' },
    ],
    onFilter: (value, record) => record.address.startsWith(String(value)),
    filterSearch: true,
    width: '40%',
  },
]

const dataSource: DataType[] = [
  { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park' },
  { key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park' },
  { key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park' },
  { key: '4', name: 'Jim Red', age: 32, address: 'London No. 2 Lake Park' },
]

const handleChange: TableProps['onChange'] = (pagination, filters, sorter, extra) => {
  console.log('params', pagination, filters, sorter, extra)
}
</script>

<template>
  <sue-table :columns="columns" :data-source="dataSource" @change="handleChange" />
</template>
```
### 树形筛选
可以使用 `filterMode` 来修改筛选菜单的 UI，可选值有 `menu`（默认）和 `tree`。
```vue
<script setup lang="ts">
import type { TableEmits, TableProps } from '@sue/design-web-vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  {
    title: 'Name',
    dataIndex: 'name',
    filters: [
      {
        text: 'Joe',
        value: 'Joe',
      },
      {
        text: 'Category 1',
        value: 'Category 1',
        children: [
          { text: 'Yellow', value: 'Yellow' },
          { text: 'Pink', value: 'Pink' },
        ],
      },
      {
        text: 'Category 2',
        value: 'Category 2',
        children: [
          { text: 'Green', value: 'Green' },
          { text: 'Black', value: 'Black' },
        ],
      },
    ],
    filterMode: 'tree',
    filterSearch: true,
    onFilter: (value, record) => record.name.includes(String(value)),
    width: '30%',
  },
  {
    title: 'Age',
    dataIndex: 'age',
    sorter: (a, b) => a.age - b.age,
  },
  {
    title: 'Address',
    dataIndex: 'address',
    filters: [
      { text: 'London', value: 'London' },
      { text: 'New York', value: 'New York' },
    ],
    onFilter: (value, record) => record.address.startsWith(String(value)),
    filterSearch: true,
    width: '40%',
  },
]

const dataSource: DataType[] = [
  { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park' },
  { key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park' },
  { key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park' },
  { key: '4', name: 'Jim Red', age: 32, address: 'London No. 2 Lake Park' },
]

const handleChange: TableEmits['change'] = (pagination, filters, sorter, extra) => {
  console.log('params', pagination, filters, sorter, extra)
}
</script>

<template>
  <sue-table :columns="columns" :data-source="dataSource" @change="handleChange" />
</template>
```
### 排序与筛选
对某一列数据进行筛选，使用列的 `filters` 属性来指定需要筛选菜单的列，`onFilter` 用于筛选当前数据，`filterMultiple` 用于指定多选和单选，`filterOnClose` 用于指定是否在筛选菜单关闭时触发筛选。

使用 `defaultFilteredValue` 属性，设置列的默认筛选项。

对某一列数据进行排序，通过指定列的 `sorter` 函数即可启动排序按钮。`sorter: function(rowA, rowB) { ... }`， rowA、rowB 为比较的两个行数据。

`sortDirections: ['ascend', 'descend']` 改变每列可用的排序方式，切换排序时按数组内容依次切换，设置在 table props 上时对所有列生效。你可以通过设置 `['ascend', 'descend', 'ascend']` 禁止排序恢复到默认状态。

使用 `defaultSortOrder` 属性，设置列的默认排序顺序。

如果 `sortOrder` 或者 `defaultSortOrder` 的值为 `ascend` 或者 `descend`，则可以通过 `sorter` 的函数第三个参数获取当前排序的状态。该函数可以是 `function(a, b, sortOrder) { ... }` 的形式。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    showSorterTooltip: { target: 'full-header' },
    filters: [
      { text: 'Joe', value: 'Joe' },
      { text: 'Jim', value: 'Jim' },
      {
        text: 'Submenu',
        value: 'Submenu',
        children: [
          { text: 'Green', value: 'Green' },
          { text: 'Black', value: 'Black' },
        ],
      },
    ],
    onFilter: (value, record) => record.name.indexOf(String(value)) === 0,
    sorter: (a, b) => a.name.length - b.name.length,
    sortDirections: ['descend'],
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
    defaultSortOrder: 'descend',
    sorter: (a, b) => a.age - b.age,
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
    filters: [
      { text: 'London', value: 'London' },
      { text: 'New York', value: 'New York' },
    ],
    onFilter: (value, record) => record.address.indexOf(String(value)) === 0,
  },
]

const dataSource: DataType[] = [
  { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park' },
  { key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park' },
  { key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park' },
  { key: '4', name: 'Jim Red', age: 32, address: 'London No. 2 Lake Park' },
]

const onChange: TableProps['onChange'] = (pagination, filters, sorter, extra) => {
  console.log('params', pagination, filters, sorter, extra)
}
</script>

<template>
  <sue-table
    :columns="columns"
    :data-source="dataSource"
    :show-sorter-tooltip="{ target: 'sorter-icon' }"
    @change="onChange"
  />
</template>
```
### 多列排序
`column.sorter` 支持 `multiple` 字段以配置多列排序优先级。通过 `sorter.compare` 配置排序逻辑，你可以通过不设置该函数只启动多列排序的交互形式。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: string
  name: string
  chinese: number
  math: number
  english: number
}

const columns: TableProps['columns'] = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Chinese Score',
    dataIndex: 'chinese',
    key: 'chinese',
    sorter: {
      compare: (a, b) => a.chinese - b.chinese,
      multiple: 3,
    },
  },
  {
    title: 'Math Score',
    dataIndex: 'math',
    key: 'math',
    sorter: {
      compare: (a, b) => a.math - b.math,
      multiple: 2,
    },
  },
  {
    title: 'English Score',
    dataIndex: 'english',
    key: 'english',
    sorter: {
      compare: (a, b) => a.english - b.english,
      multiple: 1,
    },
  },
]

const dataSource: DataType[] = [
  { key: '1', name: 'John Brown', chinese: 98, math: 60, english: 70 },
  { key: '2', name: 'Jim Green', chinese: 98, math: 66, english: 89 },
  { key: '3', name: 'Joe Black', chinese: 98, math: 90, english: 70 },
  { key: '4', name: 'Jim Red', chinese: 88, math: 99, english: 89 },
]

const onChange: TableProps['onChange'] = (pagination, filters, sorter, extra) => {
  console.log('params', pagination, filters, sorter, extra)
}
</script>

<template>
  <sue-table :columns="columns" :data-source="dataSource" @change="onChange" />
</template>
```
### 列顺序
你可以通过 `Table.EXPAND_COLUMN` 和 `Table.SELECTION_COLUMN` 来控制选择和展开列的顺序。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { Table } from '@sue/design-web-vue'

interface DataType {
  key: number
  name: string
  age: number
  address: string
  description: string
}

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  Table.EXPAND_COLUMN,
  { title: 'Age', dataIndex: 'age', key: 'age' },
  Table.SELECTION_COLUMN,
  { title: 'Address', dataIndex: 'address', key: 'address' },
]

const dataSource: DataType[] = [
  {
    key: 1,
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
    description: 'My name is John Brown, I am 32 years old, living in New York No. 1 Lake Park.',
  },
  {
    key: 2,
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
    description: 'My name is Jim Green, I am 42 years old, living in London No. 1 Lake Park.',
  },
  {
    key: 3,
    name: 'Not Expandable',
    age: 29,
    address: 'Jiangsu No. 1 Lake Park',
    description: 'This not expandable',
  },
  {
    key: 4,
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
    description: 'My name is Joe Black, I am 32 years old, living in Sydney No. 1 Lake Park.',
  },
]
</script>

<template>
  <sue-table
    :columns="columns"
    :row-selection="{}"
    :expandable="{ expandedRowRender: record => record.description }"
    :data-source="dataSource"
  />
</template>
```
### 隐藏列
使用 `hidden` 隐藏列。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const baseColumns: TableProps['columns'] = [
  { title: 'Column 1', dataIndex: 'address', key: '1' },
  { title: 'Column 2', dataIndex: 'address', key: '2' },
  { title: 'Column 3', dataIndex: 'address', key: '3' },
  { title: 'Column 4', dataIndex: 'address', key: '4' },
  { title: 'Column 5', dataIndex: 'address', key: '5' },
  { title: 'Column 6', dataIndex: 'address', key: '6' },
  { title: 'Column 7', dataIndex: 'address', key: '7' },
  { title: 'Column 8', dataIndex: 'address', key: '8' },
]

const defaultCheckedList = baseColumns.map(item => item?.key as string)
const checkedList = ref<string[]>(defaultCheckedList)

const options = baseColumns.map(({ key, title }) => ({
  label: title as string,
  value: key as string,
}))

const columns = computed(() =>
  baseColumns.map(item => ({
    ...item,
    hidden: !checkedList.value.includes(item?.key as string),
  })),
)

const dataSource: DataType[] = [
  { key: '1', name: 'John Brown', age: 32, address: 'New York Park' },
  { key: '2', name: 'Jim Green', age: 40, address: 'London Park' },
]
</script>

<template>
  <div>
    <sue-divider>Columns displayed</sue-divider>
    <sue-checkbox-group
      v-model:value="checkedList"
      :options="options"
    />
    <sue-table
      :columns="columns"
      :data-source="dataSource"
      :style="{ marginTop: '24px' }"
    />
  </div>
</template>
```
### 拖动行排序
使用自定义元素，我们可以采用原生来实现拖拽排序。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { ref } from 'vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const dataSource = ref<DataType[]>([
  { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park' },
  { key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park' },
  { key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park' },
])

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
]

const dragKey = ref<string | null>(null)

const onRow: TableProps['onRow'] = record => ({
  draggable: true,
  onDragstart: () => {
    dragKey.value = record.key
  },
  onDragover: (event: DragEvent) => {
    event.preventDefault()
  },
  onDrop: () => {
    if (!dragKey.value || dragKey.value === record.key) {
      return
    }
    const current = [...dataSource.value]
    const fromIndex = current.findIndex(item => item.key === dragKey.value)
    const toIndex = current.findIndex(item => item.key === record.key)
    if (fromIndex === -1 || toIndex === -1) {
      return
    }
    const [moved] = current.splice(fromIndex, 1)
    current.splice(toIndex, 0, moved!)
    dataSource.value = current
    dragKey.value = null
  },
})
</script>

<template>
  <sue-table :columns="columns" :data-source="dataSource" :on-row="onRow" />
</template>
```
### 拖动手柄排序
使用原生api来实现一个拖拽操作列。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { ref } from 'vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const dataSource = ref<DataType[]>([
  { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park' },
  { key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park' },
  { key: '3', name: 'Joe Black', age: 32, address: 'Sydney No. 1 Lake Park' },
])

const columns: TableProps['columns'] = [
  { title: '', key: 'sort', width: 48 },
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
]

const dragKey = ref<string | null>(null)

function onHandleDragStart(record: any, event: DragEvent) {
  dragKey.value = record.key
  event.dataTransfer?.setData('text/plain', record.key)
}

const onRow: TableProps['onRow'] = record => ({
  onDragover: (event: DragEvent) => {
    event.preventDefault()
  },
  onDrop: () => {
    if (!dragKey.value || dragKey.value === record.key) {
      return
    }
    const current = [...dataSource.value]
    const fromIndex = current.findIndex(item => item.key === dragKey.value)
    const toIndex = current.findIndex(item => item.key === record.key)
    if (fromIndex === -1 || toIndex === -1) {
      return
    }
    const [moved] = current.splice(fromIndex, 1)
    current.splice(toIndex, 0, moved!)
    dataSource.value = current
    dragKey.value = null
  },
})
</script>

<template>
  <sue-table :columns="columns" :data-source="dataSource" :on-row="onRow">
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'sort'">
        <span class="drag-handle color-text-tertiary" draggable="true" @dragstart="onHandleDragStart(record, $event)">::</span>
      </template>
    </template>
  </sue-table>
</template>

<style scoped>
.drag-handle {
  cursor: grab;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}
</style>
```
### 调整列宽
可调整列宽。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { computed, defineComponent, h, onBeforeUnmount, ref } from 'vue'

interface DataType {
  key: number
  date: string
  amount: number
  type: string
  note: string
}

interface ResizeInfo {
  size: {
    width: number
  }
}

interface ResizableTitleProps {
  width?: number
  onResize?: (event: MouseEvent, info: ResizeInfo) => void
}

type ColumnsType = NonNullable<TableProps['columns']>

const ResizableTitle = defineComponent<ResizableTitleProps>({
  name: 'ResizableTitle',
  inheritAttrs: false,
  props: ['width', 'onResize'] as any,
  setup(props, { slots, attrs }) {
    const dragging = ref(false)
    const stopNextClick = ref(false)
    let startX = 0
    let startWidth = 0

    const onMouseMove = (event: MouseEvent) => {
      if (!dragging.value) {
        return
      }
      stopNextClick.value = true
      const nextWidth = Math.max(startWidth + event.clientX - startX, 40)
      props.onResize?.(event, { size: { width: nextWidth } })
    }

    const onMouseUp = () => {
      dragging.value = false
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseup', onMouseUp)
      setTimeout(() => {
        stopNextClick.value = false
      }, 0)
    }

    const onMouseDown = (event: MouseEvent) => {
      event.preventDefault()
      event.stopPropagation()
      dragging.value = true
      stopNextClick.value = false
      startX = event.clientX
      startWidth = props.width || (event.currentTarget as HTMLElement).parentElement?.offsetWidth || 0
      document.addEventListener('mousemove', onMouseMove)
      document.addEventListener('mouseup', onMouseUp)
    }

    const onClickCapture = (event: MouseEvent) => {
      if (stopNextClick.value) {
        event.stopPropagation()
        event.preventDefault()
        stopNextClick.value = false
      }
    }

    onBeforeUnmount(() => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseup', onMouseUp)
    })

    return () => {
      if (!props.width) {
        return h('th', attrs, slots.default?.())
      }

      return h(
        'th',
        {
          ...attrs,
          class: ['resizable-title', attrs.class],
          style: { ...(attrs.style as any), width: `${props.width}px` },
          onClickCapture,
        },
        [
          slots.default?.(),
          h('span', {
            class: 'resizable-handle',
            onMousedown: onMouseDown,
          }),
        ],
      )
    }
  },
})

const columns = ref<ColumnsType>([
  {
    title: 'Date',
    dataIndex: 'date',
    width: 200,
  },
  {
    title: 'Amount',
    dataIndex: 'amount',
    width: 100,
    sorter: (a, b) => a.amount - b.amount,
  },
  {
    title: 'Type',
    dataIndex: 'type',
    width: 100,
  },
  {
    title: 'Note',
    dataIndex: 'note',
    width: 100,
  },
  {
    title: 'Action',
    key: 'action',
  },
])

const dataSource: DataType[] = [
  {
    key: 0,
    date: '2018-02-11',
    amount: 120,
    type: 'income',
    note: 'transfer',
  },
  {
    key: 1,
    date: '2018-03-11',
    amount: 243,
    type: 'income',
    note: 'transfer',
  },
  {
    key: 2,
    date: '2018-04-11',
    amount: 98,
    type: 'income',
    note: 'transfer',
  },
]

function handleResize(index: number) {
  return (_event: MouseEvent, { size }: ResizeInfo) => {
    columns.value = columns.value.map((col, colIndex) =>
      colIndex === index ? { ...col, width: size.width } : col,
    )
  }
}

const mergedColumns = computed<TableProps['columns']>(() =>
  columns.value.map((col, index) => ({
    ...col,
    onHeaderCell: (column: any) => ({
      width: column.width,
      onResize: handleResize(index),
    }),
  })),
)

const components = {
  header: {
    cell: ResizableTitle,
  },
}
</script>

<template>
  <sue-table
    bordered
    :components="components"
    :columns="mergedColumns"
    :data-source="dataSource"
  >
    <template #bodyCell="{ column }">
      <template v-if="column.key === 'action'">
        <a>Delete</a>
      </template>
    </template>
  </sue-table>
</template>

<style>
.resizable-title {
  position: relative;
}

.resizable-handle {
  position: absolute;
  top: 0;
  right: -4px;
  width: 8px;
  height: 100%;
  cursor: col-resize;
  user-select: none;
}
</style>
```
### 整行编辑
带行编辑功能的表格。

> 所有可编辑表格不能采用`v-model:value="record.xxx"`的形式来双向绑定数据，否则会导致数据异常。
> 所有的数据都建议采用表单的形式来进行数据的收集和校验。
```vue
<script setup lang="ts">
import type { FormInstance, TableProps } from '@sue/design-web-vue'
import { ref } from 'vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const originData = Array.from({ length: 100 }).map<DataType>((_, i) => ({
  key: i.toString(),
  name: `Edward ${i}`,
  age: 32,
  address: `London Park no. ${i}`,
}))

const dataSource = ref<DataType[]>(originData)
const formRef = ref<FormInstance | null>(null)
const formModel = ref<Record<string, any>>({ name: '', age: 0, address: '' })
const editingKey = ref('')

const editableColumns = new Set(['name', 'age', 'address'])
const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name', width: '25%' },
  { title: 'Age', dataIndex: 'age', key: 'age', width: '15%' },
  { title: 'Address', dataIndex: 'address', key: 'address', width: '40%' },
  { title: 'Operation', key: 'operation' },
]

const isEditing = (record: Record<string, any>) => record.key === editingKey.value

function edit(record: Record<string, any>) {
  formModel.value = { name: record.name, age: record.age, address: record.address }
  editingKey.value = record.key
}

async function save(key: string) {
  try {
    const values = await formRef.value?.validateFields()
    if (!values) {
      return
    }
    const newData = [...dataSource.value]
    const index = newData.findIndex(item => item.key === key)
    if (index > -1) {
      const item = newData[index]
      newData.splice(index, 1, { ...item, ...values } as DataType)
    }
    else {
      newData.push({ key, ...values } as DataType)
    }
    dataSource.value = newData
    editingKey.value = ''
  }
  catch (err) {
    console.log('Validate Failed:', err)
  }
}

function cancel() {
  editingKey.value = ''
}
</script>

<template>
  <sue-form ref="formRef" :model="formModel">
    <sue-table
      :columns="columns"
      :data-source="dataSource"
      :pagination="{ onChange: cancel }"
      bordered
    >
      <template #bodyCell="{ column, record, text }">
        <template v-if="column.key === 'operation'">
          <template v-if="isEditing(record)">
            <sue-space size="small">
              <a style="margin-inline-end: 8px" @click="save(record.key)">
                Save
              </a>
              <sue-popconfirm title="Sure to cancel?" @confirm="cancel">
                <a>Cancel</a>
              </sue-popconfirm>
            </sue-space>
          </template>
          <template v-else>
            <a
              :class="{ 'sue-editable-text-disabled': editingKey !== '' }"
              @click="editingKey === '' && edit(record)"
            >
              Edit
            </a>
          </template>
        </template>
        <template v-else-if="editableColumns.has(String(column.dataIndex))">
          <template v-if="isEditing(record)">
            <sue-form-item
              :name="column.dataIndex as string"
              :rules="[{ required: true, message: `Please Input ${column.title}!` }]"
              style="margin: 0"
            >
              <sue-input-number
                v-if="column.dataIndex === 'age'"
                v-model:value="formModel[column.dataIndex as string]"
              />
              <sue-input
                v-else
                v-model:value="formModel[column.dataIndex as string]"
              />
            </sue-form-item>
          </template>
          <template v-else>
            {{ text }}
          </template>
        </template>
      </template>
    </sue-table>
  </sue-form>
</template>
```
### 单元格编辑
带单元格编辑功能的表格。
```vue
<script setup lang="ts">
import type { TableDataIndex, TableProps } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

interface DataType {
  key: string
  name: string
  age: string
  address: string
}

const dataSource = ref<DataType[]>([
  { key: '0', name: 'Edward King 0', age: '32', address: 'London, Park Lane no. 0' },
  { key: '1', name: 'Edward King 1', age: '32', address: 'London, Park Lane no. 1' },
])
const count = ref(2)

const editing = ref<{ key: string, dataIndex: keyof DataType } | null>(null)
const inputValue = ref('')

const editableColumns = new Set(['name'])

function startEdit(record: Record<string, any>, dataIndex: TableDataIndex) {
  editing.value = { key: record.key, dataIndex }
  inputValue.value = String(record[dataIndex])
}

const columns = computed<TableProps['columns']>(() => [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    width: '30%',
    onCell: (record) => {
      return {
        onClick() {
          startEdit(record, 'name')
        },
      }
    },
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',

  },
  { title: 'Address', dataIndex: 'address', key: 'address' },
  { title: 'Operation', key: 'operation' },
])
function saveEdit(record: Record<string, any>) {
  if (!editing.value) {
    return
  }
  const { dataIndex } = editing.value
  dataSource.value = dataSource.value.map((item) => {
    if (item.key === record.key) {
      return { ...item, [dataIndex]: inputValue.value }
    }
    return item
  })
  editing.value = null
}

function handleAdd() {
  const nextKey = String(count.value)
  dataSource.value = [
    ...dataSource.value,
    {
      key: nextKey,
      name: `Edward King ${nextKey}`,
      age: '32',
      address: `London, Park Lane no. ${nextKey}`,
    },
  ]
  count.value += 1
}

function handleDelete(key: string) {
  dataSource.value = dataSource.value.filter(item => item.key !== key)
  if (editing.value?.key === key) {
    editing.value = null
  }
}
</script>

<template>
  <div style="margin-bottom: 16px">
    <sue-button type="primary" @click="handleAdd">
      Add a row
    </sue-button>
  </div>
  <sue-table :columns="columns" :data-source="dataSource" bordered>
    <template #bodyCell="{ column, record, text }">
      <template v-if="column.key === 'operation'">
        <sue-popconfirm title="Sure to delete?" @confirm="handleDelete(record.key)">
          <a>Delete</a>
        </sue-popconfirm>
      </template>
      <template v-else-if="editableColumns.has(String(column.dataIndex))">
        <template v-if="editing && editing.key === record.key && editing.dataIndex === column.dataIndex">
          <sue-input
            v-model:value="inputValue"
            @keyup.enter="saveEdit(record)"
            @blur="saveEdit(record)"
          />
        </template>
        <template v-else>
          {{ text }}
        </template>
      </template>
    </template>
  </sue-table>
</template>

<style>
.editable-cell {
  cursor: pointer;
  padding-inline-end: 24px;
}
</style>
```
### 超出省略
设置 `column.ellipsis` 可以让单元格内容根据宽度自动省略。

> 列头缩略暂不支持和排序筛选一起使用。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name', width: 150 },
  { title: 'Age', dataIndex: 'age', key: 'age', width: 80 },
  { title: 'Address', dataIndex: 'address', key: 'address 1', ellipsis: true },
  { title: 'Long Column Long Column Long Column', dataIndex: 'address', key: 'address 2', ellipsis: true },
  { title: 'Long Column Long Column', dataIndex: 'address', key: 'address 3', ellipsis: true },
  { title: 'Long Column', dataIndex: 'address', key: 'address 4', ellipsis: true },
]

const dataSource: DataType[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park, New York No. 1 Lake Park',
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 2 Lake Park, London No. 2 Lake Park',
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park, Sydney No. 1 Lake Park',
  },
]
</script>

<template>
  <sue-table :columns="columns" :data-source="dataSource">
    <template #bodyCell="{ column, text }">
      <template v-if="column.key === 'name'">
        <a>{{ text }}</a>
      </template>
    </template>
  </sue-table>
</template>
```
### 自定义省略提示
设置 `column.ellipsis.showTitle` 关闭单元格内容自动省略后默认的 `title` 提示, 使用 `Tooltip` 替代。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name', width: 150 },
  { title: 'Age', dataIndex: 'age', key: 'age', width: 80 },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address 1',
    ellipsis: { showTitle: false },
  },
  {
    title: 'Long Column Long Column Long Column',
    dataIndex: 'address',
    key: 'address 2',
    ellipsis: { showTitle: false },
  },
  {
    title: 'Long Column Long Column',
    dataIndex: 'address',
    key: 'address 3',
    ellipsis: { showTitle: false },
  },
  {
    title: 'Long Column',
    dataIndex: 'address',
    key: 'address 4',
    ellipsis: { showTitle: false },
  },
]

const dataSource: DataType[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park, New York No. 1 Lake Park',
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 2 Lake Park, London No. 2 Lake Park',
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park, Sydney No. 1 Lake Park',
  },
]

const addressColumnKeys = new Set(['address 1', 'address 2', 'address 3', 'address 4'])
</script>

<template>
  <sue-table :columns="columns" :data-source="dataSource">
    <template #bodyCell="{ column, text }">
      <template v-if="column.key === 'name'">
        <a>{{ text }}</a>
      </template>
      <template v-else-if="addressColumnKeys.has(String(column.key))">
        <sue-tooltip placement="topLeft" :title="text">
          <span class="ellipsis-text">{{ text }}</span>
        </sue-tooltip>
      </template>
    </template>
  </sue-table>
</template>

<style scoped>
.ellipsis-text {
  display: inline-block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
```
### 可展开行
当表格内容较多不能一次性完全展示时。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key: number
  name: string
  age: number
  address: string
  description: string
}

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
  { title: 'Action', dataIndex: '', key: 'x' },
]

const dataSource: DataType[] = [
  {
    key: 1,
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
    description: 'My name is John Brown, I am 32 years old, living in New York No. 1 Lake Park.',
  },
  {
    key: 2,
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
    description: 'My name is Jim Green, I am 42 years old, living in London No. 1 Lake Park.',
  },
  {
    key: 3,
    name: 'Not Expandable',
    age: 29,
    address: 'Jiangsu No. 1 Lake Park',
    description: 'This not expandable',
  },
  {
    key: 4,
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
    description: 'My name is Joe Black, I am 32 years old, living in Sydney No. 1 Lake Park.',
  },
]
</script>

<template>
  <sue-table
    :columns="columns"
    :data-source="dataSource"
    :expandable="{ rowExpandable: record => record.name !== 'Not Expandable' }"
  >
    <template #expandedRowRender="{ record }">
      <p style="margin: 0">
        {{ record.description }}
      </p>
    </template>
    <template #bodyCell="{ column }">
      <template v-if="column.key === 'x'">
        <a>Delete</a>
      </template>
    </template>
  </sue-table>
</template>
```
### 展开与粘性表头
使用 `expandedRowOffset` 自定义展开子表格偏移列数
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { Table } from '@sue/design-web-vue'

interface DataType {
  key: number
  team: string
  name: string
  age: number
  address: string
  description: string
}

const columns: TableProps['columns'] = [
  {
    title: 'Team',
    dataIndex: 'team',
    key: 'team',
    onCell: (_record, index = 0) => (index % 2 === 0 ? { rowSpan: 2 } : { rowSpan: 0 }),
    width: 100,
  },
  Table.EXPAND_COLUMN,
  { title: 'Name', dataIndex: 'name', key: 'name', width: 150 },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
  { title: 'Action', dataIndex: '', key: 'x' },
]

const dataSource: DataType[] = [
  {
    key: 1,
    team: 'Team A',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
    description: 'My name is John Brown, I am 32 years old, living in New York No. 1 Lake Park.',
  },
  {
    key: 2,
    team: 'Team A',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
    description: 'My name is Jim Green, I am 42 years old, living in London No. 1 Lake Park.',
  },
  {
    key: 3,
    team: 'Team B',
    name: 'Not Expandable',
    age: 29,
    address: 'Jiangsu No. 1 Lake Park',
    description: 'This not expandable',
  },
  {
    key: 4,
    team: 'Team B',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
    description: 'My name is Joe Black, I am 32 years old, living in Sydney No. 1 Lake Park.',
  },
]
</script>

<template>
  <sue-table
    bordered
    :columns="columns"
    :data-source="dataSource"
    :expandable="{ expandedRowOffset: 3 }"
  >
    <template #expandedRowRender="{ record }">
      <div>{{ record.description }}</div>
    </template>
    <template #bodyCell="{ column }">
      <template v-if="column.key === 'x'">
        <a>Delete</a>
      </template>
    </template>
  </sue-table>
</template>
```
### 嵌套表格
展示每行数据更详细的信息。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'

interface ExpandedDataType {
  key: string
  date: string
  name: string
  upgradeNum: string
}

interface DataType {
  key: string
  name: string
  platform: string
  version: string
  upgradeNum: number
  creator: string
  createdAt: string
}

const items = [
  { key: '1', label: 'Action 1' },
  { key: '2', label: 'Action 2' },
]

const expandColumns: TableProps['columns'] = [
  { title: 'Date', dataIndex: 'date', key: 'date' },
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Status', key: 'state' },
  { title: 'Upgrade Status', dataIndex: 'upgradeNum', key: 'upgradeNum' },
  { title: 'Action', key: 'operation' },
]

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Platform', dataIndex: 'platform', key: 'platform' },
  { title: 'Version', dataIndex: 'version', key: 'version' },
  { title: 'Upgraded', dataIndex: 'upgradeNum', key: 'upgradeNum' },
  { title: 'Creator', dataIndex: 'creator', key: 'creator' },
  { title: 'Date', dataIndex: 'createdAt', key: 'createdAt' },
  { title: 'Action', key: 'operation' },
]

const expandDataSource: ExpandedDataType[] = Array.from({ length: 3 }).map((_, i) => ({
  key: String(i),
  date: '2014-12-24 23:12:00',
  name: 'This is production name',
  upgradeNum: 'Upgraded: 56',
}))

const dataSource: DataType[] = Array.from({ length: 3 }).map((_, i) => ({
  key: String(i),
  name: 'Screen',
  platform: 'iOS',
  version: '10.3.4.5654',
  upgradeNum: 500,
  creator: 'Jack',
  createdAt: '2014-12-24 23:12:00',
}))

const expandable = {
  defaultExpandedRowKeys: ['0'],
}
</script>

<template>
  <sue-table
    :columns="columns"
    :data-source="dataSource"
    :expandable="expandable"
  >
    <template #expandedRowRender>
      <sue-table
        :columns="expandColumns"
        :data-source="expandDataSource"
        :pagination="false"
      >
        <template #bodyCell="{ column }">
          <template v-if="column.key === 'state'">
            <sue-badge status="success" text="Finished" />
          </template>
          <template v-else-if="column.key === 'operation'">
            <sue-space size="medium">
              <a>Pause</a>
              <a>Stop</a>
              <sue-dropdown :menu="{ items }">
                <a>
                  More
                  <DownOutlined />
                </a>
              </sue-dropdown>
            </sue-space>
          </template>
        </template>
      </sue-table>
    </template>
    <template #bodyCell="{ column }">
      <template v-if="column.key === 'operation'">
        <a>Publish</a>
      </template>
    </template>
  </sue-table>
  <sue-table
    :columns="columns"
    :data-source="dataSource"
    :expandable="expandable"
    size="medium"
  >
    <template #expandedRowRender>
      <sue-table
        :columns="expandColumns"
        :data-source="expandDataSource"
        :pagination="false"
      >
        <template #bodyCell="{ column }">
          <template v-if="column.key === 'state'">
            <sue-badge status="success" text="Finished" />
          </template>
          <template v-else-if="column.key === 'operation'">
            <sue-space size="medium">
              <a>Pause</a>
              <a>Stop</a>
              <sue-dropdown :menu="{ items }">
                <a>
                  More
                  <DownOutlined />
                </a>
              </sue-dropdown>
            </sue-space>
          </template>
        </template>
      </sue-table>
    </template>
    <template #bodyCell="{ column }">
      <template v-if="column.key === 'operation'">
        <a>Publish</a>
      </template>
    </template>
  </sue-table>
  <sue-table
    :columns="columns"
    :data-source="dataSource"
    :expandable="expandable"
    size="small"
  >
    <template #expandedRowRender>
      <sue-table
        :columns="expandColumns"
        :data-source="expandDataSource"
        :pagination="false"
      >
        <template #bodyCell="{ column }">
          <template v-if="column.key === 'state'">
            <sue-badge status="success" text="Finished" />
          </template>
          <template v-else-if="column.key === 'operation'">
            <sue-space size="medium">
              <a>Pause</a>
              <a>Stop</a>
              <sue-dropdown :menu="{ items }">
                <a>
                  More
                  <DownOutlined />
                </a>
              </sue-dropdown>
            </sue-space>
          </template>
        </template>
      </sue-table>
    </template>
    <template #bodyCell="{ column }">
      <template v-if="column.key === 'operation'">
        <a>Publish</a>
      </template>
    </template>
  </sue-table>
</template>
```
### 树形数据
表格支持树形数据的展示，当数据中有 `children` 字段时会自动展示为树形表格，如果不需要或配置为其他字段可以用 `childrenColumnName` 进行配置。

可以通过设置 `indentSize` 以控制每一层的缩进宽度。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

interface DataType {
  key: number
  name: string
  age: number
  address: string
  children?: DataType[]
}

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age', width: '12%' },
  { title: 'Address', dataIndex: 'address', key: 'address', width: '30%' },
]

const dataSource: DataType[] = [
  {
    key: 1,
    name: 'John Brown sr.',
    age: 60,
    address: 'New York No. 1 Lake Park',
    children: [
      {
        key: 11,
        name: 'John Brown',
        age: 42,
        address: 'New York No. 2 Lake Park',
      },
      {
        key: 12,
        name: 'John Brown jr.',
        age: 30,
        address: 'New York No. 3 Lake Park',
        children: [
          {
            key: 121,
            name: 'Jimmy Brown',
            age: 16,
            address: 'New York No. 3 Lake Park',
          },
        ],
      },
      {
        key: 13,
        name: 'Jim Green sr.',
        age: 72,
        address: 'London No. 1 Lake Park',
        children: [
          {
            key: 131,
            name: 'Jim Green',
            age: 42,
            address: 'London No. 2 Lake Park',
            children: [
              {
                key: 1311,
                name: 'Jim Green jr.',
                age: 25,
                address: 'London No. 3 Lake Park',
              },
              {
                key: 1312,
                name: 'Jimmy Green sr.',
                age: 18,
                address: 'London No. 4 Lake Park',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 2,
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
  },
]

const checkStrictly = ref(false)

const rowSelection = computed<TableProps['rowSelection']>(() => ({
  checkStrictly: checkStrictly.value,
  onChange: (selectedRowKeys, selectedRows, info) => {
    console.log(
      `selectedRowKeys: ${selectedRowKeys}`,
      'selectedRows: ',
      selectedRows,
      'info',
      info,
    )
  },
  onSelect: (record, selected, selectedRows) => {
    console.log(record, selected, selectedRows)
  },
}))
</script>

<template>
  <sue-space align="center" style="margin-bottom: 16px">
    CheckStrictly:
    <sue-switch v-model:checked="checkStrictly" />
  </sue-space>
  <sue-table :columns="columns" :data-source="dataSource" :row-selection="rowSelection" />
</template>
```
### 行选择
第一列是联动的选择框。可以通过 `rowSelection.type` 属性指定选择类型，默认为 `checkbox`。

> 默认点击 checkbox 触发选择行为，需要点击行触发可以参考例子：<https://codesandbox.io/s/000vqw38rl>
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const dataSource: DataType[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
  },
  {
    key: '4',
    name: 'Disabled User',
    age: 99,
    address: 'Sydney No. 1 Lake Park',
  },
]

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
]

const selectionType = ref<'checkbox' | 'radio'>('checkbox')

const selectedRowKeys = ref<Array<string | number>>([])
const rowSelection = computed<TableProps['rowSelection']>(() => ({
  type: selectionType.value,
  selectedRowKeys: selectedRowKeys.value,
  onChange: (_selectedRowKeys, selectedRows) => {
    console.log(`selectedRowKeys: ${_selectedRowKeys}`, 'selectedRows: ', selectedRows)
    selectedRowKeys.value = _selectedRowKeys
  },
  getCheckboxProps: record => ({
    disabled: record.name === 'Disabled User',
    name: record.name,
  }),
}))
</script>

<template>
  <div>
    <sue-radio-group v-model:value="selectionType">
      <sue-radio value="checkbox">
        Checkbox
      </sue-radio>
      <sue-radio value="radio">
        radio
      </sue-radio>
    </sue-radio-group>
    <sue-divider />
    <sue-table :columns="columns" :data-source="dataSource" :row-selection="rowSelection">
      <template #bodyCell="{ column, text }">
        <template v-if="column.key === 'name'">
          <a>{{ text }}</a>
        </template>
      </template>
    </sue-table>
  </div>
</template>
```
### 自定义选择
通过 `rowSelection.selections` 自定义选择项，默认不显示下拉选项，设为 `true` 时显示默认选择项。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { Table } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

type TableRowSelection = TableProps['rowSelection']
type Key = string | number

interface DataType {
  key: Key
  name: string
  age: number
  address: string
}

const dataSource = Array.from({ length: 46 }).map<DataType>((_, i) => ({
  key: i,
  name: `Edward King ${i}`,
  age: 32,
  address: `London, Park Lane no. ${i}`,
}))

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
]

const selectedRowKeys = ref<Key[]>([])

function onSelectChange(newSelectedRowKeys: Key[]) {
  console.log('selectedRowKeys changed: ', newSelectedRowKeys)
  selectedRowKeys.value = newSelectedRowKeys
}

const rowSelection = computed<TableRowSelection>(() => ({
  selectedRowKeys: selectedRowKeys.value,
  onChange: onSelectChange,
  selections: [
    Table.SELECTION_ALL,
    Table.SELECTION_INVERT,
    Table.SELECTION_NONE,
    {
      key: 'odd',
      text: 'Select Odd Row',
      onSelect: (changeableRowKeys) => {
        selectedRowKeys.value = (changeableRowKeys as Key[]).filter((_, index) => index % 2 === 0)
      },
    },
    {
      key: 'even',
      text: 'Select Even Row',
      onSelect: (changeableRowKeys) => {
        selectedRowKeys.value = (changeableRowKeys as Key[]).filter((_, index) => index % 2 === 1)
      },
    },
  ],
}))
</script>

<template>
  <sue-table :columns="columns" :data-source="dataSource" :row-selection="rowSelection" />
</template>
```
### 选择与操作
选择后进行操作，完成后清空选择，通过 `rowSelection.selectedRowKeys` 来控制选中项。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

type TableRowSelection = TableProps['rowSelection']
type Key = string | number

interface DataType {
  key: Key
  name: string
  age: number
  address: string
}

const dataSource = Array.from({ length: 46 }).map<DataType>((_, i) => ({
  key: i,
  name: `Edward King ${i}`,
  age: 32,
  address: `London, Park Lane no. ${i}`,
}))

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
]

const selectedRowKeys = ref<Key[]>([])
const loading = ref(false)

function start() {
  loading.value = true
  setTimeout(() => {
    selectedRowKeys.value = []
    loading.value = false
  }, 1000)
}

function onSelectChange(newSelectedRowKeys: Key[]) {
  console.log('selectedRowKeys changed: ', newSelectedRowKeys)
  selectedRowKeys.value = newSelectedRowKeys
}

const rowSelection = computed<TableRowSelection>(() => ({
  selectedRowKeys: selectedRowKeys.value,
  onChange: onSelectChange,
}))

const hasSelected = computed(() => selectedRowKeys.value.length > 0)
</script>

<template>
  <sue-flex gap="middle" vertical>
    <sue-flex align="center" gap="middle">
      <sue-button type="primary" :disabled="!hasSelected" :loading="loading" @click="start">
        Reload
      </sue-button>
      <span v-if="hasSelected">
        Selected {{ selectedRowKeys.length }} items
      </span>
    </sue-flex>
    <sue-table :columns="columns" :data-source="dataSource" :row-selection="rowSelection" />
  </sue-flex>
</template>
```
### 重置筛选
使用受控属性对筛选和排序状态进行控制。

> 1. columns 中定义了 filteredValue 和 sortOrder 属性即视为受控模式。
> 2. 只支持同时对一列进行排序，请保证只有一列的 sortOrder 属性是生效的。
> 3. 务必指定 `column.key`。
```vue
<script setup lang="ts">
import type { TableEmits, TableProps } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

type OnChange = NonNullable<TableEmits['change']>
type Filters = Parameters<OnChange>[1]
type Sorter = Parameters<OnChange>[2]
type Sorts = Sorter extends any[] ? Sorter[number] : Sorter

interface DataType {
  key: string
  name: string
  age: number
  address: string
}

const dataSource: DataType[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
  },
  {
    key: '4',
    name: 'Jim Red',
    age: 32,
    address: 'London No. 2 Lake Park',
  },
]

const filteredInfo = ref<Filters>({})
const sortedInfo = ref<Record<string, any>>({})

const columns = computed<TableProps['columns']>(() => [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    filters: [
      { text: 'Joe', value: 'Joe' },
      { text: 'Jim', value: 'Jim' },
    ],
    filteredValue: filteredInfo.value?.name || null,
    onFilter: (value, record) => record.name.includes(String(value)),
    sorter: (a, b) => a.name.length - b.name.length,
    sortOrder: sortedInfo.value.columnKey === 'name' ? sortedInfo.value.order : null,
    ellipsis: true,
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
    sorter: (a, b) => a.age - b.age,
    sortOrder: sortedInfo.value.columnKey === 'age' ? sortedInfo.value.order : null,
    ellipsis: true,
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
    filters: [
      { text: 'London', value: 'London' },
      { text: 'New York', value: 'New York' },
    ],
    filteredValue: filteredInfo.value?.address || null,
    onFilter: (value, record) => record.address.includes(String(value)),
    sorter: (a, b) => a.address.length - b.address.length,
    sortOrder: sortedInfo.value.columnKey === 'address' ? sortedInfo.value.order : null,
    ellipsis: true,
  },
])

const handleChange: OnChange = (pagination, filters, sorter) => {
  console.log('Various parameters', pagination, filters, sorter)
  filteredInfo.value = filters
  sortedInfo.value = Array.isArray(sorter) ? ((sorter[0] || {}) as Sorts) : (sorter as Sorts)
}

function clearFilters() {
  filteredInfo.value = {}
}

function clearAll() {
  filteredInfo.value = {}
  sortedInfo.value = {} as Sorts
}

function setAgeSort() {
  sortedInfo.value = {
    order: 'descend',
    columnKey: 'age',
  } as Sorts
}
</script>

<template>
  <sue-space style="margin-bottom: 16px">
    <sue-button @click="setAgeSort">
      Sort age
    </sue-button>
    <sue-button @click="clearFilters">
      Clear filters
    </sue-button>
    <sue-button @click="clearAll">
      Clear filters and sorters
    </sue-button>
  </sue-space>
  <sue-table :columns="columns" :data-source="dataSource" @change="handleChange" />
</template>
```
### 虚拟列表
通过 `virtual` 开启虚拟滚动，此时 `scroll.x` 与 `scroll.y` 必须设置且为 `number` 类型。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

interface RecordType {
  id: number
  firstName: string
  lastName: string
  age: number
  address1: string
  address2: string
  address3: string
}

const fixedColumns: TableProps['columns'] = [
  {
    title: 'ID',
    dataIndex: 'id',
    width: 100,
    fixed: 'start',
  },
  {
    title: 'FistName',
    dataIndex: 'firstName',
    width: 120,
    fixed: 'start',
  },
  {
    title: 'LastName',
    dataIndex: 'lastName',
    width: 120,
    fixed: 'start',
  },
  {
    title: 'Group',
    key: 'group',
    width: 120,
    render: (_text, record) => `Group ${Math.floor(record.id / 4)}`,
    onCell: record => ({
      rowSpan: record.id % 4 === 0 ? 4 : 0,
    }),
  },
  {
    title: 'Age',
    dataIndex: 'age',
    width: 100,
    onCell: record => ({
      colSpan: record.id % 4 === 0 ? 2 : 1,
    }),
  },
  {
    title: 'Address 1',
    dataIndex: 'address1',
    onCell: record => ({
      colSpan: record.id % 4 === 0 ? 0 : 1,
    }),
  },
  {
    title: 'Address 2',
    dataIndex: 'address2',
  },
  {
    title: 'Address 3',
    dataIndex: 'address3',
  },
  {
    title: 'Action',
    key: 'action',
    width: 150,
    fixed: 'end',
  },
]

const columns: TableProps['columns'] = [
  {
    title: 'ID',
    dataIndex: 'id',
    width: 100,
  },
  {
    title: 'FistName',
    dataIndex: 'firstName',
    width: 120,
  },
  {
    title: 'LastName',
    dataIndex: 'lastName',
  },
]

const fixed = ref(true)
const bordered = ref(true)
const expanded = ref(false)
const empty = ref(false)
const count = ref(10000)
const tableRef = ref<any>(null)

const countOptions = [
  { label: 'None', value: 0 },
  { label: 'Less', value: 4 },
  { label: 'Lot', value: 10000 },
]

function getData(length: number) {
  return Array.from({ length }).map<RecordType>((_, index) => ({
    id: index,
    firstName: `First_${index.toString(16)}`,
    lastName: `Last_${index.toString(16)}`,
    age: 25 + (index % 10),
    address1: `New York No. ${index} Lake Park`,
    address2: `London No. ${index} Lake Park`,
    address3: `Sydney No. ${index} Lake Park`,
  }))
}

const data = computed(() => getData(count.value))

const mergedColumns = computed<TableProps['columns']>(() => {
  if (!fixed.value) {
    return columns
  }

  if (!expanded.value) {
    return fixedColumns
  }

  return fixedColumns.map(column => ({ ...column, onCell: undefined }))
})

const expandableProps = computed<TableProps['expandable']>(() => {
  if (!expanded.value) {
    return undefined
  }
  return {
    columnWidth: 48,
    rowExpandable: record => record.id % 2 === 0,
  }
})

const tableData = computed(() => (empty.value ? [] : data.value))

function scrollToIndex() {
  tableRef.value?.scrollTo?.({ index: 999 })
}
</script>

<template>
  <div style="padding: 64px">
    <sue-space direction="vertical" style="width: 100%">
      <sue-space wrap>
        <sue-switch
          v-model:checked="bordered"
          checked-children="Bordered"
          un-checked-children="Bordered"
        />
        <sue-switch
          v-model:checked="fixed"
          checked-children="Fixed"
          un-checked-children="Fixed"
        />
        <sue-switch
          v-model:checked="expanded"
          checked-children="Expandable"
          un-checked-children="Expandable"
        />
        <sue-switch
          v-model:checked="empty"
          checked-children="Empty"
          un-checked-children="Empty"
        />
        <sue-segmented v-model:value="count" :options="countOptions" />
        <sue-button v-if="data.length >= 999" @click="scrollToIndex">
          Scroll To index 999
        </sue-button>
      </sue-space>
      <sue-table
        ref="tableRef"
        virtual
        :bordered="bordered"
        :columns="mergedColumns"
        :scroll="{ x: 2000, y: 400 }"
        :row-key="record => record.id"
        :data-source="tableData"
        :pagination="false"
        :row-selection="expanded ? undefined : { type: 'radio', columnWidth: 48 }"
        :expandable="expandableProps"
      >
        <template #bodyCell="{ column }">
          <template v-if="column.key === 'action'">
            <sue-space>
              <a>Action1</a>
              <a>Action2</a>
            </sue-space>
          </template>
        </template>
        <template v-if="expanded" #expandedRowRender="{ record }">
          <p style="margin: 0">
            🎉 Expanded {{ record.address1 }}
          </p>
        </template>
      </sue-table>
    </sue-space>
  </div>
</template>
```
### 自定义样式
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Table 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataType {
  key?: string
  name?: string
  age?: number
  address?: string
  description?: string
}

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  { title: 'Address', dataIndex: 'address', key: 'address' },
  { title: 'Description', dataIndex: 'description', key: 'description' },
]

const dataSource: DataType[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
    description: 'My name is John Brown, I am 32 years old, living in New York No. 1 Lake Park.',
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
    description: 'My name is Jim Green, I am 42 years old, living in London No. 1 Lake Park.',
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
    description: 'My name is Joe Black, I am 32 years old, living in Sydney No. 1 Lake Park.',
  },
  {
    key: '4',
    name: 'Disabled User',
    age: 99,
    address: 'Sydney No. 2 Lake Park',
    description: 'This user is disabled.',
  },
]

const classes: TableProps['classes'] = {
  root: 'custom-table-root',
}

const styles: TableProps['styles'] = {
  root: {
    padding: '10px',
    borderRadius: '8px',
  },
  pagination: {
    root: {
      padding: '10px',
    },
  },
  body: {
    row: {
      outline: '1px dashed rgba(226, 225, 225, 0.1)',
    },
    cell: {
      outline: '1px dashed rgba(226, 225, 225, 0.1)',
    },
  },
}

const stylesFn: TableProps['styles'] = (info) => {
  if (info?.props?.size === 'medium') {
    return {
      root: {
        color: '#e0e0e0',
        borderRadius: '8px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
      },
      title: {
        backgroundImage: 'linear-gradient(90deg, #6a5acd, #836fff)',
        color: '#fff',
        fontSize: '1.25rem',
        fontWeight: 600,
        padding: '12px 16px',
      },
      footer: {
        color: '#9ca3af',
      },
      header: {
        cell: {
          fontWeight: 600,
          fontSize: '0.95rem',
          color: '#b8bdfd',
          padding: '12px 16px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        },
      },
      pagination: {
        root: {
          padding: '10px',
        },
        item: {
          color: '#b8bdfd',
        },
      },
    } as TableProps['styles']
  }
  return {} as any
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-table
      :columns="columns"
      :data-source="dataSource"
      :classes="classes"
      :pagination="{ pageSize: 3, simple: true }"
      :styles="styles"
      size="small"
      virtual
      :scroll="{ y: 300 }"
    >
      <template #title>
        Table Object Styles
      </template>
      <template #footer>
        Table Object Footer
      </template>
    </sue-table>
    <sue-table
      :columns="columns"
      :data-source="dataSource"
      :classes="classes"
      :pagination="{ pageSize: 3, simple: true }"
      :styles="stylesFn"
      size="medium"
    >
      <template #title>
        Table Function Styles
      </template>
      <template #footer>
        Table Function Styles
      </template>
    </sue-table>
  </sue-flex>
</template>

<style>
.custom-table-root {
  color: #e0e0e0;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}
</style>
```
### 动态配置
选择不同配置组合查看效果。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

interface DataType {
  key: number
  name: string
  age: number
  address: string
  description: string
}

type SizeType = TableProps['size']
type TablePagination = NonNullable<Exclude<TableProps['pagination'], boolean>>
type TablePaginationPlacement = NonNullable<TablePagination['placement']>[number]
type ExpandableConfig = TableProps['expandable']
type TableRowSelection = TableProps['rowSelection']

const columns: TableProps['columns'] = [
  {
    title: 'Name',
    dataIndex: 'name',
  },
  {
    title: 'Age',
    dataIndex: 'age',
    sorter: (a, b) => a.age - b.age,
  },
  {
    title: 'Address',
    dataIndex: 'address',
    filters: [
      { text: 'London', value: 'London' },
      { text: 'New York', value: 'New York' },
    ],
    onFilter: (value, record) => record.address.indexOf(value as string) === 0,
  },
  {
    title: 'Action',
    key: 'action',
    sorter: true,
  },
]

const dataSource = Array.from({ length: 10 }).map<DataType>((_, i) => ({
  key: i,
  name: 'John Brown',
  age: Number(`${i}2`),
  address: `New York No. ${i} Lake Park`,
  description: `My name is John Brown, I am ${i}2 years old, living in New York No. ${i} Lake Park.`,
}))

const defaultExpandable: ExpandableConfig = {
  expandedRowRender: record => record.description,
}

const bordered = ref(false)
const loading = ref(false)
const size = ref<SizeType>('large')
const expandableEnabled = ref(true)
const showTitle = ref(false)
const showHeader = ref(true)
const showFooter = ref(true)
const rowSelectionEnabled = ref(true)
const hasData = ref(true)
const tableLayout = ref<'unset' | 'fixed'>('unset')
const top = ref<TablePaginationPlacement>('none')
const bottom = ref<TablePaginationPlacement>('bottomEnd')
const ellipsis = ref(false)
const yScroll = ref(false)
const xScroll = ref<'unset' | 'scroll' | 'fixed'>('unset')

const scroll = computed(() => {
  const next: { x?: number | string, y?: number | string } = {}
  if (yScroll.value) {
    next.y = 240
  }
  if (xScroll.value !== 'unset') {
    next.x = '120vw'
  }
  return next
})

const tableColumns = computed<TableProps['columns']>(() => {
  const next = columns.map(column => ({
    ...column,
    ellipsis: ellipsis.value,
  }))

  if (xScroll.value === 'fixed') {
    if (next[0]) {
      next[0].fixed = true
    }
    if (next.length > 0) {
      next[next.length - 1]!.fixed = 'right'
    }
  }

  return next as TableProps['columns']
})

const expandable = computed<ExpandableConfig | undefined>(() => (
  expandableEnabled.value ? defaultExpandable : undefined
))
const rowSelection = computed<TableRowSelection | undefined>(() => (
  rowSelectionEnabled.value ? {} : undefined
))
const tableData = computed(() => (hasData.value ? dataSource : []))
const pagination = computed<TableProps['pagination']>(() => ({
  placement: [top.value, bottom.value],
}))

function handleAction() {}
</script>

<template>
  <sue-form layout="inline" class="table-demo-control-bar" style="margin-bottom: 16px">
    <sue-form-item label="Bordered">
      <sue-switch v-model:checked="bordered" />
    </sue-form-item>
    <sue-form-item label="loading">
      <sue-switch v-model:checked="loading" />
    </sue-form-item>
    <sue-form-item label="Title">
      <sue-switch v-model:checked="showTitle" />
    </sue-form-item>
    <sue-form-item label="Column Header">
      <sue-switch v-model:checked="showHeader" />
    </sue-form-item>
    <sue-form-item label="Footer">
      <sue-switch v-model:checked="showFooter" />
    </sue-form-item>
    <sue-form-item label="Expandable">
      <sue-switch v-model:checked="expandableEnabled" />
    </sue-form-item>
    <sue-form-item label="Checkbox">
      <sue-switch v-model:checked="rowSelectionEnabled" />
    </sue-form-item>
    <sue-form-item label="Fixed Header">
      <sue-switch v-model:checked="yScroll" />
    </sue-form-item>
    <sue-form-item label="Has Data">
      <sue-switch v-model:checked="hasData" />
    </sue-form-item>
    <sue-form-item label="Ellipsis">
      <sue-switch v-model:checked="ellipsis" />
    </sue-form-item>
    <sue-form-item label="Size">
      <sue-radio-group v-model:value="size">
        <sue-radio-button value="large">
          Large
        </sue-radio-button>
        <sue-radio-button value="medium">
          Middle
        </sue-radio-button>
        <sue-radio-button value="small">
          Small
        </sue-radio-button>
      </sue-radio-group>
    </sue-form-item>
    <sue-form-item label="Table Scroll">
      <sue-radio-group v-model:value="xScroll">
        <sue-radio-button value="unset">
          Unset
        </sue-radio-button>
        <sue-radio-button value="scroll">
          Scroll
        </sue-radio-button>
        <sue-radio-button value="fixed">
          Fixed Columns
        </sue-radio-button>
      </sue-radio-group>
    </sue-form-item>
    <sue-form-item label="Table Layout">
      <sue-radio-group v-model:value="tableLayout">
        <sue-radio-button value="unset">
          Unset
        </sue-radio-button>
        <sue-radio-button value="fixed">
          Fixed
        </sue-radio-button>
      </sue-radio-group>
    </sue-form-item>
    <sue-form-item label="Pagination Top">
      <sue-radio-group v-model:value="top">
        <sue-radio-button value="topStart">
          TopStart
        </sue-radio-button>
        <sue-radio-button value="topCenter">
          TopCenter
        </sue-radio-button>
        <sue-radio-button value="topEnd">
          TopEnd
        </sue-radio-button>
        <sue-radio-button value="none">
          None
        </sue-radio-button>
      </sue-radio-group>
    </sue-form-item>
    <sue-form-item label="Pagination Bottom">
      <sue-radio-group v-model:value="bottom">
        <sue-radio-button value="bottomStart">
          BottomStart
        </sue-radio-button>
        <sue-radio-button value="bottomCenter">
          BottomCenter
        </sue-radio-button>
        <sue-radio-button value="bottomEnd">
          BottomEnd
        </sue-radio-button>
        <sue-radio-button value="none">
          None
        </sue-radio-button>
      </sue-radio-group>
    </sue-form-item>
  </sue-form>
  <sue-table
    :bordered="bordered"
    :loading="loading"
    :size="size"
    :row-selection="rowSelection"
    :expandable="expandable"
    :scroll="scroll"
    :table-layout="tableLayout === 'unset' ? undefined : tableLayout"
    :show-header="showHeader"
    :columns="tableColumns"
    :data-source="tableData"
    :pagination="pagination"
  >
    <template v-if="showTitle" #title>
      Here is title
    </template>
    <template #bodyCell="{ column }">
      <template v-if="column.key === 'action'">
        <sue-space size="medium">
          <a @click.prevent="handleAction">Delete</a>
          <a @click.prevent="handleAction">
            <sue-space>
              More actions
              <DownOutlined />
            </sue-space>
          </a>
        </sue-space>
      </template>
    </template>
    <template v-if="showFooter" #footer>
      Here is footer
    </template>
  </sue-table>
</template>
```
### 表头与单元格插槽
通过 headerCell 与 bodyCell 插槽自定义表头和单元格内容。
```vue
<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'

interface DataItem {
  key: string
  name: string
  age: number
  address: string
}

const columns: TableProps['columns'] = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
  },
  {
    title: 'Action',
    key: 'action',
  },
]

const dataSource: DataItem[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
  },
]

function handleAction(record: Record<string, any>) {
  console.log('Action:', record.name)
}
</script>

<template>
  <sue-table :columns="columns" :data-source="dataSource">
    <template #headerCell="{ column }">
      <template v-if="column.key === 'name'">
        <span class="table-header-strong">{{ column.title }}</span>
      </template>
    </template>
    <template #bodyCell="{ column, text, record }">
      <template v-if="column.key === 'name'">
        <a class="table-name" @click.prevent="handleAction(record)">{{ text }}</a>
      </template>
      <template v-else-if="column.key === 'action'">
        <a @click.prevent="handleAction(record)">Action</a>
      </template>
    </template>
  </sue-table>
</template>

<style scoped>
.table-header-strong {
  font-weight: 600;
}

.table-name {
  color: var(--sue-color-link);
}
</style>
```

## API

### 属性 {#props}

通用属性参考：[通用属性](/docs/vue/common-props)

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| bordered | 是否展示外边框和列边框 | boolean | false | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record\<[SemanticDOM](#semantic-dom), string\> \| (info: \{ props \})=> Record\<[SemanticDOM](#semantic-dom), string\> | - | - |
| columns | 表格列的配置描述，具体项见下表 | [ColumnsType](#Column)\[\] | - | - |
| dataSource | 数据数组 | object[] | - | - |
| expandable | 配置展开属性 | [expandable](#expandable) | - |  |
| full | 撑满父容器高度。父容器必须提供明确高度；普通表格未设置 `scroll.y` 时，body 会自动作为垂直滚动区；显式设置 `scroll.y` 时以 `scroll.y` 为准 | boolean | false | - |
| getPopupContainer | 设置表格内各类浮层的渲染节点，如筛选菜单 | (triggerNode) => HTMLElement |  => TableHtmlElement | - |
| loading | 页面是否加载中 | boolean \| [Spin Props](/components/spin-cn#props) | false | - |
| locale | 默认文案设置，目前包括排序、过滤、空数据文案 | object | [默认值] | - |
| pagination | 分页器，参考[配置项](#pagination)或 [pagination](/components/pagination-cn) 文档，设为 false 时不展示和进行分页 | false \| TablePaginationConfig | - | - |
| rowClassName | 表格行的类名 | function(record, index): string | - |  |
| rowKey | 表格行 key 的取值，可以是字符串或一个函数 | string \| function(record): string | `key` | - |
| rowSelection | 表格行是否可选择，[配置项](#rowselection) | object | - | - |
| rowHoverable | 表格行是否开启 hover 交互 | boolean | true | - |
| scroll | 表格是否可滚动，也可以指定滚动区域的宽、高，[配置项](#scroll) | object | - | - |
| showHeader | 是否显示表头 | boolean | true | - |
| showSorterTooltip | 表头是否显示下一次排序的 tooltip 提示。当参数类型为对象时，将被设置为 Tooltip 的属性 | boolean \| [Tooltip props](/components/tooltip-cn) & `{target?: 'full-header' \| 'sorter-icon' }` | \{ target: 'full-header' \} | - |
| size | 表格大小 | `large` \| `medium` \| `small` | `large` |  |
| sortDirections | 支持的排序方式，取值为 `ascend` `descend` | Array | \[`ascend`, `descend`] | - |
| sticky | 设置粘性头部和滚动条 | boolean \| `{offsetHeader?: number, offsetScroll?: number, getContainer?:  => HTMLElement}` | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record\<[SemanticDOM](#semantic-dom), CSSProperties\> \| (info: \{ props \})=> Record\<[SemanticDOM](#semantic-dom), CSSProperties\> | - | - |
| tableLayout | 表格元素的 [table-layout](https://developer.mozilla.org/zh-CN/docs/Web/CSS/table-layout) 属性，设为 `fixed` 表示内容不会影响列的布局 | - \| `auto` \| `fixed` | 无<hr />固定表头/列或使用了 `column.ellipsis` 时，默认值为 `fixed` |  |
| dropdownPrefixCls | - | string | - | - |
| virtual | 支持虚拟列表 | boolean | - | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 分页、排序、筛选变化时触发 | (     pagination: TablePaginationConfig,     filters: Record&lt;string, FilterValue \| null&gt;,     sorter: SorterResult&lt;RecordType&gt; \| SorterResult&lt;RecordType&gt;[],     extra: TableCurrentDataSource&lt;RecordType&gt;,   ) =&gt; void | - |
| update:expandedRowKeys | - | (keys: readonly Key[]) =&gt; void | - |
| scroll | 表格是否可滚动，也可以指定滚动区域的宽、高，[配置项](#scroll) | NonNullable&lt;VcTableProps['onScroll']&gt; | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| title | 表格标题 | (data: readonly RecordType[]) =&gt; any | - |
| footer | 表格尾部 | (data: readonly RecordType[]) =&gt; any | - |
| summary | 总结栏 | (data: readonly RecordType[]) =&gt; any | - |
| emptyText | - |  =&gt; any | - |
| expandIcon | - | (info: any) =&gt; any | - |
| expandedRowRender | - | (ctx: &#123; record: RecordType, index: number, indent: number, expanded: boolean &#125;) =&gt; any | - |
| headerCell | - | (ctx: &#123; column: ColumnType&lt;RecordType&gt;, index: number, text: any &#125;) =&gt; any | - |
| bodyCell | - | (ctx: &#123; column: ColumnType&lt;RecordType&gt;, index: number, text: any, record: RecordType &#125;) =&gt; any | - |
| filterDropdown | - | (ctx: FilterDropdownProps & &#123; column: ColumnType&lt;RecordType&gt; &#125;) =&gt; any | - |
| filterIcon | - | (ctx: &#123; column: ColumnType&lt;RecordType&gt;, filtered: boolean &#125;) =&gt; any | - |

### Column

列描述数据对象，是 columns 中的一项，Column 使用相同的 API。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| align | 设置列的对齐方式 | `left` \| `right` \| `center` | `left` | - |
| className | 列样式类名 | string | - | - |
| colSpan | 表头列合并，设置为 0 时，不渲染 | number | - | - |
| dataIndex | 列数据在数据项中对应的路径，支持通过数组查询嵌套路径 | string \| string\[] | - | - |
| defaultFilteredValue | 默认筛选值 | string\[] | - | - |
| filterResetToDefaultFilteredValue | 点击重置按钮的时候，是否恢复默认筛选值 | boolean | false | - |
| defaultSortOrder | 默认排序顺序 | `ascend` \| `descend` | - | - |
| ellipsis | 超过宽度将自动省略，暂不支持和排序筛选一起使用。<br />设置为 `true` 或 `{ showTitle?: boolean }` 时，表格布局将变成 `tableLayout="fixed"`。 | boolean \| \{ showTitle?: boolean \} | false | - |
| filterDropdown | 可以自定义筛选菜单，此函数只负责渲染图层，需要自行编写各种交互 | VueNode \| (props: [FilterDropdownProps]) => VueNode | - | - |
| filtered | 是否处于筛选状态 | boolean | false | - |
| filteredValue | 筛选的受控属性，外界可用此控制列的筛选状态，值为已筛选的 value 数组 | string\[] | - | - |
| filterIcon | 自定义 filter 图标。 | VueNode \| (filtered: boolean) => VueNode | false | - |
| filterOnClose | 是否在筛选菜单关闭时触发筛选 | boolean | true | - |
| filterMultiple | 是否多选 | boolean | true | - |
| filterMode | 指定筛选菜单的用户界面 | 'menu' \| 'tree' | 'menu' | - |
| filterSearch | 筛选菜单项是否可搜索 | boolean \| function(input, record):boolean | false | - |
| filters | 表头的筛选菜单项 | object\[] | - | - |
| filterDropdownProps | 自定义下拉属性 | [DropdownProps](/components/dropdown#api) | - | - |
| fixed | （IE 下无效）列是否固定，可选 `true` (等效于 `'start'`) `'start'` `'end'` | boolean \| string | false | - |
| key | Vue 需要的 key，如果已经设置了唯一的 `dataIndex`，可以忽略这个属性 | string | - |  |
| render | 生成复杂数据的渲染函数，参数分别为当前单元格的值，当前行数据，行索引 | (value: V, record: T, index: number): VueNode | - | - |
| responsive | 响应式 breakpoint 配置列表。未设置则始终可见。 | [Breakpoint]\[] | - | - |
| rowScope | 设置列范围 | `row` \| `rowgroup` | - | - |
| shouldCellUpdate | 自定义单元格渲染时机 | (record, prevRecord) => boolean | - | - |
| showSorterTooltip | 表头显示下一次排序的 tooltip 提示, 覆盖 table 中 `showSorterTooltip` | boolean \| [Tooltip props](/components/tooltip-cn/#api) & `{target?: 'full-header' \| 'sorter-icon' }` | \{ target: 'full-header' \} | - |
| sortDirections | 支持的排序方式，覆盖 `Table` 中 `sortDirections`， 取值为 `ascend` `descend` | Array | \[`ascend`, `descend`] | - |
| sorter | 排序函数，本地排序使用一个函数(参考 [Array.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) 的 compareFunction)。需要服务端排序可设为 `true`（单列排序） 或 `{ multiple: number }`（多列排序） | function \| boolean \| \{ compare: function, multiple: number \} | - | - |
| sortOrder | 排序的受控属性，外界可用此控制列的排序，可设置为 `ascend` `descend` `null` | `ascend` \| `descend` \| null | - | - |
| sortIcon | 自定义 sort 图标 | (props: \{ sortOrder \}) => VueNode | - | - |
| title | 列头显示文字（函数用法 `3.10.0` 后支持） | VueNode \| (\{ sortColumns, filters \}) => VueNode | - | - |
| width | 列宽 | string \| number | - | - |
| minWidth | 最小列宽度，只在 `tableLayout="auto"` 时有效 | number | - | - |
| hidden | 隐藏列 | boolean | false | - |
| onCell | 设置单元格属性 | function(record, rowIndex) | - | - |
| onFilter | 本地模式下，确定筛选的运行函数 | function | - | - |
| onHeaderCell | 设置头部单元格属性 | function(column) | - | - |

### ColumnGroup

| 参数  | 说明         | 类型      | 默认值 |
| ----- | ------------ | --------- | ------ |
| title | 列头显示文字 | VueNode | -      |

### pagination

分页的配置项。

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| placement | 指定分页显示的位置， 取值为`topStart` \| `topCenter` \| `topEnd` \|`bottomStart` \| `bottomCenter` \| `bottomEnd`\| `none` | Array | \[`bottomEnd`] |

更多配置项，请查看 [`Pagination`](/components/pagination-cn)。

### expandable

展开功能的配置。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| childrenColumnName | 指定树形结构的列名 | string | children | - |
| columnTitle | 自定义展开列表头 | VueNode | - | - |
| columnWidth | 自定义展开列宽度 | string \| number | - | - |
| defaultExpandAllRows | 初始时，是否展开所有行 | boolean | false | - |
| defaultExpandedRowKeys | 默认展开的行 | string\[] | - | - |
| expandedRowClassName | 展开行的 className | string \| (record, index, indent) => string | - | - |
| expandedRowKeys | 展开的行，控制属性 | string\[] | - | - |
| expandedRowRender | 额外的展开行 | function(record, index, indent, expanded): VueNode | - | - |
| expandIcon | 自定义展开图标，参考[示例](https://stackblitz.com/edit/vitejs-vite-jezqinto?file=src%2FApp.vue) | function(props): VueNode | - | - |
| expandRowByClick | 通过点击行来展开子行 | boolean | false | - |
| fixed | 控制展开图标是否固定，可选 `true` `'left'` `'right'` | boolean \| string | false | - |
| indentSize | 展示树形数据时，每层缩进的宽度，以 px 为单位 | number | 15 | - |
| rowExpandable | 设置是否允许行展开（`dataSource` 若存在 `children` 字段将不生效） | (record) => boolean | - | - |
| showExpandColumn | 是否显示展开图标列 | boolean | true | - |
| onExpand | 点击展开图标时触发 | function(expanded, record) | - | - |
| onExpandedRowsChange | 展开的行变化时触发 | function(expandedRows) | - | - |

### rowSelection

选择功能的配置。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| align | 设置选择列的对齐方式 | `left` \| `right` \| `center` | `left` | - |
| checkStrictly | checkable 状态下节点选择完全受控（父子数据选中状态不再关联） | boolean | true | - |
| columnTitle | 自定义列表选择框标题 | VueNode \| (originalNode: VueNode) => VueNode | - | - |
| columnWidth | 自定义列表选择框宽度 | string \| number | `32px` | - |
| fixed | 把选择框列固定在左边 | boolean | - | - |
| getCheckboxProps | 选择框的默认属性配置 | function(record) | - | - |
| getTitleCheckboxProps | 标题选择框的默认属性配置 | function | - | - |
| hideSelectAll | 隐藏全选勾选框与自定义选择项 | boolean | false | - |
| preserveSelectedRowKeys | 当数据被删除时仍然保留选项的 `key` | boolean | - | - |
| renderCell | 渲染勾选框，用法与 Column 的 `render` 相同 | (checked: boolean, record: T, index: number, originNode: VueNode): VueNode | - | - |
| selectedRowKeys | 指定选中项的 key 数组，需要和 onChange 进行配合 | string\[] \| number\[] | \[] | - |
| defaultSelectedRowKeys | 默认选中项的 key 数组 | string\[] \| number\[] | \[] | - |
| selections | 自定义选择项 [配置项](#selection), 设为 `true` 时使用默认选择项 | object\[] \| boolean | true | - |
| type | 多选/单选 | `checkbox` \| `radio` | `checkbox` | - |
| onCell | 设置单元格属性，用法与 Column 的 `onCell` 相同 | function(record, rowIndex) | - | - |
| onChange | 选中项发生变化时的回调 | function(selectedRowKeys, selectedRows, info: \{ type \}) | - | - |
| onSelect | 用户手动选择/取消选择某行的回调 | function(record, selected, selectedRows, nativeEvent) | - | - |

### scroll

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| scrollToFirstRowOnChange | 当分页、排序、筛选变化后是否滚动到表格顶部 | boolean | - |
| x | 设置横向滚动，也可用于指定滚动区域的宽，可以设置为像素值，百分比，`true` 和 ['max-content'](https://developer.mozilla.org/zh-CN/docs/Web/CSS/width#max-content) | string \| number \| true | - |
| y | 设置纵向滚动，也可用于指定滚动区域的高；普通表格启用 `full` 且未设置时会内部使用自适应高度 | string \| number | - |

### selection

| 参数     | 说明                       | 类型                        | 默认值 |
| -------- | -------------------------- | --------------------------- | ------ |
| key      | Vue 需要的 key，建议设置 | string                      | -      |
| text     | 选择项显示的文字           | VueNode                   | -      |
| onSelect | 选择项点击回调             | function(changeableRowKeys) | -      |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）

<ComponentTokenTable component="Table" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
