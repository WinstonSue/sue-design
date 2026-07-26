---
category: Components
group: Layout
title: Flex
description: A flex layout container for alignment.
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*ZdiZSLzEV0wAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*obM7S5lIxeMAAAAAAAAAAAAADrJ8AQ/original
---

## When To Use

- Good for setting spacing between elements.
- Suitable for setting various horizontal and vertical alignments.

### Difference with Space component

- Space is used to set the spacing between inline elements. It will add a wrapper element for each child element for inline alignment. Suitable for equidistant arrangement of multiple child elements in rows and columns.
- Flex is used to set the layout of block-level elements. It does not add a wrapper element. Suitable for layout of child elements in vertical or horizontal direction, and provides more flexibility and control.

## Examples

<demo-group>
  <demo src="./demo/basic.vue">basic</demo>
  <demo src="./demo/align.vue">align</demo>
  <demo src="./demo/gap.vue">gap</demo>
  <demo src="./demo/container.vue">container</demo>
  <demo src="./demo/wrap.vue">wrap</demo>
  <demo src="./demo/combination.vue">combination</demo>
</demo-group>

## API

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| vertical | Is direction of the flex vertical, use `flex-direction: column` | boolean | `false` | - |
| wrap | Set whether the element is displayed in a single line or in multiple lines | boolean \| CSSProperties['flexWrap'] | nowrap | boolean: 5.17.0 |
| justify | Sets the alignment of elements in the direction of the main axis | CSSProperties['justifyContent'] | normal | - |
| align | Sets the alignment of elements in the direction of the cross axis | CSSProperties['alignItems'] | normal | - |
| flex | flex CSS shorthand properties | CSSProperties['flex'] | normal | - |
| gap | Sets the gap between elements. Preset values refer to [spacing preset tokens](/docs/vue/customize-theme#spacing-presets) | CSSProperties['gap'] \| SizeType | - | - |
| container | Sets the size and flex behavior of the Flex root container | `full` \| `fixed` \| `fill` | - | - |

### Container {#container}

| Value | Style effect | Use case |
| --- | --- | --- |
| `full` | `width: 100%; height: 100%` | A container sized by its parent |
| `fixed` | `flex-grow: 0; flex-shrink: 0` | A flex item that keeps its own size without growing or shrinking |
| `fill` | `width: 100%; height: 100%; flex: 1 1 content; min-width: 0; min-height: 0` | A flex item that fills the remaining space |

## Design Token

<ComponentTokenTable component="Flex" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
