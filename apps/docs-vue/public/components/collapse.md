# Collapse

## When To Use {#when-to-use}

- Can be used to group or hide complex regions to keep the page clean.
- `Accordion` is a special kind of `Collapse`, which allows only one panel to be expanded at a time.

## Examples {#examples}

### Collapse
By default, any number of panels can be expanded at a time. The first panel is expanded in this example.
```vue
<script setup lang="ts">
import { h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const items = [
  {
    key: '1',
    label: 'This is panel header 1',
    content: h('p', text),
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: h('p', text),
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: h('p', text),
  },
]

function onChange(key: string[]) {
  console.log(key)
}
</script>

<template>
  <sue-collapse :items="items" :default-active-key="['1']" @change="onChange" />
</template>
```
### Size
Antdv Next supports medium, large and small collapse sizes.

If a large or small collapse is desired, set the `size` property to either `large` or `small` respectively. Omit the `size` property for a collapse with the medium size.
```vue
<script setup lang="ts">
import { h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const mediumItems = [
  {
    key: '1',
    label: 'This is medium size panel header',
    content: h('p', text),
  },
]

const smallItems = [
  {
    key: '1',
    label: 'This is small size panel header',
    content: h('p', text),
  },
]

const largeItems = [
  {
    key: '1',
    label: 'This is large size panel header',
    content: h('p', text),
  },
]
</script>

<template>
  <sue-divider title-placement="start">
    Medium Size
  </sue-divider>
  <sue-collapse :items="mediumItems" />
  <sue-divider title-placement="start">
    Small Size
  </sue-divider>
  <sue-collapse size="small" :items="smallItems" />
  <sue-divider title-placement="start">
    Large Size
  </sue-divider>
  <sue-collapse size="large" :items="largeItems" />
</template>
```
### Accordion
In accordion mode, only one panel can be expanded at a time.
```vue
<script setup lang="ts">
import { h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const items = [
  {
    key: '1',
    label: 'This is panel header 1',
    content: h('p', text),
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: h('p', text),
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: h('p', text),
  },
]
</script>

<template>
  <sue-collapse accordion :items="items" />
</template>
```
### Nested panel
`Collapse` is nested inside the `Collapse`.
```vue
<script setup lang="ts">
import { Collapse } from '@sue/design-web-vue'
import { h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const itemsNest = [
  {
    key: '1',
    label: 'This is panel nest panel',
    content: h('p', text),
  },
]

const items = [
  {
    key: '1',
    label: 'This is panel header 1',
    content: h(Collapse, { defaultActiveKey: ['1'], items: itemsNest }),
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: h('p', text),
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: h('p', text),
  },
]

function onChange(key: string[]) {
  console.log(key)
}
</script>

<template>
  <sue-collapse :items="items" @change="onChange" />
</template>
```
### Borderless
A borderless style of Collapse.
```vue
<script setup lang="ts">
import { h } from 'vue'

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.'

const items = [
  {
    key: '1',
    label: 'This is panel header 1',
    content: h('p', { style: { paddingInlineStart: '24px' } }, text),
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: h('p', { style: { paddingInlineStart: '24px' } }, text),
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: h('p', { style: { paddingInlineStart: '24px' } }, text),
  },
]
</script>

<template>
  <sue-collapse :items="items" :bordered="false" :default-active-key="['1']" />
</template>
```
### Custom Panel
Customize the background, border, margin styles and icon for each panel.
```vue
<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import type { CollapseProps } from '@sue/design-web-vue'
import type { CSSProperties } from 'vue'
import { ChevronRight } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'
import { computed, h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const { token } = theme.useToken()

const panelStyle = computed<CSSProperties>(() => ({
  marginBottom: '24px',
  background: token.colorFillAlter,
  borderRadius: token.borderRadiusLG,
  border: 'none',
}))

const items = computed(() => [
  {
    key: '1',
    label: 'This is panel header 1',
    content: h('p', text),
    style: panelStyle.value,
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: h('p', text),
    style: panelStyle.value,
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: h('p', text),
    style: panelStyle.value,
  },
])

const expandIcon: CollapseProps['expandIcon'] = (panelProps) => {
  return h(ChevronRight, { rotate: panelProps.isActive ? 90 : 0 })
}
</script>

<template>
  <sue-collapse
    :items="items"
    :bordered="false"
    :default-active-key="['1']"
    :expand-icon="expandIcon"
    :style="{ background: token.colorBgContainer }"
  />
</template>
```
### SFC Mode
Support SFC mode with `sue-collapse-panel`.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const activeKeys = ref(['1'])
</script>

