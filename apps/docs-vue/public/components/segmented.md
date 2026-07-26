# Segmented

## When To Use {#when-to-use}

- When displaying multiple options and user can select a single option;
- When switching the selected option, the content of the associated area changes.

## Examples {#examples}

### Basic
The most basic usage.
```vue
<script lang="ts" setup>
import { ref } from 'vue'

const value = ref('Daily')
</script>

<template>
  <sue-segmented v-model:value="value" :options="['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly']" @change="(value) => console.log(value)" />
</template>
```
### Vertical Direction
Make it vertical.
```vue
<script setup lang="ts">
import { AppstoreOutlined, BarsOutlined } from '@sue/design-web-vue'

const iconObj: Record<string, any> = {
  List: BarsOutlined,
  Kanban: AppstoreOutlined,
}
</script>

<template>
  <sue-segmented
    orientation="vertical"
    :options="[
      { value: 'List' },
      { value: 'Kanban' },
    ]"
  >
    <template #iconRender="{ value }">
      <component :is="iconObj[value]" v-if="iconObj[value]" />
    </template>
  </sue-segmented>
</template>
```
### Block Segmented
`block` property will make the Segmented fit to its parent width.
```vue
<script lang="ts" setup>
import { reactive, ref } from 'vue'

const data = reactive([123, 456, 'longtext-longtext-longtext-longtext'])
const value = ref(data[0])
</script>

<template>
  <sue-segmented v-model:value="value" block :options="data" />
</template>
```
### Round shape
Round shape of Segmented.
```vue
<script setup lang="ts">
import { MoonOutlined, SunOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const size = shallowRef<any>('medium')
const iconObj: Record<string, any> = {
  light: SunOutlined,
  dark: MoonOutlined,
}
</script>

<template>
  <sue-flex gap="small" align="flex-start" vertical>
    <sue-segmented v-model:value="size" :options="['small', 'medium', 'large']" />
    <sue-segmented :options="[{ value: 'light' }, { value: 'dark' }]" :size="size" shape="round">
      <template #iconRender="{ value }">
        <component :is="iconObj[value]" v-if="iconObj[value]" />
      </template>
    </sue-segmented>
  </sue-flex>
</template>
```
### Custom Render
Custom each Segmented Item.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const spring = ref('spring')
</script>

<template>
  <sue-segmented
    :options="[
      {
        value: 'user1',
        tooltip: { title: 'hello user1', color: 'gold' },
      },
      {
        value: 'user2',
        tooltip: { title: 'hello user2', color: 'magenta' },
      },
      {
        value: 'user3',
        tooltip: { title: 'hello user3', color: 'geekblue' },
      },
    ]"
  >
    <template #labelRender="{ value }">
      <template v-if="value === 'user1'">
        <div style="padding: 4px">
          <sue-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=8" />
          <div>User 1</div>
        </div>
      </template>
      <template v-else-if="value === 'user2'">
        <div style="padding: 4px">
          <sue-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=8" />
          <div>User 2</div>
        </div>
      </template>
      <template v-else-if="value === 'user3'">
        <div style="padding: 4px">
          <sue-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=8" />
          <div>User 3</div>
        </div>
      </template>
    </template>
  </sue-segmented>
  <br>
  <br>
  <sue-segmented
    v-model:value="spring"
    :options="[
      {
        value: 'spring',
      },
      {
        value: 'summer',
      },
      {
        value: 'autumn',
      },
      {
        value: 'winter',
      },
    ]"
  >
    <template #labelRender="{ value }">
      <template v-if="value === 'spring'">
        <div style="padding: 4px">
          <div>Spring</div>
          <div>Jan-Mar</div>
        </div>
      </template>
      <template v-else-if="value === 'summer'">
        <div style="padding: 4px">
          <div>Summer</div>
          <div>Apr-Jun</div>
        </div>
      </template>
      <template v-else-if="value === 'autumn'">
        <div style="padding: 4px">
          <div>Autumn</div>
          <div>Jul-Sept</div>
        </div>
      </template>
      <template v-else-if="value === 'winter'">
        <div style="padding: 4px">
          <div>Winter</div>
          <div>Oct-Dec</div>
        </div>
      </template>
    </template>
  </sue-segmented>
</template>
```
### Dynamic
Load options dynamically.
```vue
<script lang="ts" setup>
import { reactive, ref } from 'vue'

const data = reactive(['Daily', 'Weekly', 'Monthly'])
const isDisabled = ref(false)
function loadMore() {
  data.push(...['Quarterly', 'Yearly'])
  isDisabled.value = true
};
const value = ref(data[0])
</script>

<template>
  <sue-segmented v-model:value="value" :options="data" />
  <br>
  <br>
  <sue-button type="primary" :disabled="isDisabled" @click="loadMore">
    Load More
  </sue-button>
</template>
```
### Disabled
Disabled Segmented.
```vue
<script lang="ts" setup>
import { reactive, ref } from 'vue'

const data = reactive(['Map', 'Transit', 'Satellite'])
const data2 = reactive([
  'Daily',
  { label: 'Weekly', value: 'Weekly', disabled: true },
  'Monthly',
  { label: 'Quarterly', value: 'Quarterly', disabled: true },
  'Yearly',
])
const value = ref(data[0])
const value2 = ref('Daily')
</script>

<template>
  <div>
    <sue-segmented v-model:value="value" disabled :options="data" />
    <br>
    <br>
    <sue-segmented v-model:value="value2" :options="data2" />
  </div>
</template>
```
### Three sizes of Segmented
There are three sizes of a Segmented: large (40px), medium (32px) and small (24px).
```vue
<script lang="ts" setup>
import { reactive, ref } from 'vue'

