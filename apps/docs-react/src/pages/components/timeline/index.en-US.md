---
category: Components
group: Data Display
title: Timeline
description: Vertical display timeline.
---

## When To Use

- When a series of information needs to be ordered by time (ascending or descending).
- When you need a timeline to make a visual connection.

## Examples


<demo src="./demo/basic.tsx">Basic</demo>
<demo src="./demo/variant.tsx">Variant</demo>
<demo src="./demo/pending.tsx">Loading and Reversing</demo>
<demo src="./demo/pending-legacy.tsx" debug>Pending and Reversing</demo>
<demo src="./demo/alternate.tsx">Alternate</demo>
<demo src="./demo/horizontal.tsx">Horizontal</demo>
<demo src="./demo/horizontal-debug.tsx" debug>Horizontal</demo>
<demo src="./demo/custom.tsx">Custom</demo>
<demo src="./demo/end.tsx">End alternate</demo>
<demo src="./demo/title.tsx">Title</demo>
<demo src="./demo/title-span.tsx">Title Offset</demo>
<demo src="./demo/semantic.tsx">Semantic Sample</demo>
<demo src="./demo/style-class.tsx" version="6.0.0">Custom semantic dom styling</demo>
<demo src="./demo/component-token.tsx" debug>Component Token</demo>

## API

Common props ref：[Common props](/docs/react/common-props)

### Timeline

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider#component-config) |
| --- | --- | --- | --- | --- | --- |
| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - |  | 6.0.0 |
| items | Each node of timeline | [Items](#items)[] | - |  | × |
| mode | By sending `alternate` the timeline will distribute the nodes to the left and right | `start` \| `alternate` \| `end` | `start` |  | × |
| orientation | Set the direction of the timeline | `vertical` \| `horizontal` | `vertical` |  | × |
| ~~pending~~ | Set the last ghost node's existence or its content. Use `item.loading` instead | ReactNode | false |  | × |
| ~~pendingDot~~ | Set the dot of the last ghost node when pending is true. Use `item.icon` instead | ReactNode | &lt;LoadingOutlined /&gt; |  | × |
| reverse | Whether reverse nodes or not | boolean | false |  | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  | 6.0.0 |
| titleSpan | Set the title span space. It is the distance to the center of the dot <InlinePopover previewURL="https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*1NJISa7bpqgAAAAAR5AAAAgAerJ8AQ/original"></InlinePopover> | number \| string | 12 |  | × |
| variant | Config style variant | `filled` \| `outlined` | `outlined` |  | × |

### Items

Node of timeline.

| Property | Description | Type | Default |
| --- | --- | --- | --- |
| color | Set the circle's color to `blue`, `red`, `green`, `gray` or other custom colors | string | `blue` |
| content | Set the content | ReactNode | - |
| ~~children~~ | Set the content. Please use `content` instead | ReactNode | - |
| ~~dot~~ | Customize timeline dot. Please use `icon` instead | ReactNode | - |
| icon | Customize node icon | ReactNode | - |
| ~~label~~ | Set the label. Please use `title` instead | ReactNode | - |
| loading | Set loading state | boolean | false |
| placement | Customize node placement | `start` \| `end` | - |
| ~~position~~ | Customize node position. Please use `placement` instead | `start` \| `end` | - |
| title | Set the title | ReactNode | - |

## Semantic DOM

### Timeline

<demo src="./demo/_semantic.tsx" simplify="true"></demo>

### Timeline Items

<demo src="./demo/_semantic_items.tsx" simplify="true"></demo>

## Design Token

<ComponentTokenTable component="Timeline"></ComponentTokenTable>
