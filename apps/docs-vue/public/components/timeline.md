# Timeline

## When To Use {#when-to-use}

- When a series of information needs to be ordered by time (ascending or descending).
- When you need a timeline to make a visual connection.

## Examples {#examples}

### Basic
Basic timeline.
```vue
<script setup lang="ts">
const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
  },
  {
    content: 'Technical testing 2015-09-01',
  },
  {
    content: 'Network problems being solved 2015-09-01',
  },
]
</script>

<template>
  <sue-timeline :items="items" />
</template>
```
### Alternate
Alternate timeline.
```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
    color: 'green',
  },
  {
    icon: () => h(ClockCircleOutlined, { style: { fontSize: '16px' } }),
    content: `Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.`,
  },
  {
    color: 'red',
    content: 'Network problems being solved 2015-09-01',
  },
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    icon: () => h(ClockCircleOutlined, { style: { fontSize: '16px' } }),
    content: 'Technical testing 2015-09-01',
  },
]
</script>

<template>
  <sue-timeline mode="alternate" :items="items" />
</template>
```
### Custom
Set a node as an icon or other custom element.
```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'
import { h } from 'vue'

const { token } = theme.useToken()

const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
  },
  {
    icon: () => h(ClockCircleOutlined, {
      style: {
        fontSize: '20px',
        background: token.value.colorBgContainer,
      },
    }),
    color: 'red',
    content: 'Technical testing 2015-09-01',
  },
  {
    content: 'Network problems being solved 2015-09-01',
  },
]
</script>

<template>
  <sue-timeline :items="items" />
</template>
```
### SFC Mode
support sfc mode
```vue
<script setup lang="ts">
import { ClockCircleFilled } from '@sue/design-web-vue'
</script>

<template>
  <div>
    <sue-timeline>
      <sue-timeline-item>
        测试
      </sue-timeline-item>
      <sue-timeline-item color="red">
        <div class="c-primary">
          测试
        </div>
        <template #icon>
          <ClockCircleFilled />
        </template>
      </sue-timeline-item>
    </sue-timeline>
  </div>
</template>
```
### Pending
Node supports `loading` to indicate loading, and `reverse` property to control the order of nodes.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const reverse = ref(false)

function handleClick() {
  reverse.value = !reverse.value
}

const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
  },
  {
    content: 'Technical testing 2015-09-01',
  },
  {
    loading: true,
    content: 'Recording...',
  },
]
</script>

<template>
  <sue-flex vertical gap="middle" align="flex-start">
    <sue-timeline :reverse="reverse" :items="items" />
    <sue-button type="primary" @click="handleClick">
      Toggle Reverse
    </sue-button>
  </sue-flex>
</template>
```
### Label
Use `title` show time alone.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const mode = ref<'start' | 'alternate' | 'end'>('start')

const items = [
  {
    title: '2015-09-01',
    content: 'Create a services',
  },
  {
    title: '2015-09-01 09:12:11',
    content: 'Solve initial network problems',
  },
  {
    content: 'Technical testing',
  },
  {
    title: '2015-09-01 09:12:11',
    content: 'Network problems being solved',
  },
]
</script>

<template>
  <div>
    <sue-radio-group v-model:value="mode" :style="{ marginBottom: '20px' }">
      <sue-radio value="start">
        Start
      </sue-radio>
      <sue-radio value="end">
        End
      </sue-radio>
      <sue-radio value="alternate">
        Alternate
      </sue-radio>
    </sue-radio-group>
    <sue-timeline :mode="mode" :items="items" />
  </div>
</template>
```
### Variant
Use the `variant` to set the style of the timeline.
```vue
<script setup lang="ts">
const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
  },
  {
    content: 'Technical testing 2015-09-01',
  },
  {
    content: 'Network problems being solved 2015-09-01',
  },
]
</script>

<template>
  <sue-timeline variant="filled" :items="items" />
</template>
```
### Right Alternate
End alternate timeline.
```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
  },
  {
    icon: () => h(ClockCircleOutlined),
    color: 'red',
    content: 'Technical testing 2015-09-01',
  },
  {
    content: 'Network problems being solved 2015-09-01',
  },
]
</script>

<template>
  <sue-timeline mode="right" :items="items" />
</template>
```
### Horizontal
Horizontal layout.
```vue
<script setup lang="ts">
const items = [
  {
    content: 'Init',
  },
  {
    content: 'Start',
  },
  {
    content: 'Pending',
  },
  {
    content: 'Complete',
  },
]
</script>

<template>
  <sue-flex vertical>
    <sue-timeline mode="start" orientation="horizontal" :items="items" />
    <sue-divider />
    <sue-timeline mode="right" orientation="horizontal" :items="items" />
    <sue-divider />
    <sue-timeline mode="alternate" orientation="horizontal" :items="items" />
  </sue-flex>
</template>
```
### Title Offset
Use `titleSpan` to set the title span space.
```vue
<script lang="ts" setup>
const items = [
  { title: '05:10', content: 'Create a services' },
  { title: '09:03', content: 'Solve initial network problems' },
  { content: 'Technical testing' },
  { title: '11:28', content: 'Network problems being solved' },
]
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-editable-text :level="5" :style="{ margin: 0 }">
      titleSpan = 100px
    </sue-editable-text>
    <sue-timeline :items="items" title-span="100px" />
    <sue-editable-text :level="5" :style="{ margin: 0 }">
      titleSpan = 25%
    </sue-editable-text>
    <sue-timeline :items="items" title-span="25%" />
    <sue-editable-text :level="5" :style="{ margin: 0 }">
      titleSpan = 18, mode = end
    </sue-editable-text>
    <sue-timeline :items="items" :title-span="18" mode="end" />
  </sue-flex>
</template>
```
### Semantic Sample
Achieve richer custom styles by using semantic structure.
```vue
<script lang="ts" setup>
const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
    styles: {
      root: {
        height: '100px',
      },
      rail: {
        borderStyle: 'dashed',
      },
    },
  },
  {
    content: '...for a long time...',
    styles: {
      root: {
        height: '100px',
      },
      rail: {
        borderStyle: 'dashed',
      },
      content: {
        opacity: 0.45,
      },
    },
  },
  {
    content: 'Technical testing 2015-09-01',
  },

  {
    content: 'Network problems being solved 2015-09-01',
  },
]
</script>

<template>
  <sue-timeline :items="items" />
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Timeline by passing objects/functions through `classes` and `styles`.
```vue
<script lang="ts" setup>
const classes = {
  root: 'custom-timeline-root',
}

