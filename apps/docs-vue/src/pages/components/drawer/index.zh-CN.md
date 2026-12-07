---
group: 反馈
category: Components
title: Drawer
subtitle: 抽屉
description: 屏幕边缘滑出的浮层面板。
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*BD2JSKm8I-kAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*r29rQ51bNdwAAAAAAAAAAAAADrJ8AQ/original
demo:
  cols: 2
---

## 何时使用 {#when-to-use}

抽屉从屏幕边缘滑出，覆盖当前页面的内容和操作，用于承载较复杂的任务流程。

- 需要表单编辑或创建信息时使用。
- 处理子任务时使用，避免跳转页面。
- 同一表单需要在多个位置复用时使用。

> 说明
>
> `loading` 属性会在抽屉中渲染 Skeleton。

## 代码演示 {#examples}

<demo-group>
  <demo src="./demo/basic-right.vue">基本</demo>
  <demo src="./demo/open.vue">命令式打开</demo>
  <demo src="./demo/hooks.vue">Hooks 用法</demo>
  <demo src="./demo/placement.vue">自定义位置</demo>
  <demo src="./demo/resizable.vue">可调整大小</demo>
  <demo src="./demo/loading.vue">加载中</demo>
  <demo src="./demo/extra.vue">额外操作</demo>
  <demo src="./demo/render-in-current.vue">渲染在当前容器</demo>
  <demo src="./demo/form-in-drawer.vue">抽屉内表单</demo>
  <demo src="./demo/drawer-bottom-actions.vue">底部操作区布局</demo>
  <demo src="./demo/user-profile.vue">抽屉预览</demo>
  <demo src="./demo/multi-level-drawer.vue">多层抽屉</demo>
  <demo src="./demo/size.vue">预设尺寸</demo>
  <demo src="./demo/mask.vue">遮罩</demo>
  <demo src="./demo/closable-placement.vue">关闭按钮位置</demo>
  <demo src="./demo/style-class.vue">自定义语义结构样式</demo>
</demo-group>

## API

### 属性 {#props}

