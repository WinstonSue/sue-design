# Tour

## When To Use {#when-to-use}

Use when you want to guide users through a product.

## Examples {#examples}

### Basic
The most basic usage.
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
### Non-modal
Use `mask={false}` to make Tour non-modal. At the meantime it is recommended to use with `type="primary"` to emphasize the guide itself.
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
### Placement
Change the placement of the guide relative to the target, there are 12 placements available. When `target={null}` the guide will show in the center.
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
### Custom mask style
Custom mask style.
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
### Custom indicator
Custom indicator.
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
### Custom action
Custom action.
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
### Custom highlighted area style
Using `gap` to control the radius of highlight area and the offset between highlight area and the element.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Tour by passing objects/functions through `classes` and `styles`.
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

Common props ref：[Comon props](/docs/vue/common-props)

### Props

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| steps | Tour steps | TourStepItem[\] | - | - |
| open | Open tour, support `v-model:open` | boolean | false | - |
| current | What is the current step | number | - | - |
| arrow | Whether to show the arrow, including the configuration whether to point to the center of the element | boolean \| &#123; pointAtCenter: boolean &#125; | true | - |
| closeIcon | Customize close icon | VueNode | true | - |
| disabledInteraction | Disable interaction on highlighted area | boolean | false | - |
| gap | Control the radius of the highlighted area and the offset between highlighted area and the element | &#123; offset?: number \| [number, number]; radius?: number &#125; | &#123; offset: 6, radius: 2 &#125; | - |
| placement | Position of the guide card relative to the target element | `center` `left` `leftTop` `leftBottom` `right` `rightTop` `rightBottom` `top` `topLeft` `topRight` `bottom` `bottomLeft` `bottomRight` | `bottom` | - |
| mask | Whether to enable masking, change mask style and fill color by pass custom props | boolean \| &#123; style?: CSSProperties; color?: string &#125; | true | - |
| type | Type, affects the background color and text color | 'default' \| 'primary' | `default` | - |
| scrollIntoViewOptions | support pass custom scrollIntoView options | boolean \| ScrollIntoViewOptions | true | - |
| indicatorsRender | Custom indicator | (current: number, total: number) =&gt; VueNode | - | - |
| actionsRender | Custom action | (originNode: VueNode, info: &#123; current: number, total: number &#125;) =&gt; VueNode | - | - |
| zIndex | Tour zIndex | number | 1001 | - |
| getPopupContainer | Set the rendering node of Tour floating layer | (node: HTMLElement) =&gt; HTMLElement | () =&gt; document.body | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | TourClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | TourStylesType | - | - |
| rootClass | Root container class | string | - | - |
| prefixCls | - | string | - | - |

### Events
| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Callback when the step changes. Current is the previous step | (current: number) =&gt; void | - |
| close | Callback function on shutdown | (current: number) =&gt; void | - |
| finish | Callback when tour is finished | () =&gt; void | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| actionsRender | Custom action | (originNode: any, info: &#123; current: number, total: number &#125;) =&gt; any | - |
| indicatorsRender | Custom indicator | (current: number, total: number) =&gt; any | - |
| nextButton | Customize next button | (params: &#123; current: number, isFirst: boolean, isLast: boolean &#125;) =&gt; any | - |
| prevButton | Customize previous button | (params: &#123; current: number, isFirst: boolean, isLast: boolean &#125;) =&gt; any | - |
| coverRender | Customize step cover | (params: &#123; step: TourStepItem, index: number &#125;) =&gt; any | - |
| titleRender | Customize step title | (params: &#123; step: TourStepItem, index: number &#125;) =&gt; any | - |
| descriptionRender | Customize step description | (params: &#123; step: TourStepItem, index: number &#125;) =&gt; any | - |

## Types

### TourStepItem

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| target | Get the element the guide card points to. Empty makes it show in center of screen | HTMLElement \| (() =&gt; HTMLElement) \| null | - | - |
| arrow | Whether to show the arrow, including the configuration whether to point to the center of the element | boolean \| &#123; pointAtCenter: boolean &#125; | true | - |
| closeIcon | Customize close icon | VueNode | true | - |
| cover | Displayed pictures or videos | VueNode | - | - |
| title | Title | VueNode | - | - |
| description | Description | VueNode | - | - |
| placement | Position of the guide card relative to the target element | `center` `left` `leftTop` `leftBottom` `right` `rightTop` `rightBottom` `top` `topLeft` `topRight` `bottom` `bottomLeft` `bottomRight` | `bottom` | - |
| mask | Whether to enable masking, change mask style and fill color by pass custom props, the default follows the `mask` property of Tour | boolean \| &#123; style?: CSSProperties; color?: string &#125; | true | - |
| type | Type, affects the background color and text color | 'default' \| 'primary' | `default` | - |
| nextButtonProps | Properties of the Next button | &#123; children?: VueNode; onClick?: () =&gt; void; class?: string; style?: CSSProperties &#125; | - | - |
| prevButtonProps | Properties of the previous button | &#123; children?: VueNode; onClick?: () =&gt; void; class?: string; style?: CSSProperties &#125; | - | - |
| scrollIntoViewOptions | support pass custom scrollIntoView options, the default follows the `scrollIntoViewOptions` property of Tour | boolean \| ScrollIntoViewOptions | true | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Tour"></ComponentTokenTable>
