# Table

## When To Use

- To display a collection of structured data.
- To sort, search, paginate, filter data.

## How To Use

Specify `dataSource` of Table as an array of data.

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

## Examples {#examples}

### Basic
Simple table with actions.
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
### Bordered
Add border, title and footer for table.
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
### Ajax
This example shows how to fetch and present data from a remote server, and how to implement filtering and sorting in server side by sending related parameters to server.

Setting `rowSelection.preserveSelectedRowKeys` to keep the `key` when enable selection.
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
### Pagination
Table pagination settings.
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
### Size
There are two compacted table sizes: `medium` and `small`. The `small` size is used in Modals only.

<style>#table-demo-size h4 { margin-bottom: 16px; }</style>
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
### Sticky Header
For long table，need to scroll to view the header and scroll bar，then you can now set the fixed header and scroll bar to follow the page.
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
### Fixed Header
Display large amounts of data in scrollable view.

> Specify width of columns if header and cell do not align properly. If specified width is not working or have gutter between columns, please try to leave one column at least without width to fit fluid layout, or make sure no [long word to break table layout].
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
### Fixed Columns
To fix some columns and scroll inside other columns, and you must set `scroll.x` meanwhile.

> Specify the width of columns if header and cell do not align properly. If specified width is not working or have gutter between columns, please try to leave one column at least without width to fit fluid layout, or make sure no [long word to break table layout].
>
> A fixed value which is greater than table width for `scroll.x` is recommended. The sum of unfixed columns should not greater than `scroll.x`.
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
### Fixed Columns & Header
A Solution for displaying large amounts of data with long columns.

> Specify the width of columns if header and cell do not align properly. If specified width is not working or have gutter between columns, please try to leave one column at least without width to fit fluid layout, or make sure no [long word to break table layout].
>
> A fixed value which is greater than table width for `scroll.x` is recommended. The sum of unfixed columns should not greater than `scroll.x`.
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
### Wide Fixed Columns
Fixed column only when scroll some distance, and scroll to stack other columns. Recommend use with `bordered`.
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
### Narrow Table
There are two compacted table sizes: `medium` and `small`. The `small` size is used in Modals only.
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
### Responsive
Responsive columns.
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
### Grouped Columns
Group table head with `columns[n].children`.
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
### Rowspan & Colspan
Table column title supports `colSpan` that set in `column`.

Table cell supports `colSpan` and `rowSpan` that set in onCell return object. When each of them is set to `0`, the cell will not be rendered.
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
### Summary
Set summary content by `summary` prop. Sync column fixed status with `Table.Summary.Cell`. You can fixed it by set `Table.Summary` `fixed` prop(since `4.16.0`).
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
### Custom Empty
Custom empty status.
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
### Custom Filter Panel
Implement a customized column search example via `filterDropdown`.

Add the `boolean` type parameter `closeDropdown` to the function `clearFilters`. Whether to close the filter menu is `true` by default. Add the `boolean` type parameter `confirm` to clear whether to submit the option during filtering. The default is `true`.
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
### Filter Search
`filterSearch` is used to enable search of filter items, and you can set a custom filter method through `filterSearch:(input, record) => boolean`.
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
### Tree Filter
You can use `filterMode` to change default filter interface, options: `menu`(default) and `tree`.

> `filterSearch` is used for making filter dropdown items searchable.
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
### Sorting & Filtering
Use `filters` to generate filter menu in columns, `onFilter` to determine filtered result, and `filterMultiple` to indicate whether it's multiple or single selection, `filterOnClose` to specify whether to trigger filter when the filter menu closes.

Use `defaultFilteredValue` to make a column filtered by default.

Use `sorter` to make a column sortable. `sorter` can be a function of the type `sorter: function(rowA, rowB) { ... }` for sorting data locally.

`sortDirections: ['ascend', 'descend']` defines available sort methods for each columns, effective for all columns when set on table props. You can set as `['ascend', 'descend', 'ascend']` to prevent sorter back to default status.

Use `defaultSortOrder` to make a column sorted by default.

