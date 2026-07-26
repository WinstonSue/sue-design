# Cascader

## When To Use {#when-to-use}

- When you need to select from a set of associated data set. Such as province/city/district, company level, things classification.
- When selecting from a large data set, with multi-stage classifications separated for easy selection.
- Chooses cascade items in one float layer for better user experience.

## Examples {#examples}

### Multiple
Select multiple options. Disable the `checkbox` by adding the `disableCheckbox` property and selecting a specific item. The style of the disable can be modified by the className.
```vue
<script setup lang="ts">
import type { CascaderEmits } from '@sue/design-web-vue'

interface Option {
  value: string | number
  label: string
  children?: Option[]
  disableCheckbox?: boolean
}

const options: Option[] = [
  {
    label: 'Light',
    value: 'light',
    children: Array.from({ length: 20 }).map((_, index) => ({
      label: `Number ${index}`,
      value: index,
    })),
  },
  {
    label: 'Bamboo',
    value: 'bamboo',
    children: [
      {
        label: 'Little',
        value: 'little',
        children: [
          {
            label: 'Toy Fish',
            value: 'fish',
            disableCheckbox: true,
          },
          {
            label: 'Toy Cards',
            value: 'cards',
          },
          {
            label: 'Toy Bird',
            value: 'bird',
          },
        ],
      },
    ],
  },
]

const onChange: CascaderEmits['change'] = (value) => {
  console.log(value)
}
</script>

<template>
  <sue-cascader
    style="width: 100%"
    :options="options"
    multiple
    max-tag-count="responsive"
    @change="onChange"
  />
</template>
```
### ShowCheckedStrategy
Shows a selected item in a box using `showCheckedStrategy`.
```vue
<script setup lang="ts">
import type { CascaderEmits } from '@sue/design-web-vue'
import { Cascader } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const SHOW_CHILD = Cascader.SHOW_CHILD

interface Option {
  value: string | number
  label: string
  children?: Option[]
}

const options: Option[] = [
  {
    label: 'Light',
    value: 'light',
    children: Array.from({ length: 20 }).map((_, index) => ({
      label: `Number ${index}`,
      value: index,
    })),
  },
  {
    label: 'Bamboo',
    value: 'bamboo',
    children: [
      {
        label: 'Little',
        value: 'little',
        children: [
          {
            label: 'Toy Fish',
            value: 'fish',
          },
          {
            label: 'Toy Cards',
            value: 'cards',
          },
          {
            label: 'Toy Bird',
            value: 'bird',
          },
        ],
      },
    ],
  },
]

const onChange: CascaderEmits['change'] = (value) => {
  console.log(value)
}
const value = shallowRef([
  ['bamboo', 'little', 'fish'],
  ['bamboo', 'little', 'cards'],
  ['bamboo', 'little', 'bird'],
] as any)

const value1 = shallowRef([['bamboo']])
</script>

<template>
  <sue-cascader
    v-model:value="value"
    style="width: 100%"
    :options="options"
    multiple
    max-tag-count="responsive"
    :show-checked-strategy="SHOW_CHILD"
    @change="onChange"
  />
  <br>
  <br>
  <sue-cascader
    v-model:value="value1"
    style="width: 100%"
    :options="options"
    multiple
    max-tag-count="responsive"
    @change="onChange"
  />
</template>
```
### Size
Cascade selection box of different sizes.
```vue
<script setup lang="ts">
import type { CascaderEmits } from '@sue/design-web-vue'

interface Option {
  value: string
  label: string
  children?: Option[]
}

const options: Option[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
]

const onChange: CascaderEmits['change'] = (value) => {
  console.log(value)
}
</script>

<template>
  <sue-cascader size="large" :options="options" @change="onChange" />
  <br>
  <br>
  <sue-cascader :options="options" @change="onChange" />
  <br>
  <br>
  <sue-cascader size="small" :options="options" @change="onChange" />
  <br>
  <br>
</template>
```
### Custom render
For instance, add an external link after the selected value.
```vue
<script setup lang="ts">
interface Option {
  value: string
  label: string
  children?: Option[]
  code?: number
}

const options: Option[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
            code: 752100,
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
            code: 453400,
          },
        ],
      },
    ],
  },
]

function handleAreaClick(e: MouseEvent, label: string, option: Option) {
  e.stopPropagation()
  console.log('clicked', label, option)
}

function getSelectedOption(selectedOptions: Option[] | undefined, index: number) {
  return selectedOptions?.[index]
}

function handleLastClick(
  e: MouseEvent,
  label: string,
  selectedOptions: Option[] | undefined,
  index: number,
) {
  const option = selectedOptions?.[index]
  if (!option) {
    return
  }
  handleAreaClick(e, label, option)
}

function getLabelKey(label: string, selectedOptions: Option[] | undefined, index: number) {
  return getSelectedOption(selectedOptions, index)?.value ?? label
}
</script>

<template>
  <sue-cascader
    :options="options"
    :default-value="['zhejiang', 'hangzhou', 'xihu']"
    style="width: 100%"
  >
    <template #displayRender="{ labels, selectedOptions }">
      <span v-for="(label, index) in labels" :key="getLabelKey(String(label), selectedOptions as any, index)">
        <template v-if="index === labels.length - 1">
          {{ label }}
          <template v-if="getSelectedOption(selectedOptions as any, index)?.code !== undefined">
            (
            <a
              @click="(e) => handleLastClick(e, String(label), selectedOptions as any, index)"
            >
              {{ getSelectedOption(selectedOptions as any, index)?.code }}
            </a>
            )
          </template>
        </template>
        <template v-else>
          {{ label }} /
        </template>
      </span>
    </template>
    <template #optionRender="option">
      <span>{{ option.label }} ({{ option.value }})</span>
    </template>
  </sue-cascader>
</template>
```
### Search
Search and select options directly.