<template>
  <sue-collapse v-model:active-key="activeKeys">
    <sue-collapse-panel key="1" header="This is panel header 1">
      <p>
        A dog is a type of domesticated animal. Known for its loyalty and faithfulness.
      </p>
    </sue-collapse-panel>
    <sue-collapse-panel key="2">
      <template #header>
        <span>This is panel header 2</span>
      </template>
      <template #extra>
        <sue-tag color="blue">
          Extra
        </sue-tag>
      </template>
      <p>
        It can be found as a welcome guest in many households across the world.
      </p>
    </sue-collapse-panel>
  </sue-collapse>
</template>
```
### No arrow
You can hide the arrow icon by passing `showArrow=false` to the panel.
```vue
<script setup lang="ts">
import { h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const items = [
  {
    key: '1',
    label: 'This is panel header with arrow icon',
    content: h('p', text),
  },
  {
    key: '2',
    label: 'This is panel header with no arrow icon',
    content: h('p', text),
    showArrow: false,
  },
]

function onChange(key: string[]) {
  console.log(key)
}
</script>

<template>
  <sue-collapse :items="items" :default-active-key="['1']" @change="onChange" />
</template>
```
### Extra node
Render extra element in the top-right corner of each panel.
```vue
<script setup lang="ts">
import { Settings } from '@lucide/vue'
import type { CollapseProps } from '@sue/design-web-vue'

import { h, ref } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const expandIconPlacement = ref<CollapseProps['expandIconPlacement']>('start')

const placementOptions = [
  { label: 'start', value: 'start' },
  { label: 'end', value: 'end' },
]

function onChange(key: string[]) {
  console.log(key)
}

function genExtra() {
  return h(Settings, {
    onClick: (event: Event) => {
      event.stopPropagation()
    },
  })
}

const items = [
  {
    key: '1',
    label: 'This is panel header 1',
    content: h('div', text),
    extra: genExtra(),
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: h('div', text),
    extra: genExtra(),
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: h('div', text),
    extra: genExtra(),
  },
]
</script>

<template>
  <sue-collapse
    :items="items"
    :default-active-key="['1']"
    :expand-icon-placement="expandIconPlacement"
    @change="onChange"
  />
  <br>
  <span>Expand Icon Placement: </span>
  <sue-select v-model:value="expandIconPlacement" style="margin: 0 8px" :options="placementOptions" />
</template>
```
### Ghost Collapse
Making collapse's background transparent.
```vue
<script setup lang="ts">
import { h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const items = [
  {
    key: '1',
    label: 'This is panel header 1',
    content: h('p', text),
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: h('p', text),
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: h('p', text),
  },
]
</script>

<template>
  <sue-collapse :items="items" ghost :default-active-key="['1']" />
</template>
```
### Collapsible
Specify the trigger area of collapsible by `collapsible`.
```vue
<script setup lang="ts">
import { h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const headerItems = [
  {
    key: '1',
    label: 'This panel can be collapsed by clicking text or icon',
    content: h('p', text),
  },
]

const iconItems = [
  {
    key: '1',
    label: 'This panel can only be collapsed by clicking icon',
    content: h('p', text),
  },
]

const disabledItems = [
  {
    key: '1',
    label: 'This panel can\'t be collapsed',
    content: h('p', text),
  },
]
</script>

<template>
  <sue-space direction="vertical" size="large" style="width: 100%">
    <sue-collapse
      collapsible="header"
      :default-active-key="['1']"
      :items="headerItems"
    />
    <sue-collapse
      collapsible="icon"
      :default-active-key="['1']"
      :items="iconItems"
    />
    <sue-collapse
      collapsible="disabled"
      :items="disabledItems"
    />
  </sue-space>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Collapse by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { CollapseProps } from '@sue/design-web-vue'
import { h } from 'vue'

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.'

const element = h('p', text)

const items = [
  {
    key: '1',
    label: 'This is panel header 1',
    content: element,
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: element,
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: element,
  },
]

const classes: CollapseProps['classes'] = {
  root: 'demo-collapse-root',
}

const stylesObject: CollapseProps['styles'] = {
  root: {
    backgroundColor: '#fafafa',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
  },
  header: {
    backgroundColor: '#f0f0f0',
    padding: '12px 16px',
    color: '#141414',
  },
}

const stylesFn: CollapseProps['styles'] = (info) => {
  if (info?.props?.size === 'large') {
    return {
      root: {
        backgroundColor: '#fff',
        border: '1px solid #696FC7',
        borderRadius: '8px',
      },
      header: {
        backgroundColor: '#F5EFFF',
        padding: '12px 16px',
        color: '#141414',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-collapse :items="items" :classes="classes" :styles="stylesObject" :default-active-key="['1']" />
    <sue-collapse :items="items" :classes="classes" :styles="stylesFn" size="large" :default-active-key="['2']" />
  </sue-flex>
</template>

<style>
.demo-collapse-root {
  border-radius: 8px;
}
</style>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Collapse

#### Props {#collapse-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| activeKey | Key of the active panel | Array&lt;string \| number&gt; \| string \| number | No default value. In accordion mode, it's the key of the first panel | - |
| defaultActiveKey | Key of the initial active panel | Array&lt;string \| number&gt; \| string \| number | - | - |
| accordion | If true, Collapse renders as Accordion | boolean | false | - |
| destroyOnHidden | Destroy Inactive Panel | boolean | false | - |
| rootClass | Root container class | string | - | - |
| bordered | Toggles rendering of the border around the collapse block | boolean | true | - |
| expandIcon | Allow to customize collapse icon | (panelProps: PanelProps) =&gt; any | - | - |
| expandIconPlacement | Set expand icon placement | ExpandIconPlacement | `start` | - |
| ghost | Make the collapse borderless and its background transparent | boolean | false | - |
| size | Set the size of collapse | SizeType | `medium` | - |
| collapsible | Specify how to trigger Collapse. Either by clicking icon or by clicking any area in header or disable collapse functionality itself | CollapsibleType | - | - |
| labelRender | Custom render label | (params: &#123; item: CollapseItemType, index: number &#125;) =&gt; any | - | - |
| contentRender | Custom render content | (params: &#123; item: CollapseItemType, index: number &#125;) =&gt; any | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | CollapseClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | CollapseStylesType | - | - |
| items | Collapse items content | CollapseItemType[] | - | - |

#### Events {#collapse-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Callback function executed when active panel is changed | (key: string[]) =&gt; void | - |

#### Slots {#collapse-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| expandIcon | Allow to customize collapse icon | (panelProps: PanelProps) =&gt; any | - |
| labelRender | - | (params: &#123; item: CollapseItemType, index: number &#125;) =&gt; any | - |
| contentRender | - | (params: &#123; item: CollapseItemType, index: number &#125;) =&gt; any | - |

### CollapsePanel {#collapsepanel}

#### Props {#collapsepanel-props}


| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| header | - | VueNode | - | - |
| showArrow | - | boolean | true | - |
| extra | - | VueNode | - | - |
| collapsible | Specify how to trigger Collapse. Either by clicking icon or by clicking any area in header or disable collapse functionality itself | CollapsibleType | - | - |

## Types

### ItemType

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Semantic structure class | Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| collapsible | Specify whether the panel be collapsible or the trigger area of collapsible | CollapsibleType | - | - |
| content | Body area content | VueNode | - | - |
| extra | The extra element in the corner | VueNode | - | - |
| forceRender | Forced render of content on panel, instead of lazy rendering after clicking on header | boolean | false | - |
| key | Unique key identifying the panel from among its siblings | string \| number | - | - |
| label | Title of the panel | VueNode | - | - |
| showArrow | If false, panel will not show arrow icon. If false, collapsible can't be set as icon | boolean | true | - |
| styles | Semantic structure style | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Collapse"></ComponentTokenTable>
