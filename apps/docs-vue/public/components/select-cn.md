# Select

## 何时使用 {#when-to-use}

- 弹出一个下拉菜单给用户选择操作，用于代替原生的选择器，或者需要一个更优雅的多选器时。
- 当选项少时（少于 5 项），建议直接将选项平铺，使用 [Radio](/components/radio) 是更好的选择。
- 如果你正在寻找一个既可以输入又可以选择的控件，请使用 [AutoComplete](/components/auto-complete)。

## 示例 {#examples}

<!-- prettier-ignore -->
### 基本使用
基本使用。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const options = [
  { value: 'jack', label: 'Jack' },
  { value: 'lucy', label: 'Lucy' },
  { value: 'Yiminghe', label: 'yiminghe' },
  { value: 'disabled', label: 'Disabled', disabled: true },
]
const value1 = shallowRef('lucy')
const value2 = shallowRef('lucy')
</script>

<template>
  <sue-space wrap>
    <div>
      {{ value1 }}
    </div>
    <sue-select v-model:value="value1" style="width: 120px" :options="options" />
    <sue-select v-model:value="value2" style="width: 120px" disabled :options="[{ value: 'lucy', label: 'lucy' }]" />
  </sue-space>
</template>
```
### 带搜索框
展开后可搜索选项。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const value = shallowRef<string>()

const options = [
  { value: 'jack', label: 'Jack' },
  { value: 'lucy', label: 'Lucy' },
  { value: 'tom', label: 'Tom' },
]

function onChange(val: string) {
  console.log(`selected ${val}`)
}

function onSearch(val: string) {
  console.log('search:', val)
}
</script>

<template>
  <sue-select
    v-model:value="value"
    show-search
    option-filter-prop="label"
    placeholder="Select a person"
    :options="options"
    @change="onChange"
    @search="onSearch"
  />
</template>
```
### 自定义搜索
使用 `filterOption` 自定义搜索。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const value = shallowRef<string>()

const options = [
  { value: '1', label: 'Jack' },
  { value: '2', label: 'Lucy' },
  { value: '3', label: 'Tom' },
]

