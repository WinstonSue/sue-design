---
name: ylib-design-ui-tokens
description: 维护和校验 Ylib Design 的设计 token 规范资产，定义合法 token 键与取值。Use when 需要解析 token 引用、检查 token 合法性、或更新设计系统 token。
---

# Ylib Design UI Tokens

## 何时使用

- 需要校验 design-spec 节点或设计稿生成过程中的 token 引用键是否存在。
- 需要新增或调整全局 token（seedTokens / aliasTokens）与组件 token。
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

- 运行 `pnpm --filter @ylib/design-spec run design-spec:validate` 校验 token 引用与资产结构。
