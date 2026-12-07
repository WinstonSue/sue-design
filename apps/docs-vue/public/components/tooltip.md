# Tooltip

## When To Use {#when-to-use}

- The tip is shown on mouse enter, and is hidden on mouse leave. The Tooltip doesn't support complex text or operations.
- To provide an explanation of a `button/text/operation`. It's often used instead of the html `title` attribute.

## Examples {#examples}

### Basic
The simplest usage.
```vue
<template>
  <sue-tooltip title="prompt text">
    <span>Tooltip will show on mouse enter.</span>
  </sue-tooltip>
</template>
```
### Smooth Transition
Configure Tooltip unique display through [ConfigProvider global configuration](#config-provider-tooltip-unique) to achieve smooth transition effects with only one Tooltip displayed at a time.
```vue
<script lang="ts" setup>
import SharedButton from './components/shared-button.vue'
</script>

<template>
  <sue-config-provider
    :tooltip="{
      unique: true,
    }"
  >
    <sue-flex vertical gap="small">
      <sue-flex gap="small" justify="center">
        <SharedButton />
        <SharedButton />
      </sue-flex>
      <sue-flex gap="small" justify="center">
        <SharedButton placement="bottom" />
        <SharedButton placement="bottom" />
      </sue-flex>
    </sue-flex>
  </sue-config-provider>
</template>
```
### Placement
There are 12 placement options available.
```vue
<script setup lang="ts">
const text = 'prompt text'
const buttonWidth = 80
</script>

<template>
  <sue-config-provider :button="{ style: { width: `${buttonWidth}px`, margin: '4px' } }">
    <sue-flex vertical justify="center" align="center" class="demo">
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-tooltip placement="topLeft" :title="text">
          <sue-button>TL</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="top" :title="text">
          <sue-button>Top</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="topRight" :title="text">
          <sue-button>TR</sue-button>
        </sue-tooltip>
      </sue-flex>
      <sue-flex :style="{ width: `${buttonWidth * 5 + 32}px` }" justify="space-between" align="center">
        <sue-flex align="center" vertical>
          <sue-tooltip placement="leftTop" :title="text">
            <sue-button>LT</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="left" :title="text">
            <sue-button>Left</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="leftBottom" :title="text">
            <sue-button>LB</sue-button>
          </sue-tooltip>
        </sue-flex>
        <sue-flex align="center" vertical>
          <sue-tooltip placement="rightTop" :title="text">
            <sue-button>RT</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="right" :title="text">
            <sue-button>Right</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="rightBottom" :title="text">
            <sue-button>RB</sue-button>
          </sue-tooltip>
        </sue-flex>
      </sue-flex>
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-tooltip placement="bottomLeft" :title="text">
          <sue-button>BL</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="bottom" :title="text">
          <sue-button>Bottom</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="bottomRight" :title="text">
          <sue-button>BR</sue-button>
        </sue-tooltip>
      </sue-flex>
    </sue-flex>
  </sue-config-provider>
</template>
```
### Arrow
Support show, hide or keep arrow in the center.
```vue
<script setup lang="ts">
import type { TooltipProps } from '@w-sue/design-web-vue'
import { computed, shallowRef } from 'vue'

const buttonWidth = shallowRef(80)
const arrow = shallowRef<'Show' | 'Hide' | 'Center'>('Show')
const mergedArrow = computed<TooltipProps['arrow']>(() => {
  if (arrow.value === 'Show') {
    return true
  }
  else if (arrow.value === 'Hide') {
    return false
  }
  return { pointAtCenter: true }
})
</script>

<template>
  <sue-config-provider :button="{ style: { width: `${buttonWidth}px`, margin: '4px' } }">
    <sue-segmented
      v-model:value="arrow"
      :options="['Show', 'Hide', 'Center']"
      style="margin-bottom: 24px"
    />
    <sue-flex vertical justify="center" align="center" class="demo">
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-tooltip placement="topLeft" title="prompt text" :arrow="mergedArrow">
          <sue-button>TL</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="top" title="prompt text" :arrow="mergedArrow">
          <sue-button>Top</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="topRight" title="prompt text" :arrow="mergedArrow">
          <sue-button>TR</sue-button>
        </sue-tooltip>
      </sue-flex>
      <sue-flex :style="{ width: `${buttonWidth * 5 + 32}px` }" justify="space-between" align="center">
        <sue-flex align="center" vertical>
          <sue-tooltip placement="leftTop" title="prompt text" :arrow="mergedArrow">
            <sue-button>LT</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="left" title="prompt text" :arrow="mergedArrow">
            <sue-button>Left</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="leftBottom" title="prompt text" :arrow="mergedArrow">
            <sue-button>LB</sue-button>
          </sue-tooltip>
        </sue-flex>
        <sue-flex align="center" vertical>
          <sue-tooltip placement="rightTop" title="prompt text" :arrow="mergedArrow">
            <sue-button>RT</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="right" title="prompt text" :arrow="mergedArrow">
            <sue-button>Right</sue-button>
          </sue-tooltip>
          <sue-tooltip placement="rightBottom" title="prompt text" :arrow="mergedArrow">
            <sue-button>RB</sue-button>
          </sue-tooltip>
        </sue-flex>
      </sue-flex>
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-tooltip placement="bottomLeft" title="prompt text" :arrow="mergedArrow">
          <sue-button>BL</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="bottom" title="prompt text" :arrow="mergedArrow">
          <sue-button>Bottom</sue-button>
        </sue-tooltip>
        <sue-tooltip placement="bottomRight" title="prompt text" :arrow="mergedArrow">
          <sue-button>BR</sue-button>
        </sue-tooltip>
      </sue-flex>
    </sue-flex>
  </sue-config-provider>
</template>
```
### Auto Shift
Auto adjust Popup and arrow position when Tooltip is close to the edge of the screen. Will be out of screen when exceed limitation.
```vue
<script lang="ts" setup>
import { onMounted, ref } from 'vue'

const open = ref(false)

onMounted(() => {
  setTimeout(() => {
    document.documentElement.scrollTop = document.documentElement.clientHeight
    document.documentElement.scrollLeft = document.documentElement.clientWidth

    requestAnimationFrame(() => {
      open.value = true
    })
  }, 10)
})
</script>

<template>
  <div class="h-300vh w-300vw flex items-center justify-center">
    <sue-tooltip title="Thanks for using Sue Design. Have a nice day !" :open="open">
      <sue-button type="primary">
        Scroll The Window
      </sue-button>
    </sue-tooltip>
  </div>
</template>
```
### Colorful Tooltip
We preset a series of colorful Tooltip styles for use in different situations.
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
const customColors = ['#f50', '#2db7f5', '#87d068', '#108ee9']
</script>

<template>
  <sue-divider title-placement="start">
    Presets
  </sue-divider>
  <sue-space wrap>
    <template v-for="color in colors" :key="color">
      <sue-tooltip :color="color" title="prompt text">
        <sue-button>{{ color }}</sue-button>
      </sue-tooltip>
    </template>
  </sue-space>
  <sue-divider title-placement="start">
    Custom
  </sue-divider>
  <sue-space wrap>
    <template v-for="color in customColors" :key="color">
      <sue-tooltip :color="color" title="prompt text">
        <sue-button>{{ color }}</sue-button>
      </sue-tooltip>
    </template>
  </sue-space>
</template>
```
### Disabled
The Tooltip can be disabled by setting `:title="null"` or `title=""`.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const disabled = ref(true)

function toggleDisabled() {
  disabled.value = !disabled.value
}
</script>

<template>
  <sue-tooltip :title="disabled ? null : 'prompt text'">
    <sue-button @click="toggleDisabled">
      {{ disabled ? 'Enable' : 'Disable' }}
    </sue-button>
  </sue-tooltip>
</template>
```
### Disabled children
Disabled wrapper.
```vue
<script setup lang="ts">
const selectOptions = [
  { value: 'option', label: 'Option' },
]
</script>

<template>
  <sue-space>
    <sue-tooltip title="Thanks for using Sue Design. Have a nice day !">
      <sue-button disabled>
        Disabled
      </sue-button>
    </sue-tooltip>
    <sue-tooltip title="Thanks for using Sue Design. Have a nice day !">
      <sue-input disabled placeholder="disabled" />
    </sue-tooltip>
    <sue-tooltip title="Thanks for using Sue Design. Have a nice day !">
      <sue-input-number disabled :value="1" />
    </sue-tooltip>
    <sue-tooltip title="Thanks for using Sue Design. Have a nice day !">
      <sue-checkbox disabled />
    </sue-tooltip>
    <sue-tooltip title="Thanks for using Sue Design. Have a nice day !">
      <sue-select disabled :options="selectOptions" :value="selectOptions[0].value" />
    </sue-tooltip>
  </sue-space>
</template>
```
### Wrap custom component
Use with a custom component.
```vue
<script setup lang="ts">
import { defineComponent, h } from 'vue'

const ComponentWithEvents = defineComponent({
  name: 'ComponentWithEvents',
  inheritAttrs: false,
  setup(_, { attrs }) {
    return () => h('span', { ...attrs }, 'This text is inside a component with the necessary events exposed.')
  },
})
</script>

<template>
  <sue-tooltip title="prompt text">
    <ComponentWithEvents />
  </sue-tooltip>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Tooltip by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { TooltipProps } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'

const { token } = theme.useToken()

const classes: TooltipProps['classes'] = {
  container: 'demo-tooltip-container',
}

const stylesObject: TooltipProps['styles'] = {
  container: {
    borderRadius: '12px',
    boxShadow: 'inset 0 0 8px #ccc',
  },
}

const stylesFn: TooltipProps['styles'] = (info) => {
  if (info?.props?.arrow === false) {
    return {
      container: {
        backgroundColor: 'rgba(53, 71, 125, 0.8)',
        padding: '12px',
        color: '#fff',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex gap="middle">
    <sue-tooltip title="Object text" :classes="classes" :styles="stylesObject" :arrow="false">
      <sue-button>Object Style</sue-button>
    </sue-tooltip>
    <sue-tooltip title="Function text" :classes="classes" :styles="stylesFn" :arrow="false">
      <sue-button type="primary">
        Function Style
      </sue-button>
    </sue-tooltip>
  </sue-flex>
</template>

<style>
.demo-tooltip-container {
  padding: v-bind('`${token.paddingXS}px`');
  border: 1px dashed v-bind('token.colorBorder');
}
</style>
```

## API

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| align | Popup alignment config | AlignType | - | - |
| arrow | Show, hide or keep arrow in the center | boolean \| &#123; pointAtCenter?: boolean &#125; | - | - |
| autoAdjustOverflow | Auto adjust placement when tooltip is invisible | boolean \| AdjustOverflow | - | - |
| color | The background color. After using this attribute, the internal text color will adapt automatically | LiteralUnion&lt;PresetColorType&gt; | - | - |
| open | Whether tooltip is visible | boolean | - | - |
| defaultOpen | Initial open state | boolean | false | - |
| getPopupContainer | Specify container for tooltip | (triggerNode: HTMLElement) =&gt; HTMLElement | - | - |
| destroyOnHidden | Destroy tooltip when hidden | boolean | - | - |
| zIndex | Set z-index of tooltip | number | - | - |
| placement | Tooltip placement | TooltipPlacement | top | - |
| trigger | Trigger action | ActionType \| ActionType[] | - | - |
| fresh | Update content even when tooltip is hidden | boolean | - | - |
| mouseEnterDelay | Delay in seconds before showing tooltip | number | 0.1 | - |
| mouseLeaveDelay | Delay in seconds before hiding tooltip | number | 0.1 | - |
| classes | Semantic DOM class. Supports object or function | TooltipClassNamesType | - | - |
| styles | Semantic DOM style. Supports object or function | TooltipStylesType | - | - |
| getTooltipContainer | Legacy alias of `getPopupContainer` | (node: HTMLElement) =&gt; HTMLElement | - | - |
| motion | Popup motion config | VcTooltipProps['motion'] | - | - |
| afterOpenChange | Callback after visibility change | (open: boolean) =&gt; void | - | - |
| builtinPlacements | Built-in placement config | typeof Placements | - | - |
| title | The text shown in the tooltip | VueNode | - | - |
| overlay | Legacy alias of `title` | VueNode | - | - |
| openClass | Class added to child when tooltip is open | string | - | - |
| unique | Enable unique display inside `SueUniqueProvider`/ConfigProvider | boolean | - | - |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| openChange | Callback when tooltip visibility changes | (open: boolean) =&gt; void | - |
| update:open | Emit when tooltip visibility changes | (open: boolean) =&gt; void | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| title | The text shown in the tooltip |  =&gt; any | - |

### Methods

| Method | Description | Type | Version |
| --- | --- | --- | --- |
| forceAlign | Force popup realign | VoidFunction | - |
| nativeElement | Wrapped dom element. Not promise valid if child not support ref | HTMLElement | - |
| popupElement | Popup dom element | HTMLDivElement | - |

### ConfigProvider - tooltip.unique {#config-provider-tooltip-unique}

You can configure global unique display for Tooltip through ConfigProvider. When `unique` is set to `true`, only one Tooltip under the ConfigProvider will be displayed at the same time, providing better user experience and smooth transition effects.

Note: After configuration, properties like `getPopupContainer`, `arrow` etc. will be ignored.

```vue
<template>
  <sue-config-provider :tooltip="{ unique: true }">
    <sue-space>
      <sue-tooltip title="First tooltip">
        <sue-button>Button 1</sue-button>
      </sue-tooltip>
      <sue-tooltip title="Second tooltip">
        <sue-button>Button 2</sue-button>
      </sue-tooltip>
    </sue-space>
  </sue-config-provider>
</template>
```

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Tooltip"></ComponentTokenTable>

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.

## FAQ

### Why doesn't HOC work sometimes? {#faq-hoc-component}

Please ensure that the child elements of `Tooltip` can accept `mouseenter`, `mouseleave`, `pointerenter`, `pointerleave`, `focus`, `click` events.

Please refer to 

### Why Tooltip not update content when close? {#faq-content-not-update}

Tooltip will cache content when it is closed to avoid flicker when content is updated:

```vue
<sue-tooltip :open="user" :title="user?.name" />
```

<div>
<img alt="no blink" height="50" src="https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*KVx7QLOYwVsAAAAAAAAAAAAADrJ8AQ/original" />
</div>

If need update content when close, you can set `fresh` property ([#44830]):

```vue
<sue-tooltip :open="user" :title="user?.name" fresh />
```

<div>
<img alt="no blink" height="50" src="https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*rUbsR4xWpMsAAAAAAAAAAAAADrJ8AQ/original" />
</div>