> Now, `Cascader[showSearch]` doesn't support search on server, more info [#5547]
```vue
<script setup lang="ts">
import type { CascaderEmits } from '@sue/design-web-vue'

interface Option {
  value: string
  label: string
  children?: Option[]
  disabled?: boolean
}

const options: Option[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
          {
            value: 'xiasha',
            label: 'Xia Sha',
            disabled: true,
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua men',
          },
        ],
      },
    ],
  },
]

const onChange: CascaderEmits['change'] = (value, selectedOptions) => {
  console.log(value, selectedOptions)
}

function handleSearch(value: string) {
  console.log(value)
}

function filter(inputValue: string, path: Option[]) {
  return path.some(option => option.label.toLowerCase().includes(inputValue.toLowerCase()))
}
</script>

<template>
  <sue-cascader
    :options="options"
    :show-search="{ filter, onSearch: handleSearch } as any"
    placeholder="Please select"
    @change="onChange"
  />
</template>
```
### Load Options Lazily
Load options lazily with `loadData`.

> Note: `loadData` cannot work with `showSearch`.
```vue
<script setup lang="ts">
import type { CascaderEmits } from '@sue/design-web-vue'
import { ref } from 'vue'

interface Option {
  value?: string | number | null
  label: string
  children?: Option[]
  isLeaf?: boolean
}

const optionLists: Option[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    isLeaf: false,
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    isLeaf: false,
  },
]

const options = ref<Option[]>(optionLists)

const onChange: CascaderEmits['change'] = (value, selectedOptions) => {
  console.log(value, selectedOptions)
}

function loadData(selectedOptions: Option[]) {
  const targetOption = selectedOptions[selectedOptions.length - 1]

  setTimeout(() => {
    targetOption.children = [
      {
        label: `${targetOption.label} Dynamic 1`,
        value: 'dynamic1',
      },
      {
        label: `${targetOption.label} Dynamic 2`,
        value: 'dynamic2',
      },
    ]
    options.value = [...options.value]
  }, 1000)
}
</script>

<template>
  <sue-cascader
    :options="options"
    :load-data="loadData"
    change-on-select
    @change="onChange"
  />
</template>
```
### Custom Field Names
Custom field names.
```vue
<script setup lang="ts">
import type { CascaderEmits } from '@sue/design-web-vue'

interface Option {
  code: string
  name: string
  items?: Option[]
}

const options: Option[] = [
  {
    code: 'zhejiang',
    name: 'Zhejiang',
    items: [
      {
        code: 'hangzhou',
        name: 'Hangzhou',
        items: [
          {
            code: 'xihu',
            name: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    code: 'jiangsu',
    name: 'Jiangsu',
    items: [
      {
        code: 'nanjing',
        name: 'Nanjing',
        items: [
          {
            code: 'zhonghuamen',
            name: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
]

const onChange: CascaderEmits['change'] = (value) => {
  console.log(value)
}
</script>

<template>
  <sue-cascader
    :field-names="{ label: 'name', value: 'code', children: 'items' }"
    :options="options"
    placeholder="Please select"
    @change="onChange"
  />
</template>
```
### Prefix and Suffix
Use `prefix` to customize the prefix content, use `suffixIcon` to customize the selection box suffix icon, and use `expandIcon` to customize the current item expand icon.
```vue
<script setup lang="ts">
import type { CascaderEmits } from '@sue/design-web-vue'
import { SmileOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

interface Option {
  value: string
  label: string
  children?: Option[]
}

const options: Option[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
]

const onChange: CascaderEmits['change'] = (value) => {
  console.log(value)
}

const prefixIcon = h(SmileOutlined)
</script>

<template>
  <sue-cascader
    :options="options"
    placeholder="Please select"
    @change="onChange"
  >
    <template #suffixIcon>
      <SmileOutlined />
    </template>
  </sue-cascader>
  <br>
  <br>
  <sue-cascader
    suffix-icon="ab"
    :options="options"
    placeholder="Please select"
    @change="onChange"
  />
  <br>
  <br>
  <sue-cascader
    :options="options"
    placeholder="Please select"
    @change="onChange"
  >
    <template #expandIcon>
      <SmileOutlined />
    </template>
  </sue-cascader>
  <br>
  <br>
  <sue-cascader
    expand-icon="ab"
    :options="options"
    placeholder="Please select"
    @change="onChange"
  />
  <br>
  <br>
  <sue-cascader
    :prefix="prefixIcon"
    :options="options"
    placeholder="Please select"
    @change="onChange"
  />
</template>
```
### Custom dropdown
Customize the dropdown menu via `popupRender`.
```vue
<script setup lang="ts">
interface Option {
  value: string
  label: string
  children?: Option[]
}

const options: Option[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
]
</script>

<template>
  <sue-cascader :options="options" placeholder="Please select">
    <template #popupRender="menus">
      <component :is="menus" />
      <sue-divider style="margin: 0" />
      <div style="padding: 8px">
        The footer is not very short.
      </div>
    </template>
  </sue-cascader>
</template>
```
### Placement
You can manually specify the position of the popup via `placement`.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