const data = reactive(['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'])
const value = ref(data[0])
const value2 = ref(data[0])
const value3 = ref(data[0])
</script>

<template>
  <sue-segmented v-model:value="value" :options="data" size="large" />
  <br>
  <br>
  <sue-segmented v-model:value="value2" :options="data" />
  <br>
  <br>
  <sue-segmented v-model:value="value3" :options="data" size="small" />
</template>
```
### With Icon
Set icon for Segmented Item.
```vue
<script setup lang="ts">
import { AppstoreOutlined, BarsOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const options = [
  { label: 'List', value: 'List', icon: h(BarsOutlined) },
  { label: 'Kanban', value: 'Kanban', icon: h(AppstoreOutlined) },
]

const options2 = [
  { label: 'List', value: 'List' },
  { label: 'Kanban', value: 'Kanban' },
]
</script>

<template>
  <sue-segmented :options="options" />
  <br>
  <br>
  <sue-segmented :options="options2">
    <template #iconRender="{ value }">
      <template v-if="value === 'List'">
        <BarsOutlined />
      </template>
      <template v-else-if="value === 'Kanban'">
        <AppstoreOutlined />
      </template>
    </template>
  </sue-segmented>
</template>
```
### With Icon only
Set icon without label for Segmented Item.
```vue
<script setup lang="ts">
import { AppstoreOutlined, BarsOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const options = [
  { value: 'List', icon: h(BarsOutlined) },
  { value: 'Kanban', icon: h(AppstoreOutlined) },
]
const options2 = [
  { value: 'List' },
  { value: 'Kanban' },
]
</script>

<template>
  <sue-segmented :options="options" />
  <br>
  <br>
  <sue-segmented :options="options2">
    <template #iconRender="{ value }">
      <template v-if="value === 'List'">
        <BarsOutlined />
      </template>
      <template v-else-if="value === 'Kanban'">
        <AppstoreOutlined />
      </template>
    </template>
  </sue-segmented>
</template>
```
### With name
Passing the name property to all input[type="radio"] that are in the same Segmented. It is usually used to let the browser see your Segmented as a real "group" and keep the default behavior. For example, using left/right keyboard arrow to change your selection that in the same Segmented.
```vue
<script lang="ts" setup>
import { ref } from 'vue'

const value = ref('Weekly')
</script>

<template>
  <sue-segmented v-model:value="value" :options="['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly']" name="group" />
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Segmented by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { SegmentedProps } from '@sue/design-web-vue'
import { CloudOutlined, RocketOutlined, ThunderboltOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const classes: SegmentedProps['classes'] = {
  root: 'custom-segmented-root',
}
const styleFn: SegmentedProps['styles'] = (info) => {
  if (info.props.vertical) {
    return {
      root: {
        border: '1px solid #77BEF0',
        padding: '4px',
        width: '100px',
      },
      icon: {
        color: '#77BEF0',
      },
      item: {
        textAlign: 'start',
      },
    } satisfies SegmentedProps['styles']
  }
  return {}
}

const styles: SegmentedProps['styles'] = {
  root: {
    padding: '4px',
    width: '260px',
  },
}

const options: SegmentedProps['options'] = [
  {
    label: 'Boost',
    value: 'boost',
    icon: h(RocketOutlined),
  },
  {
    label: 'Stream',
    value: 'stream',
    icon: h(ThunderboltOutlined),
  },
  {
    label: 'Cloud',
    value: 'cloud',
    icon: h(CloudOutlined),
  },
]
const segmentedSharedProps: SegmentedProps = {
  options,
  classes,
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-segmented v-bind="segmentedSharedProps" :styles="styles" />
    <sue-segmented v-bind="segmentedSharedProps" :styles="styleFn" vertical />
  </sue-flex>
</template>

<style scoped>
.custom-segmented-root {
  padding: 2px;
}
</style>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Props

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| block | Option to fit width to its parent\'s width | boolean | false |  |
| classes | Customize class for each semantic structure inside the Segmented component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), string> | - |  |
| defaultValue | Default selected value | string \| number |  |  |
| disabled | Disable all segments | boolean | false |  |
| options | Set children optional | string\[] \| number\[] \| SegmentedItemType\[] | [] |  |
| orientation | Orientation | `horizontal` \| `vertical` | `horizontal` |  |
| size | The size of the Segmented. | `large` \| `medium` \| `small` | `medium` |  |
| styles | Customize inline style for each semantic structure inside the Segmented component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  |
| vertical | Orientation，Simultaneously existing with `orientation`, `orientation` takes priority | boolean | `false` | - |
| value | Currently selected value, support `v-model:value` | string \| number |  |  |
| shape | shape of Segmented | `default` \| `round` | `default` | - |
| name | The `name` property of all `input[type="radio"]` children. if not set, it will fallback to a randomly generated name | string |  |- |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | The callback function that is triggered when the state changes  | function(value: string \| number) | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| iconRender | icon render slot | (option: SegmentedLabeledOption) =&gt; any | - |
| labelRender | label render slot | (option: SegmentedLabeledOption) =&gt; any | - |

## Types

### SegmentedItemType

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| disabled | Disabled state of segmented item | boolean | false |  |
| class | The additional css class | string | - |  |
| icon | Display icon for Segmented item | VueNode | - |  |
| label | Display text for Segmented item | VueNode | - |  |
| tooltip | tooltip for Segmented item | string \| [TooltipProps](../tooltip#api) | - |  |
| value | Value for Segmented item | string \| number | - |  |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Segmented"></ComponentTokenTable>
