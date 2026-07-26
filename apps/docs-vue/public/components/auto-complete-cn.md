# AutoComplete

## 何时使用 {#when-to-use}

- 需要一个输入框而不是选择器。
- 需要输入建议/辅助提示。

和 Select 的区别是：

- AutoComplete 是一个带提示的文本输入框，用户可以自由输入，关键词是辅助**输入**。
- Select 是在限定的可选项中进行选择，关键词是**选择**。

## 代码演示 {#examples}

### 基本使用
基本使用，通过 `options` 设置自动完成的数据源。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
const options = ref<{ value: string }[]>([])
const anotherOptions = ref<{ value: string }[]>([])

const mockVal = (str: string, repeat = 1) => ({ value: str.repeat(repeat) })

function getPanelValue(searchText: string) {
  return searchText
    ? [mockVal(searchText), mockVal(searchText, 2), mockVal(searchText, 3)]
    : []
}

function handleSearch(text: string) {
  options.value = getPanelValue(text)
}

function handleAnotherSearch(text: string) {
  anotherOptions.value = getPanelValue(text)
}

function handleSelect(data: string) {
  console.log('onSelect', data)
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-auto-complete
      :options="options"
      style="width: 200px"
      placeholder="input here"
      :show-search="{ onSearch: handleSearch }"
      @select="handleSelect"
    />
    <sue-auto-complete
      v-model:value="value"
      :options="anotherOptions"
      style="width: 200px"
      placeholder="control mode"
      :show-search="{ onSearch: handleAnotherSearch }"
      @select="handleSelect"
    />
  </sue-flex>
</template>
```
### 自定义选项
可以返回自定义的 `Option` label
```vue
<script setup lang="ts">
import { ref } from 'vue'

const options = ref<{ label: string, value: string }[]>([])

function handleSearch(value: string) {
  if (!value || value.includes('@')) {
    options.value = []
    return
  }
  options.value = ['gmail.com', '163.com', 'qq.com'].map(domain => ({
    label: `${value}@${domain}`,
    value: `${value}@${domain}`,
  }))
}
</script>

<template>
  <sue-auto-complete
    style="width: 200px"
    placeholder="input here"
    :show-search="{ onSearch: handleSearch }"
    :options="options"
  />
</template>
```
### 自定义输入组件
自定义输入组件。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const options = ref<{ value: string }[]>([])

function handleSearch(value: string) {
  options.value = value
    ? [{ value }, { value: value + value }, { value: value + value + value }]
    : []
}

function handleKeyPress(ev: KeyboardEvent) {
  console.log('handleKeyPress', ev.key)
}

function handleSelect(value: string) {
  console.log('onSelect', value)
}
</script>

<template>
  <sue-auto-complete
    :options="options"
    style="width: 220px"
    :show-search="{ onSearch: handleSearch }"
    @select="handleSelect"
  >
    <sue-textarea
      placeholder="input here"
      class="custom"
      style="height: 50px"
      @keypress="handleKeyPress"
    />
  </sue-auto-complete>
</template>
```
### 不区分大小写
不区分大小写的 AutoComplete
```vue
<script setup lang="ts">
const options = [
  { value: 'Burns Bay Road' },
  { value: 'Downing Street' },
  { value: 'Wall Street' },
]

const showSearch = {
  filterOption: (inputValue: string, option?: { value?: string }) => {
    return (option?.value ?? '').toUpperCase().includes(inputValue.toUpperCase())
  },
}
</script>

<template>
  <sue-auto-complete
    style="width: 200px"
    :options="options"
    placeholder="try to type `b`"
    :show-search="showSearch"
  />
</template>
```
### 查询模式 - 确定类目
[查询模式: 确定类目](https://ant.design/docs/spec/reaction#lookup-patterns) 示例。
```vue
<script setup lang="ts">
import { UserOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

function renderTitle(title: string) {
  return h(
    'div',
    {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      },
    },
    [
      title,
      h(
        'a',
        {
          href: 'https://www.google.com/search?q=antd',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
        'more',
      ),
    ],
  )
}

function renderItem(title: string, count: number) {
  return {
    value: title,
    label: h(
      'div',
      {
        style: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        },
      },
      [
        title,
        h(
          'span',
          {
            style: {
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            },
          },
          [h(UserOutlined), String(count)],
        ),
      ],
    ),
  }
}

const options = [
  {
    label: renderTitle('Libraries'),
    options: [renderItem('AntDesign', 10000), renderItem('AntDesign UI', 10600)],
  },
  {
    label: renderTitle('Solutions'),
    options: [renderItem('AntDesign UI FAQ', 60100), renderItem('AntDesign FAQ', 30010)],
  },
  {
    label: renderTitle('Articles'),
    options: [renderItem('AntDesign design language', 100000)],
  },
]
</script>

<template>
  <sue-auto-complete
    :classes="{ popup: { root: 'certain-category-search-dropdown' } }"
    :popup-match-select-width="500"
    style="width: 250px"
    placeholder="input here"
    :options="options"
  >
    <sue-input-search size="large" placeholder="input here" />
  </sue-auto-complete>
</template>

<style>
.certain-category-search-dropdown .sue-select-item-group {
  color: #666;
  font-weight: bold;
}

.certain-category-search-dropdown .sue-select-item-group:not(:last-child) {
  border-bottom: 1px solid #f6f6f6;
}

.certain-category-search-dropdown .sue-select-item-option-grouped {
  padding-inline-start: 16px;
}

.certain-category-search-dropdown .sue-select-item-option.show-all {
  text-align: center;
  cursor: default;
}

.certain-category-search-dropdown .rc-virtual-list-holder {
  max-height: 300px;
}
</style>
```
### 查询模式 - 不确定类目
[查询模式: 不确定类目](https://ant.design/docs/spec/reaction#lookup-patterns) 示例。
```vue
<script setup lang="ts">
import { h, ref } from 'vue'

const getRandomInt = (max: number, min = 0) => Math.floor(Math.random() * (max - min + 1)) + min

function searchResult(query: string) {
  return Array.from({ length: getRandomInt(5) }).map((_, idx) => {
    const category = `${query}${idx}`
    return {
      value: category,
      label: h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
          },
        },
        [
          h('span', [
            `Found ${query} on `,
            h(
              'a',
              {
                href: `https://s.taobao.com/search?q=${query}`,
                target: '_blank',
                rel: 'noopener noreferrer',
              },
              category,
            ),
          ]),
          h('span', `${getRandomInt(200, 100)} results`),
        ],
      ),
    }
  })
}

