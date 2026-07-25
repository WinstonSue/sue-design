---
name: ylib-design-ui-figma-render-rules
description: 维护 design-spec 到 Figma 的渲染规则资产，定义语义组件的实例化策略、子布局策略和降级行为。Use when 需要根据 design-spec 生成设计稿、或调整 Figma 渲染策略。
---

# Ylib Design UI Figma Render Rules

## 何时使用

- 需要把 design-spec 节点映射为 Figma 组件实例或 Frame。
- 需要调整 `renderMode`、`childLayout`、`fallbackToNameMatch` 等渲染策略。
- 需要保证新增语义组件在 Figma 端有可执行规则。

## 输入与输出

- 输入：design-spec 的语义组件节点（`componentType`）。
- 输出：每类组件对应的 Figma 渲染规则资产对象。

## 资产事实源

- Figma 渲染规则资产：`packages/design-ui-skill/skill-assets/figma-render-rules.ts`
- 每条规则的 `componentType` 必须能在 `packages/design-spec/spec-assets/components.ts` 中解析。

## 硬约束

- 每个受支持的 `componentType` 都应在规则资产中有对应项。
- 规则修改必须保持 TS 源资产可导入、可展开。
- `defaultVariant` 必须与组件规范中的合法变体保持一致。

## 维护命令

- 运行 `pnpm --filter @ylib/design-ui-skill run skill:validate` 校验渲染规则覆盖组件资产且默认变体合法。
