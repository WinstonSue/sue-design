# TreeSelect

## When To Use {#when-to-use}

`TreeSelect` is similar to `Select`, but the values are provided in a tree like structure. Any data whose entries are defined in a hierarchical manner is fit to use this control. Examples of such case may include a corporate hierarchy, a directory structure, and so on.

## Examples {#examples}

### Basic
The most basic usage.
```vue
<script setup lang="ts">
import type { TreeSelectEmits } from '@sue/design-web-vue'
import { ref } from 'vue'

const value = ref()
const treeData = [
  {
    value: 'parent 1',
    title: 'parent 1',
    children: [
      {
        value: 'parent 1-0',
        title: 'parent 1-0',
        children: [
          {
            value: 'leaf1',
            title: 'leaf1',
          },
          {
            value: 'leaf2',
            title: 'leaf2',
          },
          {
            value: 'leaf3',
            title: 'leaf3',
          },
          {
            value: 'leaf4',
            title: 'leaf4',
          },
          {
            value: 'leaf5',
            title: 'leaf5',
          },
          {
            value: 'leaf6',
            title: 'leaf6',
          },
        ],
      },
      {
        value: 'parent 1-1',
        title: 'parent 1-1',
        children: [
          {
            value: 'leaf11',
            title: 'leaf11',
          },
        ],
      },
    ],
  },
]

const onPopupScroll: TreeSelectEmits['popupScroll'] = (e) => {
  console.log('onPopupScroll', e)
}
</script>

<template>
  <sue-tree-select
    v-model:value="value"
    :tree-data="treeData"
    style="width: 100%"
    :styles="{
      popup: {
        root: {
          maxHeight: '400px',
          overflow: 'auto',
        },
      },
    }"
    placeholder="Please select"
    allow-clear
    tree-default-expand-all
    @popup-scroll="onPopupScroll"
  >
    <template #treeTitleRender="item">
      <template v-if="item.value === 'leaf11'">
        <b style="color: #08c">leaf11</b>
      </template>
    </template>
  </sue-tree-select>
  {{ value }}
</template>
```
### Multiple Selection
Multiple selection usage.
```vue
<script setup lang="ts">
import type { TreeSelectEmits } from '@sue/design-web-vue'
import { ref } from 'vue'

const treeData = [
  {
    value: 'parent 1',
    title: 'parent 1',
    children: [
      {
        value: 'parent 1-0',
        title: 'parent 1-0',
        children: [
          {
            value: 'leaf1',
            title: 'my leaf',
          },
          {
            value: 'leaf2',
            title: 'your leaf',
          },
        ],
      },
      {
        value: 'parent 1-1',
        title: 'parent 1-1',
        children: [
          {
            value: 'sss',
            title: 'sss',
          },
        ],
      },
    ],
  },
]

const value = ref<string[]>()

const onChange: TreeSelectEmits['change'] = (newValue) => {
  console.log(newValue)
}
</script>

<template>
  <sue-tree-select
    v-model:value="value"
    show-search
    style="width: 100%"
    :styles="{
      popup: {
        root: {
          maxHeight: '400px',
          overflow: 'auto',
        },
      },
    }"
    placeholder="Please select"
    allow-clear
    multiple
    tree-default-expand-all
    :tree-data="treeData"
    @change="onChange"
  >
    <template #treeTitleRender="item">
      <template v-if="item.value === 'sss'">
        <b style="color: #08c">sss</b>
      </template>
    </template>
  </sue-tree-select>
</template>
```
### Generate from tree data
The tree structure can be populated using `treeData` property. This is a quick and easy way to provide the tree content.
```vue
<script setup lang="ts">
import type { TreeSelectEmits } from '@sue/design-web-vue'
import { ref } from 'vue'

const treeData = [
  {
    title: 'Node1',
    value: '0-0',
    children: [
      {
        title: 'Child Node1',
        value: '0-0-1',
      },
      {
        title: 'Child Node2',
        value: '0-0-2',
      },
    ],
  },
  {
    title: 'Node2',
    value: '0-1',
  },
]

const value = ref<string>()

const onChange: TreeSelectEmits['change'] = (newValue) => {
  console.log(newValue)
}
</script>

<template>
  <sue-tree-select
    v-model:value="value"
    style="width: 100%"
    :styles="{
      popup: {
        root: {
          maxHeight: '400px',
          overflow: 'auto',
        },
      },
    }"
    :tree-data="treeData"
    placeholder="Please select"
    tree-default-expand-all
    @change="onChange"
  />
</template>
```
### Checkable
Multiple and checkable.
```vue
<script setup lang="ts">
import { TreeSelect } from '@sue/design-web-vue'
import { ref } from 'vue'

const SHOW_PARENT = TreeSelect.SHOW_PARENT

const treeData = [
  {
    title: 'Node1',
    value: '0-0',
    key: '0-0',
    children: [
      {
        title: 'Child Node1',
        value: '0-0-0',
        key: '0-0-0',
      },
    ],
  },
  {
    title: 'Node2',
    value: '0-1',
    key: '0-1',
    children: [
      {
        title: 'Child Node3',
        value: '0-1-0',
        key: '0-1-0',
      },
      {
        title: 'Child Node4',
        value: '0-1-1',
        key: '0-1-1',
      },
      {
        title: 'Child Node5',
        value: '0-1-2',
        key: '0-1-2',
      },
    ],
  },
]

const value = ref<string[]>(['0-0-0'])

function onChange(newValue: string[]) {
  console.log('onChange', newValue)
}
</script>

<template>
  <sue-tree-select
    v-model:value="value"
    :tree-data="treeData"
    tree-checkable
    :show-checked-strategy="SHOW_PARENT"
    placeholder="Please select"
    style="width: 100%"
    @change="onChange"
  />
</template>
```
### Asynchronous loading
Asynchronous loading tree node.
```vue
<script setup lang="ts">
import type { TreeSelectEmits, TreeSelectProps } from '@sue/design-web-vue'
import { ref } from 'vue'

type TreeDataItem = NonNullable<TreeSelectProps['treeData']>[number]

const value = ref<string>()
const treeData = ref<TreeDataItem[]>([
  { id: 1, pId: 0, value: '1', title: 'Expand to load' },
  { id: 2, pId: 0, value: '2', title: 'Expand to load' },
  { id: 3, pId: 0, value: '3', title: 'Tree Node', isLeaf: true },
])

function genTreeNode(parentId: string | number, isLeaf = false): TreeDataItem {
  const random = Math.random().toString(36).substring(2, 6)
  return {
    id: random,
    pId: parentId,
    value: random,
    title: isLeaf ? 'Tree Node' : 'Expand to load',
    isLeaf,
  }
}

const onLoadData: TreeSelectProps['loadData'] = ({ id }) =>
  new Promise<void>((resolve) => {
    setTimeout(() => {
      const parentId = id ?? 0
      treeData.value = treeData.value.concat([
        genTreeNode(parentId, false),
        genTreeNode(parentId, true),
        genTreeNode(parentId, true),
      ])
      resolve()
    }, 300)
  })

const onChange: TreeSelectEmits['change'] = (newValue) => {
  console.log(newValue)
}
</script>

<template>
  <sue-tree-select
    v-model:value="value"
    tree-data-simple-mode
    style="width: 100%"
    :styles="{
      popup: {
        root: {
          maxHeight: '400px',
          overflow: 'auto',
        },
      },
    }"
    placeholder="Please select"
    :load-data="onLoadData"
    :tree-data="treeData"
    @change="onChange"
  />
</template>
```
### Show Tree Line
Use `treeLine` to show the line style.
```vue
<script setup lang="ts">
import { CarryOutOutlined } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const treeData = [
  {
    value: 'parent 1',
    title: 'parent 1',
    icon: h(CarryOutOutlined),
    children: [
      {
        value: 'parent 1-0',
        title: 'parent 1-0',
        icon: h(CarryOutOutlined),
        children: [
          {
            value: 'leaf1',
            title: 'leaf1',
            icon: h(CarryOutOutlined),
          },
          {
            value: 'leaf2',
            title: 'leaf2',
            icon: h(CarryOutOutlined),
          },
        ],
      },
      {
        value: 'parent 1-1',
        title: 'parent 1-1',
        icon: h(CarryOutOutlined),
        children: [
          {
            value: 'sss',
            title: 'sss',
            icon: h(CarryOutOutlined),
          },
        ],
      },
    ],
  },
]

const treeLine = ref(true)
const showLeafIcon = ref(false)
const showIcon = ref(false)
</script>

<template>
  <sue-space direction="vertical">
    <sue-switch
      v-model:checked="showIcon"
      checked-children="showIcon"
      un-checked-children="showIcon"
    />
    <sue-switch
      v-model:checked="treeLine"
      checked-children="treeLine"
      un-checked-children="treeLine"
    />
    <sue-switch
      v-model:checked="showLeafIcon"
      :disabled="!treeLine"
      checked-children="showLeafIcon"
      un-checked-children="showLeafIcon"
    />
    <sue-tree-select
      :tree-line="treeLine ? { showLeafIcon } : false"
      style="width: 300px"
      :tree-data="treeData"
      :tree-icon="showIcon"
    />
  </sue-space>
</template>
```
### Placement
You can manually specify the position of the popup via `placement`.
```vue
<script setup lang="ts">
import type { TreeSelectProps } from '@sue/design-web-vue'
import { ref, shallowRef } from 'vue'

type Placement = NonNullable<TreeSelectProps['placement']>

const placement = shallowRef<Placement>('topLeft')
const value = ref<string>()

const treeData = [
  {
    value: 'parent 1',
    title: 'parent 1',
    children: [
      {
        value: 'parent 1-0',
        title: 'parent 1-0',
        children: [
          {
            value: 'leaf1',
            title: 'leaf1',
          },
          {
            value: 'leaf2',
            title: 'leaf2',
          },
        ],
      },
      {
        value: 'parent 1-1',
        title: 'parent 1-1',
        children: [
          {
            value: 'leaf3',
            title: 'leaf3',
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
  <sue-tree-select
    v-model:value="value"
    show-search
    :styles="{
      popup: {
        root: {
          maxHeight: '400px',
          overflow: 'auto',
          minWidth: '300px',
        },
      },
    }"
    placeholder="Please select"
    :popup-match-select-width="false"
    :placement="placement"
    allow-clear
    tree-default-expand-all
    :tree-data="treeData"
  />
</template>
```
### Variants
Variants of TreeSelect, there are four variants: `outlined` `filled` `borderless` and `underlined`.
```vue
<script setup lang="ts">
const style = {
  width: '100%',
  maxWidth: '100%',
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-tree-select :style="style" placeholder="Please select" variant="borderless" />
    <sue-tree-select :style="style" placeholder="Please select" variant="filled" />
    <sue-tree-select :style="style" placeholder="Please select" variant="outlined" />
    <sue-tree-select :style="style" placeholder="Please select" variant="underlined" />
  </sue-flex>
</template>
```
### Status
Add status to TreeSelect with `status`, which could be `error` or `warning`.
```vue
<template>
  <sue-space direction="vertical" style="width: 100%">
    <sue-tree-select status="error" style="width: 100%" placeholder="Error" />
    <sue-tree-select status="warning" style="width: 100%" multiple placeholder="Warning multiple" />
  </sue-space>
</template>
```
### Max Count
You can set the `maxCount` prop to control the max number of items can be selected. When the limit is exceeded, the options will become disabled.
```vue
<script setup lang="ts">
import { DownOutlined } from '@sue/design-web-vue'
import { TreeSelect } from '@sue/design-web-vue'
import { ref } from 'vue'

const MAX_COUNT = 3
const SHOW_CHILD = TreeSelect.SHOW_CHILD

const treeData = [
  {
    title: 'Parent 1',
    value: 'parent1',
    children: [
      {
        title: 'Child 1-1',
        value: 'child1-1',
      },
      {
        title: 'Child 1-2',
        value: 'child1-2',
      },
    ],
  },
  {
    title: 'Parent 2',
    value: 'parent2',
    children: [
      {
        title: 'Child 2-1',
        value: 'child2-1',
      },
      {
        title: 'Child 2-2',
        value: 'child2-2',
      },
    ],
  },
]

const value = ref<string[]>(['child1-1'])
</script>

<template>
  <sue-tree-select
    v-model:value="value"
    :tree-data="treeData"
    multiple
    tree-checkable
    :max-count="MAX_COUNT"
    style="width: 100%"
    :show-checked-strategy="SHOW_CHILD"
    placeholder="Please select"
  >
    <template #suffixIcon>
      <span>{{ value.length }} / {{ MAX_COUNT }}</span>
      <DownOutlined />
    </template>
  </sue-tree-select>
</template>
```
### Max Count no effect
When `showCheckedStrategy=SHOW_PARENT` or `showCheckedStrategy=SHOW_ALL` and `treeCheckStrictly=false`, `maxCount` will not take effect.
```vue
<script setup lang="ts">
import { DownOutlined } from '@sue/design-web-vue'
import { TreeSelect } from '@sue/design-web-vue'
import { ref } from 'vue'

const MAX_COUNT = 2
const SHOW_PARENT = TreeSelect.SHOW_PARENT

const treeData = [
  {
    title: 'Node1',
    value: '0-0',
    key: '0-0',
    children: [
      {
        title: 'Child Node1',
        value: '0-0-1',
        key: '0-0-1',
      },
      {
        title: 'Child Node2',
        value: '0-0-2',
        key: '0-0-2',
      },
    ],
  },
  {
    title: 'Node2',
    value: '0-1',
    key: '0-1',
    children: [
      {
        title: 'Child Node3',
        value: '0-1-1',
        key: '0-1-1',
      },
      {
        title: 'Child Node4',
        value: '0-1-2',
        key: '0-1-2',
      },
    ],
  },
]

const value = ref<string[]>([])
</script>

<template>
  <sue-tree-select
    v-model:value="value"
    tree-checkable
    :show-checked-strategy="SHOW_PARENT"
    :max-count="MAX_COUNT"
    placeholder="please select"
    style="width: 100%"
    :tree-data="treeData"
  >
    <template #suffixIcon>
      <span>{{ value.length }} / {{ MAX_COUNT }}</span>
      <DownOutlined />
    </template>
  </sue-tree-select>
</template>
```
### Prefix and Suffix
Custom `prefix` and `suffixIcon`.
```vue
<script setup lang="ts">
import type { TreeSelectEmits } from '@sue/design-web-vue'
import { SmileOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const treeData = [
  {
    value: 'parent 1',
    title: 'parent 1',
    children: [
      {
        value: 'parent 1-0',
        title: 'parent 1-0',
        children: [
          {
            value: 'leaf1',
            title: 'my leaf',
          },
          {
            value: 'leaf2',
            title: 'your leaf',
          },
        ],
      },
      {
        value: 'parent 1-1',
        title: 'parent 1-1',
        children: [
          {
            value: 'sss',
            title: 'sss',
          },
        ],
      },
    ],
  },
]

const value = ref<string>()

const onChange: TreeSelectEmits['change'] = (newValue) => {
  console.log(newValue)
}
</script>

<template>
  <sue-tree-select
    v-model:value="value"
    show-search
    style="width: 100%"
    :styles="{
      popup: {
        root: {
          maxHeight: '400px',
          overflow: 'auto',
        },
      },
    }"
    placeholder="Please select"
    allow-clear
    tree-default-expand-all
    :tree-data="treeData"
    @change="onChange"
  >
    <template #suffixIcon>
      <SmileOutlined />
    </template>
  </sue-tree-select>
  <br>
  <br>
  <sue-tree-select
    v-model:value="value"
    show-search
    prefix="Prefix"
    style="width: 100%"
    :styles="{
      popup: {
        root: {
          maxHeight: '400px',
          overflow: 'auto',
        },
      },
    }"
    placeholder="Please select"
    allow-clear
    tree-default-expand-all
    :tree-data="treeData"
    @change="onChange"
  />
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of TreeSelect by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { TreeSelectProps } from '@sue/design-web-vue'

const classes: TreeSelectProps['classes'] = {
  root: 'custom-tree-select',
}

const stylesObject: TreeSelectProps['styles'] = {
  input: {
    fontSize: 16,
  },
  suffix: {
    color: '#1890ff',
  },
  popup: {
    root: {
      border: '1px solid #1890ff',
    },
  },
}

const stylesFn: TreeSelectProps['styles'] = (info) => {
  if (info.props.size === 'medium') {
    return {
      suffix: {
        color: '#722ed1',
      },
      popup: {
        item: {
          color: '#722ed1',
        },
      },
    }
  }
  return {}
}

const treeData: TreeSelectProps['treeData'] = [
  {
    value: 'parent 1',
    title: 'parent 1',
    children: [
      {
        value: 'parent 1-0',
        title: 'parent 1-0',
        children: [
          {
            value: 'leaf1',
            title: 'leaf1',
          },
          {
            value: 'leaf2',
            title: 'leaf2',
          },
        ],
      },
      {
        value: 'parent 1-1',
        title: 'parent 1-1',
        children: [
          {
            value: 'leaf3',
            title: 'leaf3',
          },
        ],
      },
    ],
  },
]
</script>

<template>
  <sue-flex vertical gap="large">
    <sue-tree-select
      :tree-data="treeData"
      :classes="classes"
      :styles="stylesObject"
      placeholder="Object"
    />
    <sue-tree-select
      :tree-data="treeData"
      :classes="classes"
      :styles="stylesFn"
      placeholder="Function"
      size="medium"
    />
  </sue-flex>
</template>

<style>
.custom-tree-select {
  width: 300px;
  border-radius: 6px;
}
</style>
```