If a `sortOrder` or `defaultSortOrder` is specified with the value `ascend` or `descend`, you can access this value from within the function passed to the `sorter` as explained above. Such a function can take the form: `function(a, b, sortOrder) { ... }`.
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
### Multiple Sorter
`column.sorter` support `multiple` to config the priority of sort columns. Though `sorter.compare` to customize compare function. You can also leave it empty to use the interactive only.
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
### Order Columns
You can control the order of the expand and select columns by using `Table.EXPAND_COLUMN` and `Table.SELECTION_COLUMN`.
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
### Hidden Columns
Hide columns with `hidden`.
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
### Drag Row Sorting
With custom elements, we can achieve drag-and-drop sorting using native browser APIs.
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
### Drag Handle Sorting
Implement a drag-and-drop operation column using native browser APIs.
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
### Resizable Column
Resizable column width.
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
### Edit Row
Table with editable rows.
> For all editable tables, do not use `v-model:value="record.xxx"` for two-way data binding, which may cause data anomalies.
> It is recommended to use forms to collect and validate data.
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
### Edit Cell
Table with editable cells.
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
### Ellipsis
Ellipsis cell content via setting `column.ellipsis`.

> Cannot ellipsis table header with sorters and filters for now.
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
### Custom Ellipsis Tooltip
Ellipsis cell content via setting `column.ellipsis.showTitle`, use `Tooltip` instead of the html title attribute.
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
### Expand
When there's too much information to show and the table can't display all at once.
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
### Expand Sticky
Use `expandedRowOffset` to customize the offset of the expanded sub-table columns index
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
### Nested Table
Showing more detailed info of every row.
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
### Tree Data
Display tree structure data in Table when there is field key `children` in dataSource, try to customize `childrenColumnName` property to avoid tree table structure.

You can control the indent width by setting `indentSize`.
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
### Row Selection
Rows can be selectable by making first column as a selectable column. You can use `rowSelection.type` to set selection type. Default is `checkbox`.

> selection happens when clicking checkbox by default. You can see <https://codesandbox.io/s/000vqw38rl> if you need row-click selection behavior.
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
### Custom Selection
Use `rowSelection.selections` custom selections, default no select dropdown, show default selections via setting to `true`.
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
### Selection Operations
To perform operations and clear selections after selecting some rows, use `rowSelection.selectedRowKeys` to control selected rows.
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
### Reset Filter
Control filters and sorters by `filteredValue` and `sortOrder`.

