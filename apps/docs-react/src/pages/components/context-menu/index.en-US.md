---
category: Components
group: Navigation
title: ContextMenu
description: A command menu triggered by right-click.
---

## When To Use

Use ContextMenu to show a command menu when the user right-clicks a region or element. The popup follows the cursor position.

- Collect a group of commands related to the current area.
- Compared with [Dropdown](/components/dropdown), the trigger is always right-click, so you do not need to set `trigger`.
- Prefer Select for choosing form values and ContextMenu for command groups.

## Examples

<demo src="./demo/basic.tsx">Basic</demo>
<demo src="./demo/extra.tsx">Extra node</demo>
<demo src="./demo/sub-menu.tsx">Cascading menu</demo>
<demo src="./demo/event.tsx">Click event</demo>
<demo src="./demo/custom.tsx">Custom dropdown</demo>
<demo src="./demo/overlay-open.tsx">The way of hiding menu.</demo>
<demo src="./demo/style-class.tsx">Custom semantic dom styling</demo>

## API

Common props ref：[Common props](/docs/react/common-props)

`ContextMenu` aligns with [Dropdown](/components/dropdown) props, except `trigger` is omitted (always right-click).

### ContextMenu

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider#component-config) |
| --- | --- | --- | --- | --- | --- |
| arrow | Whether the dropdown arrow should be visible | boolean \| { pointAtCenter: boolean } | false |  | × |
| autoAdjustOverflow | Whether to adjust dropdown placement automatically when dropdown is off screen | boolean | true |  | × |
| classNames | Customize class for each semantic structure inside the ContextMenu component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), string> | - |  | dropdown |
| disabled | Whether the dropdown menu is disabled | boolean | - |  | × |
| destroyOnHidden | Whether destroy dropdown when hidden | boolean | false |  | × |
| popupRender | Customize popup content | (menus: ReactNode) => ReactNode | - |  | × |
| getPopupContainer | To set the container of the dropdown menu. The default is to create a div element in body, but you can reset it to the scrolling area and make a relative reposition. | (triggerNode: HTMLElement) => HTMLElement | () => document.body |  | × |
| menu | The menu props | [MenuProps](/components/menu/#api) | - |  | × |
| placement | Placement of popup menu: `top` `topLeft` `topRight` `bottom` `bottomLeft` `bottomRight` `left` `leftTop` `leftBottom` `right` `rightTop` `rightBottom` | string | `bottomLeft` |  | × |
| styles | Customize inline style for each semantic structure inside the ContextMenu component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  | dropdown |
| open | Whether the dropdown menu is currently open | boolean | - |  | × |
| onOpenChange | Called when the open state is changed. Not trigger when hidden by click item | (open: boolean, info: { source: 'trigger' \| 'menu' }) => void | - |  | × |

## Note

Please ensure that the child node of `ContextMenu` accepts `onContextMenu` events. The pop-up menu position will follow the right-click position.

## Semantic DOM

<demo src="./demo/_semantic.tsx" simplify="true"></demo>

## Design Token

Styles are reused from Dropdown. Token names are the same as [Dropdown](/components/dropdown#design-token).

<ComponentTokenTable component="Dropdown"></ComponentTokenTable>
