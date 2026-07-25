---
category: Components
title: Badge
description: Small numerical value or status descriptor for UI elements.
group: Data Display
---

## When To Use

Badge normally appears in proximity to notifications or user avatars with eye-catching appeal, typically displaying unread messages count.

## Examples


<demo src="./demo/basic.tsx">Basic</demo>
<demo src="./demo/no-wrapper.tsx">Standalone</demo>
<demo src="./demo/overflow.tsx">Overflow Count</demo>
<demo src="./demo/dot.tsx">Red badge</demo>
<demo src="./demo/change.tsx">Dynamic</demo>
<demo src="./demo/link.tsx">Clickable</demo>
<demo src="./demo/offset.tsx">Offset</demo>
<demo src="./demo/size.tsx">Size</demo>
<demo src="./demo/status.tsx">Status</demo>
<demo src="./demo/colorful.tsx">Colorful Badge</demo>
<demo src="./demo/ribbon.tsx">Ribbon</demo>
<demo src="./demo/style-class.tsx" version="6.0.0">Custom semantic dom styling</demo>
<demo src="./demo/ribbon-debug.tsx" debug>Ribbon Debug</demo>
<demo src="./demo/mix.tsx" debug>Mixed usage</demo>
<demo src="./demo/title.tsx" debug>Title</demo>
<demo src="./demo/colorful-with-count-debug.tsx" debug>Colorful Badge support count Debug</demo>
<demo src="./demo/component-token.tsx" debug>Component Token</demo>

## API

Common props ref：[Common props](/docs/react/common-props)

### Badge

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider#component-config) |
| --- | --- | --- | --- | --- | --- |
| color | Customize Badge dot color | string | - |  | × |
| count | Number to show in badge | ReactNode | - |  | × |
| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - |  | 5.7.0 |
| dot | Whether to display a red dot instead of `count` | boolean | false |  | × |
| offset | Set offset of the badge dot | \[number, number] | - |  | × |
| overflowCount | Max count to show | number | 99 |  | × |
| showZero | Whether to show badge when `count` is zero | boolean | false |  | × |
| size | If `count` is set, `size` sets the size of badge | `medium` \| `small` | - | - | × |
| status | Set Badge as a status dot | `success` \| `processing` \| `default` \| `error` \| `warning` | - |  | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  | 5.7.0 |
| text | If `status` is set, `text` sets the display text of the status `dot` | ReactNode | - |  | × |
| title | Text to show when hovering over the badge. Set to `null` or `false` to remove the native tooltip | string \| null \| false | - | 6.5.0 | × |

### Badge.Ribbon

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider#component-config) |
| --- | --- | --- | --- | --- | --- |
| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - |  | 6.0.0 |
| color | Customize Ribbon color | string | - |  | × |
| placement | The placement of the Ribbon, `start` and `end` follow text direction (RTL or LTR) | `start` \| `end` | `end` |  | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  | 6.0.0 |
| text | Content inside the Ribbon | ReactNode | - |  | × |

## Semantic DOM

### Badge

<demo src="./demo/_semantic.tsx" simplify="true"></demo>

### Badge.Ribbon

<demo src="./demo/_semantic_ribbon.tsx" simplify="true"></demo>

## Design Token

<ComponentTokenTable component="Badge"></ComponentTokenTable>
