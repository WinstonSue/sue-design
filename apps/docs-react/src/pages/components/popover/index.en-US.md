---
category: Components
group: Data Display
title: Popover
description: The floating card pops up when clicking/mouse hovering over an element.
---

## When To Use

A simple popup menu to provide extra information or operations.

Comparing with `Tooltip`, besides information `Popover` card can also provide action elements like links and buttons.

## Examples


<demo src="./demo/basic.tsx">Basic</demo>
<demo src="./demo/triggerType.tsx">Three ways to trigger</demo>
<demo src="./demo/placement.tsx">Placement</demo>
<demo src="./demo/arrow.tsx">Arrow</demo>
<demo src="./demo/arrow-point-at-center.tsx" debug>Arrow.pointAtCenter</demo>
<demo src="./demo/shift.tsx" iframe="300">Auto Shift</demo>
<demo src="./demo/control.tsx">Controlling the close of the dialog</demo>
<demo src="./demo/hover-with-click.tsx">Hover with click popover</demo>
<demo src="./demo/style-class.tsx" version="6.0.0">Custom semantic dom styling</demo>
<demo src="./demo/render-panel.tsx" debug>_InternalPanelDoNotUseOrYouWillBeFired</demo>
<demo src="./demo/wireframe.tsx" debug>Wireframe</demo>
<demo src="./demo/component-token.tsx" debug>Component Token</demo>

## API

Common props ref：[Common props](/docs/react/common-props)

| Property | Description | Type | Default value | Version | [Global Config](/components/config-provider#component-config) |
| --- | --- | --- | --- | --- | --- |
| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - |  | 5.23.0 |
| content | Content of the card | ReactNode \| () => ReactNode | - |  | × |
| title | Title of the card | ReactNode \| () => ReactNode | - |  | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  | 5.23.0 |

<!-- Common API -->

<embed src="../tooltip/shared/sharedProps.en-US.md"></embed>

## Note

Please ensure that the child node of `Popover` accepts `onMouseEnter`, `onMouseLeave`, `onFocus`, `onClick` events.

## Semantic DOM

<demo src="./demo/_semantic.tsx" simplify="true"></demo>

## Design Token

<ComponentTokenTable component="Popover"></ComponentTokenTable>

## FAQ

<embed src="../tooltip/shared/sharedFAQ.en-US.md"></embed>

For more questions, please refer to [Tooltip FAQ](/components/tooltip#faq).
