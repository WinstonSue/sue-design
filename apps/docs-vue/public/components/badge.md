# Badge

## When To Use {#when-to-use}

Badge normally appears in proximity to notifications or user avatars with eye-catching appeal, typically displaying unread messages count.

## Examples {#examples}

### Basic
Simplest Usage. Badge will be hidden when `count` is `0`, but we can use `showZero` to show it.
```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-space size="medium">
    <sue-badge :count="5">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge :count="0" show-zero>
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge>
      <template #count>
        <ClockCircleOutlined style="color: #f5222d" />
      </template>
      <sue-avatar shape="square" size="large" />
    </sue-badge>
  </sue-space>
</template>
```
### Standalone
Used in standalone when children is empty.
```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const show = ref(true)
</script>

<template>
  <sue-space>
    <sue-switch v-model:checked="show" />
    <sue-badge :count="show ? 11 : 0" show-zero color="#faad14" />
    <sue-badge :count="show ? 25 : 0" />
    <sue-badge :count="show ? 1 : 0">
      <template #count>
        <ClockCircleOutlined style="color: #f5222d" />
      </template>
    </sue-badge>
    <sue-badge
      class="site-badge-count-109"
      :count="show ? 109 : 0"
      :style="{ backgroundColor: '#52c41a' }"
    />
  </sue-space>
</template>
```
### Overflow Count
`${overflowCount}+` is displayed when count is larger than `overflowCount`. The default value of `overflowCount` is `99`.
```vue
<script setup lang="ts">
</script>

<template>
  <sue-space size="large">
    <sue-badge :count="99">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge :count="100">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge :count="99" :overflow-count="10">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge :count="1000" :overflow-count="999">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
  </sue-space>
</template>
```
### Red badge
This will simply display a red badge, without a specific count. If count equals 0, it won't display the dot.
```vue
<script setup lang="ts">
import { NotificationOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-space>
    <sue-badge dot>
      <NotificationOutlined style="font-size: 16px" />
    </sue-badge>
    <sue-badge dot>
      <a href="#">Link something</a>
    </sue-badge>
  </sue-space>
</template>
```
### Dynamic
The count will be animated as it changes.
```vue
<script setup lang="ts">
import { MinusOutlined, PlusOutlined, QuestionOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const count = ref(5)
const show = ref(true)

function increase() {
  count.value++
}

function decline() {
  let newCount = count.value - 1
  if (newCount < 0) {
    newCount = 0
  }
  count.value = newCount
}

function random() {
  const newCount = Math.floor(Math.random() * 100)
  count.value = newCount
}
</script>

<template>
  <sue-space vertical>
    <sue-space size="large">
      <sue-badge :count="count">
        <sue-avatar shape="square" size="large" />
      </sue-badge>
      <sue-space-compact>
        <sue-button @click="decline">
          <template #icon>
            <MinusOutlined />
          </template>
        </sue-button>
        <sue-button @click="increase">
          <template #icon>
            <PlusOutlined />
          </template>
        </sue-button>
        <sue-button @click="random">
          <template #icon>
            <QuestionOutlined />
          </template>
        </sue-button>
      </sue-space-compact>
    </sue-space>
    <sue-space size="large">
      <sue-badge :dot="show">
        <sue-avatar shape="square" size="large" />
      </sue-badge>
      <sue-switch v-model:checked="show" />
    </sue-space>
  </sue-space>
</template>
```
### Clickable
The badge can be wrapped with `a` tag to make it linkable.
```vue
<script setup lang="ts">
</script>

<template>
  <a href="#">
    <sue-badge :count="5">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
  </a>
</template>
```
### Offset
Set offset of the badge dot, the format is `[left, top]`, which represents the offset of the status dot from the left and top of the default position.
```vue
<script setup lang="ts">
</script>

<template>
  <sue-badge :count="5" :offset="[10, 10]">
    <sue-avatar shape="square" size="large" />
  </sue-badge>
</template>
```
### Size
Set size of numeral Badge.
```vue
<script setup lang="ts">
</script>

<template>
  <sue-space size="medium">
    <sue-badge size="medium" :count="5">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge size="small" :count="5">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
  </sue-space>
</template>
```
### Status
Standalone badge with status.
```vue
<script setup lang="ts">
</script>

<template>
  <sue-space>
    <sue-badge status="success" />
    <sue-badge status="error" />
    <sue-badge status="default" />
    <sue-badge status="processing" />
    <sue-badge status="warning" />
  </sue-space>
  <br>
  <sue-space vertical>
    <sue-badge status="success" text="Success" />
    <sue-badge status="error" text="Error" />
    <sue-badge status="default" text="Default" />
    <sue-badge status="processing" text="Processing" />
    <sue-badge status="warning" text="Warning" />
  </sue-space>
</template>
```
### Colorful Badge
We preset a series of colorful Badge styles for use in different situations. You can also set it to a hex color string for custom color.
```vue
<script setup lang="ts">
const colors = [
  'magenta',
  'red',
  'yellow',
  'orange',
  'cyan',
  'green',
  'blue',
  'purple',
  'geekblue',
  'magenta',
  'volcano',
  'gold',
  'lime',
]
</script>

<template>
  <sue-divider orientation="left">
    Presets
  </sue-divider>
  <sue-space vertical>
    <sue-badge v-for="color in colors" :key="color" :color="color" :text="color" />
  </sue-space>
  <sue-divider orientation="left">
    Custom
  </sue-divider>
  <sue-space vertical>
    <sue-badge color="#f50" text="#f50" />
    <sue-badge color="rgb(45, 183, 245)" text="rgb(45, 183, 245)" />
    <sue-badge color="hsl(102, 53%, 61%)" text="hsl(102, 53%, 61%)" />
    <sue-badge color="hwb(205 6% 9%)" text="hwb(205 6% 9%)" />
  </sue-space>
</template>
```
### Ribbon
Use ribbon badge.
```vue
<script setup lang="ts">
</script>

<template>
  <sue-space vertical size="medium" style="width: 100%">
    <sue-badge-ribbon text="Hippies">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
    <sue-badge-ribbon text="Hippies" color="magenta">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
    <sue-badge-ribbon text="Hippies" color="red">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
    <sue-badge-ribbon text="Hippies" color="cyan">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
    <sue-badge-ribbon text="Hippies" color="green">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
    <sue-badge-ribbon text="Hippies" color="purple">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
    <sue-badge-ribbon text="Hippies" color="volcano">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
    <sue-badge-ribbon text="Hippies" color="magenta">
      <sue-card title="Pushes open the window" size="small">
        and raises the spyglass.
      </sue-card>
    </sue-badge-ribbon>
  </sue-space>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Badge by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
const badgeClasses = {
  indicator: 'custom-badge-indicator',
}

const ribbonClasses = {
  root: 'custom-ribbon-root',
}

const badgeStyles = {
  root: {
    borderRadius: '8px',
  },
}

const ribbonStyles = {
  indicator: {
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
}

function badgeStylesFn(info: any) {
  if (info.props.size === 'medium') {
    return {
      indicator: {
        fontSize: '14px',
        backgroundColor: '#696FC7',
      },
    }
  }
  return {}
}

function ribbonStylesFn(info: any) {
  if (info.props.color === '#696FC7') {
    return {
      content: {
        fontWeight: 'bold',
      },
      indicator: {
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-space size="large" vertical>
    <sue-flex gap="middle">
      <sue-badge size="small" :count="5" :classes="badgeClasses" :styles="badgeStyles">
        <sue-avatar shape="square" size="large" />
      </sue-badge>
      <sue-badge :count="5" :classes="badgeClasses" :styles="badgeStylesFn">
        <sue-avatar shape="square" size="large" />
      </sue-badge>
    </sue-flex>
    <sue-flex vertical gap="middle">
      <sue-badge-ribbon text="Custom Ribbon" :classes="ribbonClasses" :styles="ribbonStyles">
        <sue-card title="Card with custom ribbon" size="small">
          This card has a customized ribbon with semantic classNames and styles.
        </sue-card>
      </sue-badge-ribbon>
      <sue-badge-ribbon
        text="Custom Ribbon"
        color="#696FC7"
        :classes="ribbonClasses"
        :styles="ribbonStylesFn"
      >
        <sue-card title="Card with custom ribbon" size="small">
          This card has a customized ribbon with semantic classNames and styles.
        </sue-card>
      </sue-badge-ribbon>
    </sue-flex>
  </sue-space>
</template>

<style>
.custom-badge-indicator {
  font-size: 10px;
}
.custom-ribbon-root {
  width: 400px;
  border: 1px solid #d9d9d9;
  border-radius: 10px;
}
</style>
```
### Title
The badge will display `title` when hovered over, instead of `count`.
```vue
<script setup lang="ts">
</script>

<template>
  <sue-space size="large">
    <sue-badge :count="5" title="Custom hover text">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge :count="-5" title="Negative">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
  </sue-space>
</template>
```

## API

### Props {#props}

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| count | Number to show in badge | VueNode | - | - |
| showZero | Whether to show badge when `count` is zero | boolean | false | - |
| overflowCount | Max count to show | number | 99 | - |
| dot | Whether to display a red dot instead of `count` | boolean | false | - |
| scrollNumberPrefixCls | - | string | - | - |
| status | Set Badge as a status dot | PresetStatusColorType | - | - |
| color | Customize Badge dot color | LiteralUnion&lt;PresetColorKey&gt; | - | - |
| text | If `status` is set, `text` sets the display text of the status `dot` | VueNode | - | - |
| size | If `count` is set, `size` sets the size of badge | 'medium' \| 'small' | `medium` | - |
| offset | Set offset of the badge dot | [number \| string, number \| string] | - | - |
| title | Text to show when hovering over the badge | string | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | BadgeClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | BadgeStylesType | - | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| count | Number to show in badge | () =&gt; any | - |
| text | If `status` is set, `text` sets the display text of the status `dot` | () =&gt; any | - |

## Semantic DOM

### Badge

<demo src="./demo/_semantic.vue" simplify></demo>

### BadgeRibbon

<demo src="./demo/_semantic_ribbon.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Badge" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
