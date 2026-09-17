---
category: Components
group: 导航
title: ContextMenu
subtitle: 右键菜单
description: 在目标区域右键弹出的命令菜单。
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*gTBySYX11WcAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*k619RJ_7bKEAAAAAAAAAAAAADrJ8AQ/original
demo:
  cols: 2
---

## 何时使用 {#when-to-use}

在页面区域或元素上通过鼠标右键弹出一组命令操作。弹出位置会跟随右键点击坐标。

- 用于收罗一组与当前区域相关的命令操作。
- 与 [Dropdown](/components/dropdown) 的差异：触发方式固定为右键，无需配置 `trigger`。
- Select 用于选择，而 ContextMenu 是命令集合。

## 代码演示 {#examples}

<demo-group>
  <demo src="./demo/basic.vue">基本</demo>
  <demo src="./demo/extra.vue">额外节点</demo>
  <demo src="./demo/sub-menu.vue">多级菜单</demo>
  <demo src="./demo/event.vue">触发事件</demo>
  <demo src="./demo/custom.vue">扩展菜单</demo>
  <demo src="./demo/overlay-open.vue">菜单隐藏方式</demo>
  <demo src="./demo/style-class.vue">自定义语义结构的样式和类</demo>
</demo-group>

## API

通用属性参考：[通用属性](/docs/vue/common-props)

`ContextMenu` 的参数与 [Dropdown](/components/dropdown) 对齐，但不包含 `trigger`（始终为右键触发）。

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义 ContextMenu 组件内部各语义化结构的 class，支持对象或函数 | DropdownClassNamesType | - | - |
| styles | 用于自定义 ContextMenu 组件内部各语义化结构的行内 style，支持对象或函数 | DropdownStylesType | - | - |
| menu | 菜单配置项 | MenuProps & &#123; activeKey?: VcMenuProps['activeKey'], onClick?: MenuEmits['click'] &#125; | - | - |
| autoFocus | 打开后自动聚焦首个菜单项 | boolean | - | - |
| arrow | 下拉框箭头是否显示，可配置 `pointAtCenter` | boolean \| DropdownArrowOptions | false | - |
| popupRender | 自定义弹出框内容 | (menu: VueNode) =&gt; VueNode | - | - |
| open | 菜单是否显示 | boolean | - | - |
| disabled | 菜单是否禁用 | boolean | - | - |
| destroyOnHidden | 关闭后是否销毁 ContextMenu | boolean | false | - |
| align | 对齐配置 | AlignType | - | - |
| getPopupContainer | 菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位。 | (triggerNode: HTMLElement) =&gt; HTMLElement |  =&gt; document.body | - |
| prefixCls | 自定义前缀类名 | string | - | - |
| transitionName | 动画名称 | string | - | - |
| placement | 菜单弹出位置：`bottom` `bottomLeft` `bottomRight` `top` `topLeft` `topRight` | Placement | `bottomLeft` | - |
| forceRender | 强制渲染下拉菜单 | boolean | - | - |
| mouseEnterDelay | 鼠标移入后显示延时，单位秒 | number | 0.15 | - |
| mouseLeaveDelay | 鼠标移出后隐藏延时，单位秒 | number | 0.1 | - |
| openClassName | 菜单显示时附加在触发元素上的 class | string | - | - |
| autoAdjustOverflow | 下拉框被遮挡时自动调整位置 | boolean \| AdjustOverflow | true | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| openChange | 菜单显示状态改变时调用，点击菜单按钮导致的消失不会触发 | (open: boolean, info: &#123; source: 'trigger' \| 'menu' &#125;) =&gt; void | - |
| menuClick | 点击菜单项的回调 | MenuEmits['click'] | - |

### 插槽 {#slots}

| 插槽          | 说明         | 类型 | 版本 |
|-------------|------------| --- | --- |
| popupRender | 自定义弹出框内容   | (menu: VueNode) =&gt; any | - |
| labelRender | 自定义label内容 | (item: Item) =&gt; any | - |

ContextMenu 会透传 Menu 的插槽（例如 `labelRender`）。

## 注意 {#note}

请确保 `ContextMenu` 的子元素能接受 `contextmenu` 事件。弹出菜单位置会跟随右键点击位置。

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

样式复用 Dropdown，主题变量与 [Dropdown](/components/dropdown#design-token) 相同。

<ComponentTokenTable component="Dropdown" />

参考 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。ConfigProvider 的 `dropdown` 配置同样会作用于 ContextMenu。
