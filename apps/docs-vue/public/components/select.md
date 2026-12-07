# Select

## When To Use {#when-to-use}

- A dropdown menu for displaying choices - an elegant alternative to the native `<select>` element.
- Utilizing [Radio](/components/radio) is recommended when there are fewer total options (less than 5).
- You probably need [AutoComplete](/components/auto-complete) if you're looking for an input box that can be typed or selected.

- Use native `<select>` for simple single selection, especially when the system picker is useful. Use Sue `Select` for search, multiple selection, custom options, or a shared popup experience. Option count helps decide whether to display choices inline.

## Examples {#examples}

<!-- prettier-ignore -->
### Basic Usage
Basic Usage.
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
### Select with search field
Search the options while expanded.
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
### Custom Search
Customize search using `filterOption`.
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
### Multiple selection
Multiple selection, selecting from existing items.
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
### Sizes
The Select input has three sizes: large (40px), medium (32px), and small (24px).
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
### Custom dropdown options
Use `optionRender` to customize the rendering dropdown options.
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
### Search with sort
Search the options with sorting.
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
### Tags
Allow user to select tags from list or input custom tag.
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
### Option Group
Using `OptGroup` to group the options.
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
### Coordinate
Coordinating the selection of provinces and cities is a common use case and demonstrates how selection can be coordinated. [Cascader](/components/cascader) component is strongly recommended in this case.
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
### Search Box
Search with remote data.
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

  const fake = () => {
    if (currentValue !== val) {
      return
    }
    callback(
      Array.from({ length: 5 }, (_, index) => {
        const label = `${val} option ${index + 1}`
        return { value: label, label }
      }),
    )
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
### Get value of selected item
As a default behavior, the `onChange` callback can only get the `value` of the selected item. The `labelInValue` prop can be used to get the `label` property of the selected item.

The `label` of the selected item will be packed as an object for passing to the `onChange` callback.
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
### Automatic tokenization
Try to copy `Lucy,Jack` and paste to the input. Only available in tags and multiple mode.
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
### Search and Select Users
A complete multiple select sample with remote search, debounce fetch, ajax callback order flow, and loading state.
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

const MOCK_USERS: UserValue[] = [
  { label: 'Alice', value: '1', avatar: '/demo/avatar.svg' },
  { label: 'Bob', value: '2', avatar: '/demo/avatar-2.svg' },
  { label: 'Carol', value: '3', avatar: '/demo/avatar-3.svg' },
  { label: 'David', value: '4', avatar: '/demo/avatar.svg' },
  { label: 'Ellen', value: '5', avatar: '/demo/avatar-2.svg' },
]

async function fetchUserList(username: string): Promise<UserValue[]> {
  const keyword = username.toLowerCase()
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(
        MOCK_USERS.filter(
          user => user.label.toLowerCase().includes(keyword) || user.value.includes(keyword),
        ),
      )
    }, 240)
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
### Prefix and Suffix
Custom `prefix` and `suffixIcon`.
```vue
<script setup lang="ts">

import { Meh, Smile } from '@lucide/vue'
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
        <Smile  />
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
        <Meh  />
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
        <Smile  />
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
        <Meh  />
      </template>
    </sue-select>
  </sue-space>
</template>
```
### Custom dropdown
Customize the dropdown menu via `popupRender`. If you want to close the dropdown after clicking the custom content, you need to control `open` prop.
```vue
<script setup lang="ts">

import { Plus } from '@lucide/vue'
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
            <Plus  />
          </template>
          Add item
        </sue-button>
      </sue-space>
    </template>
  </sue-select>
</template>
```
### Hide Already Selected
Hide already selected options in the dropdown.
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
### Variants
Variants of Select, there are four variants: `outlined` `filled` `borderless` and `underlined`.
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
### Custom Tag Render
Allows for custom rendering of tags.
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
### Custom Selected Label Render
Allows custom rendering of the currently selected label, which can be used for value backfill but the corresponding option is missing and does not want to directly render the value.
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
### Responsive maxTagCount
Auto collapse to tag with responsive case. Not recommend use in large form case since responsive calculation has a perf cost.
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
### Big Data
Select use [virtual scroll] which get better performance, turn off it by setting `:virtual="false"`.
```vue
<script setup lang="ts">
import type { SelectProps } from '@w-sue/design-web-vue'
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
### Status
Add status to Select with `status`, which could be `error` or `warning`.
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
### Placement
You can manually specify the position of the popup via `placement`.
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
### Max Count
You can set the `maxCount` prop to control the max number of items can be selected. When the limit is exceeded, the options will become disabled.
```vue
<script setup lang="ts">

import { ChevronDown } from '@lucide/vue'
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
      <ChevronDown  />
    </template>
  </sue-select>
</template>
```
### Custom semantic dom styling
You can customize the semantic dom style of Select by passing objects/functions through `classes` and `styles`.
```vue
import { Meh } from '@lucide/vue'
<script setup lang="ts">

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
        <Meh  />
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
        <Meh  />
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

