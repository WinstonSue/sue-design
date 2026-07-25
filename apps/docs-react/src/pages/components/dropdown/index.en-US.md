---
category: Components
group: Navigation
title: Dropdown
description: A dropdown list.
---

## When To Use

When there are more than a few options to choose from, you can wrap them in a `Dropdown`. By hovering or clicking on the trigger, a dropdown menu will appear, which allows you to choose an option and execute the relevant action.

## Examples


<demo src="./demo/basic.tsx">Basic</demo>
<demo src="./demo/extra.tsx" version="5.21.0">Extra node</demo>
<demo src="./demo/placement.tsx">Placement</demo>
<demo src="./demo/arrow.tsx">Arrow</demo>
<demo src="./demo/item.tsx">Other elements</demo>
<demo src="./demo/arrow-center.tsx">Arrow pointing at the center</demo>
<demo src="./demo/trigger.tsx">Trigger mode</demo>
<demo src="./demo/event.tsx">Click event</demo>
<demo src="./demo/dropdown-button.tsx">Button with dropdown menu</demo>
<demo src="./demo/custom-dropdown.tsx">Custom dropdown</demo>
<demo src="./demo/sub-menu.tsx">Cascading menu</demo>
<demo src="./demo/sub-menu-debug.tsx" debug>Cascading menu</demo>
<demo src="./demo/overlay-open.tsx">The way of hiding menu.</demo>
<demo src="./demo/context-menu.tsx">Context Menu</demo>
<demo src="./demo/loading.tsx">Loading</demo>
<demo src="./demo/selectable.tsx">Selectable Menu</demo>
<demo src="./demo/selection.tsx">Selection actions</demo>
<demo src="./demo/style-class.tsx" version="6.0.0">Custom semantic dom styling</demo>
<demo src="./demo/menu-full.tsx" debug>Menu full styles</demo>
<demo src="./demo/render-panel.tsx" debug>\_InternalPanelDoNotUseOrYouWillBeFired</demo>
<demo src="./demo/icon-debug.tsx" debug>Icon debug</demo>

## API

Common props ref：[Common props](/docs/react/common-props)

### Dropdown

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider#component-config) |
| --- | --- | --- | --- | --- | --- |
| arrow | Whether the dropdown arrow should be visible | boolean \| { pointAtCenter: boolean } | false |  | × |
| autoAdjustOverflow | Whether to adjust dropdown placement automatically when dropdown is off screen | boolean | true | 5.2.0 | × |
| classNames | Customize class for each semantic structure inside the Dropdown component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), string> | - |  | 6.0.0 |
| disabled | Whether the dropdown menu is disabled | boolean | - |  | × |
| ~~destroyPopupOnHide~~ | Whether destroy dropdown when hidden, use `destroyOnHidden` instead | boolean | false |  | × |
| destroyOnHidden | Whether destroy dropdown when hidden | boolean | false | 5.25.0 | × |
| ~~dropdownRender~~ | Customize dropdown content, use `popupRender` instead | (menus: ReactNode) => ReactNode | - | 4.24.0 | × |
| popupRender | Customize popup content | (menus: ReactNode) => ReactNode | - | 5.25.0 | × |
| getPopupContainer | To set the container of the dropdown menu. The default is to create a div element in body, but you can reset it to the scrolling area and make a relative reposition. [Example on CodePen](https://codepen.io/afc163/pen/zEjNOy?editors=0010) | (triggerNode: HTMLElement) => HTMLElement | () => document.body |  | × |
| menu | The menu props | [MenuProps](/components/menu/#api) | - |  | × |
| ~~overlayClassName~~ | The class name of the dropdown root element, please use `classNames.root` instead | string | - |  | × |
| ~~overlayStyle~~ | The style of the dropdown root element, please use `styles.root` instead | CSSProperties | - |  | × |
| placement | Placement of popup menu: `top` `topLeft` `topRight` `bottom` `bottomLeft` `bottomRight` `left` `leftTop` `leftBottom` `right` `rightTop` `rightBottom` | string | `bottomLeft` | `left` `leftTop` `leftBottom` `right` `rightTop` `rightBottom`: 6.5.0 | × |
| styles | Customize inline style for each semantic structure inside the Dropdown component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  | 6.0.0 |
| trigger | The trigger mode which executes the dropdown action. Note that hover can't be used on touchscreens | Array&lt;`click`\|`hover`\|`contextMenu`> | \[`hover`] |  | × |
| open | Whether the dropdown menu is currently open | boolean | - |  | × |
| onOpenChange | Called when the open state is changed. Not trigger when hidden by click item | (open: boolean, info: { source: 'trigger' \| 'menu' }) => void | - | `info.source`: 5.11.0 | × |

## Note

Please ensure that the child node of `Dropdown` accepts `onMouseEnter`, `onMouseLeave`, `onFocus`, `onClick` events.

## Semantic DOM

<demo src="./demo/_semantic.tsx" simplify="true"></demo>

## Design Token

<ComponentTokenTable component="Dropdown"></ComponentTokenTable>

## FAQ

### How to prevent Dropdown from being squeezed when it exceeds the screen horizontally? {#faq-dropdown-squeezed}

You can use `width: max-content` style to handle this. ref [#43025](https://github.com/yuce-design/yuce-design/issues/43025#issuecomment-1594394135).
