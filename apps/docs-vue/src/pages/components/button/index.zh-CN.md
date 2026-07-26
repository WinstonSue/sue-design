---
category: Components
title: Button
subtitle: 按钮
description: 按钮用于开始一个即时操作。
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*7va7RKs3YzIAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*3T4cRqxH9-8AAAAAAAAAAAAADrJ8AQ/original
designUrl: /docs/spec/buttons-cn
demo:
  cols: 2
group:
  title: 通用
  order: 1
---

## 何时使用 {#when-to-use}

标记了一个（或封装一组）操作命令，响应用户点击行为，触发相应的业务逻辑。

在 Antdv Next 中我们提供了五种按钮。

- 🔵 主按钮：用于主行动点，一个操作区域只能有一个主按钮。
- ⚪️ 默认按钮：用于没有主次之分的一组行动点。
- 😶 虚线按钮：常用于添加操作。
- 🔤 文本按钮：用于最次级的行动点。
- 🔗 链接按钮：一般用于链接，即导航至某位置。

以及四种状态属性与上面配合使用。

- ⚠️ 危险：删除/移动/修改权限等危险操作，一般需要二次确认。
- 👻 幽灵：用于背景色比较复杂的地方，常用在首页/产品页等展示场景。
- 🚫 禁用：行动点不可用的时候，一般需要文案解释。
- 🔃 加载中：用于异步操作等待反馈的时候，也可以避免多次提交。

## 代码演示 {#examples}

<demo-group>
  <demo src="./demo/basic.vue">语法糖</demo>
  <demo src="./demo/color-variant.vue">颜色与变体</demo>
  <demo src="./demo/icon.vue">按钮图标</demo>
  <demo src="./demo/icon-placement.vue">按钮图标位置</demo>
  <demo src="./demo/disabled.vue">不可用状态</demo>
  <demo src="./demo/loading.vue">加载中状态</demo>
  <demo src="./demo/button-loading.vue">自动加载按钮</demo>
  <demo src="./demo/confirm.vue">确认按钮组</demo>
  <demo src="./demo/ghost.vue">幽灵按钮</demo>
  <demo src="./demo/size.vue">按钮尺寸</demo>
  <demo src="./demo/danger.vue">危险按钮</demo>
  <demo src="./demo/multiple.vue">多个按钮组合</demo>
  <demo src="./demo/block.vue">Block 按钮</demo>
  <demo src="./demo/linear-gradient.vue">渐变按钮</demo>
  <demo src="./demo/chinese-space.vue">移除两个汉字之间的空格</demo>
  <demo src="./demo/style-class.vue">自定义语义结构的样式和类</demo>
</demo-group>

## API

### Button {#button}

#### 属性 {#props}

通用属性参考：[通用属性](/docs/vue/common-props)