### Property {#property}

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| allowClear | Show clear button | boolean \| &#123; clearIcon?: VueNode &#125; | false | - |
| autoClearSearchValue | Whether the current search will be cleared on selecting an item. Only applies when `mode` is set to `multiple` or `tags` | boolean | true | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| defaultActiveFirstOption | Whether active first option by default | boolean | true | - |
| disabled | Whether disabled select | boolean | false | - |
| fieldNames | Customize node label, value, options, groupLabel field name | object | &#123; label: 'label', value: 'value', options: 'options', groupLabel: 'label' &#125; | - |
| filterOption | If true, filter options by input, if function, filter options against it. The function will receive two arguments, `inputValue` and `option`, if the function returns true, the option will be included in the filtered set; Otherwise, it will be excluded | boolean \| (inputValue: string, option?: Option) =&gt; boolean | true | - |
| filterSort | Sort function for search options sorting, see Array.sort's compareFunction | (optionA: Option, optionB: Option, info: &#123; searchValue: string &#125;) =&gt; number | - | - |
| getPopupContainer | Parent Node which the selector should be rendered to. Default to body. When position issues happen, try to modify it into scrollable content and position it relative | (triggerNode: HTMLElement) =&gt; HTMLElement | () =&gt; document.body | - |
| labelInValue | Whether to embed label in value, turn the format of value from `string` to `&#123; value: string, label: VueNode &#125;` | boolean | false | - |
| listHeight | Config popup height | number | 256 | - |
| loading | Indicate loading state | boolean | false | - |
| maxCount | The max number of items can be selected, only applies when `mode` is `multiple` or `tags` | number | - | - |
| maxTagCount | Max tag count to show. `responsive` will cost render performance | number \| 'responsive' | - | - |
| maxTagPlaceholder | Placeholder for not showing tags | VueNode \| (omittedValues: LabeledValue[]) =&gt; VueNode | - | - |
| maxTagTextLength | Max tag text length to show | number | - | - |
| menuItemSelectedIcon | The custom menuItemSelected icon with multiple options | VueNode | - | - |
| mode | Set mode of Select | 'multiple' \| 'tags' | - | - |
| notFoundContent | Specify content to show when no result matches | VueNode | `Not Found` | - |
| open | Controlled open state of dropdown | boolean | - | - |
| optionFilterProp | Which prop value of option will be used for filter if filterOption is true. If options is set, it should be set to label. When a string[] is provided, multiple fields are searched using OR matching | string \| string[] | value | - |
| options | Select options. Will get better perf than jsx definition | &#123; label: VueNode; value: string &#125;[] | - | - |
| optionRender | Customize the rendering dropdown options | (option: FlattenOptionData&lt;BaseOptionType&gt;, info: &#123; index: number &#125;) =&gt; VueNode | - | - |
| placeholder | The placeholder of select | string | - | - |
| placement | The position where the selection box pops up | `bottomLeft` `bottomRight` `topLeft` `topRight` | bottomLeft | - |
| popupMatchSelectWidth | Determine whether the dropdown menu and the select input are the same width. Default set `min-width` same as input. Will ignore when value less than select width. `false` will disable virtual scroll | boolean \| number | true | - |
| popupRender | Customize dropdown content | (originNode: VueNode) =&gt; VueNode | - | - |
| prefix | The custom prefix | VueNode | - | - |
| removeIcon | The custom remove icon | VueNode | - | - |
| searchValue | The current input "search" text | string | - | - |
| showSearch | Whether select is searchable | boolean \| Object | single: false, multiple: true | - |
| size | Size of Select input | `large` \| `medium` \| `small` | - | - |
| status | Set validation status | 'error' \| 'warning' | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| suffixIcon | The custom suffix icon. Customize icon will not response click open to avoid icon designed to do other interactive. You can use `pointer-events: none` style to bypass | VueNode | `<ChevronDown />` | - |
| tagRender | Customize tag render, only applies when `mode` is set to `multiple` or `tags` | (props) =&gt; VueNode | - | - |
| labelRender | Customize selected label render | (props: LabelInValueType) =&gt; VueNode | - | - |
| tokenSeparators | Separator used to tokenize, only applies when `mode="tags"` | string[] | - | - |
| value | Current selected option (considered as a immutable array), support `v-model:value` | string \| string[] \| number \| number[] | - | - |
| variant | Variants of selector | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | - |
| virtual | Disable virtual scroll when set to false | boolean | true | - |

### Events {#events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| active | Called when keyboard or mouse interaction occurs | (value: string \| number) =&gt; void | - |
| blur | Called when blur | (event: FocusEvent) =&gt; void | - |
| change | Called when select an option or input value change | (value, option: Option \| Array&lt;Option&gt;) =&gt; void | - |
| clear | Called when clear | () =&gt; void | - |
| deselect | Called when an option is deselected, param is the selected option's value. Only called for `multiple` or `tags`, effective in multiple or tags mode only | (value: string \| number) =&gt; void | - |
| focus | Called when focus | (event: FocusEvent) =&gt; void | - |
| inputKeydown | Called when key pressed | (event: KeyboardEvent) =&gt; void | - |
| openChange | Called when dropdown open | (open: boolean) =&gt; void | - |
| popupScroll | Called when dropdown scrolls | (event: UIEvent) =&gt; void | - |
| search | Callback function that is fired when input changed | (value: string) =&gt; void | - |
| select | Called when an option is selected, the params are option's value (or key) and option instance | (value: string \| number, option: Option) =&gt; void | - |

### Slots {#slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| labelRender | Customize selected label render | (props: LabelInValueType) =&gt; VueNode | - |
| maxTagPlaceholder | Placeholder for not showing tags | (omittedValues: LabeledValue[]) =&gt; VueNode | - |
| menuItemSelectedIcon | The custom menuItemSelected icon with multiple options | VueNode | - |
| notFoundContent | Specify content to show when no result matches | VueNode | - |
| optionRender | Customize the rendering dropdown options | (option: FlattenOptionData&lt;BaseOptionType&gt;, info: &#123; index: number &#125;) =&gt; VueNode | - |
| popupRender | Customize dropdown content | (originNode: VueNode) =&gt; VueNode | - |
| prefix | The custom prefix | VueNode | - |
| removeIcon | The custom remove icon | VueNode | - |
| suffixIcon | The custom suffix icon. Customize icon will not response click open to avoid icon designed to do other interactive. You can use `pointer-events: none` style to bypass | VueNode | - |
| tagRender | Customize tag render, only applies when `mode` is set to `multiple` or `tags` | (props) =&gt; VueNode | - |

### Select Methods {#methods}

| Name | Description | Version |
| --- | --- | --- |
| blur() | Remove focus | - |
| focus() | Get focus | - |

### showSearch {#showsearch}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| autoClearSearchValue | Whether the current search will be cleared on selecting an item. Only applies when `mode` is set to `multiple` or `tags` | boolean | true | - |
| filterOption | If true, filter options by input, if function, filter options against it. The function will receive two arguments, `inputValue` and `option`, if the function returns true, the option will be included in the filtered set; Otherwise, it will be excluded | boolean \| (inputValue: string, option?: Option) =&gt; boolean | true | - |
| filterSort | Sort function for search options sorting, see Array.sort's compareFunction | (optionA: Option, optionB: Option, info: &#123; searchValue: string &#125;) =&gt; number | - | - |
| optionFilterProp | Which prop value of option will be used for filter if filterOption is true. If options is set, it should be set to label. When a string[] is provided, multiple fields are searched using OR matching | string \| string[] | value | - |
| searchValue | The current input "search" text | string | - | - |
| onSearch | Callback function that is fired when input changed | (value: string) =&gt; void | - | - |

### Option props

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| disabled | Disable this option | boolean | false | - |
| title | title attribute of Select Option | string | - | - |
| value | Default to filter with this property | string \| number | - | - |

### OptGroup props

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| key | Group key | string | - | - |
| label | Group label | string \| VueNode | - | - |
| title | title attribute of Select Option | string | - | - |

## Semantic DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Select"></ComponentTokenTable>

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.

## FAQ

### Why sometimes search will show 2 same option when in `tags` mode? {#faq-tags-mode-duplicate}

It's caused by option with different `label` and `value`. You can use `optionFilterProp="label"` to change filter logic instead.

### When I click elements in popupRender, the select dropdown will not be closed? {#faq-popup-not-close}

You can control it by `open` prop.

### I don't want dropdown close when click inside `popupRender`? {#faq-popup-keep-open}

Select will close when it lose focus. You can prevent event to handle this:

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

### Why sometimes customize Option cause scroll break? {#faq-custom-option-scroll}

Virtual scroll internal set item height as `24px`. You need to adjust `listItemHeight` when your option height is less and `listHeight` config list container height:

```html
  <sue-select :list-item-height="10" :list-height="250" />
```

Note: `listItemHeight` and `listHeight` are internal props. Please only modify when necessary.

### Why a11y test report missing `aria-` props? {#faq-aria-attribute}

Select only create a11y auxiliary node when operating on. Please open Select and retry. For `aria-label` & `aria-labelledby` miss warning, please add related prop to Select with your own requirement.

Default virtual scrolling will create a mock element to simulate an accessible binding. If a screen reader needs to fully access the entire list, you can set `:virtual="false"` to disable virtual scrolling and the accessibility option will be bound to the actual element.

### Custom tags generated using `tagRender` slot will pop up a drop-down box when clicked to close {#faq-tagrender-dropdown}

If you don't want a drop-down menu to appear automatically after clicking on an element (such as a close icon), you can prevent the `mousedown` event from propagating on it.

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
