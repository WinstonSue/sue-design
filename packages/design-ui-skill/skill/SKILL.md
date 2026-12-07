---
name: sue-design-ui
---

# Sue Design UI Skill



## 何时使用


## 资产事实源

- 设计规范资产：`packages/design-spec/spec-assets`
- Tokens：`packages/design-spec/spec-assets/tokens.ts`
- Components：`packages/design-spec/spec-assets/components.ts`


## 子 skill 路由

- Tokens：`sue-design-ui-tokens`
  - 负责 token 键与取值资产。
- Components：`sue-design-ui-components`
  - 负责语义组件、变体、尺寸、状态和插槽约束。

## 生成约束

1. 五层结构：Meta / Token / Layout / Node / Binding。
2. 每个节点必须包含 `id`、`componentType`、`specRef`。
3. `componentType`、`variant`、`size`、`state` 必须被组件资产定义。
4. token 引用键必须能在 token 资产中解析。

## 包边界

- `@w-sue/design-spec` 只包含中立设计规范资产。
- 前端组件生成规则、Vue props 映射、事件映射放在 `@w-sue/design-web-skill`。

## Token 命名规则

- 以 `@w-sue/design-spec` 当前 token 资产声明的合法键作为 SSOT。
- 新增引用必须使用资产中声明的键（例如 `colorPrimary`、`borderRadius`、`controlHeight`、`Button.defaultBg`）。
- 全局 token 使用 camelCase；组件 token 使用 `ComponentName.tokenKey`。
- 历史本地命名（例如 `color.brand.primary`、`spacing.sm`、`radius.md`）已废弃，仅用于迁移映射提示，不应继续写入新规范。

## Foundation 使用边界

基础资产位于 `packages/design-spec/spec-assets/foundation.ts`，包括 gray、alpha、neutralPalette、radiusScale、elevation、shadow、motion、control。标准组件继续使用 alias/component token；自定义 Frame 才使用 foundation。亮/暗主题读取对应基础色阶与 alpha，暗色 alias 为 aliasTokens 合并 darkAliasTokens；不得机械反相。字体保持 14/22，中文不使用负字距。圆角、层级与 reduced-motion 规则见 tokens 子 skill。