> 1. Defining `filteredValue` or `sortOrder` means that it is in the controlled mode.
> 2. Make sure `sortOrder` is assigned for only one column.
> 3. `column.key` is required.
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
### Virtual List
Set `virtual` to enable virtual scroll, and `scroll.x` and `scroll.y` must be set at the same time with `number` type.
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
### Style & Class
You can customize the [semantic dom](#semantic-dom) style of Table by passing objects/functions through `classes` and `styles`.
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
### Dynamic Settings
Select different settings to see the result.

<style>
.table-demo-control-bar .sue-form-item {
  margin-inline-end: 16px !important;
  margin-bottom: 8px !important;
}
</style>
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
### Header & Body Cell Slots
Customize header and body cells via the headerCell and bodyCell slots.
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

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| bordered | Whether to show all table borders | boolean | false | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record\<[SemanticDOM](#semantic-dom), string\> \| (info: \{ props \})=> Record\<[SemanticDOM](#semantic-dom), string\> | - | - |
| columns |  Columns of table | [ColumnsType](#Column)\[\] | - | - |
| dataSource | Data record array to be displayed | object[] | - | - |
| expandable | Config expandable content | [expandable](#expandable) | - |  |
| full | Fill the height of parent container. Parent must provide an explicit height. For non-virtual tables, body becomes the vertical scroll area when `scroll.y` is not set; explicit `scroll.y` keeps priority | boolean | false | - |
| getPopupContainer | The render container of dropdowns in table| (triggerNode) => HTMLElement |  => TableHtmlElement | - |
| loading | Loading status of table | boolean \| [Spin Props](/components/spin-cn#props) | false | - |
| locale | The i18n text including filter, sort, empty text, etc | object | [默认值] | - |
| pagination |Config of pagination. You can ref table pagination [config](#pagination) or full [`pagination`](/components/pagination/) document, hide it by setting it to `false` | false \| TablePaginationConfig | - | - |
| rowClassName | Row's className | function(record, index): string | - |  |
| rowKey | Row's unique key, could be a string or function that returns a string | string \| function(record): string | `key` | - |
| rowSelection | Row selection [config](#rowselection) | object | - | - |
| rowHoverable | Row hover | boolean | true | - |
| scroll | Whether the table can be scrollable, [config](#scroll) | object | - | - |
| showHeader | Whether to show table header | boolean | true | - |
| showSorterTooltip | The header show next sorter direction tooltip. It will be set as the property of Tooltip if its type is object | boolean \| [Tooltip props](/components/tooltip-cn) & `{target?: 'full-header' \| 'sorter-icon' }` | \{ target: 'full-header' \} | - |
| size | Size of table | `large` \| `medium` \| `small` | `large` |  |
| sortDirections | Supported sort way, could be `ascend`, `descend` | Array | \[`ascend`, `descend`] | - |
| sticky | Set sticky header and scroll bar | boolean \| `{offsetHeader?: number, offsetScroll?: number, getContainer?:  => HTMLElement}` | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record\<[SemanticDOM](#semantic-dom), CSSProperties\> \| (info: \{ props \})=> Record\<[SemanticDOM](#semantic-dom), CSSProperties\> | - | - |
| tableLayout | The [table-layout](https://developer.mozilla.org/en-US/docs/Web/CSS/table-layout) attribute of table element | - \| `auto` \| `fixed` | -<hr />`fixed` when header/columns are fixed, or using `column.ellipsis`  |  |
| dropdownPrefixCls | - | string | - | - |
| virtual | Support virtual list | boolean | - | - |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Callback executed when pagination, filters or sorter is changed | (     pagination: TablePaginationConfig,     filters: Record&lt;string, FilterValue \| null&gt;,     sorter: SorterResult&lt;RecordType&gt; \| SorterResult&lt;RecordType&gt;[],     extra: TableCurrentDataSource&lt;RecordType&gt;,   ) =&gt; void | - |
| update:expandedRowKeys | - | (keys: readonly Key[]) =&gt; void | - |
| scroll | Whether the table can be scrollable, [config](#scroll) | NonNullable&lt;VcTableProps['onScroll']&gt; | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| title | Table title renderer | (data: readonly RecordType[]) =&gt; any | - |
| footer | Table footer renderer | (data: readonly RecordType[]) =&gt; any | - |
| summary | Summary content | (data: readonly RecordType[]) =&gt; any | - |
| emptyText | - |  =&gt; any | - |
| expandIcon | - | (info: any) =&gt; any | - |
| expandedRowRender | - | (ctx: &#123; record: RecordType, index: number, indent: number, expanded: boolean &#125;) =&gt; any | - |
| headerCell | - | (ctx: &#123; column: ColumnType&lt;RecordType&gt;, index: number, text: any &#125;) =&gt; any | - |
| bodyCell | - | (ctx: &#123; column: ColumnType&lt;RecordType&gt;, index: number, text: any, record: RecordType &#125;) =&gt; any | - |
| filterDropdown | - | (ctx: FilterDropdownProps & &#123; column: ColumnType&lt;RecordType&gt; &#125;) =&gt; any | - |
| filterIcon | - | (ctx: &#123; column: ColumnType&lt;RecordType&gt;, filtered: boolean &#125;) =&gt; any | - |

### Column

One of the Table `columns` prop for describing the table's columns, Column has the same API.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| align | The specify which way that column is aligned | `left` \| `right` \| `center` | `left` | - |
| className | The className of this column | string | - | - |
| colSpan | Span of this column's title | number | - | - |
| dataIndex | Display field of the data record, support nest path by string array | string \| string\[] | - | - |
| defaultFilteredValue | Default filtered values | string\[] | - | - |
| filterResetToDefaultFilteredValue | click the reset button, whether to restore the default filter | boolean | false | - |
| defaultSortOrder | Default order of sorted values | `ascend` \| `descend` | - | - |
| ellipsis | The ellipsis cell content, not working with sorter and filters for now.<br />tableLayout would be `fixed` when `ellipsis` is `true` or `{ showTitle?: boolean }` | boolean \| \{ showTitle?: boolean \} | false | - |
| filterDropdown | Customized filter overlay | VueNode \| (props: [FilterDropdownProps]) => VueNode | - | - |
| filtered | Whether the `dataSource` is filtered | boolean | false | - |
| filteredValue | Controlled filtered value, filter icon will highlight | string\[] | - | - |
| filterIcon | Customized filter icon | VueNode \| (filtered: boolean) => VueNode | - | - |
| filterOnClose | Whether to trigger filter when the filter menu closes | boolean | true | - |
| filterMultiple | Whether multiple filters can be selected | boolean | true | - |
| filterMode | To specify the filter interface | 'menu' \| 'tree' | 'menu' | - |
| filterSearch | Whether to be searchable for filter menu | boolean \| function(input, record):boolean | false | - |
| filters | Filter menu config | object\[] | - | - |
| filterDropdownProps | Customized dropdown props | [DropdownProps](/components/dropdown#api) | - | - |
| fixed | (IE not support) Set column to be fixed: `true`(same as `'start'`) `'start'` `'end'` | boolean \| string | false | - |
| key | Unique key of this column, you can ignore this prop if you've set a unique `dataIndex` | string | - |  |
| render | Renderer of the table cell. `value` is the value of current cell; `record` is the value object of current row; `index` is the row number. The return value should be a VueNode | (value: V, record: T, index: number): VueNode | - | - |
| responsive | The list of breakpoints at which to display this column. Always visible if not set | [Breakpoint]\[] | - | - |
| rowScope | Set scope attribute for all cells in this column | `row` \| `rowgroup` | - | - |
| shouldCellUpdate | Control cell render logic | (record, prevRecord) => boolean | - | - |
| showSorterTooltip | If header show next sorter direction tooltip, override `showSorterTooltip` in table | boolean \| [Tooltip props](/components/tooltip/) & `{target?: 'full-header' \| 'sorter-icon' }` | \{ target: 'full-header' \} | - |
| sortDirections | Supported sort way, override `sortDirections` in `Table`, could be `ascend`, `descend` | Array | \[`ascend`, `descend`] | - |
| sorter | Sort function for local sort, see [Array.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)'s compareFunction. If it is server-side sorting, set to `true`, but if you want to support multi-column sorting, you can set it to `{ multiple: number }` | function \| boolean \| \{ compare: function, multiple: number \} | - | - |
| sortOrder | Order of sorted values: `ascend` `descend` `null` | `ascend` \| `descend` \| null | - | - |
| sortIcon | Customized sort icon | (props: \{ sortOrder \}) => VueNode | - | - |
| title | Title of this column | VueNode \| (\{ sortColumns, filters \}) => VueNode | - | - |
| width | Width of this column ([width not working?]) | string \| number | - | - |
| minWidth | Min width of this column, only works when `tableLayout="auto"` | number | - | - |
| hidden | Hidden this column | boolean | false | - |
| onCell | Set props on per cell | function(record, rowIndex) | - | - |
| onFilter | Function that determines if the row is displayed when filtered | function(value, record) => boolean | - | - |
| onHeaderCell | Set props on per header cell | function(column) | - | - |

### ColumnGroup

| Property | Description               | Type      | Default |
| -------- | ------------------------- | --------- | ------- |
| title    | Title of the column group | VueNode | -       |

### pagination

Properties for pagination.

| Property | Description | Type | Default |
| --- | --- | --- | --- |
| placement | Specify the placement of `Pagination`, could be`topStart` \| `topCenter` \| `topEnd` \|`bottomStart` \| `bottomCenter` \| `bottomEnd` \| `none` | Array | \[`bottomEnd`] |

More about pagination, please check [`Pagination`](/components/pagination/).

### expandable

Properties for expandable.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| childrenColumnName | The column contains children to display | string | children | - |
| columnTitle | Set the title of the expand column | VueNode | - | - |
| columnWidth | Set the width of the expand column | string \| number | - | - |
| defaultExpandAllRows | Expand all rows initially | boolean | false | - |
| defaultExpandedRowKeys | Initial expanded row keys | string\[] | - | - |
| expandedRowClassName | Expanded row's className | string \| (record, index, indent) => string | - | - |
| expandedRowKeys | Current expanded row keys | string\[] | - | - |
| expandedRowRender | Expanded container render for each row | function(record, index, indent, expanded): VueNode | - | - |
| expandIcon | Customize row expand Icon. Ref [example](https://stackblitz.com/edit/vitejs-vite-jezqinto?file=src%2FApp.vue) | function(props): VueNode | - | - |
| expandRowByClick | Whether to expand row by clicking anywhere in the whole row | boolean | false | - |
| fixed | Whether the expansion icon is fixed. Optional true `left` `right` | boolean \| string | false | - |
| indentSize | Indent size in pixels of tree data | number | 15 | - |
| rowExpandable | Enable row can be expandable | (record) => boolean | - | - |
| showExpandColumn | Show expand column | boolean | true | - |
| onExpand | Callback executed when the row expand icon is clicked | function(expanded, record) | - | - |
| onExpandedRowsChange | Callback executed when the expanded rows change | function(expandedRows) | - | - |

### rowSelection

Properties for row selection.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| align | Set the alignment of selection column | `left` \| `right` \| `center` | `left` | - |
| checkStrictly | Check table row precisely; parent row and children rows are not associated | boolean | true | - |
| columnTitle | Set the title of the selection column | VueNode \| (originalNode: VueNode) => VueNode | - | - |
| columnWidth | Set the width of the selection column | string \| number | `32px` | - |
| fixed | Fixed selection column on the left | boolean | - | - |
| getCheckboxProps | Get Checkbox or Radio props | function(record) | - | - |
| getTitleCheckboxProps | Get title Checkbox props | function | - | - |
| hideSelectAll | Hide the selectAll checkbox and custom selection | boolean | false | - |
| preserveSelectedRowKeys | Keep selection `key` even when it removed from `dataSource` | boolean | - | - |
| renderCell | Renderer of the table cell. Same as `render` in column | (checked: boolean, record: T, index: number, originNode: VueNode): VueNode | - | - |
| selectedRowKeys | Controlled selected row keys | string\[] \| number\[] | \[] | - |
| selections | Custom selection [config](#selection), only displays default selections when set to `true` | object\[] \| boolean | - | - |
| type | `checkbox` or `radio` | `checkbox` \| `radio` | `checkbox` | - |
| onCell | Set props on per cell. Same as `onCell` in column | function(record, rowIndex) | - | - |
| onChange | Callback executed when selected rows change | function(selectedRowKeys, selectedRows, info: \{ type \}) | - | - |
| onSelect | Callback executed when select/deselect one row | function(record, selected, selectedRows, nativeEvent) | - | - |

### scroll

| Property | Description | Type | Default |
| --- | --- | --- | --- |
| scrollToFirstRowOnChange | Whether to scroll to the top of the table when paging, sorting, filtering changes | boolean | - |
| x | Set horizontal scrolling, can also be used to specify the width of the scroll area, could be number, percent value, true and ['max-content'](https://developer.mozilla.org/en-US/docs/Web/CSS/width#max-content) | string \| number \| true | - |
| y | Set vertical scrolling and the scroll area height. When omitted on a non-virtual `full` table, an adaptive height is used internally | string \| number | - |

### selection

| Property | Description | Type | Default |
| --- | --- | --- | --- |
| key | Unique key of this selection | string | - |
| text | Display text of this selection | VueNode | - |
| onSelect | Callback executed when this selection is clicked | function(changeableRowKeys) | - |

## Semantic DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Table" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
