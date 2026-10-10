# 更新日志

> 本文档对齐 `@sue/design-web-vue` 变更节奏；React 包为 `@sue/design-web-react`。


## 0.1.0

发布时间：2026-10-10

### Breaking Changes

- 根入口移除 `Grid`。请改用 `Row`、`Col` 和 `useBreakpoint`。`SueIcon` 仍是 Vue 与 React 的共享导出。
- `tokens.css` 变量名与单位见 `docs/reliability/tokens-css-renames.md`。
- `@sue/design-spec` 根入口发布编译产物。

### 修复项

- 静态 CSS 恢复 DatePicker、TimePicker、Calendar 及弹层；必需组件提取失败会中断构建。
- Drawer 提前销毁不再留下容器或遮罩。
- EditableText `level={6}` 输出 `h6`。
- Sider 默认折叠控件可键盘操作，Splitter 分隔条可用方向键调整尺寸。
- `boxShadowTertiary` 与规范对齐，自定义主色和暗色主题仍走动态推导。

## Unreleased

### Breaking Changes

- 移除 `Steps` 标准组件及相关导出、全局组件声明、`ConfigProvider.steps` 和 `theme.components.Steps` 配置；步骤流程生成指引迁移到 `@sue/design-web-scenarios` 的 `step` 场景。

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
