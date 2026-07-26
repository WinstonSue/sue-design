# Tree

## 何时使用 {#when-to-use}

文件夹、组织架构、生物分类、国家地区等等，世间万物的大多数结构都是树形结构。使用 `树控件` 可以完整展现其中的层级关系，并具有展开收起选择等交互功能。

## 代码演示 {#examples}

### 基本
最简单的用法，展示可勾选，可选中，禁用，默认展开等功能。
```vue
<script setup lang="ts">
import type { TreeDataNode, TreeEmits } from '@sue/design-web-vue'
import { ref } from 'vue'

const treeData: TreeDataNode[] = [
  {
    title: 'parent 1',
    key: '0-0',
    children: [
      {
        title: 'parent 1-0',
        key: '0-0-0',
        disabled: true,
        children: [
          {
            title: 'leaf',
            key: '0-0-0-0',
            disableCheckbox: true,
          },
          {
            title: 'leaf',
            key: '0-0-0-1',
          },
        ],
      },
      {
        title: 'parent 1-1',
        key: '0-0-1',
        children: [{ title: 'sss', key: '0-0-1-0' }],
      },
    ],
  },
]
const expandedKeys = ref(['0-0-0', '0-0-1'])
const selectedKeys = ref(['0-0-1'])
const checkedKeys = ref(['0-0-0', '0-0-1'])
const onSelect: TreeEmits['select'] = (selectedKeys, info) => {
  console.log('selected', selectedKeys, info)
}

const onCheck: TreeEmits['check'] = (checkedKeys, info) => {
  console.log('onCheck', checkedKeys, info)
}
</script>

<template>
  <sue-tree
    v-model:expanded-keys="expandedKeys"
    v-model:selected-keys="selectedKeys"
    v-model:checked-keys="checkedKeys"
    checkable
    :tree-data="treeData"
    @select="onSelect"
    @check="onCheck"
  >
    <template #titleRender="{ key, title }">
      <template v-if="key === '0-0-1-0'">
        <span style="color: #1677ff">{{ title }}</span>
      </template>
    </template>
  </sue-tree>
</template>
```
### 受控操作示例
受控操作示例
```vue
<script setup lang="ts">
import type { TreeDataNode, TreeEmits } from '@sue/design-web-vue'
import { ref } from 'vue'

const treeData: TreeDataNode[] = [
  {
    title: '0-0',
    key: '0-0',
    children: [
      {
        title: '0-0-0',
        key: '0-0-0',
        children: [
          { title: '0-0-0-0', key: '0-0-0-0' },
          { title: '0-0-0-1', key: '0-0-0-1' },
          { title: '0-0-0-2', key: '0-0-0-2' },
        ],
      },
      {
        title: '0-0-1',
        key: '0-0-1',
        children: [
          { title: '0-0-1-0', key: '0-0-1-0' },
          { title: '0-0-1-1', key: '0-0-1-1' },
          { title: '0-0-1-2', key: '0-0-1-2' },
        ],
      },
      {
        title: '0-0-2',
        key: '0-0-2',
      },
    ],
  },
  {
    title: '0-1',
    key: '0-1',
    children: [
      { title: '0-1-0-0', key: '0-1-0-0' },
      { title: '0-1-0-1', key: '0-1-0-1' },
      { title: '0-1-0-2', key: '0-1-0-2' },
    ],
  },
  {
    title: '0-2',
    key: '0-2',
  },
]

const expandedKeys = ref<(string | number)[]>(['0-0-0', '0-0-1'])
const checkedKeys = ref<(string | number)[]>(['0-0-0'])
const selectedKeys = ref<(string | number)[]>([])
const autoExpandParent = ref(true)

const onExpand: TreeEmits['expand'] = (expandedKeysValue) => {
  console.log('onExpand', expandedKeysValue)
  // if not set autoExpandParent to false, if children expanded, parent can not collapse.
  // or, you can remove all expanded children keys.
  expandedKeys.value = expandedKeysValue
  autoExpandParent.value = false
}

const onCheck: TreeEmits['check'] = (checkedKeysValue) => {
  console.log('onCheck', checkedKeysValue)
  checkedKeys.value = checkedKeysValue as (string | number)[]
}

const onSelect: TreeEmits['select'] = (selectedKeysValue, info) => {
  console.log('onSelect', info)
  selectedKeys.value = selectedKeysValue
}
</script>

<template>
  <sue-tree
    checkable
    :expanded-keys="expandedKeys"
    :auto-expand-parent="autoExpandParent"
    :checked-keys="checkedKeys"
    :selected-keys="selectedKeys"
    :tree-data="treeData"
    @expand="onExpand"
    @check="onCheck"
    @select="onSelect"
  />
</template>
```
### 拖动示例
将节点拖拽到其他节点内部或前后。
```vue
<script setup lang="ts">
import type { TreeDataNode, TreeEmits } from '@sue/design-web-vue'
import { ref } from 'vue'

type Key = string | number

const x = 3
const y = 2
const z = 1
const defaultData: TreeDataNode[] = []

function generateData(_level: number, _preKey?: Key, _tns?: TreeDataNode[]) {
  const preKey = _preKey || '0'
  const tns = _tns || defaultData

  const children: Key[] = []
  for (let i = 0; i < x; i++) {
    const key = `${preKey}-${i}`
    tns.push({ title: key, key })
    if (i < y) {
      children.push(key)
    }
  }
  if (_level < 0) {
    return tns
  }
  const level = _level - 1
  children.forEach((key, index) => {
    tns[index!]!.children = []
    return generateData(level, key, tns[index!]!.children)
  })
}
generateData(z)

const gData = ref<TreeDataNode[]>(defaultData)
const expandedKeys = ref(['0-0', '0-0-0', '0-0-0-0'])

const onDragEnter: TreeEmits['dragEnter'] = (info) => {
  console.log(info)
  // expandedKeys, set it when controlled is needed
  // expandedKeys.value = info.expandedKeys
}

const onDrop: TreeEmits['drop'] = (info) => {
  console.log(info)
  const dropKey = info.node.key
  const dragKey = info.dragNode.key
  const dropPos = info.node.pos.split('-')
  const dropPosition = info.dropPosition - Number(dropPos[dropPos.length - 1]) // the drop position relative to the drop node, inside 0, top -1, bottom 1

  const loop = (
    data: TreeDataNode[],
    key: Key,
    callback: (node: TreeDataNode, i: number, data: TreeDataNode[]) => void,
  ) => {
    for (let i = 0; i < data.length; i++) {
      if (data[i!]!.key === key) {
        return callback(data[i!]!, i, data)
      }
      if (data[i!]!.children) {
        loop(data[i!]!.children!, key, callback)
      }
    }
  }
  const data = [...gData.value]

  // Find dragObject
  let dragObj: TreeDataNode
  loop(data, dragKey, (item, index, arr) => {
    arr.splice(index, 1)
    dragObj = item
  })

  if (!info.dropToGap) {
    // Drop on the content
    loop(data, dropKey, (item) => {
      item.children = item.children || []
      // where to insert. New item was inserted to the start of the array in this example, but can be anywhere
      item.children.unshift(dragObj)
    })
  }
  else {
    let ar: TreeDataNode[] = []
    let i: number
    loop(data, dropKey, (_item, index, arr) => {
      ar = arr
      i = index
    })
    if (dropPosition === -1) {
      // Drop on the top of the drop node
      ar.splice(i!, 0, dragObj!)
    }
    else {
      // Drop on the bottom of the drop node
      ar.splice(i! + 1, 0, dragObj!)
    }
  }
  gData.value = data
}
</script>

<template>
  <sue-tree
    v-model:expanded-keys="expandedKeys"
    class="draggable-tree"
    draggable
    block-node
    :tree-data="gData"
    @dragenter="onDragEnter"
    @drop="onDrop"
  />
</template>
```
### 异步数据加载
点击展开节点，动态加载数据。
```vue
<script setup lang="ts">
import type { TreeDataNode, TreeProps } from '@sue/design-web-vue'
import { ref } from 'vue'

type Key = string | number

const initTreeData: TreeDataNode[] = [
  { title: 'Expand to load', key: '0' },
  { title: 'Expand to load', key: '1' },
  { title: 'Tree Node', key: '2', isLeaf: true },
]

// It's just a simple demo. You can use tree map to optimize update perf.
function updateTreeData(list: TreeDataNode[], key: Key, children: TreeDataNode[]): TreeDataNode[] {
  return list.map((node) => {
    if (node.key === key) {
      return {
        ...node,
        children,
      }
    }
    if (node.children) {
      return {
        ...node,
        children: updateTreeData(node.children, key, children),
      }
    }
    return node
  })
}

const treeData = ref<TreeDataNode[]>(initTreeData)

const loadData: TreeProps['loadData'] = ({ key, children }) =>
  new Promise<void>((resolve) => {
    if (children) {
      resolve()
      return
    }
    setTimeout(() => {
      treeData.value = updateTreeData(treeData.value, key, [
        { title: 'Child Node', key: `${key}-0` },
        { title: 'Child Node', key: `${key}-1` },
      ])

      resolve()
    }, 1000)
  })
</script>

<template>
  <sue-tree :load-data="loadData" :tree-data="treeData" />
</template>
```
### 可搜索
可搜索的树。
```vue
<script setup lang="ts">
import type { TreeDataNode, TreeEmits } from '@sue/design-web-vue'
import { computed, h, ref, watch } from 'vue'

type Key = string | number

const x = 3
const y = 2
const z = 1
const defaultData: TreeDataNode[] = []

function generateData(_level: number, _preKey?: Key, _tns?: TreeDataNode[]) {
  const preKey = _preKey || '0'
  const tns = _tns || defaultData

  const children: Key[] = []
  for (let i = 0; i < x; i++) {
    const key = `${preKey}-${i}`
    tns.push({ title: key, key })
    if (i < y) {
      children.push(key)
    }
  }
  if (_level < 0) {
    return tns
  }
  const level = _level - 1
  children.forEach((key, index) => {
    tns[index!]!.children = []
    return generateData(level, key, tns[index!]!.children)
  })
}
generateData(z)

const dataList: { key: Key, title: string }[] = []
function generateList(data: TreeDataNode[]) {
  for (let i = 0; i < data.length; i++) {
    const node = data[i!]!
    const { key } = node
    dataList.push({ key, title: key as string })
    if (node.children) {
      generateList(node.children)
    }
  }
}
generateList(defaultData)

function getParentKey(key: Key, tree: TreeDataNode[]): Key {
  let parentKey: Key
  for (let i = 0; i < tree.length; i++) {
    const node = tree[i!]!
    if (node.children) {
      if (node.children.some(item => item.key === key)) {
        parentKey = node.key
      }
      else if (getParentKey(key, node.children)) {
        parentKey = getParentKey(key, node.children)
      }
    }
  }
  return parentKey!
}

const expandedKeys = ref<Key[]>([])
const searchValue = ref('')
const autoExpandParent = ref(true)

const onExpand: TreeEmits['expand'] = (newExpandedKeys) => {
  expandedKeys.value = newExpandedKeys
  autoExpandParent.value = false
}

function onChange(value: string) {
  const newExpandedKeys = dataList
    .map((item) => {
      if (item.title.includes(value)) {
        return getParentKey(item.key, defaultData)
      }
      return null
    })
    .filter((item, i, self): item is Key => !!(item && self.indexOf(item) === i))
  expandedKeys.value = newExpandedKeys
  autoExpandParent.value = true
}

watch(searchValue, (value) => {
  onChange(value)
})
const treeData = computed(() => {
  const loop = (data: TreeDataNode[]): TreeDataNode[] =>
    data.map((item) => {
      const strTitle = item.title as string
      const index = strTitle.indexOf(searchValue.value)
      const beforeStr = strTitle.substring(0, index)
      const afterStr = strTitle.slice(index + searchValue.value.length)
      const title
        = index > -1
          ? h('span', { key: item.key }, [
              beforeStr,
              h('span', { class: 'site-tree-search-value' }, searchValue.value),
              afterStr,
            ])
          : h('span', { key: item.key }, strTitle)
      if (item.children) {
        return { title, key: item.key, children: loop(item.children) }
      }

      return {
        title,
        key: item.key,
      }
    })

  return loop(defaultData)
})
</script>

<template>
  <div>
    <sue-input-search
      v-model:value="searchValue"
      class="mb-8px"
      placeholder="Search"
    />
    {{ expandedKeys }}
    <sue-tree
      v-model:expanded-keys="expandedKeys"
      :auto-expand-parent="autoExpandParent"
      :tree-data="treeData"
      @expand="onExpand"
    />
  </div>
</template>

<style>
.site-tree-search-value {
  color: #f50;
}
</style>
```
### 连接线
节点之间带连接线的树，常用于文件目录结构展示。使用 `showLine` 开启，可以用 `switcherIcon` 修改默认图标。
```vue
<script lang="ts" setup>
import type { TreeDataNode, TreeEmits } from '@sue/design-web-vue'
import { CarryOutOutlined, CheckOutlined, FormOutlined } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const treeData: TreeDataNode[] = [
  {
    title: 'parent 1',
    key: '0-0',
    icon: h(CarryOutOutlined),
    children: [
      {
        title: 'parent 1-0',
        key: '0-0-0',
        icon: h(CarryOutOutlined),
        children: [
          { title: 'leaf', key: '0-0-0-0', icon: h(CarryOutOutlined) },
          {
            key: '0-0-0-1',
            icon: h(CarryOutOutlined),
          },
          { title: 'leaf', key: '0-0-0-2', icon: h(CarryOutOutlined) },
        ],
      },
      {
        title: 'parent 1-1',
        key: '0-0-1',
        icon: h(CarryOutOutlined),
        children: [{ title: 'leaf', key: '0-0-1-0', icon: h(CarryOutOutlined) }],
      },
      {
        title: 'parent 1-2',
        key: '0-0-2',
        icon: h(CarryOutOutlined),
        children: [
          { title: 'leaf', key: '0-0-2-0', icon: h(CarryOutOutlined) },
          {
            title: 'leaf',
            key: '0-0-2-1',
            icon: h(CarryOutOutlined),
            switcherIcon: h(FormOutlined),
          },
        ],
      },
    ],
  },
  {
    title: 'parent 2',
    key: '0-1',
    icon: h(CarryOutOutlined),
    children: [
      {
        title: 'parent 2-0',
        key: '0-1-0',
        icon: h(CarryOutOutlined),
        children: [
          { title: 'leaf', key: '0-1-0-0', icon: h(CarryOutOutlined) },
          { title: 'leaf', key: '0-1-0-1', icon: h(CarryOutOutlined) },
        ],
      },
    ],
  },
]

const showLine = ref(true)
const showIcon = ref(false)
const showLeafIcon = ref<boolean | ReturnType<typeof h>>(true)

const onSelect: TreeEmits['select'] = (selectedKeys, info) => {
  console.log('selected', selectedKeys, info)
}

function handleLeafIconChange(value: 'true' | 'false' | 'custom') {
  if (value === 'custom') {
    showLeafIcon.value = h(CheckOutlined)
    return
  }

  if (value === 'true') {
    showLeafIcon.value = true
    return
  }

  showLeafIcon.value = false
}

const expandedKeys = ref(['0-0-0'])
const leafSelectVal = ref('true')
</script>

<template>
  <div>
    <div class="mb-16px">
      showLine: <sue-switch v-model:checked="showLine" />
      <br>
      <br>
      showIcon: <sue-switch v-model:checked="showIcon" />
      <br>
      <br>
      showLeafIcon:
      <sue-select
        v-model:value="leafSelectVal"
        :options="[
          { label: 'True', value: 'true' },
          { label: 'False', value: 'false' },
          { label: 'Custom icon', value: 'custom' },
        ]"
        @change="handleLeafIconChange"
      />
    </div>
    <sue-tree
      v-model:expanded-keys="expandedKeys"
      :show-line="showLine ? { showLeafIcon } : false"
      :show-icon="showIcon"
      :tree-data="treeData"
      @select="onSelect"
    >
      <template #titleRender="{ key }">
        <template v-if="key === '0-0-0-1'">
          <div>multiple line title</div>
          <div>multiple line title</div>
        </template>
      </template>
    </sue-tree>
  </div>
</template>
```
### 自定义图标
可以针对不同的节点定制图标。
```vue
<script lang="ts" setup>
import type { TreeDataNode } from '@sue/design-web-vue'
import { DownOutlined, FrownFilled, FrownOutlined, MehOutlined, SmileOutlined } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const treeData: TreeDataNode[] = [
  {
    title: 'parent 1',
    key: '0-0',
    icon: h(SmileOutlined),
    children: [
      {
        title: 'leaf',
        key: '0-0-0',
        icon: h(MehOutlined),
      },
      {
        title: 'leaf',
        key: '0-0-1',
        icon: ({ selected }: TreeDataNode) => (selected ? h(FrownFilled) : h(FrownOutlined)),
      },
    ],
  },
]
const selectedKeys = ref(['0-0-0'])
</script>

<template>
  <sue-tree v-model:selected-keys="selectedKeys" show-icon default-expand-all :tree-data="treeData">
    <template #switcherIcon>
      <DownOutlined />
    </template>
  </sue-tree>
</template>
```
### 目录
内置的目录树，`multiple` 模式支持 `ctrl(Windows)` / `command(Mac)` 复选。
```vue
<script setup lang="ts">
import type { TreeDataNode, TreeEmits } from '@sue/design-web-vue'

const treeData: TreeDataNode[] = [
  {
    title: 'parent 0',
    key: '0-0',
    children: [
      { title: 'leaf 0-0', key: '0-0-0', isLeaf: true },
      { title: 'leaf 0-1', key: '0-0-1', isLeaf: true },
    ],
  },
  {
    title: 'parent 1',
    key: '0-1',
    children: [
      { title: 'leaf 1-0', key: '0-1-0', isLeaf: true },
      { title: 'leaf 1-1', key: '0-1-1', isLeaf: true },
    ],
  },
]

const onSelect: TreeEmits['select'] = (keys, info) => {
  console.log('Trigger Select', keys, info)
}

const onExpand: TreeEmits['expand'] = (keys, info) => {
  console.log('Trigger Expand', keys, info)
}
</script>

<template>
  <sue-directory-tree
    multiple
    draggable
    default-expand-all
    :tree-data="treeData"
    @select="onSelect"
    @expand="onExpand"
  />
</template>
```
### 自定义展开/折叠图标
自定义展开/折叠图标。
```vue
<script setup lang="ts">
import type { TreeDataNode, TreeEmits } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const treeData: TreeDataNode[] = [
  {
    title: 'parent 1',
    key: '0-0',
    children: [
      {
        title: 'parent 1-0',
        key: '0-0-0',
        children: [
          {
            title: 'leaf',
            key: '0-0-0-0',
          },
          {
            title: 'leaf',
            key: '0-0-0-1',
          },
          {
            title: 'leaf',
            key: '0-0-0-2',
          },
        ],
      },
      {
        title: 'parent 1-1',
        key: '0-0-1',
        children: [
          {
            title: 'leaf',
            key: '0-0-1-0',
          },
        ],
      },
      {
        title: 'parent 1-2',
        key: '0-0-2',
        children: [
          {
            title: 'leaf',
            key: '0-0-2-0',
          },
          {
            title: 'leaf',
            key: '0-0-2-1',
          },
        ],
      },
    ],
  },
]

const expandedKeys = ref(['0-0-0'])

const onSelect: TreeEmits['select'] = (selectedKeys, info) => {
  console.log('selected', selectedKeys, info)
}
</script>

<template>
  <sue-tree
    v-model:expanded-keys="expandedKeys"
    show-line
    :tree-data="treeData"
    @select="onSelect"
  >
    <template #switcherIcon>
      <DownOutlined />
    </template>
  </sue-tree>
</template>
```
### 虚拟滚动
使用 `height` 属性则切换为虚拟滚动。
```vue
<script setup lang="ts">
import type { TreeDataNode } from '@sue/design-web-vue'

function dig(path = '0', level = 3) {
  const list: TreeDataNode[] = []
  for (let i = 0; i < 10; i += 1) {
    const key = `${path}-${i}`
    const treeNode: TreeDataNode = {
      title: key,
      key,
    }

    if (level > 0) {
      treeNode.children = dig(key, level - 1)
    }

    list.push(treeNode)
  }
  return list
}

const treeData = dig()
</script>

<template>
  <sue-tree
    :tree-data="treeData"
    :height="233"
    default-expand-all
  >
    <template #titleRender="{ title }">
      <sue-tooltip :title="title as any">
        {{ title }}
      </sue-tooltip>
    </template>
  </sue-tree>
</template>
```
### 占据整行
让节点占据一行。
```vue
<script setup lang="ts">
import type { TreeDataNode } from '@sue/design-web-vue'
import { ref } from 'vue'

const treeData: TreeDataNode[] = [
  {
    title: 'parent',
    key: '0',
    children: [
      {
        title: 'child 1',
        key: '0-0',
        disabled: true,
      },
      {
        title: 'child 2',
        key: '0-1',
        disableCheckbox: true,
      },
    ],
  },
]

const selectedKeys = ref(['0-1'])
</script>

<template>
  <sue-tree
    v-model:selected-keys="selectedKeys"
    checkable
    default-expand-all
    :tree-data="treeData"
    block-node
  />
</template>
```
### 大数据
大数据展示。
```vue
<script setup lang="ts">
import type { TreeDataNode } from '@sue/design-web-vue'

const treeData: TreeDataNode[] = []

for (let i = 0; i < 100; i += 1) {
  const children: TreeDataNode[] = []

  for (let j = 0; j < 100; j += 1) {
    children.push({
      title: `child ${i}-${j}`,
      key: `l-${i}-${j}`,
    })
  }

  treeData.push({
    title: `parent ${i}`,
    key: `l-${i}`,
    children,
  })
}
</script>

<template>
  <sue-tree default-expand-all :height="400" :tree-data="treeData" />
</template>
```
### 多行
多行树节点。
```vue
<script setup lang="ts">
import type { TreeDataNode, TreeEmits } from '@sue/design-web-vue'
import { ref } from 'vue'

const treeData: TreeDataNode[] = [
  {
    title: 'parent 1',
    key: '0-0',
    children: [
      {
        title: 'parent 1-0',
        key: '0-0-0',
        disabled: true,
        children: [
          {
            title: 'This is a very very very very long text',
            key: '0-0-0-0',
            disableCheckbox: true,
          },
          {
            title: 'This is also a very very very very very long text',
            key: '0-0-0-1',
          },
        ],
      },
      {
        title: 'This is also a very very very very very long title',
        key: '0-0-1',
        children: [{ key: '0-0-1-0' }],
      },
    ],
  },
]

const expandedKeys = ref(['0-0-0', '0-0-1'])
const selectedKeys = ref(['0-0-1'])
const checkedKeys = ref(['0-0-0', '0-0-1'])

const onSelect: TreeEmits['select'] = (selectedKeys, info) => {
  console.log('selected', selectedKeys, info)
}

const onCheck: TreeEmits['check'] = (checkedKeys, info) => {
  console.log('onCheck', checkedKeys, info)
}
</script>

<template>
  <sue-tree
    v-model:expanded-keys="expandedKeys"
    v-model:selected-keys="selectedKeys"
    v-model:checked-keys="checkedKeys"
    checkable
    :tree-data="treeData"
    :style="{ width: '200px' }"
    @select="onSelect"
    @check="onCheck"
  >
    <template #titleRender="{ key }">
      <template v-if="key === '0-0-1-0'">
        <span style="color: #1677ff">sss</span>
      </template>
    </template>
  </sue-tree>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Tree 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { TreeDataNode, TreeProps } from '@sue/design-web-vue'
import { ref } from 'vue'

const treeData: TreeDataNode[] = [
  {
    title: 'parent 1',
    key: '0-0',
    children: [
      {
        title: 'parent 1-0',
        key: '0-0-0',
        children: [
          {
            title: 'leaf',
            key: '0-0-0-0',
          },
          {
            title: 'leaf',
            key: '0-0-0-1',
          },
        ],
      },
      {
        title: 'parent 1-1',
        key: '0-0-1',
        children: [
          {
            title: 'leaf',
            key: '0-0-1-0',
          },
        ],
      },
    ],
  },
]

const styles: TreeProps['styles'] = {
  root: { border: '2px solid #d9d9d9' },
  item: { margin: '2px 0' },
}

const stylesFn: TreeProps['styles'] = (info) => {
  if (!info.props.checkable) {
    return {
      root: {
        border: `2px solid #E5D9F2`,
        borderRadius: '4px',
      },
    }
  }
  return {}
}

