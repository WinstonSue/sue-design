# Popover

## When To Use

A simple popup card to provide extra information or operations.

Comparing with `Tooltip`, besides information `Popover` card can also provide action elements like links and buttons.

## Examples

### Basic
The most basic example. The size of the floating layer depends on the contents region.
```vue
<template>
  <sue-popover title="Title">
    <template #content>
      <div>
        <p>Content</p>
        <p>Content</p>
      </div>
    </template>
    <sue-button type="primary">
      Hover me
    </sue-button>
  </sue-popover>
</template>

<style scoped>
:global(.sue-popover-content p) {
  margin: 0;
}
</style>
```
### Three ways to trigger
Mouse to click, focus and move in.
```vue
<template>
  <sue-space wrap>
    <sue-popover title="Title" trigger="hover">
      <template #content>
        <div>
          <p>Content</p>
          <p>Content</p>
        </div>
      </template>
      <sue-button>Hover me</sue-button>
    </sue-popover>
    <sue-popover title="Title" trigger="focus">
      <template #content>
        <div>
          <p>Content</p>
          <p>Content</p>
        </div>
      </template>
      <sue-button>Focus me</sue-button>
    </sue-popover>
    <sue-popover title="Title" trigger="click">
      <template #content>
        <div>
          <p>Content</p>
          <p>Content</p>
        </div>
      </template>
      <sue-button>Click me</sue-button>
    </sue-popover>
  </sue-space>
</template>
```
### Placement
There are 12 `placement` options available.
```vue
<script setup lang="ts">
import { h } from 'vue'

const title = 'Title'
const content = h('div', [
  h('p', 'Content'),
  h('p', 'Content'),
])
const buttonWidth = 80
</script>

<template>
  <sue-config-provider :button="{ style: { width: `${buttonWidth}px`, margin: '4px' } }">
    <sue-flex vertical justify="center" align="center" class="demo">
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-popover placement="topLeft" :title="title" :content="content">
          <sue-button>TL</sue-button>
        </sue-popover>
        <sue-popover placement="top" :title="title" :content="content">
          <sue-button>Top</sue-button>
        </sue-popover>
        <sue-popover placement="topRight" :title="title" :content="content">
          <sue-button>TR</sue-button>
        </sue-popover>
      </sue-flex>
      <sue-flex :style="{ width: `${buttonWidth * 5 + 32}px` }" justify="space-between" align="center">
        <sue-flex align="center" vertical>
          <sue-popover placement="leftTop" :title="title" :content="content">
            <sue-button>LT</sue-button>
          </sue-popover>
          <sue-popover placement="left" :title="title" :content="content">
            <sue-button>Left</sue-button>
          </sue-popover>
          <sue-popover placement="leftBottom" :title="title" :content="content">
            <sue-button>LB</sue-button>
          </sue-popover>
        </sue-flex>
        <sue-flex align="center" vertical>
          <sue-popover placement="rightTop" :title="title" :content="content">
            <sue-button>RT</sue-button>
          </sue-popover>
          <sue-popover placement="right" :title="title" :content="content">
            <sue-button>Right</sue-button>
          </sue-popover>
          <sue-popover placement="rightBottom" :title="title" :content="content">
            <sue-button>RB</sue-button>
          </sue-popover>
        </sue-flex>
      </sue-flex>
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-popover placement="bottomLeft" :title="title" :content="content">
          <sue-button>BL</sue-button>
        </sue-popover>
        <sue-popover placement="bottom" :title="title" :content="content">
          <sue-button>Bottom</sue-button>
        </sue-popover>
        <sue-popover placement="bottomRight" :title="title" :content="content">
          <sue-button>BR</sue-button>
        </sue-popover>
      </sue-flex>
    </sue-flex>
  </sue-config-provider>
</template>
```
### Arrow
Hide arrow by `arrow`.
```vue
<script setup lang="ts">
import type { PopoverProps } from '@w-sue/design-web-vue'
import { computed, h, shallowRef } from 'vue'

const buttonWidth = shallowRef(80)
const arrow = shallowRef<'Show' | 'Hide' | 'Center'>('Show')
const mergedArrow = computed<PopoverProps['arrow']>(() => {
  if (arrow.value === 'Hide') {
    return false
  }
  if (arrow.value === 'Show') {
    return true
  }
  return { pointAtCenter: true }
})

const title = 'Title'
const content = h('div', [
  h('p', 'Content'),
  h('p', 'Content'),
])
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
        <sue-popover placement="topLeft" :title="title" :content="content" :arrow="mergedArrow">
          <sue-button>TL</sue-button>
        </sue-popover>
        <sue-popover placement="top" :title="title" :content="content" :arrow="mergedArrow">
          <sue-button>Top</sue-button>
        </sue-popover>
        <sue-popover placement="topRight" :title="title" :content="content" :arrow="mergedArrow">
          <sue-button>TR</sue-button>
        </sue-popover>
      </sue-flex>
      <sue-flex :style="{ width: `${buttonWidth * 5 + 32}px` }" justify="space-between" align="center">
        <sue-flex align="center" vertical>
          <sue-popover placement="leftTop" :title="title" :content="content" :arrow="mergedArrow">
            <sue-button>LT</sue-button>
          </sue-popover>
          <sue-popover placement="left" :title="title" :content="content" :arrow="mergedArrow">
            <sue-button>Left</sue-button>
          </sue-popover>
          <sue-popover placement="leftBottom" :title="title" :content="content" :arrow="mergedArrow">
            <sue-button>LB</sue-button>
          </sue-popover>
        </sue-flex>
        <sue-flex align="center" vertical>
          <sue-popover placement="rightTop" :title="title" :content="content" :arrow="mergedArrow">
            <sue-button>RT</sue-button>
          </sue-popover>
          <sue-popover placement="right" :title="title" :content="content" :arrow="mergedArrow">
            <sue-button>Right</sue-button>
          </sue-popover>
          <sue-popover placement="rightBottom" :title="title" :content="content" :arrow="mergedArrow">
            <sue-button>RB</sue-button>
          </sue-popover>
        </sue-flex>
      </sue-flex>
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-popover placement="bottomLeft" :title="title" :content="content" :arrow="mergedArrow">
          <sue-button>BL</sue-button>
        </sue-popover>
        <sue-popover placement="bottom" :title="title" :content="content" :arrow="mergedArrow">
          <sue-button>Bottom</sue-button>
        </sue-popover>
        <sue-popover placement="bottomRight" :title="title" :content="content" :arrow="mergedArrow">
          <sue-button>BR</sue-button>
        </sue-popover>
      </sue-flex>
    </sue-flex>
  </sue-config-provider>
</template>
```
### Auto Shift
Auto adjust Popup and arrow position when Popover is close to the edge of the screen. Will be out of screen when exceed limitation.
```vue
<script setup lang="ts">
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
    <sue-popover content="Thanks for using Sue Design. Have a nice day !" :open="open">
      <sue-button type="primary">
        Scroll The Window
      </sue-button>
    </sue-popover>
  </div>
</template>
```
### Controlling the close of the dialog
Use `open` prop to control the display of the card.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)

