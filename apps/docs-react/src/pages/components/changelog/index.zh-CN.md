---
title: 更新日志
---
> 本文档对齐 `@w-sue/design-web-vue` 变更节奏；React 包为 `@w-sue/design-web-react`。


## Unreleased

### Breaking Changes

- 移除 `Steps` 标准组件及相关导出、全局组件声明、`ConfigProvider.steps` 和 `theme.components.Steps` 配置；步骤流程生成指引迁移到 `@w-sue/design-web-scenarios` 的 `step` 场景。

## V1.3.3

发布时间：2026-06-03

### 功能更新

- 文档站新增调试示例展示开关，生产环境默认隐藏调试示例。

### 修复项

- 修复 Tooltip / Popover 箭头阴影叠加问题。
- 修复 Checkbox 触屏设备悬浮边框残留问题。
- 修复 Modal 在 `confirmLoading` 状态下的底部按钮对齐问题。
- 修复 Select、DatePicker、Empty、Tree、Table、Descriptions、Tabs 等组件样式与交互细节问题。
- 修复 Menu 的 `itemData` 属性泄漏到 DOM 的问题。

### 依赖与同步

- 同步上游样式与交互修复批次。
- 更新 `@v-c/*` 相关依赖到同步版本。
