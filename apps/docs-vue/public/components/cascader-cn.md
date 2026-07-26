# Cascader

## 何时使用 {#when-to-use}

- 需要从一组相关联的数据集合进行选择，例如省市区，公司层级，事物分类等。
- 从一个较大的数据集合中进行选择时，用多级分类进行分隔，方便选择。
- 比起 Select 组件，可以在同一个浮层中完成选择，有较好的体验。

## 代码演示 {#examples}

### 基本
省市区级联。
```vue
<script setup lang="ts">
import { ref } from 'vue'

type Option = {
  value: string
  label: string
  children?: Option[]
} & Record<string, any>
const options: Option[] = [
  {
    'value': 'zhejiang',
    'label': 'Zhejiang',
    'aria-label': 'Zhejiang',
    'data-title': 'Zhejiang',
    'children': [
      {
        'value': 'hangzhou',
        'label': 'Hangzhou',
        'aria-label': 'Hangzhou',
        'data-title': 'Hangzhou',
        'children': [
          {
            'value': 'xihu',
            'label': 'West Lake',
            'aria-label': 'West Lake',
            'data-title': 'West Lake',
          },
        ],
      },
    ],
  },
  {
    'value': 'jiangsu',
    'label': 'Jiangsu',
    'aria-label': 'Jiangsu',
    'data-title': 'Jiangsu',
    'children': [
      {
        'value': 'nanjing',
        'label': 'Nanjing',
        'aria-label': 'Nanjing',
        'data-title': 'Nanjing',
        'children': [
          {
            'value': 'zhonghuamen',
            'label': 'Zhong Hua Men',
            'aria-label': 'Zhong Hua Men',
            'data-title': 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
]

const val = ref()
</script>

<template>
  <sue-cascader v-model:value="val" :options="options" placeholder="Please select" />
</template>
```
### 默认值
默认值通过数组的方式指定。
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
  <sue-cascader :default-value="['zhejiang', 'hangzhou', 'xihu']" :options="options" @change="onChange" />
</template>
```
### 可以自定义显示
切换按钮和结果分开。
```vue
<script setup lang="ts">
import type { CascaderEmits } from '@sue/design-web-vue'
import { ref } from 'vue'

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
      },
    ],
  },
]

const text = ref('Unselect')

const onChange: CascaderEmits['change'] = (_value, selectedOptions) => {
  const labels = selectedOptions?.map(option => option.label).join(', ')
  text.value = labels || 'Unselect'
}
</script>

<template>
  <span>
    {{ text }}&nbsp;
    <sue-cascader :options="options" @change="onChange">
      <a>Change city</a>
    </sue-cascader>
  </span>
</template>
```
### 移入展开
通过移入展开下级菜单，点击完成选择。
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

const displayRender = (labels: string[]) => labels[labels.length - 1]
</script>

<template>
  <sue-cascader
    :options="options"
    expand-trigger="hover"
    :display-render="displayRender"
    @change="onChange"
  />
</template>
```
### 禁用选项
通过指定 options 里的 `disabled` 字段。
```vue
<script setup lang="ts">
import type { CascaderEmits } from '@sue/design-web-vue'

interface Option {
  value: string
  label: string
  disabled?: boolean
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
    disabled: true,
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
  <sue-cascader :options="options" @change="onChange" />
</template>
```
### 选择即改变
这种交互允许只选中父级选项。
```vue
<script setup lang="ts">
import type { CascaderEmits } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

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
        label: 'Hanzhou',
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
const value = shallowRef()
</script>

<template>
  <sue-cascader v-model:value="value" :options="options" change-on-select @change="onChange" />
</template>
```
### 多选
一次性选择多个选项。通过添加 `disableCheckbox` 属性,选择具体某一个`checkbox`禁用 。可以通过类名修改禁用的样式。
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
### 自定义回填方式
通过设置 `showCheckedStrategy` 选择回填方式。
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
### 大小
不同大小的级联选择器。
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
### 自定义已选项
例如给最后一项加上邮编链接。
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
### 搜索
可以直接搜索选项并选择。