const options = ref<{ value: string, label: any }[]>([])

function handleSearch(value: string) {
  options.value = value ? searchResult(value) : []
}

function handleSelect(value: string) {
  console.log('onSelect', value)
}
</script>

<template>
  <sue-auto-complete
    :popup-match-select-width="252"
    style="width: 300px"
    :options="options"
    placeholder="input here"
    :show-search="{ onSearch: handleSearch }"
    @select="handleSelect"
  >
    <sue-input-search size="large" placeholder="input here" enter-button />
  </sue-auto-complete>
</template>
```
### 自定义状态
使用 `status` 为 AutoComplete 添加状态，可选 `error` 或者 `warning`。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const options = ref<{ value: string }[]>([])
const anotherOptions = ref<{ value: string }[]>([])

const mockVal = (str: string, repeat = 1) => ({ value: str.repeat(repeat) })

function getPanelValue(searchText: string) {
  return searchText
    ? [mockVal(searchText), mockVal(searchText, 2), mockVal(searchText, 3)]
    : []
}

function handleSearch(text: string) {
  options.value = getPanelValue(text)
}

function handleAnotherSearch(text: string) {
  anotherOptions.value = getPanelValue(text)
}
</script>

<template>
  <sue-space direction="vertical" style="width: 100%">
    <sue-auto-complete
      :options="options"
      :show-search="{ onSearch: handleSearch }"
      status="error"
      style="width: 200px"
    />
    <sue-auto-complete
      :options="anotherOptions"
      :show-search="{ onSearch: handleAnotherSearch }"
      status="warning"
      style="width: 200px"
    />
  </sue-space>
</template>
```
### 多种形态
可选 `outlined` `filled` `borderless` `underlined` 四种形态。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const options = ref<{ value: string }[]>([])

const mockVal = (str: string, repeat = 1) => ({ value: str.repeat(repeat) })

function getPanelValue(searchText: string) {
  return searchText
    ? [mockVal(searchText), mockVal(searchText, 2), mockVal(searchText, 3)]
    : []
}

