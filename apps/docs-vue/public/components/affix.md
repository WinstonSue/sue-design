# Affix

## When To Use {#when-to-use}

On longer web pages, it's helpful to stick component into the viewport. This is common for menus and actions.

Please note that Affix should not cover other content on the page, especially when the size of the viewport is small.

## Examples {#examples}

### Basic
The simplest usage.
```vue
<script lang="ts" setup>
import { ref } from 'vue'

const top = ref(100)
const bottom = ref(100)
</script>

<template>
  <sue-affix :offset-top="top">
    <sue-button type="primary" @click="() => top = top + 10">
      Affix top
    </sue-button>
  </sue-affix>
  <br>
  <sue-affix :offset-bottom="bottom">
    <sue-button type="primary" @click="() => bottom = bottom + 10">
      Affix bottom
    </sue-button>
  </sue-affix>
</template>
```
### Callback
Callback with affixed state.
```vue
<template>
  <sue-affix :offset-top="120" @change="(affixed) => console.log(affixed)">
    <sue-button>
      120px to affix top
    </sue-button>
  </sue-affix>
</template>
```
### Container to scroll.
Set a `target` for 'Affix', which is listen to scroll event of target element (default is `window`).
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const container = shallowRef()
</script>

<template>
  <div ref="container" style="width: 100%;height: 100px;overflow: auto;box-shadow: 0 0 0 1px #1677ff;scrollbar-width: thin;scrollbar-gutter: stable">
    <div style="width: 100%;height: 1000px">
      <sue-affix :target="() => container">
        <sue-button type="primary">
          Fixed at the top of container
        </sue-button>
      </sue-affix>
    </div>
  </div>
</template>
```

## API

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| offsetTop | Offset from the top of the viewport (in pixels) | number | 0 | - |
| offsetBottom | Offset from the bottom of the viewport (in pixels) | number | - | - |
| target | Specifies the scrollable area DOM node |  =&gt; Window \| HTMLElement \| null |  =&gt; window | - |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Callback for when Affix state is changed | (affixed?: boolean) =&gt; void | - |

### Methods

| Method | Description | Type | Version |
| --- | --- | --- | --- |
| updatePosition | - | ReturnType&lt;typeof throttleByAnimationFrame&gt; | - |

**Note:** Children of `Affix` must not have the property `position: absolute`, but you can set `position: absolute` on `Affix` itself:

```html
<sue-affix style="position: absolute;top: y; left: x">...</sue-affix>
```

## Design Token {#design-token}

<ComponentTokenTable component="Affix"></ComponentTokenTable>

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.

## FAQ

### When binding container with `target` in Affix, elements sometimes move out of the container. {#faq-target-container}

We only listen to container scroll events for performance consideration. You can add custom listeners if you still want to: <https://codesandbox.io/s/stupefied-maxwell-ophqnm?file=/index.js>

Related issues：[#3938] [#5642] [#16120]

### When Affix is ​​used in a horizontal scroll container, the position of the element `left` is incorrect. {#faq-horizontal-scroll}

Affix is ​​generally only applicable to areas with one-way scrolling, and only supports usage in vertical scrolling containers. If you want to use it in a horizontal container, you can consider implementing with the native `position: sticky` property.

Related issues：[#29108]