## API

### TreeSelect Props {#props}

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| allowClear | Show clear button | boolean \| &#123; clearIcon?: VueNode &#125; | false | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | - |
| defaultOpen | Initial open state of dropdown | boolean | - | - |
| defaultValue | To set the initial selected treeNode(s) | string \| string[] | - | - |
| disabled | Disabled or not | boolean | false | - |
| popupMatchSelectWidth | Determine whether the popup menu and the select input are the same width. Default set `min-width` same as input. Will ignore when value less than select width. `false` will disable virtual scroll | boolean \| number | true | - |
| popupRender | Customize dropdown content | (menu: VueNode) =&gt; VueNode | - | - |
| fieldNames | Customize node label, value, children field name | object | &#123; label: `label`, value: `value`, children: `children` &#125; | - |
| getPopupContainer | To set the container of the dropdown menu | (triggerNode: HTMLElement) =&gt; HTMLElement | () =&gt; document.body | - |
| labelInValue | Whether to embed label in value, turn the format of value from `string` to &#123; value: string, label: VueNode, halfChecked: boolean &#125; | boolean | false | - |
| listHeight | Config popup height | number | 256 | - |
| loadData | Load data asynchronously | (node: DataNode) =&gt; Promise&lt;void&gt; | - | - |
| maxTagCount | Max tag count to show. `responsive` will cost render performance | number \| 'responsive' | - | - |
| maxCount | The maximum number of items that can be selected. Only takes effect when `multiple=true`. If (`showCheckedStrategy = 'SHOW_ALL'` and `treeCheckStrictly` is disabled) or `showCheckedStrategy = 'SHOW_PARENT'` is used, `maxCount` will not take effect. | number | - | - |
| maxTagPlaceholder | Placeholder for not showing tags | VueNode \| ((omittedValues: LabeledValue[]) =&gt; VueNode) | - | - |
| maxTagTextLength | Max tag text length to show | number | - | - |
| multiple | Support multiple or not, will be `true` when enable `treeCheckable` | boolean | false | - |
| notFoundContent | Specify content to show when no result matches | VueNode | `Not Found` | - |
| open | Controlled open state of dropdown | boolean | - | - |
| placeholder | Placeholder of the select input | string | - | - |
| placement | The position where the selection box pops up | `bottomLeft` \| `bottomRight` \| `topLeft` \| `topRight` | `bottomLeft` | - |
| prefix | The custom prefix | VueNode | - | - |
| showCheckedStrategy | The way show selected item in box when `treeCheckable` set. **Default:** just show child nodes. **`TreeSelect.SHOW_ALL`:** show all checked treeNodes (include parent treeNode). **`TreeSelect.SHOW_PARENT`:** show checked treeNodes (just show parent treeNode) | `TreeSelect.SHOW_ALL` \| `TreeSelect.SHOW_PARENT` \| `TreeSelect.SHOW_CHILD` | `TreeSelect.SHOW_CHILD` | - |
| showSearch | Support search or not | boolean \| [Object](#showsearch) | single: false \| multiple: true | - |
| size | To set the size of the select input | `large` \| `medium` \| `small` | - | - |
| status | Set validation status | `error` \| `warning` | - | - |
| variant | Variants of selector | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | - |
| suffixIcon | The custom suffix icon | VueNode | `&lt;DownOutlined /&gt;` | - |
| switcherIcon | Customize collapse/expand icon of tree node | VueNode \| ((props: AntTreeNodeProps) =&gt; VueNode) | - | - |
| tagRender | Customize tag render when `multiple` | (props: any) =&gt; VueNode | - | - |
| treeCheckable | Whether to show checkbox on the treeNodes | boolean | false | - |
| treeCheckStrictly | Whether to check nodes precisely (in the `checkable` mode), means parent and child nodes are not associated, and it will make `labelInValue` be true | boolean | false | - |
| treeData | Data of the treeNodes, manual construction work is no longer needed if this property has been set(ensure the Uniqueness of each value) | array&lt;&#123; value, title, children, [disabled, disableCheckbox, selectable, checkable] &#125;&gt; | [] | - |
| treeDataSimpleMode | Enable simple mode of treeData. Changes the `treeData` schema to: [&#123;id:1, pId:0, value:'1', title:"test1",...&#125;,...] where pId is parent node's id). It is possible to replace the default `id` and `pId` keys by providing object to `treeDataSimpleMode` | boolean \| object&lt;&#123; id: string, pId: string, rootPId: string &#125;&gt; | false | - |
| treeTitleRender | Customize tree node title render | (nodeData: DataNode) =&gt; VueNode | - | - |
| treeDefaultExpandAll | Whether to expand all treeNodes by default | boolean | false | - |
| treeDefaultExpandedKeys | Default expanded treeNodes | string[] | - | - |
| treeExpandAction | Tree title open logic when click, optional: false \| `click` \| `doubleClick` | string \| boolean | false | - |
| treeExpandedKeys | Set expanded keys | string[] | - | - |
| treeIcon | Shows the icon before a TreeNode's title | boolean | false | - |
| treeLine | Show the line. Ref [Tree - showLine](/components/tree/#tree-demo-line) | boolean \| object | false | - |
| treeLoadedKeys | (Controlled) Set loaded tree nodes, work with `loadData` only | string[] | [] | - |
| treeNodeLabelProp | Will render as content of select | string | `title` | - |
| value | To set the current selected treeNode(s), support `v-model:value` | string \| string[] | - | - |
| virtual | Disable virtual scroll when set to false | boolean | true | - |

### Events {#events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | A callback function, can be executed when selected treeNodes or input value change | function(value, label, extra) | - |
| openChange | Callback when dropdown open state changes | (open: boolean) =&gt; void | - |
| select | A callback function, can be executed when you select a treeNode | function(value, node, extra) | - |
| treeExpand | A callback function, can be executed when treeNode expanded | function(expandedKeys) | - |
| popupScroll | Called when dropdown scrolls | (event: UIEvent) =&gt; void | - |

### Slots {#slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| suffixIcon | The custom suffix icon | () =&gt; any | - |
| tagRender | Customize tag render when `multiple` | (props: any) =&gt; any | - |
| notFoundContent | Specify content to show when no result matches | () =&gt; any | - |
| switcherIcon | Customize collapse/expand icon of tree node | () =&gt; any | - |
| treeTitleRender | Customize tree node title render | (nodeData: DataNode) =&gt; any | - |

### Methods {#methods}

| Name | Description | Version |
| --- | --- | --- |
| blur() | Remove focus | - |
| focus() | Get focus | - |

## Types {#types}

### showSearch {#showsearch}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| autoClearSearchValue | If auto clear search input value when multiple select is selected/deselected | boolean | true | - |
| filterTreeNode | Whether to filter treeNodes by input value | boolean \| (inputValue: string, treeNode: DataNode) =&gt; boolean | function | - |
| searchValue | Work with `onSearch` to make search value controlled | string | - | - |
| treeNodeFilterProp | Will be used for filtering if `filterTreeNode` returns true | string | `value` | - |
| onSearch | A callback function, can be executed when the search input changes | (value: string) =&gt; void | - | - |

### TreeNode Props {#treenode-props}

> We recommend you to use `treeData` rather than `TreeNode`, to avoid the trouble of manual construction.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| checkable | When Tree is checkable, set TreeNode display Checkbox or not | boolean | - | - |
| disableCheckbox | Disables the checkbox of the treeNode | boolean | false | - |
| disabled | Disabled or not | boolean | false | - |
| isLeaf | Leaf node or not | boolean | false | - |
| key | Required property (unless using `treeDataSimpleMode`), should be unique in the tree | Key | - | - |
| selectable | Whether can be selected | boolean | true | - |
| title | Content showed on the treeNodes | VueNode | `---` | - |
| value | Will be treated as `treeNodeFilterProp` by default, should be unique in the tree | Key | - | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="TreeSelect"></ComponentTokenTable>

## FAQ

### How to get parent node in onChange? {#faq-parent-node-info}

We don't provide this since performance consideration. You can get by this way: <https://codesandbox.io/s/get-parent-node-in-onchange-eb1608>

### Why sometimes customize Option cause scroll break? {#faq-custom-option-scroll}

You can ref Select [FAQ](/components/select).

### Why `loadData` not trigger when searching? {#faq-load-data-expand}

In earlier version, `loadData` will be triggered when searching. But we got feedback that it will block network when inputting. So we change it to not trigger `loadData` when searching. But you can still handle async logic by `filterTreeNode`:

```html
<sue-tree-select
  :filterTreeNode="(input, treeNode) => {
    const match = YOUR_LOGIC_HERE;

    if (match && !treeNode.isLeaf && !treeNode.children) {
      // Do some loading logic
    }

    return match;
  }"
/>
```

### Why can't popup scroll horizontally? {#faq-popup-not-scroll}

Just turn off virtual scrolling, because the `scrollWidth` of the complete list cannot be accurately measured when virtual scrolling is turned on.