const expandedKeys = ref(['0-0-0', '0-0-1'])
const selectedKeys = ref(['0-0-1'])
const checkedKeys = ref(['0-0-0', '0-0-1'])
const classes = {
  root: 'root',
  item: 'item',
  itemTitle: 'itemTitle',
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-tree
      :tree-data="treeData"
      :classes="classes"
      auto-expand-parent
      checkable
      :styles="styles"
    />
    <sue-tree
      v-model:expanded-keys="expandedKeys"
      v-model:selected-keys="selectedKeys"
      v-model:checked-keys="checkedKeys"
      :tree-data="treeData"
      :classes="classes"
      auto-expand-parent
      :checkable="false"
      :styles="stylesFn"
    />
  </sue-flex>
</template>

<style>
.root {
  padding: 8px;
  border-radius: 4px;
}

.item {
  border-radius: 2px;
}

.itemTitle {
  font-size: 14px;
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### Tree

#### 属性 {#tree-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| allowDrop | 是否允许拖拽时放置在该节点 | (&#123; dropNode, dropPosition &#125;) =&gt; boolean | - | - |
| autoExpandParent | 是否自动展开父节点 | boolean | false | - |
| blockNode | 是否节点占据一行 | boolean | false | - |
| checkable | 节点前添加 Checkbox 复选框 | boolean | false | - |
| checkedKeys | （受控）选中复选框的树节点（注意：父子节点有关联，如果传入父节点 key，则子节点自动选中；相应当子节点 key 都传入，父节点也自动选中。当设置 `checkable` 和 `checkStrictly`，它是一个有`checked`和`halfChecked`属性的对象，并且父子节点的选中与否不再关联，支持 `v-model:checked-keys` | string[] \| &#123;checked: string[], halfChecked: string[]&#125; | [] | - |
| checkStrictly | checkable 状态下节点选择完全受控（父子节点选中状态不再关联） | boolean | false | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - | - |
| defaultCheckedKeys | 默认选中复选框的树节点 | string[] | [] | - |
| defaultExpandAll | 默认展开所有树节点 | boolean | false | - |
| defaultExpandedKeys | 默认展开指定的树节点 | string[] | [] | - |
| defaultExpandParent | 默认展开父节点 | boolean | true | - |
| defaultSelectedKeys | 默认选中的树节点 | string[] | [] | - |
| disabled | 将树禁用 | boolean | false | - |
| draggable | 设置节点可拖拽，可以通过 `icon: false` 关闭拖拽提示图标 | boolean \| ((node: DataNode) =&gt; boolean) \| &#123; icon?: VueNode \| false, nodeDraggable?: (node: DataNode) =&gt; boolean &#125; | false | - |
| expandedKeys | （受控）展开指定的树节点，支持 `v-model:expanded-keys` | string[] | [] | - |
| fieldNames | 自定义节点 title、key、children 的字段 | object | &#123; title: `title`, key: `key`, children: `children` &#125; | - |
| filterAntTreeNode | 按需筛选树节点（高亮），返回 true | function(node) | - | - |
| height | 设置虚拟滚动容器高度，设置后内部节点不再支持横向滚动 | number | - | - |
| icon | 在标题之前插入自定义图标。需要设置 `showIcon` 为 true | VueNode \| (props) =&gt; VueNode | - | - |
| loadData | 异步加载数据 | function(node) | - | - |
| loadedKeys | （受控）已经加载的节点，需要配合 `loadData` 使用 | string[] | [] | - |
| multiple | 支持点选多个节点（节点本身） | boolean | false | - |
| rootStyle | 添加在 Tree 最外层的 style | CSSProperties | - | - |
| selectable | 是否可选中 | boolean | true | - |
| selectedKeys | （受控）设置选中的树节点，多选需设置 `multiple` 为 true，支持 `v-model:selected-keys` | string[] | - | - |
| showIcon | 控制是否展示 `icon` 节点，没有默认样式 | boolean | false | - |
| showLine | 是否展示连接线 | boolean \| &#123; showLeafIcon: VueNode \| ((props: AntTreeNodeProps) =&gt; VueNode) &#125; | false | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | - |
| switcherIcon | 自定义树节点的展开/折叠图标（带有默认 rotate 角度样式） | VueNode \| ((props: AntTreeNodeProps) =&gt; VueNode) | - | - |
| switcherLoadingIcon | 自定义树节点的加载图标 | VueNode | - | - |
| titleRender | 自定义渲染节点 | (nodeData) =&gt; VueNode | - | - |
| treeData | treeNodes 数据，如果设置则不需要手动构造 TreeNode 节点（key 在整个树范围内唯一） | array&lt;&#123;key, title, children, [disabled, selectable]&#125;&gt; | - | - |
| virtual | 设置 false 时关闭虚拟滚动 | boolean | true | - |

#### 事件 {#tree-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| check | 点击复选框触发 | function(checkedKeys, e:&#123;checked: boolean, checkedNodes, node, event, halfCheckedKeys&#125;) | - |
| dragEnd | dragend 触发时调用 | function(&#123;event, node&#125;) | - |
| dragEnter | dragenter 触发时调用 | function(&#123;event, node, expandedKeys&#125;) | - |
| dragLeave | dragleave 触发时调用 | function(&#123;event, node&#125;) | - |
| dragOver | dragover 触发时调用 | function(&#123;event, node&#125;) | - |
| dragStart | 开始拖拽时调用 | function(&#123;event, node&#125;) | - |
| drop | drop 触发时调用 | function(&#123;event, node, dragNode, dragNodesKeys&#125;) | - |
| expand | 展开/收起节点时触发 | function(expandedKeys, &#123;expanded: boolean, node&#125;) | - |
| load | 节点加载完毕时触发 | function(loadedKeys, &#123;event, node&#125;) | - |
| rightClick | 响应右键点击 | function(&#123;event, node&#125;) | - |
| select | 点击树节点触发 | function(selectedKeys, e:&#123;selected: boolean, selectedNodes, node, event&#125;) | - |

#### 插槽 {#tree-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| switcherLoadingIcon | 自定义树节点的加载图标 | () =&gt; any | - |
| switcherIcon | 自定义树节点的展开/折叠图标（带有默认 rotate 角度样式） | (props: AntTreeNodeProps) =&gt; any | - |
| draggableIcon | 自定义拖拽图标 | () =&gt; any | - |
| icon | 在标题之前插入自定义图标 | (props: AntdTreeNodeAttribute) =&gt; any | - |
| titleRender | 自定义渲染节点 | VcTreeProps['titleRender'] | - |

#### 方法 {#tree-methods}

| 名称 | 说明 |
| --- | --- |
| scrollTo(&#123; key: Key, align?: 'top' \| 'bottom' \| 'auto', offset?: number &#125;) | 虚拟滚动下，滚动到指定 key 条目 |

### TreeNode

#### 属性 {#treenode-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| checkable | 当树为 checkable 时，设置独立节点是否展示 Checkbox | boolean | - | - |
| disableCheckbox | 禁掉 checkbox | boolean | false | - |
| disabled | 禁掉响应 | boolean | false | - |
| icon | 自定义图标。可接收组件，props 为当前节点 props | VueNode \| (props) =&gt; VueNode | - | - |
| isLeaf | 设置为叶子节点 (设置了 `loadData` 时有效)。为 `false` 时会强制将其作为父节点 | boolean | - | - |
| key | 被树的 (default)ExpandedKeys / (default)CheckedKeys / (default)SelectedKeys 属性所用。注意：整个树范围内的所有节点的 key 值不能重复！ | string | (内部计算出的节点位置) | - |
| selectable | 设置节点是否可被选中 | boolean | true | - |
| title | 标题 | VueNode | `---` | - |

### DirectoryTree

#### 属性 {#directorytree-props}

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| expandAction | 目录展开逻辑，可选：false \| `click` \| `doubleClick` | string \| boolean | `click` |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Tree"></ComponentTokenTable>

## FAQ

### defaultExpandAll 在异步加载数据时为何不生效？ {#faq-default-expand-all}

`default` 前缀属性只有在初始化时生效，因而异步加载数据时 `defaultExpandAll` 已经执行完成。你可以通过受控 `expandedKeys` 或者在数据加载完成后渲染 Tree 来实现全部展开。

### 虚拟滚动的限制 {#faq-virtual-scroll-limitation}

虚拟滚动通过仅渲染可视区域的元素来提升渲染性能。但由于不会渲染所有节点，所以无法自动拓展横向宽度（比如超长 `title` 的横向滚动条）。

### `disabled` 节点在树中的关系是什么？ {#faq-disabled-node}

Tree 通过传导方式进行数据变更。无论是展开还是勾选，它都会从变更的节点开始向上、向下传导变化，直到遍历的当前节点是 `disabled` 时停止。因而如果控制的节点本身为 `disabled` 时，那么它只会修改本身而不会影响其他节点。举例来说，一个父节点包含 3 个子节点，其中一个为 `disabled` 状态。那么勾选父节点，只会影响其余两个子节点变成勾选状态。勾选两个子节点后，无论 `disabled` 节点什么状态，父节点都会变成勾选状态。

这种传导终止的方式是为了防止通过勾选子节点使得 `disabled` 父节点变成勾选状态，而用户无法直接勾选 `disabled` 父节点更改其状态导致的交互矛盾。如果你有着自己的传导需求，可以通过 `checkStrictly` 自定义勾选逻辑。
