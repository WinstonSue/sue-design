# AutoComplete

## When To Use {#when-to-use}

- When you need an input box instead of a selector.
- When you need input suggestions or helping text.

The differences with Select are:

- AutoComplete is an input box with text hints, and users can type freely. The keyword is aiding **input**.
- Select is selecting among given choices. The keyword is **select**.

## Examples {#examples}

### Basic Usage
Basic Usage, set data source of autocomplete with `options` property.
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
### Customized Options
You could set custom `Option` label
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
### Custom Input Component
Customize Input Component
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
### Non-case-sensitive AutoComplete
A non-case-sensitive AutoComplete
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
### Lookup-Patterns - Certain Category
Demonstration of [Lookup Patterns: Certain Category](https://ant.design/docs/spec/reaction#lookup-patterns). Basic Usage, set options of autocomplete with `options` property.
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
### Lookup-Patterns - Uncertain Category
Demonstration of [Lookup Patterns: Uncertain Category](https://ant.design/docs/spec/reaction#lookup-patterns).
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
### Status
Add status to AutoComplete with `status`, which could be `error` or `warning`.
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
### Variants
There are `outlined`, `filled`, `borderless`, and `underlined` variants to choose from.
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
### Customize clear button
Customize clear button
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of AutoComplete by passing objects/functions through `classes` and `styles`.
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
### Disabled custom input debug
Disabled custom input debug.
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

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| allowClear | Show clear button | boolean \| &#123; clearIcon?: VueNode &#125; | false | - |
| backfill | If backfill selected item the input when using keyboard | boolean | false | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| defaultActiveFirstOption | Whether active first option by default | boolean | true | - |
| disabled | Whether disabled select | boolean | false | - |
| getPopupContainer | Parent node of the dropdown. Default to body, if you encountered positioning problems during scroll, try changing to the scrollable area and position relative to it | (triggerNode: HTMLElement) =&gt; HTMLElement |  =&gt; document.body | - |
| labelRender | Customize selected label render | (props: LabelInValueType) =&gt; VueNode | - | - |
| notFoundContent | Specify content to show when no result matches | VueNode | - | - |
| open | Controlled open state of dropdown | boolean | - | - |
| options | Select options. Will get better perf than jsx definition | &#123; label: VueNode; value: string &#125;[] | - | - |
| optionRender | Customize the rendering dropdown options | (option: FlattenOptionData&lt;BaseOptionType&gt;, info: &#123; index: number &#125;) =&gt; VueNode | - | - |
| placeholder | The placeholder of input | string | - | - |
| popupMatchSelectWidth | Determine whether the dropdown menu and the select input are the same width. Default set `min-width` same as input. Will ignore when value less than select width. `false` will disable virtual scroll | boolean \| number | true | - |
| popupRender | Customize dropdown content | (menu: VueNode) =&gt; VueNode | - | - |
| showSearch | Search configuration | boolean \| [SearchConfig](#showsearch) | true | - |
| size | The size of the input box | `large` \| `medium` \| `small` | - | - |
| status | Set validation status | `error` \| `warning` | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| value | Selected option, support `v-model:value` | string | - | - |
| variant | Variants of input | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | - |
| virtual | Disable virtual scroll when set to false | boolean | true | - |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| blur | Called when blur | (e: FocusEvent) =&gt; void | - |
| change | Called when selecting an option or changing input value | (value: string) =&gt; void | - |
| clear | Called when clear |  =&gt; void | - |
| focus | Called when focus | (e: FocusEvent) =&gt; void | - |
| inputKeydown | Called when key pressed | (e: KeyboardEvent) =&gt; void | - |
| openChange | Called when dropdown open | (open: boolean) =&gt; void | - |
| popupScroll | Called when dropdown scrolls | (e: UIEvent) =&gt; void | - |
| search | Called when searching items | (value: string) =&gt; void | - |
| select | Called when an option is selected, the params are option's value (or key) and option instance | (value: string, option: Option) =&gt; void | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| default | Customize input element, or provide `AutoComplete.Option` children |  =&gt; VueNode | - |
| labelRender | Customize selected label render | (props: LabelInValueType) =&gt; VueNode | - |
| notFoundContent | Specify content to show when no result matches |  =&gt; VueNode | - |
| optionRender | Customize the rendering dropdown options | (option: FlattenOptionData&lt;BaseOptionType&gt;, info: &#123; index: number &#125;) =&gt; VueNode | - |
| popupRender | Customize dropdown content | (menu: VueNode) =&gt; VueNode | - |
| prefix | The custom prefix |  =&gt; VueNode | - |
| suffixIcon | The custom suffix icon |  =&gt; VueNode | - |

## Types

### showSearch

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| filterOption | If true, filter options by input, if function, filter options against it. The function will receive two arguments, `inputValue` and `option`, if the function returns true, the option will be included in the filtered set; Otherwise, it will be excluded | boolean \| (inputValue: string, option?: Option) =&gt; boolean | true | - |
| onSearch | Called when searching items | (value: string) =&gt; void | - | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Select" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.

## FAQ

### Why doesn't the text composition system work well with onSearch in controlled mode? {#faq-controlled-onsearch-composition}

Please use `onChange` to manage control state. `onSearch` is used for searching input which is not the same as `onChange`. Besides, clicking on the option will not trigger the `onSearch` event.

Related issue: [#18230] [#17916]

### Why won't a controlled open AutoComplete display a drop-down menu when options are empty? {#faq-empty-options-controlled-open}

The AutoComplete component is essentially an extension of the Input form element. When the `options` property is empty, displaying empty text could mislead the user into believing the component is not operational, when in fact they are still able to input text. To avoid confusion, the `open` property will not display the drop-down menu when set to `true` and in combination with an empty `options` property. The `open` property must be used in conjunction with the `options` property.