function filterOption(input: string, option: { label?: string }) {
  return (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
}
</script>

<template>
  <sue-select
    v-model:value="value"
    show-search
    :filter-option="filterOption"
    placeholder="Select a person"
    :options="options"
  />
</template>
```
### 多选
多选，从已有条目中选择。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const options = Array.from({ length: 26 }, (_, i) => {
  const value = (i + 10).toString(36) + (i + 10)
  return { label: value, value }
})

const value1 = shallowRef(['a10', 'c12'])
const value2 = shallowRef(['a10', 'c12'])

function handleChange(value: string[]) {
  console.log(`selected ${value}`)
}
</script>

<template>
  <sue-space style="width: 100%" vertical>
    <sue-select
      v-model:value="value1"
      mode="multiple"
      allow-clear
      style="width: 100%"
      placeholder="Please select"
      :options="options"
      @change="handleChange"
    />
    <sue-select
      v-model:value="value2"
      mode="multiple"
      disabled
      style="width: 100%"
      placeholder="Please select"
      :options="options"
      @change="handleChange"
    />
  </sue-space>
</template>
```
### 三种大小
三种大小的选择框，当 size 分别为 `large`、`medium` 和 `small` 时，输入框高度为 `40px`、`32px` 和 `24px`。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

type SizeType = 'large' | 'medium' | 'small'

const options = Array.from({ length: 26 }, (_, i) => {
  const value = (i + 10).toString(36) + (i + 10)
  return { value, label: value }
})

const size = shallowRef<SizeType>('medium')
const value1 = shallowRef('a10')
const value2 = shallowRef(['a10', 'c12'])
const value3 = shallowRef(['a10', 'c12'])

function handleChange(val: string | string[]) {
  console.log(`Selected: ${val}`)
}
</script>

<template>
  <sue-radio-group v-model:value="size">
    <sue-radio-button value="large">
      Large
    </sue-radio-button>
    <sue-radio-button value="medium">
      Medium
    </sue-radio-button>
    <sue-radio-button value="small">
      Small
    </sue-radio-button>
  </sue-radio-group>
  <br>
  <br>
  <sue-space vertical style="width: 100%">
    <sue-select
      v-model:value="value1"
      :size="size"
      style="width: 200px"
      :options="options"
      @change="handleChange"
    />
    <sue-select
      v-model:value="value2"
      mode="multiple"
      :size="size"
      placeholder="Please select"
      style="width: 100%"
      :options="options"
      @change="handleChange"
    />
    <sue-select
      v-model:value="value3"
      mode="tags"
      :size="size"
      placeholder="Please select"
      style="width: 100%"
      :options="options"
      @change="handleChange"
    />
  </sue-space>
</template>
```
### 自定义下拉选项
使用 `optionRender` 自定义渲染下拉选项。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const value = shallowRef(['china'])

const options = [
  {
    label: 'China',
    value: 'china',
    emoji: '🇨🇳',
    desc: 'China (中国)',
  },
  {
    label: 'USA',
    value: 'usa',
    emoji: '🇺🇸',
    desc: 'USA (美国)',
  },
  {
    label: 'Japan',
    value: 'japan',
    emoji: '🇯🇵',
    desc: 'Japan (日本)',
  },
  {
    label: 'Korea',
    value: 'korea',
    emoji: '🇰🇷',
    desc: 'Korea (韩国)',
  },
]

function handleChange(val: string[]) {
  console.log(`selected ${val}`)
}
</script>

<template>
  <sue-select
    v-model:value="value"
    mode="multiple"
    style="width: 100%"
    placeholder="select one country"
    :options="options"
    @change="handleChange"
  >
    <template #optionRender="{ option }">
      <sue-space>
        <span role="img" :aria-label="option.data.label">
          {{ option.data.emoji }}
        </span>
        {{ option.data.desc }}
      </sue-space>
    </template>
  </sue-select>
</template>
```
### 带排序的搜索
搜索并对选项进行排序。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const value = shallowRef<string>()

const options = [
  { value: '1', label: 'Not Identified' },
  { value: '2', label: 'Closed' },
  { value: '3', label: 'Communicated' },
  { value: '4', label: 'Identified' },
  { value: '5', label: 'Resolved' },
  { value: '6', label: 'Cancelled' },
]

function filterSort(optionA: { label?: string }, optionB: { label?: string }) {
  return (optionA?.label ?? '').toLowerCase().localeCompare((optionB?.label ?? '').toLowerCase())
}
</script>

<template>
  <sue-select
    v-model:value="value"
    show-search
    option-filter-prop="label"
    :filter-sort="filterSort"
    style="width: 200px"
    placeholder="Search to Select"
    :options="options"
  />
</template>
```
### 标签
用户可以从列表中选择标签或者输入自定义标签。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const options = Array.from({ length: 26 }, (_, i) => {
  const value = (i + 10).toString(36) + (i + 10)
  return { value, label: value }
})

const value = shallowRef<string[]>([])

function handleChange(val: string[]) {
  console.log(`selected ${val}`)
}
</script>

<template>
  <sue-select
    v-model:value="value"
    mode="tags"
    style="width: 100%"
    placeholder="Tags Mode"
    :options="options"
    @change="handleChange"
  />
</template>
```
### 分组
用 `OptGroup` 进行选项分组。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const value = shallowRef('Lucy')

const options = [
  {
    label: 'manager',
    title: 'manager',
    options: [
      { label: 'Jack', value: 'Jack' },
      { label: 'Lucy', value: 'Lucy' },
    ],
  },
  {
    label: 'engineer',
    title: 'engineer',
    options: [
      { label: 'Chloe', value: 'Chloe' },
      { label: 'Lucas', value: 'Lucas' },
    ],
  },
]

function handleChange(val: string) {
  console.log(`selected ${val}`)
}
</script>

<template>
  <sue-select
    v-model:value="value"
    style="width: 200px"
    :options="options"
    @change="handleChange"
  />
</template>

<style scoped>

</style>
```
### 联动
省市联动是典型的例子，展示了如何协调选择。推荐使用 [Cascader](/components/cascader) 组件。
```vue
<script setup lang="ts">
import { computed, shallowRef } from 'vue'

const cityData: Record<string, string[]> = {
  Zhejiang: ['Hangzhou', 'Ningbo', 'Wenzhou'],
  Jiangsu: ['Nanjing', 'Suzhou', 'Zhenjiang'],
}

const provinceData: string[] = ['Zhejiang', 'Jiangsu']

const province = shallowRef(provinceData[0]!)
const secondCity = shallowRef(cityData[provinceData[0]!]![0])

const cities = computed(() => cityData[province.value] ?? [])

function handleProvinceChange(value: string) {
  province.value = value
  secondCity.value = cityData[value]?.[0] ?? ''
}
</script>

<template>
  <sue-space wrap>
    <sue-select
      v-model:value="province"
      style="width: 120px"
      :options="provinceData.map((p) => ({ label: p, value: p }))"
      @change="handleProvinceChange"
    />
    <sue-select
      v-model:value="secondCity"
      style="width: 120px"
      :options="cities.map((c) => ({ label: c, value: c }))"
    />
  </sue-space>
</template>
```
### 搜索框
搜索和远程数据结合。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

interface OptionItem {
  value: string
  label: string
}

let timeout: ReturnType<typeof setTimeout> | null = null
let currentValue = ''

const data = shallowRef<OptionItem[]>([])
const value = shallowRef<string>()

function fetchData(val: string, callback: (data: OptionItem[]) => void) {
  if (timeout) {
    clearTimeout(timeout)
    timeout = null
  }
  currentValue = val

  const params = new URLSearchParams({ code: 'utf-8', q: val })

  const fake = () => {
    fetch(`https://suggest.taobao.com/sug?${params.toString()}`)
      .then(response => response.json())
      .then(({ result }) => {
        if (currentValue === val) {
          const options = result.map((item: string[]) => ({
            value: item[0],
            label: item[0],
          }))
          callback(options)
        }
      })
  }

  if (val) {
    timeout = setTimeout(fake, 300)
  }
  else {
    callback([])
  }
}

