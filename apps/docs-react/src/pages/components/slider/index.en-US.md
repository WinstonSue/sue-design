---
category: Components
group: Data Entry
title: Slider
description: A Slider component for displaying current value and intervals in range.
---

## When To Use

Used to input a value within a specified range.

## Examples


<demo src="./demo/basic.tsx">Basic</demo>
<demo src="./demo/input-number.tsx">Slider with InputNumber</demo>
<demo src="./demo/icon-slider.tsx">Slider with icon</demo>
<demo src="./demo/tip-formatter.tsx">Customize tooltip</demo>
<demo src="./demo/event.tsx">Event</demo>
<demo src="./demo/mark.tsx">Graduated slider</demo>
<demo src="./demo/vertical.tsx">Vertical</demo>
<demo src="./demo/show-tooltip.tsx">Control visibility of Tooltip</demo>
<demo src="./demo/reverse.tsx">Reverse</demo>
<demo src="./demo/draggableTrack.tsx">Draggable track</demo>
<demo src="./demo/multiple.tsx">Multiple handles</demo>
<demo src="./demo/editable.tsx" version="5.20.0">Dynamic edit nodes</demo>
<demo src="./demo/disabled-handle.tsx">Disabled per handle</demo>
<demo src="./demo/style-class.tsx" version="6.0.0">Custom semantic dom styling</demo>
<demo src="./demo/component-token.tsx" debug>Component Token</demo>

## API

Common props ref：[Common props](/docs/react/common-props)

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider#component-config) |
| --- | --- | --- | --- | --- | --- |
| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - |  | 5.23.0 |
| defaultValue | The default value of the slider. When `range` is false, use number, otherwise, use \[number, number] | number \| \[number, number] | 0 \| \[0, 0] |  | × |
| disabled | If true, the slider will not be interactive. This prop can also be an array to disable specific handles in range mode, e.g. `[true, false, true]` disables first and third handles. When any rendered handle is disabled, `editable` mode will be disabled | boolean \| boolean[] | false |  | × |
| keyboard | Support using keyboard to move handlers | boolean | true | 5.2.0+ | × |
| dots | Whether the thumb can only be dragged to tick marks | boolean | false |  | × |
| included | Takes effect when `marks` is not null. True means containment and false means coordinative | boolean | true |  | × |
| marks | Tick marks of Slider. The type of key must be `number`, and must be in closed interval \[min, max]. Each mark can declare its own style | object | { number: ReactNode } \| { number: { style: CSSProperties, label: ReactNode } } |  | × |
| max | The maximum value the slider can slide to | number | 100 |  | × |
| min | The minimum value the slider can slide to | number | 0 |  | × |
| orientation | Orientation | `horizontal` \| `vertical` | `horizontal` |  | × |
| range | Enable dual thumb mode for range selection | boolean | false |  | × |
| reverse | Reverse the component | boolean | false |  | × |
| step | The granularity the slider can step through values. Must be greater than 0, and be divisible by (max - min). When `step` is `null` and `marks` exist, valid points will only be marks, `min` and `max` | number \| null | 1 |  | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  | 5.23.0 |
| tooltip | The tooltip related props | [tooltip](#tooltip) | - | 4.23.0 | × |
| value | The value of slider. When `range` is false, use number, otherwise, use \[number, number] | number \| \[number, number] | - |  | × |
| vertical | If true, the slider will be vertical. Simultaneously existing with `orientation`, `orientation` takes priority | boolean | false |  | × |
| onChangeComplete | Fire when `mouseup` or `keyup` is fired | (value) => void | - |  | × |
| onChange | Callback function that is fired when the user changes the slider's value | (value) => void | - |  | × |
| ~~handleStyle~~ | Style of the slider handle, please use `styles.handle` instead | CSSProperties | - | - | × |
| ~~onAfterChange~~ | Callback fired when `mouseup` or `keyup` is fired, please use `onChangeComplete` instead | (value) => void | - | - | × |
| ~~railStyle~~ | Style of the slider rail, please use `styles.rail` instead | CSSProperties | - | - | × |
| ~~trackStyle~~ | Style of the slider track, please use `styles.track` instead | CSSProperties | - | - | × |

### range

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| draggableTrack | Whether range track can be dragged | boolean | false | - |
| editable | Dynamic edit nodes. Cannot be used with `draggableTrack` | boolean | false | 5.20.0 |
| minCount | The minimum count of nodes | number | 0 | 5.20.0 |
| maxCount | The maximum count of nodes | number | - | 5.20.0 |

### tooltip

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| autoAdjustOverflow | Whether to automatically adjust the popup position | boolean | true | 5.8.0 |
| open | If true, Tooltip will always be visible; if false, it will never be visible, even when dragging or hovering | boolean | - | 4.23.0 |
| placement | Set Tooltip display position. Ref [Tooltip](/components/tooltip/) | string | - | 4.23.0 |
| getPopupContainer | The DOM container of the Tooltip. The default behavior is to create a div element in the body | (triggerNode) => HTMLElement | () => document.body | 4.23.0 |
| formatter | Slider will pass its value to `formatter`, display its value in Tooltip, and hide the Tooltip when the returned value is null | value => ReactNode \| null | IDENTITY | 4.23.0 |

## Methods

| Name    | Description  | Version |
| ------- | ------------ | ------- |
| blur()  | Remove focus |         |
| focus() | Get focus    |         |

## Semantic DOM

<demo src="./demo/_semantic.tsx" simplify="true"></demo>

## Design Token

<ComponentTokenTable component="Slider"></ComponentTokenTable>
