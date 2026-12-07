# Anchor

## When To Use {#when-to-use}

For displaying anchor hyperlinks on page and jumping between them.

> Notes for developers
>
> After version `4.24.0`, we rewrite Anchor use FC, Some methods of obtaining `ref` and calling internal instance methods will invalid.

## Examples {#examples}

### Basic
The simplest usage.
```vue
<template>
  <sue-row>
    <sue-col :span="16">
      <div id="part-1" style="height: 100vh;background: rgba(255,0,0,0.02)" />
      <div id="part-2" style="height: 100vh;background: rgba(0,255,0,0.02)" />
      <div id="part-3" style="height: 100vh;background: rgba(0,0,255,0.02)" />
    </sue-col>
    <sue-col :span="8">
      <sue-anchor
        :items="[
          {
            key: 'part-1',
            href: '#part-1',
            title: 'Part 1',
          },
          {
            key: 'part-2',
            href: '#part-2',
            title: 'Part 2',
          },
          {
            key: 'part-3',
            href: '#part-3',
            title: 'Part 3',
          },
        ]"
      />
    </sue-col>
  </sue-row>
</template>
```
### Horizontal Anchor
Horizontally aligned anchors
```vue
<template>
  <div>
    <div style="padding: 20px">
      <sue-anchor
        direction="horizontal"
        :items="[
          {
            key: 'part-1',
            href: '#part-1',
            title: 'Part 1',
          },
          {
            key: 'part-2',
            href: '#part-2',
            title: 'Part 2',
          },
          {
            key: 'part-3',
            href: '#part-3',
            title: 'Part 3',
          },
        ]"
      />
    </div>
    <div>
      <div
        id="part-1"
        style="width: 100vw; height: 100vh; text-align: center; background: rgba(0, 255, 0, 0.02)"
      />
      <div
        id="part-2"
        style="width: 100vw; height: 100vh; text-align: center; background: rgba(0, 0, 255, 0.02)"
      />
      <div
        id="part-3"
        style="width: 100vw; height: 100vh; text-align: center; background: #fffbe9"
      />
    </div>
  </div>
</template>
```
### Static Anchor
Do not change state when page is scrolling.
```vue
<template>
  <sue-anchor
    :affix="false"
    :items="[
      {
        key: '1',
        href: '#anchor-demo-basic',
        title: 'Basic demo',
      },
      {
        key: '2',
        href: '#anchor-demo-static',
        title: 'Static demo',
      },
      {
        key: '3',
        href: '#api',
        title: 'API',
        children: [
          {
            key: '4',
            href: '#anchor-props',
            title: 'Anchor Props',
          },
          {
            key: '5',
            href: '#link-props',
            title: 'Link Props',
          },
        ],
      },
    ]"
  />
</template>
```
### Customize the onClick event
Clicking on an anchor does not record history.
```vue
<script setup lang="ts">
function handleClick(e: MouseEvent, link: {
  title: any
  href: string
}) {
  e.preventDefault()
  console.log(link)
}
</script>

<template>
  <sue-anchor
    :affix="false"
    :items="[
      {
        key: '1',
        href: '#anchor-demo-basic',
        title: 'Basic demo',
      },
      {
        key: '2',
        href: '#anchor-demo-static',
        title: 'Static demo',
      },
      {
        key: '3',
        href: '#api',
        title: 'API',
        children: [
          {
            key: '4',
            href: '#anchor-props',
            title: 'Anchor Props',
          },
          {
            key: '5',
            href: '#link-props',
            title: 'Link Props',
          },
        ],
      },
    ]"
    @click="handleClick"
  />
</template>
```
### Customize the anchor highlight
Customize the anchor highlight.
```vue
<script setup lang="ts">
const getCurrentAnchor = () => '#anchor-demo-static'
</script>

<template>
  <sue-anchor
    :affix="false"
    :get-current-anchor="getCurrentAnchor"
    :items="[
      {
        key: '1',
        href: '#anchor-demo-basic',
        title: 'Basic demo',
      },
      {
        key: '2',
        href: '#anchor-demo-static',
        title: 'Static demo',
      },
      {
        key: '3',
        href: '#api',
        title: 'API',
        children: [
          {
            key: '4',
            href: '#anchor-props',
            title: 'Anchor Props',
          },
          {
            key: '5',
            href: '#link-props',
            title: 'Link Props',
          },
        ],
      },

    ]"
  />
</template>
```
### Set Anchor scroll offset
Anchor target scroll to screen center.
```vue
<script setup lang="ts">
import { onMounted, ref } from 'vue'

const topRef = ref<HTMLDivElement>()
const targetOffset = ref<number>()

const style = {
  height: '30vh',
  backgroundColor: 'rgba(0, 0, 0, 0.85)',
  position: 'fixed',
  top: 0,
  insetInlineStart: 0,
  width: '75%',
  color: '#fff',
} as const

onMounted(() => {
  targetOffset.value = topRef.value?.clientHeight
})
</script>

<template>
  <div>
    <sue-row>
      <sue-col :span="18">
        <div
          id="part-1"
          style="height: 100vh; background: rgba(255, 0, 0, 0.02); margin-top: 30vh"
        >
          Part 1
        </div>
        <div id="part-2" style="height: 100vh; background: rgba(0, 255, 0, 0.02)">
          Part 2
        </div>
        <div id="part-3" style="height: 100vh; background: rgba(0, 0, 255, 0.02)">
          Part 3
        </div>
      </sue-col>
      <sue-col :span="6">
        <sue-anchor
          :target-offset="targetOffset"
          :items="[
            { key: 'part-1', href: '#part-1', title: 'Part 1' },
            { key: 'part-2', href: '#part-2', title: 'Part 2' },
            { key: 'part-3', href: '#part-3', title: 'Part 3' },
          ]"
        />
      </sue-col>
    </sue-row>
    <div ref="topRef" :style="style">
      <div>Fixed Top Block</div>
    </div>
  </div>
</template>
```
### Listening for anchor link change
Listening for anchor link change.
```vue
<script setup lang="ts">
function onChange(link: string) {
  console.log('Anchor:OnChange', link)
}
</script>

<template>
  <sue-anchor
    :affix="false"
    :items="[
      {
        key: '1',
        href: '#anchor-demo-basic',
        title: 'Basic demo',
      },
      {
        key: '2',
        href: '#anchor-demo-static',
        title: 'Static demo',
      },
      {
        key: '3',
        href: '#api',
        title: 'API',
        children: [
          {
            key: '4',
            href: '#anchor-props',
            title: 'Anchor Props',
          },
          {
            key: '5',
            href: '#link-props',
            title: 'Link Props',
          },
        ],
      },
    ]"
    @change="onChange"
  />
</template>
```
### Replace href in history
Replace path in browser history, so back button returns to previous page instead of previous anchor item.
```vue
<template>
  <sue-row>
    <sue-col :span="16">
      <div id="part-1" style="height: 100vh; background: rgba(255, 0, 0, 0.02)" />
      <div id="part-2" style="height: 100vh; background: rgba(0, 255, 0, 0.02)" />
      <div id="part-3" style="height: 100vh; background: rgba(0, 0, 255, 0.02)" />
    </sue-col>
    <sue-col :span="8">
      <sue-anchor
        replace
        :items="[
          {
            key: 'part-1',
            href: '#part-1',
            title: 'Part 1',
          },
          {
            key: 'part-2',
            href: '#part-2',
            title: 'Part 2',
          },
          {
            key: 'part-3',
            href: '#part-3',
            title: 'Part 3',
          },
        ]"
      />
    </sue-col>
  </sue-row>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Anchor by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { AnchorProps } from '@w-sue/design-web-vue'

const classesObject: AnchorProps['classes'] = {
  root: 'demo-anchor-root',
  item: 'demo-anchor-item',
  itemTitle: 'demo-anchor-title',
  indicator: 'demo-anchor-indicator',
}

const stylesFn: AnchorProps['styles'] = (info) => {
  if (info.props.direction === 'vertical') {
    return {
      root: {
        backgroundColor: 'rgba(255,251,230,0.5)',
        height: '100vh',
      },
    }
  }
  return {}
}

const items: NonNullable<AnchorProps['items']> = [
  {
    key: 'part-1',
    href: '#part-1',
    title: 'Part 1',
  },
  {
    key: 'part-2',
    href: '#part-2',
    title: 'Part 2',
  },
  {
    key: 'part-3',
    href: '#part-3',
    title: 'Part 3',
  },
]
</script>

<template>
  <sue-row>
    <sue-col :span="16">
      <div id="part-1" style="height: 100vh; background: rgba(255, 0, 0, 0.08)" />
      <div id="part-2" style="height: 100vh; background: rgba(0, 255, 0, 0.08)" />
      <div id="part-3" style="height: 100vh; background: rgba(0, 0, 255, 0.08)" />
    </sue-col>
    <sue-col :span="8">
      <sue-anchor replace :items="items" :styles="stylesFn" :classes="classesObject" />
    </sue-col>
  </sue-row>
</template>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Anchor

#### Props {#anchor-props}

| Property | Description | Type | Default | Version |
| --- | --- |---| --- | --- |
| affix | Fixed mode of Anchor | boolean \| Omit&lt;AffixProps, 'offsetTop' \| 'target' \| 'children'&gt; | true | |
| bounds | Bounding distance of anchor area | number | 5 | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| getContainer | Scrolling container |  =&gt; HTMLElement |  =&gt; window | - |
| getCurrentAnchor | Customize the anchor highlight | (activeLink: string) =&gt; string | - | - |
| offsetTop | Pixels to offset from top when calculating position of scroll | number | - | - |
| showInkInFixed | Whether show ink-square when `affix={false}` | boolean| false | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| targetOffset | Anchor scroll offset, default as `offsetTop`, [example](#anchor-demo-targetoffset) | number | - | - |
| items | Data configuration option content, support nesting through children | &#123; key, href, title, target, children &#125;\[] [see](#anchoritem) | - |  |
| direction | Set Anchor direction | `vertical` \| `horizontal`| `vertical` |  |
| replace | Replace items' href in browser history instead of pushing it | boolean | false |  |

#### Events {#anchor-events}

| Event | Description | Type                                                                 | Version |
| --- | --- |----------------------------------------------------------------------| --- |
| click | Set the handler to handle `click` event | (e: MouseEvent, link: &#123; title: VueNode, href: string &#125;) =&gt; void | - |
| change | Listening for anchor link change | (currentActiveLink: string) =&gt; void                               | - |

#### Slots {#anchor-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| item | Customize anchor item rendering | (item: AnchorItem) =&gt; any | - |

## Types

### AnchorItem

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| key | The unique identifier of the Anchor Link | string \| number | - | - |
| href | The target of hyperlink | string | - | - |
| target | Specifies where to display the linked URL | string | - | - |
| title | The content of hyperlink | VueNode | - | - |
| children | Nested Anchor Link, `Attention: This attribute does not support horizontal orientation` | [AnchorItem](#anchoritem)\[] | - | - |
| replace | Replace item href in browser history instead of pushing it | boolean | false | |

#### AnchorItemLink

We recommend using the items form instead.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| href | The target of hyperlink | string | - | - |
| target | Specifies where to display the linked URL | string | - | - |
| title | The content of hyperlink | VueNode | - | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Anchor" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.

## FAQ

### In version `5.25.0+`, the `:target` pseudo-class of the destination element does not take effect as expected after anchor navigation. {#faq-target-pseudo-class}

For the purpose of page performance optimization, the implementation of anchor navigation has been changed from `window.location.href` to `window.history.pushState/replaceState`. Since `pushState/replaceState` does not trigger a page reload, the browser will not automatically update the matching state of the `:target` pseudo-class. To resolve this issue, you can manually construct the full URL: `href = window.location.origin + window.location.pathname + '#xxx'`.

Related issues: [#53143] [#54255]