const styles = {
  itemIcon: {
    borderColor: '#1890ff',
  },
}

function stylesFn(info: any) {
  if (info.props.orientation === 'vertical') {
    return {
      root: {
        padding: '10px 6px',
        border: '1px solid #A294F9',
      },
      itemIcon: {
        borderColor: '#A294F9',
      },
    }
  }
  return {}
}

const items = [
  {
    title: '2015-09-01',
    content: 'Create a services site',
  },
  {
    title: '2015-09-01 09:12:11',
    content: 'Solve initial network problems',
  },
  {
    content: 'Technical testing',
  },
]
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-timeline :items="items" orientation="horizontal" :styles="styles" :classes="classes" />
    <sue-timeline :items="items" orientation="vertical" :styles="stylesFn" :classes="classes" />
  </sue-flex>
</template>

<style scoped>
.custom-timeline-root {
  padding: 8px;
  border-radius: 4px;
}
</style>
```

## API

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Customize class for each semantic structure inside the component. Supports object or function | Record&lt;SemanticDOM, string&gt; | - | - |
| items | Each node of timeline | TimelineItemProps[] | - | - |
| mode | By sending `alternate` the timeline will distribute the nodes to the left and right | `left` \| `alternate` \| `right` | - | - |
| pending | Set the last ghost node's existence or its content. Use `item.loading` instead | VueNode | false | - |
| pendingDot | Set the dot of the last ghost node when pending is true. Use `item.icon` instead | VueNode | &lt;LoadingOutlined /&gt; | - |
| reverse | Whether reverse nodes or not | boolean | false | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record&lt;SemanticDOM, CSSProperties&gt; | - | - |
| dotRender | Custom rendering function for timeline dot | (params: &#123; item: TimelineItemProps, index: number &#125;) =&gt; VueNode | - | - |
| labelRender | Custom rendering function for timeline label | (params: &#123; item: TimelineItemProps, index: number &#125;) =&gt; VueNode | - | - |
| contentRender | Custom rendering function for timeline content | (params: &#123; item: TimelineItemProps, index: number &#125;) =&gt; VueNode | - | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| pending | Set the last ghost node's existence or its content | () =&gt; VueNode | - |
| pendingDot | Set the dot of the last ghost node when pending is true | () =&gt; VueNode | - |
| dotRender | Custom rendering function for timeline dot | (params: &#123; item: TimelineItemProps, index: number &#125;) =&gt; VueNode | - |
| labelRender | Custom rendering function for timeline label | (params: &#123; item: TimelineItemProps, index: number &#125;) =&gt; VueNode | - |
| contentRender | Custom rendering function for timeline content | (params: &#123; item: TimelineItemProps, index: number &#125;) =&gt; VueNode | - |

## Types

### TimelineItem

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| color | Set the circle's color to `blue`, `red`, `green`, `gray` or other custom colors | string | `blue` | - |
| dot | Customize timeline dot | VueNode | - | - |
| key | Unique key for this item | Key | - | - |
| label | Set the label | VueNode | - | - |
| loading | Set loading state | boolean | false | - |
| pending | Whether this item is pending | boolean | false | - |
| position | Customize node position | `left` \| `right` | - | - |

## Semantic DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token {#design-token}

<ComponentTokenTable component="Timeline"></ComponentTokenTable>
