---
title: 更新日志
---

## 0.1.0

发布时间：2026-10-10

### Breaking Changes

- 根入口不再导出 React `Grid`。栅格请改用 `Row`、`Col` 和 `useBreakpoint`。
- `@w-sue/design-spec` 根入口改为发布编译后的 JavaScript 与声明文件，不再直接暴露 TypeScript 源文件。
- `tokens.css` 的变量名与 `token2CSSVar` 对齐，数值补上 `px`、`s` 或无单位。替换表见 `docs/reliability/tokens-css-renames.md`。
- Vue `date-picker/generate` 只保留明确的 `dayjs`、`moment`、`date-fns`、`luxon` 子路径；时间 locale 指向 `time-picker/locale`。

### 修复项

- 静态样式提取包含 DatePicker、TimePicker、Calendar 及其弹层，必需组件提取失败时构建失败。
- React Drawer 在挂载前销毁会取消挂载并清掉容器；挂载前更新保留最后一次配置。
- Vue Menu 方向键、Home、End 会同步高亮与焦点，连续按键取消过期的焦点任务。
- Vue CheckableTagGroup 把 `null` 当作受控清空，`undefined` 才是非受控。
- Vue Masonry 根节点使用合并后的 `styles.root`。
- React EditableText `level={6}` 渲染 `h6`，字号与行高和 Vue 对齐。
- React Sider 默认折叠按钮支持键盘和 `aria-expanded`；Splitter 分隔条支持方向键调整尺寸。
- `boxShadowTertiary` 的透明度改为规范中的 0.03 / 0.02 / 0.02，阴影层仍由主题动态推导。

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