function hide() {
  open.value = false
}
</script>

<template>
  <sue-popover v-model:open="open" title="Title" trigger="click">
    <template #content>
      <a href="" @click.prevent="hide">Close</a>
    </template>
    <sue-button type="primary">
      Click me
    </sue-button>
  </sue-popover>
</template>
```
### Hover with click popover
The following example shows how to create a popover which can be hovered and clicked.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const clicked = ref(false)
const hovered = ref(false)

function hide() {
  clicked.value = false
  hovered.value = false
}

function handleHoverChange(value: boolean) {
  hovered.value = value
  if (value) {
    clicked.value = false
  }
}

function handleClickChange(value: boolean) {
  clicked.value = value
  if (value) {
    hovered.value = false
  }
}
</script>

<template>
  <sue-popover
    title="Hover title"
    trigger="hover"
    :open="hovered"
    :style="{ width: '500px' }"
    @open-change="handleHoverChange"
  >
    <template #content>
      <div>This is hover content.</div>
    </template>
    <sue-popover
      title="Click title"
      trigger="click"
      :open="clicked"
      @open-change="handleClickChange"
    >
      <template #content>
        <div>
          This is click content.
          <a href="" @click.prevent="hide">Close</a>
        </div>
      </template>
      <sue-button>Hover and click</sue-button>
    </sue-popover>
  </sue-popover>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Popover by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { PopoverProps } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'

const { token } = theme.useToken()

const classes: PopoverProps['classes'] = {
  container: 'demo-popover-container',
}

const stylesObject: PopoverProps['styles'] = {
  container: {
    backgroundColor: '#eee',
    boxShadow: 'inset 5px 5px 3px #fff, inset -5px -5px 3px #ddd, 0 0 3px rgba(0,0,0,0.2)',
  },
  title: {
    color: '#262626',
  },
  content: {
    color: '#262626',
  },
}

const stylesFn: PopoverProps['styles'] = (info) => {
  if (info?.props?.arrow === false) {
    return {
      container: {
        backgroundColor: 'rgba(53, 71, 125, 0.8)',
        padding: '12px',
        borderRadius: '4px',
      },
      title: {
        color: '#fff',
      },
      content: {
        color: '#fff',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex gap="middle">
    <sue-popover
      content="Object text"
      :classes="classes"
      :styles="stylesObject"
      :arrow="false"
    >
      <sue-button>Object Style</sue-button>
    </sue-popover>
    <sue-popover
      content="Function text"
      :classes="classes"
      :styles="stylesFn"
      :arrow="false"
    >
      <sue-button type="primary">
        Function Style
      </sue-button>
    </sue-popover>
  </sue-flex>
</template>

<style>
.demo-popover-container {
  padding: v-bind('`${token.paddingXS}px`');
  border: 1px dashed v-bind('token.colorBorder');
}
</style>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Props

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| title | Title of the card | VueNode | - | - |
| content | Content of the card | VueNode | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function | PopoverClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | PopoverStylesType | - | - |

Popover also supports all Tooltip props. See [Tooltip](/components/tooltip#api).

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| openChange | Callback when popover visibility changes | (open: boolean, e?: MouseEvent \| KeyboardEvent) =&gt; void | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| title | Title of the card | () =&gt; any | - |
| content | Content of the card | () =&gt; any | - |

## Note

Please ensure that the child node of `Popover` can accept `mouseenter`, `mouseleave`, `focus`, `click` events.

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Popover" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.

## FAQ

For more questions, please refer to [Tooltip FAQ](/components/tooltip#faq).