通过设置 Button 的属性来产生不同的按钮样式，推荐顺序为：`type` -> `shape` -> `size` -> `loading` -> `disabled`。

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| autoInsertSpace | 我们默认提供两个汉字之间的空格，可以设置 `autoInsertSpace` 为 `false` 关闭 | boolean | `true` | - |
| block | 将按钮宽度调整为其父宽度的选项 | boolean | false | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| color | 设置按钮的颜色 | `default` \| `primary` \| `danger` \| [PresetColors](#presetcolors) | - | - |
| danger | 语法糖，设置危险按钮。当设置 `color` 时会以后者为准 | boolean | false | - |
| disabled | 设置按钮失效状态 | boolean | false | - |
| ghost | 幽灵属性，使按钮背景透明 | boolean | false | - |
| href | 点击跳转的地址，指定此属性 button 的行为和 a 链接一致 | string | - | - |
| htmlType | 设置 `button` 原生的 `type` 值，可选值请参考 [HTML 标准](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/button#type) | `submit` \| `reset` \| `button` | `button` | - |
| iconPlacement | 设置按钮图标组件的位置 | `start` \| `end` | `start` | - |
| loading | 设置按钮载入状态 | boolean \| &#123; delay: number, icon: VueNode &#125; | false | - |
| shape | 设置按钮形状 | `default` \| `circle` \| `round` | `default` | - |
| size | 设置按钮大小 | `large` \| `medium` \| `small` | `medium` | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| target | 相当于 a 链接的 target 属性，href 存在时生效 | string | - | - |
| type | 语法糖，设置按钮类型。当设置 `variant` 与 `color` 时以后者为准 | `primary` \| `dashed` \| `link` \| `text` \| `default` | `default` | - |
| variant | 设置按钮的变体 | `outlined` \| `dashed` \| `solid` \| `filled` \| `text` \| `link` | - | - |

#### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| `click` | 点击按钮时的回调 | (event: React.MouseEvent&lt;HTMLElement, MouseEvent&gt;) =&gt; void | - |

#### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | ---- | --- |
| `icon` | 设置按钮的图标组件 | - | - |
| `loadingIcon` | 设置按钮载入的图标组件 | - | - |

### ButtonLoading {#buttonloading}

自动管理异步点击状态的按钮。除 `loading` 外，支持 Button 的全部属性；`loading` 由组件内部根据 `onClick` 返回值自动控制。

#### 属性 {#buttonloading-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| onClick | 点击按钮时的回调，返回 Promise 时自动进入加载状态，完成后解除 | `(event: MouseEvent) => unknown` | - | - |

#### 插槽 {#buttonloading-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | ---- | --- |
| default | 按钮内容 | - | - |
| icon | 设置按钮的图标组件 | - | - |
| loadingIcon | 设置按钮载入的图标组件 | - | - |

### ButtonGroup.Confirm {#buttongroup-confirm}

取消/确定按钮组，确定按钮返回 Promise 时由组件内部控制加载状态，加载期间取消按钮不可用。

#### 属性 {#buttongroup-confirm-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| onConfirm | 点击确定按钮时的回调，返回 Promise 时确定按钮自动进入加载状态 | `() => unknown` | - | - |
| onCancel | 点击取消按钮时的回调 | `() => void` | - | - |
| confirmText | 确定按钮文案 | string | `确定` | - |
| cancelText | 取消按钮文案 | string | `取消` | - |
| size | 设置两个按钮的尺寸，`default` 表示不覆盖 Button 默认尺寸 | `default` \| `small` \| `medium` \| `large` | `default` | - |
| confirmProps | 传递给确定 Button 的属性，不支持 `loading` 和 `onClick` | `Omit<ButtonProps, 'loading' \| 'onClick'>` | - | - |
| cancelProps | 传递给取消 Button 的属性，`onClick` 会被 `onCancel` 覆盖 | ButtonProps | - | - |

## 类型

### PresetColors

> type PresetColors = 'blue' | 'purple' | 'cyan' | 'green' | 'magenta' | 'red' | 'orange' | 'yellow' | 'volcano' | 'geekblue' | 'lime' | 'gold';

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）

<ComponentTokenTable component="Button" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。

## FAQ

### 类型和颜色与变体如何选择？ {#faq-type-color-variant}

类型本质上是颜色与变体的语法糖，内部为其提供了一组颜色与变体的映射关系。如果两者同时存在，优先使用颜色与变体。

```vue
<template>
  <sue-button type="primary">
    click
  </sue-button>
</template>
```

等同于

```vue
<template>
  <sue-button color="primary" variant="solid">
    click
  </sue-button>
</template>
```

### 如何关闭点击波纹效果？ {#faq-close-wave-effect}

如果你不需要这个特性，可以设置 [ConfigProvider](/components/config-provider-cn#api) 的 `wave` 的 `disabled` 为 `true`。

```vue
<template>
  <sue-config-provider :wave="{ disabled: true }">
    <sue-button>click</sue-button>
  </sue-config-provider>
</template>
```