function handleSearch(val: string) {
  fetchData(val, (options) => {
    data.value = options
  })
}
</script>

<template>
  <sue-select
    v-model:value="value"
    show-search
    :filter-option="false"
    placeholder="input search text"
    style="width: 200px"
    :default-active-first-option="false"
    :suffix-icon="null"
    :not-found-content="null"
    :options="data"
    @search="handleSearch"
  />
</template>
```
### 获得选项的文本
默认情况下 `onChange` 回调只能获取到 value，如需获取选中项的 label，可使用 `labelInValue` 属性。

选中项的 label 会被包装到 value 中传递给 `onChange` 回调。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const value = shallowRef({ value: 'lucy', label: 'Lucy (101)' })

const options = [
  { value: 'jack', label: 'Jack (100)' },
  { value: 'lucy', label: 'Lucy (101)' },
]

function handleChange(val: { value: string, label: string }) {
  console.log(val) // { value: "lucy", key: "lucy", label: "Lucy (101)" }
}
</script>

<template>
  <sue-select
    v-model:value="value"
    label-in-value
    style="width: 120px"
    :options="options"
    @change="handleChange"
  />
</template>
```
### 自动分词
尝试复制 `Lucy,Jack` 并粘贴到输入框中。仅在 tags 和 multiple 模式下可用。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const options = Array.from({ length: 26 }, (_, i) => {
  const value = (i + 10).toString(36) + (i + 10)
  return { value, label: value }
})

function handleChange(value: string[]) {
  console.log(`selected ${value}`)
}
const value = ref()
</script>

<template>
  <sue-select
    v-model:value="value"
    mode="tags"
    style="width: 100%"
    :token-separators="[',']"
    :options="options"
    @change="handleChange"
  />
</template>
```
### 搜索用户
一个带有远程搜索、防抖、请求顺序控制和加载状态的多选示例。
```vue
<script setup lang="ts">
import { debounce } from 'es-toolkit'
import { shallowRef } from 'vue'

interface UserValue {
  label: string
  value: string
  avatar?: string
}

const value = shallowRef<UserValue[]>([])
const options = shallowRef<UserValue[]>([])
const fetching = shallowRef(false)

let fetchId = 0

async function fetchUserList(username: string): Promise<UserValue[]> {
  console.log('fetching user', username)
  return fetch(`https://660d2bd96ddfa2943b33731c.mockapi.io/api/users/?search=${username}`)
    .then(res => res.json())
    .then((res) => {
      const results = Array.isArray(res) ? res : []
      return results.map((user: { name: string, id: string, avatar: string }) => ({
        label: user.name,
        value: user.id,
        avatar: user.avatar,
      }))
    })
}

const debounceFetcher = debounce((val: string) => {
  fetchId += 1
  const currentFetchId = fetchId
  options.value = []
  fetching.value = true

  fetchUserList(val).then((newOptions) => {
    if (currentFetchId !== fetchId) {
      return
    }
    options.value = newOptions
    fetching.value = false
  })
}, 300)

function handleSearch(val: string) {
  debounceFetcher(val)
}
</script>

<template>
  <sue-select
    v-model:value="value"
    mode="multiple"
    label-in-value
    show-search
    :filter-option="false"
    placeholder="Select users"
    style="width: 100%"
    :options="options"
    @search="handleSearch"
  >
    <template #notFoundContent>
      <sue-spin v-if="fetching" size="small" />
      <span v-else>No results found</span>
    </template>
    <template #optionRender="{ option }">
      <div style="display: flex; align-items: center">
        <sue-avatar v-if="option.data.avatar" :src="option.data.avatar" style="margin-right: 8px" />
        {{ option.data.label }}
      </div>
    </template>
  </sue-select>
