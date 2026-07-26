# Tag

## 何时使用 {#when-to-use}

- 用于标记事物的属性和维度。
- 进行分类。

## 示例 {#examples}

### 基本
基本标签的用法，可以通过设置 `closeIcon` 变为可关闭标签并自定义关闭按钮，设置为 `true` 时将使用默认关闭按钮。可关闭标签具有 `onClose` 事件。
```vue
<script setup lang="ts">
import { CloseCircleOutlined, DeleteOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

function preventDefault() {
  console.log('Clicked! Default Not Close.')
}
const tag2 = shallowRef(true)
function handleCloseTag2() {
  tag2.value = false
}
const tag3 = shallowRef(true)
function handleCloseTag3() {
  tag3.value = false
}
function handleClick() {
  console.log('click')
}
</script>

<template>
  <sue-flex gap="small" align="center" wrap>
    <sue-tag @click="handleClick">
      Tag 1
    </sue-tag>

    <sue-tag>
      <a href="" target="_blank" rel="noopener noreferrer">
        Link
      </a>
    </sue-tag>
    <sue-tag close-icon @close="preventDefault">
      Prevent Default
    </sue-tag>
    <sue-tag v-if="tag2" @close="handleCloseTag2">
      <template #closeIcon>
        <CloseCircleOutlined />
      </template>
      Tag 2
    </sue-tag>

    <sue-tag
      v-if="tag3"
      :closable="{
        'aria-label': 'Close Button',
      }"
      @close="handleCloseTag3"
    >
      <template #closeIcon>
        <DeleteOutlined />
      </template>
      Tag 3
    </sue-tag>
  </sue-flex>
</template>
```
### 多彩标签
我们添加了多种预设色彩的标签样式，用作不同场景使用。如果预设值不能满足你的需求，可以设置为具体的色值。
```vue
<script setup lang="ts">
const variants = ['filled', 'solid', 'outlined'] as const
const presets = [
  'magenta',
  'red',
  'volcano',
  'orange',
  'gold',
  'lime',
  'green',
  'cyan',
  'blue',
  'geekblue',
  'purple',
]
const customs = ['#f50', '#2db7f5', '#87d068', '#108ee9']
</script>

<template>
  <div v-for="variant in variants" :key="variant">
    <sue-divider title-placement="start">
      Presets {{ variant }}
    </sue-divider>
    <sue-flex gap="small" align="center" wrap>
      <template v-for="color in presets" :key="color">
        <sue-tag :variant="variant" :color="color">
          {{ color }}
        </sue-tag>
      </template>
    </sue-flex>
  </div>
  <div v-for="variant in variants" :key="variant">
    <sue-divider title-placement="start">
      Custom {{ variant }}
    </sue-divider>
    <sue-flex gap="small" align="center" wrap>
      <template v-for="color in customs" :key="color">
        <sue-tag :variant="variant" :color="color">
          {{ color }}
        </sue-tag>
      </template>
    </sue-flex>
  </div>
</template>
```
### 动态添加和删除
用数组生成一组标签，可以动态添加和删除。
```vue
<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { PlusOutlined } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'
import { ref, watch } from 'vue'

const tagInputStyle: CSSProperties = {
  width: '64px',
  height: '22px',
  marginInlineEnd: '8px',
  verticalAlign: 'top',
}
const { token } = theme.useToken()
const tags = ref<string[]>(['Unremovable', 'Tag 2', 'Tag 3'])
const inputVisible = ref(false)
const inputValue = ref('')
const editInputIndex = ref(-1)
const editInputValue = ref('')
const inputRef = ref()
const editInputRef = ref()

watch(inputVisible, (val: boolean) => {
  if (val) {
    inputRef.value?.$el?.focus()
  }
})
watch(editInputIndex, () => {
  editInputRef.value?.$el?.focus()
})
function handleClose(removedTag: string) {
  tags.value = tags.value.filter(tag => tag !== removedTag)
}
function showInput() {
  inputVisible.value = true
}
function handleInputConfirm() {
  if (inputValue.value && !tags.value.includes(inputValue.value)) {
    tags.value = [...tags.value, inputValue.value]
  }
  inputVisible.value = false
  inputValue.value = ''
}
function handleEditInputConfirm() {
  const newTags = [...tags.value]
  newTags[editInputIndex.value] = editInputValue.value
  tags.value = newTags
  editInputIndex.value = -1
  editInputValue.value = ''
}
const tagPlusStyle: CSSProperties = {
  height: '22px',
  background: token.value?.colorBgContainer,
  borderStyle: 'dashed',
}
</script>

<template>
  <sue-flex gap="small" align="center" wrap>
    <template v-for="(tag, index) in tags">
      <template v-if="index === editInputIndex">
        <sue-input
          :key="tag"
          ref="editInputRef"
          v-model:value="editInputValue"
          size="small"
          :style="tagInputStyle"
          @blur="handleEditInputConfirm"
          @press.enter="handleEditInputConfirm"
        />
      </template>
      <template v-if="tag.length > 20">
        <sue-tooltip :key="tag" :title="tag">
          <sue-tag :key="tag" :closable="index !== 0" style="user-select: none;" @close="handleClose(tag)">
            <span
              @doubleClick="(e: MouseEvent) => {
                if (index !== 0) {
                  editInputIndex = index
                  editInputValue = tag
                  e.preventDefault()
                }
              }"
            >{{ `${tag.slice(0, 20)}...` }}</span>
          </sue-tag>
        </sue-tooltip>
      </template>
      <template v-else>
        <sue-tag :key="tag" :closable="index !== 0" style="user-select: none;" @close="handleClose(tag)">
          <span
            @doubleClick="(e: MouseEvent) => {
              if (index !== 0) {
                editInputIndex = index
                editInputValue = tag
                e.preventDefault()
              }
            }"
          >{{ tag }}</span>
        </sue-tag>
      </template>
    </template>
    <template v-if="inputVisible">
      <sue-input
        ref="inputRef"
        v-model:value="inputValue"
        type="text" size="small"
        :style="tagInputStyle"
        @blur="handleInputConfirm"
        @press.enter="handleInputConfirm"
      />
    </template>
    <template v-else>
      <sue-tag :style="tagPlusStyle" @click="showInput">
        <PlusOutlined />
        New Tag
      </sue-tag>
    </template>
  </sue-flex>
</template>
```
### 可选择标签
可通过 `CheckableTag` 实现类似 Checkbox 的效果，点击切换选中效果。而 `CheckableTagGroup` 则提供了类似 `CheckboxGroup` 或 `RadioGroup` 的功能。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const tagsData = ['Movies', 'Books', 'Music', 'Sports']
const checked = ref(true)
const singleSelected = ref('Books')
const multipleSelected = ref<string[]>(['Movies', 'Music'])
</script>