> `Cascader[showSearch]` 暂不支持服务端搜索，更多信息见 [#5547]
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
### 动态加载选项
使用 `loadData` 实现动态加载选项。

> 注意：`loadData` 与 `showSearch` 无法一起使用。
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
### 自定义字段名
自定义字段名。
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
### 前后缀
通过 `prefix` 自定前缀，通过 `suffixIcon` 自定义选择框后缀图标，通过 `expandIcon` 自定义次级菜单展开图标。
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
### 扩展菜单
使用 `popupRender` 对下拉菜单进行自由扩展。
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
### 弹出位置
可以通过 `placement` 手动指定弹出的位置。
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
### 形态变体
Cascader 形态变体，可选 `outlined` `filled` `borderless` `underlined` 四种形态。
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
### 自定义状态
使用 `status` 为 Cascader 添加状态，可选 `error` 或者 `warning`。
```vue
<template>
  <sue-space vertical>
    <sue-cascader status="error" placeholder="Error" />
    <sue-cascader status="warning" multiple placeholder="Warning multiple" />
  </sue-space>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Cascader 的[语义化结构](#semantic-dom)样式。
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
### 面板使用
适用于一些需要内嵌适用的场景。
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

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| allowClear | 支持清除 | boolean \| \{ clearIcon?: VueNode \} | true | - |
| changeOnSelect | 单选时生效（multiple 下始终都可以选择），点选每级菜单选项值都会发生变化。 | boolean | false | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: \{ props \})=&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| disabled | 禁用 | boolean | false | - |
| expandTrigger | 次级菜单的展开方式，可选 'click' 和 'hover' | string | `click` | - |
| fieldNames | 自定义 options 中 label value children 的字段 | object | \{ label: `label`, value: `value`, children: `children` \} | - |
| getPopupContainer | 菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位。[示例](https://codepen.io/afc163/pen/zEjNOy?editors=0010) | function(triggerNode) |  =&gt; document.body | - |
| loadData | 用于动态加载选项，无法与 `showSearch` 一起使用 | (selectedOptions) =&gt; void | - | - |
| maxTagCount | 最多显示多少个 tag，响应式模式会对性能产生损耗 | number \| `responsive` | - | - |
| maxTagPlaceholder | 隐藏 tag 时显示的内容 | VueNode \| function(omittedValues) | - | - |
| maxTagTextLength | 最大显示的 tag 文本长度 | number | - | - |
| multiple | 支持多选节点 | boolean | - | - |
| open | 控制浮层显隐 | boolean | - | - |
| options | 可选项数据源 | [Option](#option)\[] | - | - |
| placeholder | 输入框占位文本 | string | - | - |
| placement | 浮层预设位置 | `bottomLeft` `bottomRight` `topLeft` `topRight` | `bottomLeft` | - |
| popupMenuColumnStyle | 下拉菜单列的样式 | CSSProperties | - | - |
| showCheckedStrategy | 定义选中项回填的方式（仅在 `multiple` 为 `true` 时生效）。`Cascader.SHOW_CHILD`: 只显示选中的子节点。`Cascader.SHOW_PARENT`: 只显示父节点（当父节点下所有子节点都选中时）。 | `Cascader.SHOW_PARENT` \| `Cascader.SHOW_CHILD` | `Cascader.SHOW_PARENT` | - |
| showSearch | 在选择框中显示搜索框 | boolean \| [Object](#showsearch) | false | - |
| size | 输入框大小 | `large` \| `medium` \| `small` | - | - |
| status | 设置校验状态 | 'error' \| 'warning' | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: \{ props \})=&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| value | 指定选中项，支持 `v-model:value` | string\[] \| number\[] | - | - |
| variant | 形态变体 | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 选择完成后的回调 | (value, selectedOptions) =&gt; void | - |
| openChange | 显示/隐藏浮层的回调 | (value) =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| displayRender | 选择后展示的渲染函数 | (label, selectedOptions) => VueNode | - |
| expandIcon | 自定义次级菜单展开图标 | VueNode | - |
| loadingIcon | 延迟加载的外观（现已无用） | VueNode | - |
| notFoundContent | 当下拉列表为空时显示的内容 | VueNode | - |
| optionRender | 自定义渲染下拉选项 | (option: Option) => VueNode | - |
| popupRender | 自定义下拉框内容 | (menus: VueNode) => VueNode | - |
| prefix | 自定义前缀 | VueNode | - |
| removeIcon | 自定义的多选框清除图标 | VueNode | - |
| suffixIcon | 自定义的选择框后缀图标 | VueNode | - |
| tagRender | 自定义 tag 内容 render，仅在多选时生效 | (\{ label: string, onClose: function, value: string \}) =&gt; VueNode | - |

### 方法 {#methods}

| 名称 | 描述 | 版本 |
| --- | --- | --- |
| blur | 移除焦点 | - |
| focus | 获取焦点 | - |

## 类型 {#types}

### showSearch

`showSearch` 为对象时，其中的字段：

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| autoClearSearchValue | 是否在选中项后清空搜索框，只在 `multiple` 为 `true` 时有效 | boolean | true | - |
| filter | 接收 `inputValue` `path` 两个参数，当 `path` 符合筛选条件时，应返回 true，反之则返回 false | function(inputValue, path): boolean | - | - |
| limit | 搜索结果展示数量 | number \| false | 50 | - |
| matchInputWidth | 搜索结果列表是否与输入框同宽（[效果]） | boolean | true | - |
| render | 用于渲染 filter 后的选项 | function(inputValue, path): VueNode | - | - |
| sort | 用于排序 filter 后的选项 | function(a, b, inputValue) | - | - |
| searchValue | 设置搜索的值，需要与 `showSearch` 配合使用 | string | - | - |
| onSearch | 监听搜索，返回输入的值 | (search: string) =&gt; void | - | - |

### Option

```typescript
interface Option {
  value: string | number
  label?: VueNode
  disabled?: boolean
  children?: Option[]
  // 标记是否为叶子节点，设置了 `loadData` 时有效
  // 设为 `false` 时会强制标记为父节点，即使当前节点没有 children，也会显示展开图标
  isLeaf?: boolean
}
```

> 注意，如果需要获得中国省市区数据，可以参考 china-division 数据源。

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Cascader"></ComponentTokenTable>
