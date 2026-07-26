# Tour

## 何时使用 {#when-to-use}

常用于引导用户了解产品功能。

## 示例 {#examples}

### 基本
最简单的用法。
```vue
<script setup lang="ts">
import type { TourStepItem } from '@sue/design-web-vue'
import { EllipsisOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const ref1 = shallowRef()
const ref2 = shallowRef()
const ref3 = shallowRef()
const open = shallowRef(false)
const steps: TourStepItem[] = [
  {
    title: 'Upload File',
    description: 'Put your files here.',

    target: ref1,
  },
  {
    title: 'Save',
    description: 'Save your changes.',
    target: ref2,
  },
  {
    title: 'Other Actions',
    description: 'Click to see other actions.',
    target: ref3,
  },
]
</script>

<template>
  <sue-button type="primary" @click="open = true">
    Begin Tour
  </sue-button>
  <sue-divider />
  <sue-space>
    <sue-button ref="ref1">
      Upload
    </sue-button>
    <sue-button ref="ref2" type="primary">
      Save
    </sue-button>
    <sue-button ref="ref3">
      <template #icon>
        <EllipsisOutlined />
      </template>
    </sue-button>
  </sue-space>
  <sue-tour v-model:open="open" :steps="steps">
    <template #coverRender="{ index }">
      <template v-if="index === 0">
        <img
          draggable="false"
          alt="tour.png"
          src="https://user-images.githubusercontent.com/5378891/197385811-55df8480-7ff4-44bd-9d43-a7dade598d70.png"
        >
      </template>
    </template>
  </sue-tour>
</template>
```
### 非模态
使用 `mask={false}` 可以将引导变为非模态，同时为了强调引导本身，建议与 `type="primary"` 组合使用。
```vue
<script setup lang="ts">
import type { TourStepItem } from '@sue/design-web-vue'
import { EllipsisOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const ref1 = shallowRef()
const ref2 = shallowRef()
const ref3 = shallowRef()
const open = shallowRef(false)
const steps: TourStepItem[] = [
  {
    title: 'Upload File',
    description: 'Put your files here.',
    target: ref1,
  },
  {
    title: 'Save',
    description: 'Save your changes.',
    target: ref2,
  },
  {
    title: 'Other Actions',
    description: 'Click to see other actions.',
    target: ref3,
  },
]
</script>

<template>
  <sue-button type="primary" @click="open = true">
    Begin non-modal Tour
  </sue-button>
  <sue-divider />
  <sue-space>
    <sue-button ref="ref1">
      Upload
    </sue-button>
    <sue-button ref="ref2" type="primary">
      Save
    </sue-button>
    <sue-button ref="ref3">
      <template #icon>
        <EllipsisOutlined />
      </template>
    </sue-button>
  </sue-space>
  <sue-tour v-model:open="open" :steps="steps" type="primary" :mask="false">
    <template #coverRender="{ index }">
      <template v-if="index === 0">
        <img
          draggable="false"
          alt="tour.png"
          src="https://user-images.githubusercontent.com/5378891/197385811-55df8480-7ff4-44bd-9d43-a7dade598d70.png"
        >
      </template>
    </template>
  </sue-tour>
</template>
```
### 位置
改变引导相对于目标的位置，共有 12 种位置可供选择。当 `target={null}` 时引导将会展示在正中央。
```vue
<script setup lang="ts">
import type { TourStepItem } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const ref = shallowRef()
const open = shallowRef(false)
const steps: TourStepItem[] = [
  {
    title: 'Center',
    description: 'Displayed in the center of screen.',
    target: null,
  },
  {
    title: 'Right',
    description: 'On the right of target.',
    placement: 'right',
    target: ref,
  },
  {
    title: 'Top',
    description: 'On the top of target.',
    placement: 'top',
    target: ref,
  },
]
</script>

<template>
  <div class="mt-300px ml-300px">
    <sue-button ref="ref" type="primary" @click="open = true">
      Begin Tour
    </sue-button>
  </div>

  <sue-tour v-model:open="open" :steps="steps" />
</template>
```
### 自定义遮罩样式
自定义遮罩样式。
```vue
<script setup lang="ts">
import type { TourStepItem } from '@sue/design-web-vue'
import { EllipsisOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const ref1 = shallowRef()
const ref2 = shallowRef()
const ref3 = shallowRef()
const open = shallowRef(false)

const mask = {
  style: {
    boxShadow: 'inset 0 0 15px #333',
  },
  color: 'rgba(80, 255, 255, .4)',
}

const steps: TourStepItem[] = [
  {
    title: 'Upload File',
    description: 'Put your files here.',
    target: ref1,
  },
  {
    title: 'Save',
    description: 'Save your changes.',
    target: ref2,
    mask: {
      style: {
        boxShadow: 'inset 0 0 15px #fff',
      },
      color: 'rgba(40, 0, 255, .4)',
    },
  },
  {
    title: 'Other Actions',
    description: 'Click to see other actions.',
    target: ref3,
    mask: false,
  },
]
</script>

<template>
  <sue-button type="primary" @click="open = true">
    Begin Tour
  </sue-button>
  <sue-divider />
  <sue-space>
    <sue-button ref="ref1">
      Upload
    </sue-button>
    <sue-button ref="ref2" type="primary">
      Save
    </sue-button>
    <sue-button ref="ref3">
      <template #icon>
        <EllipsisOutlined />
      </template>
    </sue-button>
  </sue-space>
  <sue-tour v-model:open="open" :steps="steps" :mask="mask">
    <template #coverRender="{ index }">
      <template v-if="index === 0">
        <img
          draggable="false"
          alt="tour.png"
          src="https://user-images.githubusercontent.com/5378891/197385811-55df8480-7ff4-44bd-9d43-a7dade598d70.png"
        >
      </template>
    </template>
  </sue-tour>
</template>
```
### 自定义指示器
自定义指示器。
```vue
<script setup lang="ts">
import type { TourStepItem } from '@sue/design-web-vue'
import { EllipsisOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const ref1 = shallowRef()
const ref2 = shallowRef()
const ref3 = shallowRef()
const open = shallowRef(false)

const steps: TourStepItem[] = [
  {
    title: 'Upload File',
    description: 'Put your files here.',
    target: ref1,
  },
  {
    title: 'Save',
    description: 'Save your changes.',
    target: ref2,
  },
  {
    title: 'Other Actions',
    description: 'Click to see other actions.',
    target: ref3,
  },
]

function indicatorsRender(current: number, total: number) {
  return `${current + 1} / ${total}`
}
</script>

<template>
  <sue-button type="primary" @click="open = true">
    Begin Tour
  </sue-button>
  <sue-divider />
  <sue-space>
    <sue-button ref="ref1">
      Upload
    </sue-button>
    <sue-button ref="ref2" type="primary">
      Save
    </sue-button>
    <sue-button ref="ref3">
      <template #icon>
        <EllipsisOutlined />
      </template>
    </sue-button>
  </sue-space>
  <sue-tour
    v-model:open="open"
    :steps="steps"
    :indicators-render="indicatorsRender"
  />
</template>
```
### 自定义操作按钮
自定义操作按钮。
```vue
<script setup lang="ts">
import type { TourStepItem } from '@sue/design-web-vue'
import { EllipsisOutlined } from '@sue/design-web-vue'
import { Button } from '@sue/design-web-vue'
import { h, shallowRef } from 'vue'

const ref1 = shallowRef()
const ref2 = shallowRef()
const ref3 = shallowRef()
const open = shallowRef(false)

const steps: TourStepItem[] = [
  {
    title: 'Upload File',
    description: 'Put your files here.',
    target: ref1,
  },
  {
    title: 'Save',
    description: 'Save your changes.',
    target: ref2,
  },
  {
    title: 'Other Actions',
    description: 'Click to see other actions.',
    target: ref3,
  },
]

function actionsRender(originNode: any, info: { current: number, total: number }) {
  const nodes: any[] = []
  if (info.current !== info.total - 1) {
    nodes.push(
      h(
        Button,
        {
          size: 'small',
          onClick: () => {
            open.value = false
          },
        },
        {
          default: () => 'Skip',
        },
      ),
    )
  }
  if (Array.isArray(originNode)) {
    nodes.push(...originNode)
  }
  else {
    nodes.push(originNode)
  }
  return nodes
}
</script>

<template>
  <sue-button type="primary" @click="open = true">
    Begin Tour
  </sue-button>
  <sue-divider />
  <sue-space>
    <sue-button ref="ref1">
      Upload
    </sue-button>
    <sue-button ref="ref2" type="primary">
      Save
    </sue-button>
    <sue-button ref="ref3">
      <template #icon>
        <EllipsisOutlined />
      </template>
    </sue-button>
  </sue-space>
  <sue-tour
    v-model:open="open"
    :steps="steps"
    :actions-render="actionsRender"
  />
</template>
```
### 自定义高亮区域的样式
使用 `gap` 参数来控制高亮区域的边距和圆角。
```vue
<script setup lang="ts">
import type { TourStepItem } from '@sue/design-web-vue'
import { computed, ref, shallowRef } from 'vue'

const tourNodeRef = shallowRef()
const open = ref(false)

const radius = ref(8)
const offsetX = ref(2)
const offsetY = ref(2)
const offset = ref(2)
const offsetDirection = ref<'both' | 'individual'>('individual')

const steps: TourStepItem[] = [
  {
    title: 'Upload File',
    description: 'Put your files here.',
    target: tourNodeRef,
  },
]

const gap = computed(() => {
  const offsetValue = offsetDirection.value === 'both'
    ? offset.value
    : [offsetX.value, offsetY.value]
  return {
    offset: offsetValue,
    radius: radius.value,
  } as {
    offset: number | [number, number]
    radius: number
  }
})
</script>

<template>
  <div ref="tourNodeRef">
    <sue-button type="primary" @click="open = true">
      Begin Tour
    </sue-button>
    <sue-space vertical style="display: flex; margin-top: 12px">
      <sue-row>
        <sue-col :span="6">
          <sue-editable-text>Radius:</sue-editable-text>
        </sue-col>
        <sue-col :span="12">
          <sue-slider v-model:value="radius" />
        </sue-col>
      </sue-row>
      <sue-row>
        <sue-col :span="6">
          <sue-editable-text>Offset:</sue-editable-text>
        </sue-col>
        <sue-col :span="12">
          <sue-slider
            v-model:value="offset"
            :max="50"
            @change="offsetDirection = 'both'"
          />
        </sue-col>
      </sue-row>
      <sue-row>
        <sue-col :span="6">
          <sue-editable-text>Horizontal offset:</sue-editable-text>
        </sue-col>
        <sue-col :span="12">
          <sue-slider
            v-model:value="offsetX"
            :max="50"
            @change="offsetDirection = 'individual'"
          />
        </sue-col>
      </sue-row>
      <sue-row>
        <sue-col :span="6">
          <sue-editable-text>Vertical offset:</sue-editable-text>
        </sue-col>
        <sue-col :span="12">
          <sue-slider
            v-model:value="offsetY"
            :max="50"
            @change="offsetDirection = 'individual'"
          />
        </sue-col>
      </sue-row>
    </sue-space>
    <sue-tour v-model:open="open" :steps="steps" :gap="gap" />
  </div>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Tour 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { TourProps, TourStepItem } from '@sue/design-web-vue'
import { computed, h, shallowRef } from 'vue'

const ref1 = shallowRef()
const ref2 = shallowRef()
const ref3 = shallowRef()
const open = shallowRef(false)
const openFn = shallowRef(false)

const btnProps = {
  nextButtonProps: {
    style: {
      border: '1px solid #CDC1FF',
      color: '#CDC1FF',
    },
  },
  prevButtonProps: {
    style: {
      backgroundColor: '#CDC1FF',
      color: '#fff',
    },
  },
}

const coverNode = h('img', {
  alt: 'tour.png',
  src: 'https://user-images.githubusercontent.com/5378891/197385811-55df8480-7ff4-44bd-9d43-a7dade598d70.png',
})

const steps: TourStepItem[] = [
  {
    title: 'Upload File',
    description: 'Put your files here.',
    cover: coverNode,
    target: ref1,
    prevButtonProps: {},
  },
  {
    title: 'Save',
    description: 'Save your changes.',
    target: ref2,
  },
  {
    title: 'Other Actions',
    description: 'Click to see other actions.',
    target: ref3,
  },
]

const stepsWithButtonProps = computed(() => steps.map(step => ({ ...step, ...btnProps })))

const classes: TourProps['classes'] = {
  root: 'custom-tour-root',
  section: 'custom-tour-section',
}

const stylesObject: TourProps['styles'] = {
  mask: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  section: {
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    border: '2px solid #4096ff',
  },
  cover: {
    borderRadius: '12px 12px 0 0',
  },
}

const stylesFn: TourProps['styles'] = (info) => {
  if (info.props.type === 'primary') {
    return {
      mask: {
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
      },
      section: {
        backgroundColor: 'rgba(205, 193, 255, 0.8)',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      },
      cover: {
        borderRadius: '12px 12px 0 0',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-flex gap="middle">
      <sue-button type="primary" @click="open = true">
        Begin Tour Object
      </sue-button>
      <sue-button type="primary" @click="openFn = true">
        Begin Tour Function
      </sue-button>
    </sue-flex>
    <sue-divider />
    <sue-tour
      v-model:open="open"
      :steps="steps"
      :classes="classes"
      :styles="stylesObject"
      :arrow="false"
    />
    <sue-tour
      v-model:open="openFn"
      :steps="stepsWithButtonProps"
      :classes="classes"
      :styles="stylesFn"
      :arrow="false"
      type="primary"
    />
    <sue-space>
      <sue-button ref="ref1" type="primary">
        Upload
      </sue-button>
      <sue-button ref="ref2">
        Save
      </sue-button>
      <sue-button ref="ref3" type="dashed">
        Other Actions
      </sue-button>
    </sue-space>
  </sue-flex>
</template>

<style>
.custom-tour-root {
  border-radius: 4px;
}

.custom-tour-section {
  border-radius: 8px;
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| steps | 引导步骤配置 | TourStepItem[\] | - | - |
| open | 打开引导，支持 `v-model:open` | boolean | false | - |
| current | 当前处于哪一步 | number | - | - |
| arrow | 是否显示箭头，包含是否指向元素中心的配置 | boolean \| &#123; pointAtCenter: boolean &#125; | true | - |
| closeIcon | 自定义关闭按钮 | VueNode | true | - |
| disabledInteraction | 禁用高亮区域交互 | boolean | false | - |
| gap | 控制高亮区域的圆角边框和显示间距 | &#123; offset?: number \| [number, number]; radius?: number &#125; | &#123; offset: 6, radius: 2 &#125; | - |
| placement | 引导卡片相对于目标元素的位置 | `center` `left` `leftTop` `leftBottom` `right` `rightTop` `rightBottom` `top` `topLeft` `topRight` `bottom` `bottomLeft` `bottomRight` | `bottom` | - |
| mask | 是否启用蒙层，也可传入配置改变蒙层样式和填充色 | boolean \| &#123; style?: CSSProperties; color?: string &#125; | true | - |
| type | 类型，影响底色与文字颜色 | 'default' \| 'primary' | `default` | - |
| scrollIntoViewOptions | 是否支持当前元素滚动到视窗内，也可传入配置指定滚动视窗的相关参数 | boolean \| ScrollIntoViewOptions | true | - |
| indicatorsRender | 自定义指示器 | (current: number, total: number) =&gt; VueNode | - | - |
| actionsRender | 自定义操作按钮 | (originNode: VueNode, info: &#123; current: number, total: number &#125;) =&gt; VueNode | - | - |
| zIndex | Tour 的层级 | number | 1001 | - |
| getPopupContainer | 设置 Tour 浮层的渲染节点，默认是 body | (node: HTMLElement) =&gt; HTMLElement | () =&gt; document.body | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | TourClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | TourStylesType | - | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 步骤改变时的回调，current 为当前的步骤 | (current: number) =&gt; void | - |
| close | 关闭引导时的回调函数 | (current: number) =&gt; void | - |
| finish | 引导完成时的回调 | () =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| actionsRender | 自定义操作按钮 | (originNode: any, info: &#123; current: number, total: number &#125;) =&gt; any | - |
| indicatorsRender | 自定义指示器 | (current: number, total: number) =&gt; any | - |
| nextButton | 自定义下一步按钮 | (params: &#123; current: number, isFirst: boolean, isLast: boolean &#125;) =&gt; any | - |
| prevButton | 自定义上一步按钮 | (params: &#123; current: number, isFirst: boolean, isLast: boolean &#125;) =&gt; any | - |
| coverRender | 自定义步骤封面 | (params: &#123; step: TourStepItem, index: number &#125;) =&gt; any | - |
| titleRender | 自定义步骤标题 | (params: &#123; step: TourStepItem, index: number &#125;) =&gt; any | - |
| descriptionRender | 自定义步骤描述 | (params: &#123; step: TourStepItem, index: number &#125;) =&gt; any | - |

## 类型 {#types}

### TourStepItem

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| target | 获取引导卡片指向的元素，为空时居中于屏幕 | HTMLElement \| (() =&gt; HTMLElement) \| null | - | - |
| arrow | 是否显示箭头，包含是否指向元素中心的配置 | boolean \| &#123; pointAtCenter: boolean &#125; | true | - |
| closeIcon | 自定义关闭按钮 | VueNode | true | - |
| cover | 展示的图片或者视频 | VueNode | - | - |
| title | 标题 | VueNode | - | - |
| description | 主要描述部分 | VueNode | - | - |
| placement | 引导卡片相对于目标元素的位置 | `center` `left` `leftTop` `leftBottom` `right` `rightTop` `rightBottom` `top` `topLeft` `topRight` `bottom` `bottomLeft` `bottomRight` | `bottom` | - |
| mask | 是否启用蒙层，也可传入配置改变蒙层样式和填充色，默认跟随 Tour 的 `mask` 属性 | boolean \| &#123; style?: CSSProperties; color?: string &#125; | true | - |
| type | 类型，影响底色与文字颜色 | 'default' \| 'primary' | `default` | - |
| nextButtonProps | 下一步按钮的属性 | &#123; children?: VueNode; onClick?: () =&gt; void; class?: string; style?: CSSProperties &#125; | - | - |
| prevButtonProps | 上一步按钮的属性 | &#123; children?: VueNode; onClick?: () =&gt; void; class?: string; style?: CSSProperties &#125; | - | - |
| scrollIntoViewOptions | 是否支持当前元素滚动到视窗内，也可传入配置指定滚动视窗的相关参数，默认跟随 Tour 的 `scrollIntoViewOptions` 属性 | boolean \| ScrollIntoViewOptions | true | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Tour"></ComponentTokenTable>