</template>
```
### 前后缀
自定义 `prefix` 和 `suffixIcon`。
```vue
<script setup lang="ts">
import { MehOutlined, SmileOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const options = [
  { value: 'jack', label: 'Jack' },
  { value: 'lucy', label: 'Lucy' },
  { value: 'Yiminghe', label: 'yiminghe' },
  { value: 'disabled', label: 'Disabled', disabled: true },
]

const value1 = shallowRef('lucy')
const value2 = shallowRef('lucy')
const value3 = shallowRef('lucy')
const value4 = shallowRef(['lucy'])
const value5 = shallowRef(['lucy'])
const value6 = shallowRef(['lucy'])

function handleChange(val: string | string[]) {
  console.log(`selected ${val}`)
}
</script>

<template>
  <sue-space wrap>
    <sue-select
      v-model:value="value1"
      prefix="User"
      placeholder="Select User"
      style="width: 200px"
      :options="options"
      allow-clear
      show-search
      @change="handleChange"
    />
    <sue-select
      v-model:value="value2"
      placeholder="Select"
      style="width: 120px"
      :options="options"
      @change="handleChange"
    >
      <template #suffixIcon>
        <SmileOutlined />
      </template>
    </sue-select>
    <sue-select
      v-model:value="value3"
      placeholder="Select"
      style="width: 120px"
      disabled
      :options="[{ value: 'lucy', label: 'Lucy' }]"
    >
      <template #suffixIcon>
        <MehOutlined />
      </template>
    </sue-select>
    <br>
    <sue-select
      v-model:value="value4"
      prefix="User"
      placeholder="Select"
      mode="multiple"
      style="width: 200px"
      :options="options"
      @change="handleChange"
    />
    <sue-select
      v-model:value="value5"
      placeholder="Select"
      mode="multiple"
      style="width: 120px"
      :options="options"
      @change="handleChange"
    >
      <template #suffixIcon>
        <SmileOutlined />
      </template>
    </sue-select>
    <sue-select
      v-model:value="value6"
      placeholder="Select"
      mode="multiple"
      style="width: 120px"
      disabled
      :options="[{ value: 'lucy', label: 'Lucy' }]"
    >
      <template #suffixIcon>
        <MehOutlined />
      </template>
    </sue-select>
  </sue-space>
</template>
```
### 扩展菜单
使用 `popupRender` 对下拉菜单进行自由扩展。如果需要点击自定义内容后关闭下拉菜单，需要控制 `open` 属性。
```vue
<script setup lang="ts">
import { PlusOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

let index = 0

const items = shallowRef(['jack', 'lucy'])
const name = shallowRef('')

function addItem(e: MouseEvent) {
  e.preventDefault()
  items.value = [...items.value, name.value || `New item ${index++}`]
  name.value = ''
}
</script>

<template>
  <sue-select
    style="width: 300px"
    placeholder="custom dropdown render"
    :options="items.map((item) => ({ label: item, value: item }))"
  >
    <template #popupRender="menu">
      <component :is="menu" />
      <sue-divider style="margin: 8px 0" />
      <sue-space style="padding: 0 8px 4px">
        <sue-input
          v-model:value="name"
          placeholder="Please enter item"
          @keydown.stop
        />
        <sue-button type="text" @click="addItem">
          <template #icon>
            <PlusOutlined />
          </template>
          Add item
        </sue-button>
      </sue-space>
    </template>
  </sue-select>
</template>
```
### 隐藏已选择选项
隐藏下拉列表中已选择的选项。
```vue
<script setup lang="ts">
import { computed, shallowRef } from 'vue'

const OPTIONS = ['Apples', 'Nails', 'Bananas', 'Helicopters']

const selectedItems = shallowRef<string[]>([])

const filteredOptions = computed(() =>
  OPTIONS.filter(o => !selectedItems.value.includes(o)).map(item => ({
    value: item,
    label: item,
  })),
)
</script>

<template>
  <sue-select
    v-model:value="selectedItems"
    mode="multiple"
    placeholder="Inserted are removed"
    style="width: 100%"
    :options="filteredOptions"
  />
</template>
```
### 形态变体
Select 的多种形态，有四种变体：`outlined` `filled` `borderless` 和 `underlined`。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const options = [
  { value: 'jack', label: 'Jack' },
  { value: 'lucy', label: 'Lucy' },
  { value: 'Yiminghe', label: 'yiminghe' },
]

const value1 = shallowRef<string>()
const value2 = shallowRef(['lucy'])
const value3 = shallowRef<string>()
const value4 = shallowRef(['lucy'])
const value5 = shallowRef<string>()
const value6 = shallowRef(['lucy'])
const value7 = shallowRef<string>()
const value8 = shallowRef(['lucy'])
</script>

<template>
  <sue-flex :gap="12" vertical>
    <sue-flex :gap="8">
      <sue-select
        v-model:value="value1"
        placeholder="Outlined"
        style="flex: 1"
        :options="options"
      />
      <sue-select
        v-model:value="value2"
        mode="multiple"
        placeholder="Outlined"
        style="flex: 1"
        :options="options"
      />
    </sue-flex>
    <sue-flex :gap="8">
      <sue-select
        v-model:value="value3"
        placeholder="Filled"
        variant="filled"
        style="flex: 1"
        :options="options"
      />
      <sue-select
        v-model:value="value4"
        mode="multiple"
        placeholder="Filled"
        variant="filled"
        style="flex: 1"
        :options="options"
      />
    </sue-flex>
    <sue-flex :gap="8">
      <sue-select
        v-model:value="value5"
        placeholder="Borderless"
        variant="borderless"
        style="flex: 1"
        :options="options"
      />
      <sue-select
        v-model:value="value6"
        mode="multiple"
        placeholder="Borderless"
        variant="borderless"
        style="flex: 1"
        :options="options"
      />
    </sue-flex>
    <sue-flex :gap="8">
      <sue-select
        v-model:value="value7"
        placeholder="Underlined"
        variant="underlined"
        style="flex: 1"
        :options="options"
      />
      <sue-select
        v-model:value="value8"
        mode="multiple"
        placeholder="Underlined"
        variant="underlined"
        style="flex: 1"
        :options="options"
      />
    </sue-flex>
  </sue-flex>
</template>
```
### 自定义选择标签
允许自定义标签的渲染。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const options = [
  { value: 'gold' },
  { value: 'lime' },
  { value: 'green' },
  { value: 'cyan' },
]

const value = shallowRef(['gold', 'cyan'])

function onPreventMouseDown(event: MouseEvent) {
  event.preventDefault()
  event.stopPropagation()
}
</script>

<template>
  <sue-select
    v-model:value="value"
    mode="multiple"
    style="width: 100%"
    :options="options"
  >
    <template #tagRender="{ label, value: tagValue, closable, onClose }">
      <sue-tag
        :color="tagValue"
        :closable="closable"
        style="margin-inline-end: 4px"
        @mousedown="onPreventMouseDown"
        @close="onClose"
      >
        {{ label }}
      </sue-tag>
    </template>
  </sue-select>
</template>
```
### 自定义选中 label
允许自定义当前选中标签的渲染，可用于值回填但相应选项缺失，不想直接渲染值的情况。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const options = [
  { label: 'gold', value: 'gold' },
  { label: 'lime', value: 'lime' },
  { label: 'green', value: 'green' },
  { label: 'cyan', value: 'cyan' },
]

const value = shallowRef('1')
</script>

<template>
  <sue-select
    v-model:value="value"
    style="width: 100%"
    :options="options"
  >
    <template #labelRender="{ label, value: val }">
      <template v-if="label">
        {{ val }}
      </template>
      <span v-else>No option match</span>
    </template>
  </sue-select>
</template>
```
### 响应式 maxTagCount
多选下自动收缩标签的响应式场景。不建议在大型表单场景下使用，因为响应式计算有性能消耗。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const options = Array.from({ length: 26 }, (_, i) => {
  const value = (i + 10).toString(36) + (i + 10)
  return { label: `Long Label: ${value}`, value }
})

const value = shallowRef(['a10', 'c12', 'h17', 'j19', 'k20'])
const value1 = shallowRef(['a10', 'c12', 'h17', 'j19'])
</script>

<template>
  <sue-space vertical style="width: 100%">
    <sue-select
      v-model:value="value"
      mode="multiple"
      style="width: 100%"
      :options="options"
      placeholder="Select Item..."
      max-tag-count="responsive"
    />
    <sue-select
      mode="multiple"
      style="width: 100%"
      disabled
      :options="options"
      placeholder="Select Item..."
      max-tag-count="responsive"
    />
    <sue-select
      v-model:value="value1"
      mode="multiple"
      style="width: 100%"
      :options="options"
      placeholder="Select Item..."
      max-tag-count="responsive"
    >
      <template #maxTagPlaceholder="omittedValues">
        <sue-tooltip>
          <template #title>
            {{ omittedValues.map((v: any) => v.label).join(', ') }}
          </template>
          <span>Hover Me</span>
        </sue-tooltip>
      </template>
    </sue-select>
  </sue-space>
</template>
```
### 大数据
Select 使用[虚拟滚动]以获得更好的性能，设置 `:virtual="false"` 可关闭。
```vue
<script setup lang="ts">
import type { SelectProps } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const options: SelectProps['options'] = []
for (let i = 0; i < 100000; i++) {
  const value = `${i.toString(36)}${i}`
  options.push({
    label: value,
    value,
    disabled: i === 10,
  })
}
const value = shallowRef(['a10', 'c12'])
</script>

<template>
  <sue-editable-text :level="4">
    {{ options?.length }} Items
  </sue-editable-text>
  <sue-select v-model:value="value" mode="multiple" style="width: 100%" placeholder="Please select" :options="options" />
</template>

<style scoped>

</style>
```
### 自定义状态
使用 `status` 为 Select 添加状态，可选 `error` 或 `warning`。
```vue
<script setup lang="ts">
</script>

<template>
  <sue-space vertical style="width: 100%">
    <sue-select status="error" style="width: 100%" />
    <sue-select status="warning" style="width: 100%" />
  </sue-space>
</template>
```
### 弹出位置
可以通过 `placement` 手动指定弹出的位置。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

type Placement = 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight'

const placement = shallowRef<Placement>('topLeft')
const value = shallowRef('HangZhou')

const options = [
  { value: 'HangZhou', label: 'HangZhou #310000' },
  { value: 'NingBo', label: 'NingBo #315000' },
  { value: 'WenZhou', label: 'WenZhou #325000' },
]
</script>

<template>
  <sue-radio-group v-model:value="placement">
    <sue-radio-button value="topLeft">
      topLeft
    </sue-radio-button>
    <sue-radio-button value="topRight">
      topRight
    </sue-radio-button>
    <sue-radio-button value="bottomLeft">
      bottomLeft
    </sue-radio-button>
    <sue-radio-button value="bottomRight">
      bottomRight
    </sue-radio-button>
  </sue-radio-group>
  <br>
  <br>
  <sue-select
    v-model:value="value"
    style="width: 120px"
    :popup-match-select-width="false"
    :placement="placement"
    :options="options"
  />
</template>
```
### 最大选中数量
可以通过 `maxCount` 属性控制可选择的最大项数。当达到限制时，选项将变为禁用状态。
```vue
<script setup lang="ts">
import { DownOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const MAX_COUNT = 3

const value = shallowRef<string[]>(['Ava Swift'])

const options = [
  { value: 'Ava Swift', label: 'Ava Swift' },
  { value: 'Cole Reed', label: 'Cole Reed' },
  { value: 'Mia Blake', label: 'Mia Blake' },
  { value: 'Jake Stone', label: 'Jake Stone' },
  { value: 'Lily Lane', label: 'Lily Lane' },
  { value: 'Ryan Chase', label: 'Ryan Chase' },
  { value: 'Zoe Fox', label: 'Zoe Fox' },
  { value: 'Alex Grey', label: 'Alex Grey' },
  { value: 'Elle Blair', label: 'Elle Blair' },
]
</script>

<template>
  <sue-select
    v-model:value="value"
    mode="multiple"
    :max-count="MAX_COUNT"
    style="width: 100%"
    placeholder="Please select"
    :options="options"
  >
    <template #suffixIcon>
      <span>{{ value.length }} / {{ MAX_COUNT }}</span>
      <DownOutlined />
    </template>
  </sue-select>
</template>
```
### 自定义语义结构的样式和类
您可以通过 `classes` 和 `styles` 传入对象/函数来自定义 Select 的语义化 DOM 样式。
```vue
<script setup lang="ts">
import { MehOutlined } from '@sue/design-web-vue'

const options = [
  { value: 'GuangZhou', label: 'GuangZhou' },
  { value: 'ShenZhen', label: 'ShenZhen' },
]

const stylesObject = {
  prefix: {
    color: '#1890ff',
  },
  suffix: {
    color: '#1890ff',
  },
}

const stylesFilled = {
  prefix: {
    color: '#722ed1',
  },
  suffix: {
    color: '#722ed1',
  },
  popup: {
    root: {
      border: '1px solid #722ed1',
    },
  },
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-select
      :options="options"
      :classes="{ root: 'custom-select' }"
      :styles="stylesObject"
      placeholder="Object"
    >
      <template #prefix>
        <MehOutlined />
      </template>
    </sue-select>
    <sue-select
      :options="options"
      :classes="{ root: 'custom-select' }"
      :styles="stylesFilled"
      placeholder="Function"
      variant="filled"
    >
      <template #prefix>
        <MehOutlined />
      </template>
    </sue-select>
  </sue-flex>
</template>

<style>
.custom-select {
  border-radius: 8px;
  width: 300px;
}
</style>
```

## API

### 属性 {#property}

通用属性参考：[通用属性](/docs/vue/common-props)

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| allowClear | 支持清除 | boolean \| &#123; clearIcon?: VueNode &#125; | false | - |
| autoClearSearchValue | 是否在选中项后清空搜索框，只在 `mode` 为 `multiple` 或 `tags` 时有效 | boolean | true | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| defaultActiveFirstOption | 是否默认高亮第一个选项 | boolean | true | - |
| disabled | 是否禁用 | boolean | false | - |
| fieldNames | 自定义节点 label、value、options、groupLabel 的字段 | object | &#123; label: 'label', value: 'value', options: 'options', groupLabel: 'label' &#125; | - |
| filterOption | 是否根据输入项进行筛选。当其为一个函数时，会接收 `inputValue` `option` 两个参数，当 `option` 符合筛选条件时，应返回 true，反之则返回 false | boolean \| (inputValue: string, option?: Option) =&gt; boolean | true | - |
| filterSort | 搜索时对筛选结果项的排序函数, 类似[Array.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)里的 compareFunction | (optionA: Option, optionB: Option, info: &#123; searchValue: string &#125;) =&gt; number | - | - |
| getPopupContainer | 菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位 | (triggerNode: HTMLElement) =&gt; HTMLElement | () =&gt; document.body | - |
| labelInValue | 是否把每个选项的 label 包装到 value 中，会把 Select 的 value 类型从 `string` 变为 `&#123; value: string, label: VueNode &#125;` 的格式 | boolean | false | - |
| listHeight | 设置弹窗滚动高度 | number | 256 | - |
| loading | 加载中状态 | boolean | false | - |
| maxCount | 最多可选择的项目数，仅在 `mode` 为 `multiple` 或 `tags` 时生效 | number | - | - |
| maxTagCount | 最多显示多少个 tag，`responsive` 会根据宽度自适应 | number \| 'responsive' | - | - |
| maxTagPlaceholder | 隐藏 tag 时显示的内容 | VueNode \| (omittedValues: LabeledValue[]) =&gt; VueNode | - | - |
| maxTagTextLength | 最大显示的 tag 文本长度 | number | - | - |
| menuItemSelectedIcon | 自定义多选时当前选中的条目图标 | VueNode | - | - |
| mode | 设置 Select 的模式为多选或标签 | 'multiple' \| 'tags' | - | - |
| notFoundContent | 当下拉列表为空时显示的内容 | VueNode | `Not Found` | - |
| open | 是否展开下拉菜单 | boolean | - | - |
| optionFilterProp | 搜索时过滤对应的 `option` 属性，如设置为 `children` 表示对内置 `option` 的 `children` 进行搜索。若通过 `options` 属性配置选项内容，建议设置 `optionFilterProp="label"` 来对内容进行搜索。当为字符串数组时，会使用 OR 匹配多个字段 | string \| string[] | value | - |
| options | 数据化配置选项内容，相比 jsx 定义会获得更好的渲染性能 | &#123; label: VueNode; value: string &#125;[] | - | - |
| optionRender | 自定义渲染下拉选项 | (option: FlattenOptionData&lt;BaseOptionType&gt;, info: &#123; index: number &#125;) =&gt; VueNode | - | - |
| placeholder | 选择框默认文本 | string | - | - |
| placement | 选择框弹出的位置 | `bottomLeft` `bottomRight` `topLeft` `topRight` | bottomLeft | - |
| popupMatchSelectWidth | 下拉菜单和选择器同宽。默认将设置 `min-width`，当值小于选择框宽度时会被忽略。`false` 时会关闭虚拟滚动 | boolean \| number | true | - |
| popupRender | 自定义下拉框内容 | (originNode: VueNode) =&gt; VueNode | - | - |
| prefix | 自定义前缀 | VueNode | - | - |
| removeIcon | 自定义的多选框清除图标 | VueNode | - | - |
| searchValue | 控制搜索文本 | string | - | - |
| showSearch | 配置是否可搜索 | boolean \| Object | 单选为 false，多选为 true | - |
| size | 选择框大小 | `large` \| `medium` \| `small` | - | - |
| status | 设置校验状态 | 'error' \| 'warning' | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| suffixIcon | 自定义的选择框后缀图标。以防止图标被用于其他交互，替换的图标默认不会响应展开、收缩事件，可以通过添加 `pointer-events: none` 样式透传 | VueNode | `<DownOutlined />` | - |
| tagRender | 自定义 tag 内容 render，仅在 `mode` 为 `multiple` 或 `tags` 时生效 | (props) =&gt; VueNode | - | - |
| labelRender | 自定义当前选中的 label 内容 render | (props: LabelInValueType) =&gt; VueNode | - | - |
| tokenSeparators | 自动分词的分隔符，仅在 `mode="tags"` 时生效 | string[] | - | - |
| value | 指定当前选中的条目，多选时为数组，支持 `v-model:value` | string \| string[] \| number \| number[] | - | - |
| variant | 形态变体 | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | - |
| virtual | 设置 false 时关闭虚拟滚动 | boolean | true | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| active | 键盘和鼠标交互时触发 | (value: string \| number) =&gt; void | - |
| blur | 失去焦点时回调 | (event: FocusEvent) =&gt; void | - |
| change | 选中 option，或 input 的 value 变化时，调用此函数 | (value, option: Option \| Array&lt;Option&gt;) =&gt; void | - |
| clear | 清除内容时回调 | () =&gt; void | - |
| deselect | 取消选中时调用，参数为选中项的 value (或 key) 值，仅在 `multiple` 或 `tags` 模式下生效 | (value: string \| number) =&gt; void | - |
| focus | 获得焦点时回调 | (event: FocusEvent) =&gt; void | - |
| inputKeydown | 按键按下时回调 | (event: KeyboardEvent) =&gt; void | - |
| openChange | 下拉框展开或收起时回调 | (open: boolean) =&gt; void | - |
| popupScroll | 下拉列表滚动时的回调 | (event: UIEvent) =&gt; void | - |
| search | 文本框值变化时回调 | (value: string) =&gt; void | - |
| select | 被选中时调用，参数为选中项的 value (或 key) 值 | (value: string \| number, option: Option) =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| labelRender | 自定义当前选中的 label 内容 render | (props: LabelInValueType) =&gt; VueNode | - |
| maxTagPlaceholder | 隐藏 tag 时显示的内容 | (omittedValues: LabeledValue[]) =&gt; VueNode | - |
| menuItemSelectedIcon | 自定义多选时当前选中的条目图标 | VueNode | - |
| notFoundContent | 当下拉列表为空时显示的内容 | VueNode | - |
| optionRender | 自定义渲染下拉选项 | (option: FlattenOptionData&lt;BaseOptionType&gt;, info: &#123; index: number &#125;) =&gt; VueNode | - |
| popupRender | 自定义下拉框内容 | (originNode: VueNode) =&gt; VueNode | - |
| prefix | 自定义前缀 | VueNode | - |
| removeIcon | 自定义的多选框清除图标 | VueNode | - |
| suffixIcon | 自定义的选择框后缀图标。以防止图标被用于其他交互，替换的图标默认不会响应展开、收缩事件，可以通过添加 `pointer-events: none` 样式透传 | VueNode | - |
| tagRender | 自定义 tag 内容 render，仅在 `mode` 为 `multiple` 或 `tags` 时生效 | (props) =&gt; VueNode | - |

### Select 方法 {#methods}

| 名称 | 说明 | 版本 |
| --- | --- | --- |
| blur() | 取消焦点 | - |
| focus() | 获取焦点 | - |

### showSearch {#showsearch}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| autoClearSearchValue | 是否在选中项后清空搜索框，只在 `mode` 为 `multiple` 或 `tags` 时有效 | boolean | true | - |
| filterOption | 是否根据输入项进行筛选。当其为一个函数时，会接收 `inputValue` `option` 两个参数，当 `option` 符合筛选条件时，应返回 true，反之则返回 false | boolean \| (inputValue: string, option?: Option) =&gt; boolean | true | - |
| filterSort | 搜索时对筛选结果项的排序函数 | (optionA: Option, optionB: Option, info: &#123; searchValue: string &#125;) =&gt; number | - | - |
| optionFilterProp | 搜索时过滤对应的 `option` 属性，如设置为 `children` 表示对内置 `option` 的 `children` 进行搜索。若通过 `options` 属性配置选项内容，建议设置 `optionFilterProp="label"` 来对内容进行搜索。当为字符串数组时，会使用 OR 匹配多个字段 | string \| string[] | value | - |
| searchValue | 控制搜索文本 | string | - | - |
| onSearch | 文本框值变化时回调 | (value: string) =&gt; void | - | - |

### Option props

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| disabled | 是否禁用 | boolean | false | - |
| title | 选中该 Option 后，Select 的 title | string | - | - |
| value | 默认根据此属性值进行筛选 | string \| number | - | - |

### OptGroup props

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| key | 分组的 key | string | - | - |
| label | 分组名 | string \| VueNode | - | - |
| title | title 属性 | string | - | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）

<ComponentTokenTable component="Select" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。

## FAQ

### `mode="tags"` 模式下为何搜索有时会出现两个相同选项？ {#faq-tags-mode-duplicate}

这一般是 `options` 中的 `label` 和 `value` 不同导致的，你可以通过 `optionFilterProp="label"` 将过滤设置为展示值以避免这种情况。

### 点击 `popupRender` 里的元素，下拉菜单不会自动消失？ {#faq-popup-not-close}

你可以使用受控模式，手动设置 `open` 属性。

### 反过来希望点击 `popupRender` 里元素不消失该怎么办？ {#faq-popup-keep-open}

Select 当失去焦点时会关闭下拉框，如果你可以通过阻止默认行为避免丢失焦点导致的关闭：

```html
  <sue-select>
    <template #popupRender>
      <div
        @mousedown="(e) => {
          e.preventDefault()
          e.stopPropagation()
        }"
      >
        Some Content
      </div>
    </template>
  </sue-select>
```

### 自定义 Option 样式导致滚动异常怎么办？ {#faq-custom-option-scroll}

这是由于虚拟滚动默认选项高度为 `24px`，如果你的选项高度小于该值则需要通过 `listItemHeight` 属性调整，而 `listHeight` 用于设置滚动容器高度：

```html
  <sue-select :list-item-height="10" :list-height="250" />
```

注意：`listItemHeight` 和 `listHeight` 为内部属性，如无必要，请勿修改该值。

### 为何无障碍测试会报缺失 `aria-` 属性？ {#faq-aria-attribute}

Select 无障碍辅助元素仅在弹窗展开时创建，因而当你在进行无障碍检测时请先打开下拉后再进行测试。对于 `aria-label` 与 `aria-labelledby` 属性缺失警告，请自行为 Select 组件添加相应无障碍属性。

Select 虚拟滚动会模拟无障碍绑定元素。如果需要读屏器完整获取全部列表，你可以设置 `:virtual="false"` 关闭虚拟滚动，无障碍选项将会绑定到真实元素上。

### 使用 `tagRender` 插槽生成的自定义标签，点击关闭时会呼出下拉框 {#faq-tagrender-dropdown}

如果你不希望点击某个元素后下拉框自动出现（例如关闭按钮），可以在其上阻止 `mousedown` 事件的传播。

```html
  <sue-select>
    <template #tagRender="{ closable, label, onClose }">
      <span class="border">
        &#123;&#123; label &#125;&#125;
        <span
          v-if="closable"
          class="cursor-pointer"
          @mousedown.stop
          @click="onClose"
        >
          ❎
        </span>
      </span>
    </template>
  </sue-select>
```
