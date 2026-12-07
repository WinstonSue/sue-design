---
name: sue-design-ui-tokens
description: 维护和校验 Sue Design 的设计 token 规范资产，定义合法 token 键与取值。Use when 需要解析 token 引用、检查 token 合法性、或更新设计系统 token。
---

# Sue Design UI Tokens

## 何时使用

- 需要校验 design-spec 节点或设计稿生成过程中的 token 引用键是否存在。
- 需要新增或调整全局 token（seedTokens / aliasTokens / darkAliasTokens / foundation）与组件 token。
- 需要给下游生成器提供可解析的 token 资产输入。

## 输入与输出

- 输入：design-spec 文档中的 token 引用键（例如 `colorPrimary` 或 `Button.defaultBg`）。
- 输出：可解析的 token 资产对象与明确的合法键集合。

## 资产事实源

- Token 资产文件：`packages/design-spec/spec-assets/tokens.ts`
- 全局 token 位于 `seedTokens` 和 `aliasTokens`。
- 组件 token 位于 `componentTokens`，引用格式为 `ComponentName.tokenKey`。

## 硬约束

- 仅允许引用 `tokens.ts` 中声明的 token 键。
- token 修改必须保持 TS 源资产可导入、可展开。
- SSOT 使用当前资产声明的 token key 命名：全局 token 为 camelCase，组件 token 为 `ComponentName.tokenKey`。

## 维护命令

- 运行 `pnpm --filter @w-sue/design-spec run design-spec:validate` 校验 token 引用与资产结构。

## Foundation 与明暗主题

- `packages/design-spec/spec-assets/foundation.ts` 是基础数值的事实源，由 `tokens.foundation` 和包根 `foundation` 导出。
- `gray.light` / `gray.dark`：相同的 25 个阶梯键（0–1000）。`alpha.base.light` 为 #0d0d0d，dark 为 #fff；`alpha.steps` 为 0–70% 的无单位比例。
- `neutralPalette.light` / `.dark` 保存运行时的基色、百分比和 alpha 派生参数；不要用固定灰阶代替自定义 seed 的派生。
- `radiusScale`：2/4/6/8/10/12/16/20/24/full；`elevation` 层包含 role、offset 和 light/dark alpha；`shadow` 组合只引用 elevation 层。
- `motion` 包含 enter/exit/move 曲线与 basic 150ms、relaxed 300ms；`control.size` / `.icon` 供 Frame 与设计工具使用，组件高度仍为 28/32/36。
- 标准组件使用 alias/component token；自定义 Frame 使用 foundation，例如 `foundation.gray.dark[100]`、`foundation.radiusScale.md`。Foundation 路径属于基础资产路径，不是新增的运行时 token 名称。
- 暗色语义值读取 `{ ...tokens.aliasTokens, ...tokens.darkAliasTokens }`。CSS 使用 `[data-theme="dark"]`，必须与运行时 darkAlgorithm 配套。
- 中文不使用负字距；按 prefers-reduced-motion 关闭非必要动效；同心圆角按外圆角减内边距计算。
- 修改后运行 generate:web-seed、generate:design-md，再运行 design-spec:validate 以及 React/Vue 的 spec-contract 测试。