<template>
  <sue-form :label-col="{ span: 6 }">
    <sue-form-item label="Checkable">
      <sue-checkable-tag :checked="checked" @change="checked = !checked">
        Yes
      </sue-checkable-tag>
    </sue-form-item>
    <sue-form-item label="Single">
      <sue-checkable-tag-group v-model:value="singleSelected" :checked="singleSelected" :options="tagsData" />
    </sue-form-item>
    <sue-form-item label="Multiple">
      <sue-checkable-tag-group v-model:value="multipleSelected" multiple :checked="multipleSelected" :options="tagsData" />
    </sue-form-item>
  </sue-form>
</template>
```
### 图标按钮
你可以通过 `icon` 插槽为标签添加自定义图标
```vue
<script setup lang="ts">
import { FacebookOutlined, LinkedinOutlined, TwitterOutlined, YoutubeOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const checked = ref<[boolean, boolean, boolean, boolean]>([true, false, false, false])

function handleChange(index: number, value: boolean) {
  checked.value[index] = value
}
</script>

<template>
  <sue-divider title-placement="start">
    Tag with icon
  </sue-divider>
  <sue-flex gap="small" wrap align="center">
    <sue-tag color="#55acee">
      <template #icon>
        <TwitterOutlined />
      </template>
      Twitter
    </sue-tag>
    <sue-tag color="#cd201f">
      <template #icon>
        <YoutubeOutlined />
      </template>
      Youtube
    </sue-tag>
    <sue-tag color="#3b5999">
      <template #icon>
        <FacebookOutlined />
      </template>
      Facebook
    </sue-tag>
    <sue-tag color="#55acee">
      <template #icon>
        <LinkedinOutlined />
      </template>
      LinkedIn
    </sue-tag>
  </sue-flex>
  <sue-divider title-placement="start">
    CheckableTag with icon
  </sue-divider>
  <sue-flex gap="small" wrap align="center">
    <sue-checkable-tag
      :checked="checked[0]"
      @change="(value: boolean) => handleChange(0, value)"
    >
      <template #icon>
        <TwitterOutlined />
      </template>
      Twitter
    </sue-checkable-tag>
    <sue-checkable-tag
      :checked="checked[1]"
      @change="(value: boolean) => handleChange(1, value)"
    >
      <template #icon>
        <YoutubeOutlined />
      </template>
      Youtube
    </sue-checkable-tag>
    <sue-checkable-tag
      :checked="checked[2]"
      @change="(value: boolean) => handleChange(2, value)"
    >
      <template #icon>
        <FacebookOutlined />
      </template>
      Facebook
    </sue-checkable-tag>
    <sue-checkable-tag
      :checked="checked[3]"
      @change="(value: boolean) => handleChange(3, value)"
    >
      <template #icon>
        <LinkedinOutlined />
      </template>
      LinkedIn
    </sue-checkable-tag>
  </sue-flex>
</template>
```
### 预设状态的标签
预设五种状态颜色，可以通过设置 `color` 为 `success`、 `processing`、`error`、`default`、`warning` 来代表不同的状态。
```vue
<script setup lang="ts">
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  SyncOutlined,
} from '@sue/design-web-vue'