function handleSearch(text: string) {
  options.value = getPanelValue(text)
}

function handleSelect(value: string) {
  console.log('onSelect', value)
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-auto-complete
      :options="options"
      style="width: 200px"
      placeholder="Outlined"
      :show-search="{ onSearch: handleSearch }"
      @select="handleSelect"
    />
    <sue-auto-complete
      :options="options"
      style="width: 200px"
      placeholder="Filled"
      :show-search="{ onSearch: handleSearch }"
      variant="filled"
      @select="handleSelect"
    />
    <sue-auto-complete
      :options="options"
      style="width: 200px"
      placeholder="Borderless"
      :show-search="{ onSearch: handleSearch }"
      variant="borderless"
      @select="handleSelect"
    />
    <sue-auto-complete
      :options="options"
      style="width: 200px"
      placeholder="Underlined"
      :show-search="{ onSearch: handleSearch }"
      variant="underlined"
      @select="handleSelect"
    />
  </sue-flex>
</template>
```
### 自定义清除按钮
自定义清除按钮
```vue
<script setup lang="ts">
import { CloseSquareFilled } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const options = ref<{ value: string }[]>([])

const mockVal = (str: string, repeat = 1) => ({ value: str.repeat(repeat) })

function getPanelValue(searchText: string) {
  return searchText
    ? [mockVal(searchText), mockVal(searchText, 2), mockVal(searchText, 3)]
    : []
}

function handleSearch(text: string) {
  options.value = getPanelValue(text)
}

const clearIcon = h(CloseSquareFilled)
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-auto-complete
      :options="options"
      style="width: 200px"
      :show-search="{ onSearch: handleSearch }"
      placeholder="UnClearable"
      :allow-clear="false"
    />
    <sue-auto-complete
      :options="options"
      style="width: 200px"
      :show-search="{ onSearch: handleSearch }"
      placeholder="Customized clear icon"
      :allow-clear="{ clearIcon }"
    />
  </sue-flex>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 AutoComplete 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const stylesObject = {
  popup: {
    root: {
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: '#1890ff',
    },
    list: {
      backgroundColor: 'rgba(240, 240, 240, 0.85)',
    },
    listItem: {
      color: '#272727',
    },
  },
}

function stylesFn({ props }: { props: { variant?: string } }) {
  if (props.variant === 'filled') {
    return {
      popup: {
        root: {
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: '#ccc',
        },
        list: {
          backgroundColor: 'rgba(240, 240, 240, 0.85)',
        },
        listItem: {
          color: '#272727',
        },
      },
    }
  }
  return {}
}

const options = [
  { value: 'Burnaby' },
  { value: 'Seattle' },
  { value: 'Los Angeles' },
  { value: 'San Francisco' },
  { value: 'Meet student' },
]

const sharedProps = {
  options,
  classes: {
    root: 'auto-complete-style-root',
  },
  style: { width: '200px' },
}

const value = ref('')
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-auto-complete v-model:value="value" v-bind="sharedProps" placeholder="object styles" :styles="stylesObject" />
    <sue-auto-complete
      v-model:value="value"
      v-bind="sharedProps"
      placeholder="function styles"
      :styles="stylesFn"
      variant="filled"
    />
  </sue-flex>
</template>

<style>
.auto-complete-style-root {
  border-radius: 4px;
}
</style>
```
### 禁用自定义输入 Debug
禁用自定义输入组件 Debug。
```vue
<script setup lang="ts">
</script>

<template>
  <sue-flex :gap="12" wrap>
    <sue-input disabled placeholder="Regular Input" />
    <sue-auto-complete disabled>
      <sue-textarea disabled />
    </sue-auto-complete>
    <sue-select disabled :options="[]" />
  </sue-flex>
</template>
```

## API

### 属性 {#props}

通用属性参考：[通用属性](/docs/vue/common-props)

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| allowClear | 支持清除 | boolean \| &#123; clearIcon?: VueNode &#125; | false | - |
| backfill | 使用键盘选择选项的时候把选中项回填到输入框中 | boolean | false | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| defaultActiveFirstOption | 是否默认高亮第一个选项 | boolean | true | - |
| disabled | 是否禁用 | boolean | false | - |
| getPopupContainer | 菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位 | (triggerNode: HTMLElement) =&gt; HTMLElement |  =&gt; document.body | - |
| labelRender | 自定义当前选中的 label 内容 render | (props: LabelInValueType) =&gt; VueNode | - | - |
| notFoundContent | 当下拉列表为空时显示的内容 | VueNode | - | - |
| open | 是否展开下拉菜单 | boolean | - | - |
| options | 数据化配置选项内容，相比 jsx 定义会获得更好的渲染性能 | &#123; label: VueNode; value: string &#125;[] | - | - |
| optionRender | 自定义下拉选项渲染 | (option: FlattenOptionData&lt;BaseOptionType&gt;, info: &#123; index: number &#125;) =&gt; VueNode | - | - |
| placeholder | 输入框提示 | string | - | - |
| popupMatchSelectWidth | 下拉菜单和选择器同宽。默认将设置 `min-width`，当值小于选择框宽度时会被忽略。false 时会关闭虚拟滚动 | boolean \| number | true | - |
| popupRender | 自定义下拉框内容 | (menu: VueNode) =&gt; VueNode | - | - |
| showSearch | 搜索配置 | boolean \| [SearchConfig](#showsearch) | true | - |
| size | 控件大小 | `large` \| `medium` \| `small` | - | - |
| status | 设置校验状态 | `error` \| `warning` | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| value | 指定当前选中的条目，支持 `v-model:value` | string | - | - |
| variant | 形态变体 | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | - |
| virtual | 设置 false 时关闭虚拟滚动 | boolean | true | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| blur | 失去焦点时的回调 | (e: FocusEvent) =&gt; void | - |
| change | 选中 option，或 input 的 value 变化时，调用此函数 | (value: string) =&gt; void | - |
| clear | 清除内容时的回调 |  =&gt; void | - |
| focus | 获得焦点时的回调 | (e: FocusEvent) =&gt; void | - |
| inputKeydown | 按键按下时回调 | (e: KeyboardEvent) =&gt; void | - |
| openChange | 展开下拉菜单的回调 | (open: boolean) =&gt; void | - |
| popupScroll | 下拉列表滚动时的回调 | (e: UIEvent) =&gt; void | - |
| search | 搜索补全项的时候调用 | (value: string) =&gt; void | - |
| select | 被选中时调用，参数为选中项的 value 值 | (value: string, option: Option) =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| default | 自定义输入组件，或传入 `AutoComplete.Option` 子节点 |  =&gt; VueNode | - |
| labelRender | 自定义当前选中的 label 内容 render | (props: LabelInValueType) =&gt; VueNode | - |
| notFoundContent | 当下拉列表为空时显示的内容 |  =&gt; VueNode | - |
| optionRender | 自定义下拉选项渲染 | (option: FlattenOptionData&lt;BaseOptionType&gt;, info: &#123; index: number &#125;) =&gt; VueNode | - |
| popupRender | 自定义下拉框内容 | (menu: VueNode) =&gt; VueNode | - |
| prefix | 自定义前缀 |  =&gt; VueNode | - |
| suffixIcon | 自定义后缀图标 |  =&gt; VueNode | - |

## 类型 {#types}

### showSearch {#showsearch}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| filterOption | 是否根据输入项进行筛选。当其为一个函数时，会接收 `inputValue` `option` 两个参数，当 `option` 符合筛选条件时，应返回 true，反之则返回 false | boolean \| (inputValue: string, option?: Option) =&gt; boolean | true | - |
| onSearch | 搜索补全项的时候调用 | (value: string) =&gt; void | - | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）

<ComponentTokenTable component="Select" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。

## FAQ

### 为何受控状态下使用 onSearch 无法输入中文？ {#faq-controlled-onsearch-composition}

请使用 `onChange` 进行受控管理。`onSearch` 触发于搜索输入，与 `onChange` 时机不同。此外，点击选项时也不会触发 `onSearch` 事件。

相关 issue：[#18230] [#17916]

### 为何 options 为空时，受控 open 展开不会显示下拉菜单？ {#faq-empty-options-controlled-open}

AutoComplete 组件本质上是 Input 输入框的一种扩展，当 `options` 为空时，显示空文本会让用户误以为该组件不可操作，实际上它仍然可以进行文本输入操作。因此，为了避免给用户带来困惑，当 `options` 为空时，`open` 属性为 `true` 也不会展示下拉菜单，需要与 `options` 属性配合使用。