通用属性参考：[通用属性](/docs/vue/common-props)

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| afterOpenChange | 切换抽屉时动画结束后的回调 | (open: boolean) => void | - | - |
| classes | 用于自定义 Drawer 组件内部各语义化结构的 class，支持对象或函数 | DrawerClassNamesType | - | - |
| closable | 是否展示关闭按钮，默认在 header 右侧；可通过 `placement: 'start'` 放到标题左侧 | boolean \| \{ closeIcon?: VueNode, disabled?: boolean, placement?: 'start' \| 'end' \} | true（placement: `'end'`） | - |
| closeIcon | 自定义关闭图标 | VueNode | - | - |
| destroyOnHidden | 关闭时销毁 Drawer 里的子元素 | boolean | false | - |
| extra | 右上角额外操作区域 | VueNode | - | - |
| forceRender | 强制预渲染 Drawer | boolean | false | - |
| getContainer | 指定 Drawer 挂载的节点，`false` 为挂载在当前位置 | string \| HTMLElement \| (() => HTMLElement) \| false | document.body | - |
| keyboard | 是否支持键盘 esc 关闭 | boolean | true | - |
| loading | 显示 Skeleton | boolean | false | - |
| mask | 遮罩效果 | MaskType | true | - |
| placement | 抽屉的方向 | `top` \| `right` \| `bottom` \| `left` | `right` | - |
| push | 多层抽屉的推开行为 | boolean \| \{ distance: string \| number \} | \{ distance: 180 \} | - |
| resizable | 是否允许拖拽调整尺寸 | boolean \| [ResizableConfig](#resizableconfig) | - | - |
| rootClass | 根容器 class | string | - | - |
| rootStyle | 根容器样式（包含遮罩） | CSSProperties | - | - |
| size | 预设尺寸，默认 `378px` 和大号 `736px`，也支持自定义数字 | 'default' \| 'large' \| number | 'default' | - |
| styles | 用于自定义 Drawer 组件内部各语义化结构的行内 style，支持对象或函数 | DrawerStylesType | - | - |
| title | 标题 | VueNode | - | - |
| open | 抽屉是否可见，支持 `v-model:open` | boolean | false | - |
| zIndex | 设置 Drawer 的 `z-index` | number | 动态分配 | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| afterOpenChange | 切换抽屉时动画结束后的回调 | (open: boolean) => void | - |
| close | 抽屉关闭回调 | (e: MouseEvent \| KeyboardEvent) => void | - |
| keydown | 键盘按下回调 | (e: KeyboardEvent) => void | - |
| keyup | 键盘抬起回调 | (e: KeyboardEvent) => void | - |
| mouseenter | 鼠标移入回调 | (e: MouseEvent) => void | - |
| mouseleave | 鼠标移出回调 | (e: MouseEvent) => void | - |
| mouseover | 鼠标移入回调 | (e: MouseEvent) => void | - |
| click | 点击回调 | (e: MouseEvent) => void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| title | 标题 | () => any | - |
| extra | 右上角额外操作 | () => any | - |
| closeIcon | 自定义关闭图标 | () => any | - |
| default | 抽屉内容 | () => any | - |

### Drawer.open() {#drawer-open}

`Drawer.open(config)` 用于命令式打开一个普通 Drawer，适合在组合式逻辑或非模板位置展示抽屉内容，同时不需要渲染 `ContextHolder` 的场景。

`config` 支持除受控 `open`、`onUpdate:open` 以外的 Drawer 属性，并额外支持 `content` 作为抽屉正文；如需指定静态 Drawer 渲染时使用的 Vue 应用上下文，也可以传入 `appContext`。静态入口默认不会继承组件树上下文；需要读取当前 `ConfigProvider` 等上下文时，请使用 `Drawer.useDrawer()`，或通过 `ConfigProvider.config({ holderRender })` 统一包裹静态浮层。

调用后返回的实例包含：

- `destroy`：关闭并销毁当前抽屉。
- `update`：更新当前抽屉，支持对象更新和函数式更新。

```ts
const drawer = Drawer.open({
  title: 'Title',
  content: 'Content',
})

drawer.update(prevConfig => ({
  ...prevConfig,
  content: 'Updated content',
}))

drawer.destroy()
```

### Drawer.useDrawer() {#drawer-usedrawer}

需要命令式打开 Drawer，同时希望读取 `ConfigProvider` 上下文时，可以使用 `Drawer.useDrawer()`。通过 hooks 创建的 Drawer 会获得 `ContextHolder` 所在位置的上下文。

```vue
<script setup lang="ts">
import { Drawer } from '@w-sue/design-web-vue'

const [drawer, ContextHolder] = Drawer.useDrawer()

function openDrawer() {
  const instance = drawer.open({
    title: 'Hook Drawer',
    content: 'Loading details...',
  })

  instance.update({
    content: 'Details loaded.',
  })
}
</script>

<template>
  <ContextHolder />
  <sue-button @click="openDrawer">
    Open
  </sue-button>
</template>
```

`drawer.open(config)` 返回：

- `destroy`：关闭并销毁当前抽屉。
- `update`：更新当前抽屉，支持对象更新和函数式更新。

也可以从 `@w-sue/design-web-vue` 直接命名导入 `useDrawer`。

## 类型 {#types}

### DrawerFuncProps {#drawerfuncprops}

`DrawerFuncProps` 支持除受控 `open`、`onUpdate:open` 以外的 Drawer 配置，并额外提供 `content` 作为抽屉正文。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| content | 命令式调用时的抽屉正文 | VueNode | - | - |

### DrawerOpenProps {#draweropenprops}

`DrawerOpenProps` 继承 `DrawerFuncProps`，并额外支持 `appContext` 以指定静态抽屉渲染时使用的 Vue 应用上下文。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| appContext | 静态抽屉使用的 Vue 应用上下文 | AppContext | - | - |

### ResizableConfig {#resizableconfig}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| onResizeStart | 开始拖拽回调 | () => void | - | - |
| onResize | 拖拽中回调 | (size: number) => void | - | - |
| onResizeEnd | 结束拖拽回调 | () => void | - | - |

## 语义化 DOM {#semantic-dom}

`body` 是抽屉的可滚动正文区，默认零内边距。表单、时间线和详情应放进内层业务容器，并用宿主项目的间距 token 设置内边距。需要通栏的内容可贴边。

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Drawer"></ComponentTokenTable>