type Placement = 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight'

interface Option {
  value: string
  label: string
  children?: Option[]
}

const placement = shallowRef<Placement>('topLeft')

const options: Option[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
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
  <sue-cascader :options="options" placeholder="Please select" :placement="placement" />
</template>
```
### Variants
Variants of Cascader, there are four variants: `outlined` `filled` `borderless` and `underlined`.
```vue
<template>
  <sue-flex vertical gap="middle">
    <sue-cascader placeholder="Please select" variant="borderless" />
    <sue-cascader placeholder="Please select" variant="filled" />
    <sue-cascader placeholder="Please select" variant="outlined" />
    <sue-cascader placeholder="Please select" variant="underlined" />
  </sue-flex>
</template>
```
### Status
Add status to Cascader with `status`, which could be `error` or `warning`.
```vue
<template>
  <sue-space vertical>
    <sue-cascader status="error" placeholder="Error" />
    <sue-cascader status="warning" multiple placeholder="Warning multiple" />
  </sue-space>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Cascader by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { CascaderEmits, CascaderProps } from '@sue/design-web-vue'

interface Option {
  value: string
  label: string
  children?: Option[]
}

const options: Option[] = [
  {
    value: 'meet-student',
    label: 'meet-student',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
]

const classes: CascaderProps['classes'] = {
  root: 'cascader-demo-root',
}

const stylesObject: CascaderProps['styles'] = {
  prefix: {
    color: '#ccc',
  },
  suffix: {
    color: '#ccc',
  },
}

const stylesFn: CascaderProps['styles'] = ({ props }) => {
  if (props.variant === 'filled') {
    return {
      prefix: {
        color: '#1890ff',
      },
      suffix: {
        color: '#1890ff',
      },
      popup: {
        listItem: {
          color: '#1890ff',
        },
      },
    }
  }
  return {}
}

const onChange: CascaderEmits['change'] = (value) => {
  console.log(value)
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-cascader
      :options="options"
      :classes="classes"
      :styles="stylesObject"
      placeholder="Object styles"
      prefix="🏠"
      @change="onChange"
    />
    <sue-cascader
      :options="options"
      :classes="classes"
      :styles="stylesFn"
      placeholder="Function styles"
      variant="filled"
      prefix="✅"
      @change="onChange"
    />
  </sue-flex>
</template>

<style scoped>
:deep(.cascader-demo-root) {
  border-radius: 8px;
  width: 300px;
}
</style>
```
### Panel
Used for inline view case.
```vue
<script setup lang="ts">
import type { CascaderEmits } from '@sue/design-web-vue'
import { ref } from 'vue'

interface Option {
  value: string | number
  label: string
  children?: Option[]
}

const options: Option[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
]

const disabled = ref(false)

const onChange: CascaderEmits['change'] = (value) => {
  console.log(value)
}

const onMultipleChange: CascaderEmits['change'] = (value) => {
  console.log(value)
}
</script>

<template>
  <sue-flex vertical gap="small" align="flex-start">
    <sue-switch
      v-model:checked="disabled"
      checked-children="Enabled"
      un-checked-children="Disabled"
      aria-label="disabled switch"
    />
    <sue-cascader-panel :options="options" :disabled="disabled" @change="onChange" />
    <sue-cascader-panel multiple :options="options" :disabled="disabled" @change="onMultipleChange" />
    <sue-cascader-panel />
  </sue-flex>
</template>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Props

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| allowClear | Show clear button | boolean \| \{ clearIcon?: VueNode \} | true | - |
| changeOnSelect | Change value on each selection if set to true (always works when `multiple` is `true`) | boolean | false | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: \{ props \})=&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| disabled | Whether disabled select | boolean | false | - |
| expandTrigger | expand current item when click or hover, one of `click` `hover` | string | `click` | - |
| fieldNames | Custom field name for label and value and children | object | \{ label: `label`, value: `value`, children: `children` \} | - |
| getPopupContainer | Parent Node which the selector should be rendered to. Default to `body`. When position issues happen, try to modify it into scrollable content and position it relative. [example](https://codepen.io/afc163/pen/zEjNOy?editors=0010) | function(triggerNode) |  =&gt; document.body | - |
| loadData | To load option lazily, and it cannot work with `showSearch` | (selectedOptions) =&gt; void | - | - |
| maxTagCount | Max tag count to show. `responsive` will cost render performance | number \| `responsive` | - | - |
| maxTagPlaceholder | Placeholder for not showing tags | VueNode \| function(omittedValues) | - | - |
| maxTagTextLength | Max tag text length to show | number | - | - |
| multiple | Support multiple or not | boolean | - | - |
| open | Set visible of cascader popup | boolean | - | - |
| options | The data options of cascade | [Option](#option)\[] | - | - |
| placeholder | The input placeholder | string | - | - |
| placement | Use preset popup align config from builtinPlacements | `bottomLeft` `bottomRight` `topLeft` `topRight` | `bottomLeft` | - |
| popupMenuColumnStyle | The style of the drop-down menu column | CSSProperties | - | - |
| showCheckedStrategy | The way to show selected items in the box (only effective when `multiple` is `true`). `Cascader.SHOW_CHILD`: just show child treeNode. `Cascader.SHOW_PARENT`: just show parent treeNode (when all child treeNode under the parent treeNode are checked) | `Cascader.SHOW_PARENT` \| `Cascader.SHOW_CHILD` | `Cascader.SHOW_PARENT` | - |
| showSearch | Whether show search input in single mode | boolean \| [Object](#showsearch) | false | - |
| ~~searchValue~~ | Set search value, Need work with `showSearch` | string | - | - |
| size | The input size | `large` \| `medium` \| `small` | - | - |
| status | Set validation status | 'error' \| 'warning' | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: \{ props \})=&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| value | The selected value, support `v-model:value` | string\[] \| number\[] | - | - |
| variant | Variants of selector | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | - |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Callback when finishing cascader select | (value, selectedOptions) =&gt; void | - |
| openChange | Callback when popup shown or hidden | (value) =&gt; void | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| displayRender | The render function of displaying selected options | (label, selectedOptions) => VueNode | - |
| expandIcon | Customize the current item expand icon | VueNode | - |
| loadingIcon | The appearance of lazy loading (now is useless) | VueNode | - |
| notFoundContent | Specify content to show when no result matches | VueNode | - |
| optionRender | Customize the rendering dropdown options | (option: Option) => VueNode | - |
| popupRender | Customize dropdown content | (menus: VueNode) => VueNode | - |
| prefix | The custom prefix | VueNode | - |
| removeIcon | The custom remove icon | VueNode | - |
| suffixIcon | The custom suffix icon | VueNode | - |
| tagRender | Custom render function for tags in `multiple` mode | (\{ label: string, onClose: function, value: string \}) =&gt; VueNode | - |

### Methods

| Method | Description | Version |
| --- | --- | --- |
| blur | Remove focus | - |
| focus | Get focus | - |

## Types

### showSearch

Fields for showSearch when it's an object:

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| autoClearSearchValue | Whether the current search will be cleared on selecting an item. Only applies when `multiple` is `true` | boolean | true | - |
| filter | The function will receive two arguments, inputValue and option, if the function returns true, the option will be included in the filtered set; Otherwise, it will be excluded | function(inputValue, path): boolean | - | - |
| limit | Set the count of filtered items | number \| false | 50 | - |
| matchInputWidth | Whether the width of list matches input, ([how it looks]) | boolean | true | - |
| render | Used to render filtered options | function(inputValue, path): VueNode | - | - |
| sort | Used to sort filtered options | function(a, b, inputValue) | - | - |
| searchValue | Set search value, Need work with `showSearch` | string | - | - |
| onSearch | The callback function triggered when input changed | (search: string) =&gt; void | - | - |

### Option

```typescript
interface Option {
  value: string | number
  label?: VueNode
  disabled?: boolean
  children?: Option[]
  // Determines if this is a leaf node(effective when `loadData` is specified).
  // `false` will force trade TreeNode as a parent node.
  // Show expand icon even if the current node has no children.
  isLeaf?: boolean
}
```

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Cascader"></ComponentTokenTable>
