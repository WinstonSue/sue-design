---
category: Components
group: Navigation
title: ContextMenu
description: A command menu triggered by right-click.
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*gTBySYX11WcAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*k619RJ_7bKEAAAAAAAAAAAAADrJ8AQ/original
demo:
  cols: 2
---

## When To Use

Use ContextMenu to show a command menu when the user right-clicks a region or element. The popup follows the cursor position.

- Collect a group of commands related to the current area.
- Compared with [Dropdown](/components/dropdown), the trigger is always right-click, so you do not need to set `trigger`.
- Prefer Select for choosing form values and ContextMenu for command groups.

## Examples

<demo-group>
  <demo src="./demo/basic.vue">Basic</demo>
  <demo src="./demo/extra.vue">Extra node</demo>
  <demo src="./demo/sub-menu.vue">Cascading menu</demo>
  <demo src="./demo/event.vue">Click event</demo>
  <demo src="./demo/custom.vue">Custom dropdown</demo>
  <demo src="./demo/overlay-open.vue">The way of hiding menu</demo>
  <demo src="./demo/style-class.vue">Custom semantic dom styling</demo>
</demo-group>

## API

### Props

Common props ref：[Common props](/docs/vue/common-props)

`ContextMenu` aligns with [Dropdown](/components/dropdown) props, except `trigger` is omitted (always right-click).

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Customize class for each semantic structure inside the ContextMenu component. Supports object or function | DropdownClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the ContextMenu component. Supports object or function | DropdownStylesType | - | - |
| menu | The menu props | MenuProps & &#123; activeKey?: VcMenuProps['activeKey'], onClick?: MenuEmits['click'] &#125; | - | - |
| autoFocus | Focus the first menu item when opened | boolean | - | - |
| arrow | Whether the dropdown arrow should be visible. Supports `pointAtCenter` | boolean \| DropdownArrowOptions | false | - |
| popupRender | Customize popup content | (menu: VueNode) =&gt; VueNode | - | - |
| open | Whether the dropdown menu is currently open | boolean | - | - |
| disabled | Whether the dropdown menu is disabled | boolean | - | - |
| destroyOnHidden | Whether destroy dropdown when hidden | boolean | false | - |
| align | Popup align config | AlignType | - | - |
| getPopupContainer | To set the container of the dropdown menu. The default is to create a div element in body, but you can reset it to the scrolling area and make a relative reposition. | (triggerNode: HTMLElement) =&gt; HTMLElement |  =&gt; document.body | - |
| prefixCls | Customize prefix class name | string | - | - |
| transitionName | Motion name of dropdown | string | - | - |
| placement | Placement of popup menu: `bottom` `bottomLeft` `bottomRight` `top` `topLeft` `topRight` | Placement | `bottomLeft` | - |
| forceRender | Force render dropdown overlay | boolean | - | - |
| mouseEnterDelay | Delay in seconds before showing dropdown | number | 0.15 | - |
| mouseLeaveDelay | Delay in seconds before hiding dropdown | number | 0.1 | - |
| openClassName | Class added to trigger when dropdown is open | string | - | - |
| autoAdjustOverflow | Whether to adjust dropdown placement automatically when dropdown is off screen | boolean \| AdjustOverflow | true | - |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| openChange | Called when the open state is changed. Not trigger when hidden by click item | (open: boolean, info: &#123; source: 'trigger' \| 'menu' &#125;) =&gt; void | - |
| menuClick | Callback when menu item clicked | MenuEmits['click'] | - |

### Slots

| Slot        | Description             | Type                      | Version |
|-------------|-------------------------|---------------------------| ---     |
| popupRender | Customize popup content | (menu: VueNode) =&gt; any | -       |
| labelRender | Customize label content | (item: Item) =&gt; any    | -       |

ContextMenu also supports Menu slots (such as `labelRender`).

## Note

Please ensure that the child node of `ContextMenu` accepts the `contextmenu` event. The pop-up menu position will follow the right-click position.

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

Styles are reused from Dropdown. Token names are the same as [Dropdown](/components/dropdown#design-token).

<ComponentTokenTable component="Dropdown" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token. ConfigProvider `dropdown` also applies to ContextMenu.
