---
name: sue-design-ui
description: Sue Design 设计稿生成 skill。Use when 需要把产品意图或 design-spec 语义节点转换为 Figma 设计稿结构，并复用 @sue/design-spec 的组件、token 与设计侧渲染规则。
---

# Sue Design UI Skill

本 skill 面向设计师与设计稿生成任务。输入可以是产品意图、页面描述或已结构化的 design-spec 节点树；输出应是可落地到 Figma 的组件实例、Frame 层级、token 应用和布局策略。

`@sue/design-spec` 是设计规范事实源，本 skill 只维护设计稿生成流程与 Figma 渲染规则。

## 何时使用

- 需要根据产品意图生成 Sue Design 风格的 Figma 设计稿。
- 需要把 design-spec 的 `componentType`、variant、size、state 映射为 Figma 组件或 Frame。
- 需要查询设计 token、语义组件约束或 Figma 渲染策略。

## 资产事实源

- 设计规范资产：`packages/design-spec/spec-assets`
- Tokens：`packages/design-spec/spec-assets/tokens.ts`
- Components：`packages/design-spec/spec-assets/components.ts`
- Figma Render Rules：`packages/design-ui-skill/skill-assets/figma-render-rules.ts`

新增或修改组件/Token 规范时只改 `@sue/design-spec`；新增或修改 Figma 生成策略时只改 `@sue/design-ui-skill`。

## 子 skill 路由

- Tokens：`sue-design-ui-tokens`
  - 负责 token 键与取值资产。
- Components：`sue-design-ui-components`
  - 负责语义组件、变体、尺寸、状态和插槽约束。
- Figma Render Rules：`sue-design-ui-figma-render-rules`
  - 负责 design-spec 节点到 Figma 的渲染策略与降级规则。

## 生成约束

1. 五层结构：Meta / Token / Layout / Node / Binding。
2. 每个节点必须包含 `id`、`componentType`、`specRef`。
3. `componentType`、`variant`、`size`、`state` 必须被组件资产定义。
4. token 引用键必须能在 token 资产中解析。
5. 只有 Figma 渲染层可以处理实例化、Frame、Auto Layout 和降级匹配。

## 包边界

- `@sue/design-spec` 只包含中立设计规范资产。
- `@sue/design-ui-skill` 只包含设计稿生成流程与 Figma 规则。
- 前端组件生成规则、Vue props 映射、事件映射放在 `@sue/design-web-skill`。

## Token 命名规则

- 以 `@sue/design-spec` 当前 token 资产声明的合法键作为 SSOT。
- 新增引用必须使用资产中声明的键（例如 `colorPrimary`、`borderRadius`、`controlHeight`、`Button.defaultBg`）。
- 全局 token 使用 camelCase；组件 token 使用 `ComponentName.tokenKey`。
- 历史本地命名（例如 `color.brand.primary`、`spacing.sm`、`radius.md`）已废弃，仅用于迁移映射提示，不应继续写入新规范。

## Foundation 使用边界

基础资产位于 `packages/design-spec/spec-assets/foundation.ts`，包括 gray、alpha、neutralPalette、radiusScale、elevation、shadow、motion、control。标准组件继续使用 alias/component token；自定义 Frame 才使用 foundation。亮/暗主题读取对应基础色阶与 alpha，暗色 alias 为 aliasTokens 合并 darkAliasTokens；不得机械反相。字体保持 14/22，中文不使用负字距。圆角、层级与 reduced-motion 规则见 tokens 子 skill。