const variants = ['filled', 'solid', 'outlined'] as const
const presets = [
  { status: 'success', icon: CheckCircleOutlined },
  { status: 'processing', icon: SyncOutlined },
  { status: 'warning', icon: ExclamationCircleOutlined },
  { status: 'error', icon: CloseCircleOutlined },
  { status: 'default', icon: ClockCircleOutlined },
]
</script>

<template>
  <div v-for="variant in variants" :key="variant">
    <sue-divider title-placement="start">
      {{ variant }}
    </sue-divider>
    <sue-flex gap="small" wrap align="center">
      <template v-for="preset in presets" :key="preset.status">
        <sue-tag :variant="variant" :color="preset.status">
          <template #icon>
            <component :is="preset.icon" :spin="preset.icon === SyncOutlined" />
          </template>
          {{ preset.status }}
        </sue-tag>
      </template>
    </sue-flex>
  </div>
</template>
```
### 自定义关闭按钮
可用 `closeIcon` 自定义关闭按钮。
```vue
<script setup lang="ts">
import { CloseCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-flex gap="small" align="center" wrap>
    <sue-tag closable close-icon="关闭">
      Tag 1
    </sue-tag>
    <sue-tag closable>
      Tag 2
      <template #closeIcon>
        <CloseCircleOutlined />
      </template>
    </sue-tag>
  </sue-flex>
</template>
```
### 禁用标签
设置 `disabled` 属性后，标签将不可用。
```vue
<script setup lang="ts">
import { CheckCircleOutlined, CloseCircleOutlined } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'
import { ref } from 'vue'

const selectedTags = ref<string[]>(['Books'])
function handleClose(tagName: string) {
  console.log(`Tag ${tagName} closed`)
  message.info(`Tag ${tagName} closed`)
};
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-flex gap="small" wrap>
      <sue-tag disabled>
        Basic Tag
      </sue-tag>
      <sue-tag disabled>
        <a href="https://ant.design">Link Tag</a>
      </sue-tag>
      <sue-tag disabled href="https://ant.design">
        Href Tag
      </sue-tag>
      <sue-tag disabled color="success">
        Icon Tag
        <template #icon>
          <CheckCircleOutlined />
        </template>
      </sue-tag>
    </sue-flex>
  </sue-flex>

  <sue-flex gap="small" wrap>
    <sue-tag disabled color="red">
      Preset Color Red
    </sue-tag>
    <sue-tag disabled color="#f50">
      Custom Color #f50 Outlined
    </sue-tag>
    <sue-tag disabled color="#f50" variant="solid">
      Custom Color #f50 Filled
    </sue-tag>
    <sue-tag disabled color="#f50" variant="filled">
      Custom Color #f50 Borderless
    </sue-tag>
    <sue-tag disabled color="success">
      Preset Status Success
    </sue-tag>
  </sue-flex>

  <sue-flex gap="small" wrap>
    <template v-for="tag in ['Books', 'Movies', 'Music']" :key="tag">
      <sue-checkable-tag :checked="selectedTags.includes(tag)" disabled :value="selectedTags.includes(tag)">
        {{ tag }}
      </sue-checkable-tag>
    </template>
  </sue-flex>

  <sue-flex gap="small" wrap>
    <sue-tag disabled closable @close="() => handleClose('Closable')">
      Closable Tag
    </sue-tag>
    <sue-tag disabled closable color="success" @close="() => handleClose('Closable Success')">
      Closable with Icon
      <template #icon>
        <CheckCircleOutlined />
      </template>
    </sue-tag>
    <sue-tag disabled closable>
      Closable with Custom Icon
      <template #closeIcon>
        <CloseCircleOutlined />
      </template>
    </sue-tag>
  </sue-flex>

  <sue-flex gap="small" wrap>
    <sue-tag disabled variant="filled">
      Borderless Basic
    </sue-tag>
    <sue-tag disabled variant="filled" color="success">
      Borderless with Icon
      <template #icon>
        <CheckCircleOutlined />
      </template>
    </sue-tag>
    <sue-tag disabled variant="filled" closable @close="() => handleClose('Borderless Closable')">
      Borderless Closable
    </sue-tag>
  </sue-flex>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Tag 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import { CheckCircleOutlined, CloseCircleOutlined } from '@sue/design-web-vue'

const tagStyles = {
  root: {
    backgroundColor: '#e6f7ff',
  },
  icon: {
    color: '#52c41a',
  },
  content: {
    color: '#262626',
  },
}

const filledTagStyles = {
  root: {
    backgroundColor: '#F5EFFF',
  },
  icon: {
    color: '#8F87F1',
  },
  content: {
    color: '#8F87F1',
  },
}

const groupStyles = {
  root: {
    gap: '12px',
    padding: '8px 12px',
    backgroundColor: 'rgba(82, 196, 26, 0.08)',
    borderRadius: '8px',
  },
  item: {
    backgroundColor: 'rgba(82, 196, 26, 0.1)',
    borderColor: 'rgba(82, 196, 26, 0.3)',
    color: '#52c41a',
  },
}

const multipleGroupStyles = {
  root: {
    gap: '16px',
    padding: '8px 12px',
    backgroundColor: 'rgba(143, 135, 241, 0.08)',
    borderRadius: '8px',
  },
  item: {
    backgroundColor: 'rgba(143, 135, 241, 0.1)',
    borderColor: 'rgba(143, 135, 241, 0.3)',
    color: '#8F87F1',
    fontWeight: 500,
  },
}

const options1 = ['React', 'Vue', 'Angular']
const options2 = ['meet-student', 'thinkasany']
</script>

<template>
  <sue-space size="large" vertical>
    <sue-flex gap="middle">
      <sue-tag :classes="{ root: 'custom-tag-root' }" :styles="tagStyles">
        <template #icon>
          <CheckCircleOutlined />
        </template>
        Object
      </sue-tag>
      <sue-tag
        variant="filled"
        :classes="{ root: 'custom-tag-root' }"
        :styles="filledTagStyles"
      >
        <template #icon>
          <CloseCircleOutlined />
        </template>
        Function
      </sue-tag>
    </sue-flex>
    <sue-flex vertical gap="middle">
      <sue-checkable-tag-group
        :classes="{ root: 'custom-tag-root' }"
        :styles="groupStyles"
        :options="options1"
      />
      <sue-checkable-tag-group
        :classes="{ root: 'custom-tag-root' }"
        :styles="multipleGroupStyles"
        :options="options2"
        multiple
      />
    </sue-flex>
  </sue-space>
</template>

<style scoped>
.custom-tag-root {
  padding: 2px 6px;
  border-radius: 4px;
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### Tag

#### 属性 {#tag-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| closable | 标签是否可以关闭 | boolean | false | - |
| closeIcon | 自定义关闭按钮。设置为 `null` 或 `false` 时隐藏关闭按钮 | VueNode | - | 4.4.0 |
| color | 标签色 | string | - | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | TagClassNamesType | - | - |
| disabled | 是否禁用标签 | boolean | false | 6.0.0 |
| href | 点击跳转的地址，指定此属性 tag 组件会渲染成 `<a>` 标签 | string | - | 6.0.0 |
| icon | 设置图标 | VueNode | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | TagStylesType | - | - |
| target | 相当于 `<a>` 标签的 target 属性，href 存在时生效 | string | - | 6.0.0 |
| variant | 标签变体 | `filled` \| `solid` \| `outlined` | `filled` | 6.0.0 |

#### 事件 {#tag-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| close | 关闭时的回调（可通过 `e.preventDefault()` 来阻止默认行为） | (e: MouseEvent) =&gt; void | - |

#### 插槽 {#tag-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| closeIcon | 自定义关闭按钮。设置为 `null` 或 `false` 时隐藏关闭按钮 | () =&gt; VueNode | 4.4.0 |
| icon | 设置图标 | () =&gt; VueNode | - |

### TagCheckableTag

#### 属性 {#checkable-tag-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| checked | 设置标签的选中状态。该组件为完全受控组件 | boolean | false | - |
| icon | 设置图标 | VueNode | - | - |

#### 事件 {#checkable-tag-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 点击标签时触发的回调 | (checked: boolean) =&gt; void | - |

### TagCheckableTagGroup

#### 属性 {#checkable-tag-group-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;SemanticDOM, string&gt; | - | - |
| defaultValue | 初始选中值 | string \| number \| Array&lt;string \| number&gt; \| null | - | - |
| disabled | 禁用选中 | boolean | false | - |
| multiple | 多选模式 | boolean | false | - |
| options | 选项列表 | Array&lt;&#123; label: VueNode; value: string \| number &#125; \| string \| number&gt; | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;SemanticDOM, CSSProperties&gt; | - | - |
| value | 选中值，支持 `v-model:value` | string \| number \| Array&lt;string \| number&gt; \| null | - | - |

#### 事件 {#checkable-tag-group-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 点击标签时触发的回调 | (value: string \| number \| Array&lt;string \| number&gt; \| null) =&gt; void | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Tag"></ComponentTokenTable>
