# Tag

## When To Use {#when-to-use}

- It can be used to tag by dimension or property.
- When categorizing.

## Examples {#examples}

### Basic
Usage of basic Tag, and it could be closable and customize close button by set `closeIcon` property, will display default close button when `closeIcon` is setting to `true`. Closable Tag supports `onClose` events.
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
### Colorful Tag
We preset a series of colorful tag styles for use in different situations. You can also set it to a hex color string for custom color.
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
### Add & Remove Dynamically
Generating a set of Tags by array, you can add and remove dynamically.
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
### Checkable
`CheckableTag` works like Checkbox, click it to toggle checked state. `CheckableTagGroup` provides function that is similar to `CheckboxGroup` or `RadioGroup`.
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
### Icon
You can add a custom icon to the tag via the `icon` slot.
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
### Status Tag
We preset five different colors, you can set color property such as `success`,`processing`,`error`,`default` and `warning` to indicate specific status.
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
### Customize close
The close icon can be customized using `closeIcon`.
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
### Disabled
Set the `disabled` property to make the tag unusable.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Tag by passing objects/functions through `classes` and `styles`.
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

Common props ref：[Common props](/docs/vue/common-props)

### Tag

#### Props {#tag-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| closable | Whether the Tag can be closed | boolean | false | - |
| closeIcon | Custom close icon. Setting to `null` or `false` hides the close button | VueNode | - | 4.4.0 |
| color | Color of the Tag | string | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function | TagClassNamesType | - | - |
| disabled | Whether the tag is disabled | boolean | false | 6.0.0 |
| href | The address to jump when clicking, when specified the tag will be rendered as `<a>` tag | string | - | 6.0.0 |
| icon | Set the icon of tag | VueNode | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | TagStylesType | - | - |
| target | Same as target attribute of `<a>`, works when href is specified | string | - | 6.0.0 |
| variant | Variant of the tag | `filled` \| `solid` \| `outlined` | `filled` | 6.0.0 |

#### Events {#tag-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| close | Callback executed when tag is closed (can be prevented by `e.preventDefault()`) | (e: MouseEvent) =&gt; void | - |

#### Slots {#tag-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| closeIcon | Custom close icon. Setting to `null` or `false` hides the close button | () =&gt; VueNode | 4.4.0 |
| icon | Set the icon of tag | () =&gt; VueNode | - |

### CheckableTag

#### Props {#checkable-tag-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| checked | Checked status of Tag. This is a controlled component | boolean | false | - |
| icon | Set the icon of tag | VueNode | - | - |

#### Events {#checkable-tag-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Callback executed when Tag is checked/unchecked | (checked: boolean) =&gt; void | - |

### CheckableTagGroup

#### Props {#checkable-tag-group-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Customize class for each semantic structure inside the component. Supports object or function | Record&lt;SemanticDOM, string&gt; | - | - |
| defaultValue | Initial value | string \| number \| Array&lt;string \| number&gt; \| null | - | - |
| disabled | Disable check/uncheck | boolean | false | - |
| multiple | Multiple select mode | boolean | false | - |
| options | Option list | Array&lt;&#123; label: VueNode; value: string \| number &#125; \| string \| number&gt; | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record&lt;SemanticDOM, CSSProperties&gt; | - | - |
| value | Value of checked tag(s), support `v-model:value` | string \| number \| Array&lt;string \| number&gt; \| null | - | - |

#### Events {#checkable-tag-group-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Callback when Tag is checked/unchecked | (value: string \| number \| Array&lt;string \| number&gt; \| null) =&gt; void | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Tag"></ComponentTokenTable>
