---
group: Feedback
category: Components
title: Drawer
description: A panel that slides out from the edge of the screen.
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*BD2JSKm8I-kAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*r29rQ51bNdwAAAAAAAAAAAAADrJ8AQ/original
demo:
  cols: 2
---

## When To Use

A Drawer is a panel that is typically overlaid on top of a page and slides in from the side. It contains a set of information or actions. Since the user can interact with the Drawer without leaving the current page, tasks can be achieved more efficiently within the same context.

- Use a Form to create or edit a set of information.
- Processing subtasks. When subtasks are too heavy for a Popover and we still want to keep the subtasks in the context of the main task, Drawer comes very handy.
- When the same Form is needed in multiple places.

> Notes for developers
>
> The `loading` prop renders Skeleton in Drawer.

## Examples

<demo-group>
  <demo src="./demo/basic-right.vue">Basic</demo>
  <demo src="./demo/open.vue">Imperative open</demo>
  <demo src="./demo/hooks.vue">Hooks usage</demo>
  <demo src="./demo/placement.vue">Custom Placement</demo>
  <demo src="./demo/resizable.vue">Resizable</demo>
  <demo src="./demo/loading.vue">Loading</demo>
  <demo src="./demo/extra.vue">Extra Actions</demo>
  <demo src="./demo/render-in-current.vue">Render in current dom</demo>
  <demo src="./demo/form-in-drawer.vue">Submit form in drawer</demo>
  <demo src="./demo/drawer-bottom-actions.vue">Bottom actions layout</demo>
  <demo src="./demo/user-profile.vue">Preview drawer</demo>
  <demo src="./demo/multi-level-drawer.vue">Multi-level drawer</demo>
  <demo src="./demo/size.vue">Preset size</demo>
  <demo src="./demo/mask.vue">mask</demo>
  <demo src="./demo/closable-placement.vue">Closable placement</demo>
  <demo src="./demo/style-class.vue">Custom semantic dom styling</demo>
</demo-group>

## API

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| afterOpenChange | Callback after the animation ends when switching drawers | (open: boolean) => void | - | - |
| classes | Customize class for each semantic structure inside the Drawer component. Supports object or function. | DrawerClassNamesType | - | - |
| closable | Whether to show a close button. Close defaults to the header end (top-right). Use `placement: 'start'` to move it before the title | boolean \| \{ closeIcon?: VueNode, disabled?: boolean, placement?: 'start' \| 'end' \} | true (placement: `'end'`) | - |
| closeIcon | Custom close icon | VueNode | - | - |
| destroyOnHidden | Whether to unmount child components on closing drawer or not | boolean | false | - |
| extra | Extra actions area at corner | VueNode | - | - |
| forceRender | Pre-render Drawer component forcibly | boolean | false | - |
| getContainer | Mounted node and display window for Drawer | string \| HTMLElement \| (() => HTMLElement) \| false | document.body | - |
| keyboard | Whether support press esc to close | boolean | true | - |
| loading | Show the Skeleton | boolean | false | - |
| mask | Mask effect | MaskType | true | - |
| placement | The placement of the Drawer | `top` \| `right` \| `bottom` \| `left` | `right` | - |
| push | Nested drawers push behavior | boolean \| \{ distance: string \| number \} | \{ distance: 180 \} | - |
| resizable | Enable resizable by dragging | boolean \| [ResizableConfig](#resizableconfig) | - | - |
| rootClass | Root container class | string | - | - |
| rootStyle | Style of wrapper element which contains mask | CSSProperties | - | - |
| size | Preset size of drawer, default `378px` and large `736px`, or a custom number | 'default' \| 'large' \| number | 'default' | - |
| styles | Customize inline style for each semantic structure inside the Drawer component. Supports object or function. | DrawerStylesType | - | - |
| title | The title for Drawer | VueNode | - | - |
| open | Whether the Drawer dialog is visible or not, support `v-model:open` | boolean | false | - |
| zIndex | The `z-index` of the Drawer | number | Dynamic | - |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| afterOpenChange | Callback after the animation ends when switching drawers | (open: boolean) => void | - |
| close | Callback when drawer is closed | (e: MouseEvent \| KeyboardEvent) => void | - |
| keydown | Keyboard keydown event | (e: KeyboardEvent) => void | - |
| keyup | Keyboard keyup event | (e: KeyboardEvent) => void | - |
| mouseenter | Mouse enter event | (e: MouseEvent) => void | - |
| mouseleave | Mouse leave event | (e: MouseEvent) => void | - |
| mouseover | Mouse over event | (e: MouseEvent) => void | - |
| click | Click event | (e: MouseEvent) => void | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| title | Title | () => any | - |
| extra | Extra actions | () => any | - |
| closeIcon | Custom close icon | () => any | - |
| default | Drawer content | () => any | - |

### Drawer.open() {#drawer-open}

`Drawer.open(config)` imperatively opens a regular Drawer. Use it when composition logic or non-template code needs to show drawer content without rendering a `ContextHolder`.

`config` supports Drawer props except controlled `open` and `onUpdate:open`, adds `content` as the Drawer body, and can receive `appContext` to specify the Vue app context used by the static Drawer. Static calls do not inherit the current component tree context by default. Use `Drawer.useDrawer()` when the drawer needs current `ConfigProvider` context, or configure `ConfigProvider.config({ holderRender })` to wrap static overlays globally.

The returned instance contains:

- `destroy`: Close and destroy current Drawer.
- `update`: Update current Drawer. Supports object update and functional update.

```ts
const drawer = Drawer.open({
  title: 'Title',
  content: 'Content',
})

drawer.update(prevConfig => ({
  ...prevConfig,
  content: 'Updated content',
}))

drawer.destroy()
```

### Drawer.useDrawer()

Use `Drawer.useDrawer()` when you need to open a Drawer imperatively while still reading context from `ConfigProvider`. The created Drawer will get all context from where `ContextHolder` is rendered.

```vue
<script setup lang="ts">
import { Drawer } from '@w-sue/design-web-vue'

const [drawer, ContextHolder] = Drawer.useDrawer()

function openDrawer() {
  const instance = drawer.open({
    title: 'Hook Drawer',
    content: 'Loading details...',
  })

  instance.update({
    content: 'Details loaded.',
  })
}
</script>

<template>
  <ContextHolder />
  <sue-button @click="openDrawer">
    Open
  </sue-button>
</template>
```

`drawer.open(config)` returns:

- `destroy`: Close and destroy current drawer.
- `update`: Update current drawer. Supports object update and functional update.

You can also import `useDrawer` directly from `@w-sue/design-web-vue`.

## Types

### DrawerFuncProps

`DrawerFuncProps` supports Drawer props except controlled `open` and `onUpdate:open`, and adds `content` as the Drawer body.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| content | Drawer body content in imperative calls | VueNode | - | - |

### DrawerOpenProps

`DrawerOpenProps` extends `DrawerFuncProps`, and additionally supports `appContext` to specify the Vue app context used by the static Drawer.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| appContext | Vue app context used by the static Drawer | AppContext | - | - |

### ResizableConfig

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| onResizeStart | Callback when resize starts | () => void | - | - |
| onResize | Callback during resizing | (size: number) => void | - | - |
| onResizeEnd | Callback when resize ends | () => void | - | - |

## Semantic DOM {#semantic-dom}

The scrollable Drawer `body` has zero padding by default. Wrap forms, timelines, and detail content in an inner container and apply the host project's spacing token as padding. Full-bleed content can extend to the edges.

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token {#design-token}

<ComponentTokenTable component="Drawer"></ComponentTokenTable>
