---
category: Components
group: Data Display
title: Segmented
description: Display multiple options and allow users to select a single option.
---

This component is available since `antd@4.20.0`.

## When To Use

- When displaying multiple options and user can select a single option;
- When switching the selected option, the content of the associated area changes.

## Examples


<demo src="./demo/basic.tsx">Basic</demo>
<demo src="./demo/vertical.tsx" version="5.21.0">Vertical Direction</demo>
<demo src="./demo/block.tsx">Block Segmented</demo>
<demo src="./demo/shape.tsx" version="5.24.0">Round shape</demo>
<demo src="./demo/disabled.tsx">Disabled</demo>
<demo src="./demo/controlled.tsx">Controlled mode</demo>
<demo src="./demo/custom.tsx">Custom Render</demo>
<demo src="./demo/dynamic.tsx">Dynamic</demo>
<demo src="./demo/size.tsx">Three sizes of Segmented</demo>
<demo src="./demo/with-icon.tsx">With Icon</demo>
<demo src="./demo/icon-only.tsx">With Icon only</demo>
<demo src="./demo/with-name.tsx" version="5.23.0">With name</demo>
<demo src="./demo/style-class.tsx" version="6.0.0">Custom semantic dom styling</demo>
<demo src="./demo/controlled-two.tsx" debug>Controlled Synced mode</demo>
<demo src="./demo/size-consistent.tsx" debug>Consistent height</demo>
<demo src="./demo/componentToken.tsx" debug>Custom component token</demo>

## API

Common props ref：[Common props](/docs/react/common-props)

> This component is available since `antd@4.20.0`

### Segmented

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider#component-config) |
| --- | --- | --- | --- | --- | --- |
| block | Option to fit width to its parent\'s width | boolean | false |  | × |
| classNames | Customize class for each semantic structure inside the Segmented component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), string> | - |  | 6.0.0 |
| defaultValue | Default selected value | string \| number | Value of first item in `options` |  | × |
| disabled | Disable all segments | boolean | false |  | × |
| onChange | The callback function that is triggered when the state changes | function(value: string \| number) |  |  | × |
| options | Set children optional | string\[] \| number\[] \| SegmentedItemType\[] | [] |  | × |
| orientation | Orientation | `horizontal` \| `vertical` | `horizontal` |  | × |
| size | The size of the Segmented. | `large` \| `medium` \| `small` | `medium` |  | × |
| styles | Customize inline style for each semantic structure inside the Segmented component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  | 6.0.0 |
| vertical | Orientation. Simultaneously existing with `orientation`, `orientation` takes priority | boolean | `false` | 5.21.0 | × |
| value | Currently selected value | string \| number |  |  | × |
| shape | shape of Segmented | `default` \| `round` | `default` | 5.24.0 | × |
| name | The `name` property of all `input[type="radio"]` children. if not set, it will fallback to a randomly generated name | string |  | 5.23.0 | × |

### SegmentedItemType

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| disabled | Disabled state of segmented item | boolean | false |  |
| className | The additional css class | string | - |  |
| icon | Display icon for Segmented item | ReactNode | - |  |
| label | Display text for Segmented item | ReactNode | - |  |
| tooltip | tooltip for Segmented item | string \| [TooltipProps](../tooltip/index.en-US.md#api) | - |  |
| value | Value for Segmented item | string \| number | - |  |

## Semantic DOM

<demo src="./demo/_semantic.tsx" simplify="true"></demo>

## Design Token

<ComponentTokenTable component="Segmented"></ComponentTokenTable>
