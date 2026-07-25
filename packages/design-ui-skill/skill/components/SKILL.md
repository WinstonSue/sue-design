---
name: ylib-design-ui-components
description: Ylib Design 设计稿生成中的组件规范入口。Use when 需要查询 @ylib/design-spec 的 componentType、variant、size、state、slotSchema、props 与 tokenUsage。
---

# Ylib Design UI Components

本入口负责在设计稿生成过程中查询组件层协议边界与组件资产索引。
所有组件规范均以 `packages/design-spec/spec-assets/components.ts` 的 TS 源资产形式维护，通过 `defineComponent` 与 presets 展开为完整组件对象（SSOT）。

## 何时使用

- 需要校验组件节点的通用字段完整性与合法性。
- 需要查询某个 `componentType` 的规范定义、枚举值、slot 与 props 约束。
- 需要维护组件 tokenUsage 与 token 资产的一致性。

## 路由规则

- 组件资产命名规则：`components.{ComponentName}`（例如 `components.Button`、`components.Pagination`）。
- 路由规则：根据 `componentType` 通过 `components[componentType]` 或 `getComponentSpec(componentType)` 解析。
- 本目录不再维护组件级 Markdown 配置入口。

## 组件索引

`Alert`、`Anchor`、`AutoComplete`、`Avatar`、`Badge`、`Breadcrumb`、`Button`、`Calendar`、`Card`、`Carousel`、`Cascader`、`Checkbox`、`Collapse`、`ColorPicker`、`DatePicker`、`Descriptions`、`Divider`、`Drawer`、`Dropdown`、`EditableText`、`Empty`、`Flex`、`FloatButton`、`Form`、`Grid`、`Icon`、`Image`、`Input`、`InputNumber`、`Layout`、`List`、`Masonry`、`Mentions`、`Menu`、`Message`、`Modal`、`Notification`、`Pagination`、`Popconfirm`、`Popover`、`Progress`、`QRCode`、`Radio`、`Rate`、`Segmented`、`Select`、`Skeleton`、`Slider`、`Space`、`Spin`、`Splitter`、`Statistic`、`Switch`、`Table`、`Tabs`、`Tag`、`TimePicker`、`Timeline`、`Tooltip`、`Tour`、`Transfer`、`Tree`、`TreeSelect`、`Upload`、`Watermark`

## 共享协议约束

1. 每个组件节点必须包含 `id`、`componentType`、`specRef`。
2. `componentType` / `variant` / `size` / `state` 必须能在展开后的组件资产对象中解析。
3. `slotSchema` 仅描述语义映射（`kind`、`targetNodeName`、`sourcePath`），不携带框架渲染实现。
4. `props` 仅定义可校验语义字段，不定义业务流程或后端协议。
5. `tokenUsage` 引用必须使用可解析 token key，并与 token 资产一致。
6. API 型或行为型组件仅声明语义参数/语义事件，实际调用方式由运行时层处理。

## 组件资产字段约定

- `componentType`：组件资产唯一定位字段；design-spec 节点、TS 资产索引和 Figma 组件名称匹配均使用该值。
- `variantSchema`：变体维度映射（例如 `Type`、`Size`、`State`、`Mode`）。
- `variants` / `sizes` / `states`：可枚举值白名单。
- `slotSchema`：插槽语义映射定义。
- `tokenUsage`：组件关键视觉 token 引用建议。
- `props`：组件语义属性白名单。

## 维护原则

- `components.ts` 中的每个 `defineComponent` 条目是对应组件的唯一事实源（SSOT）。
- 新增组件时直接在 `packages/design-spec/spec-assets/components.ts` 增加同名条目，并更新本索引。
- 不在组件规范层写框架专有细节（如 Vue 指令、React Hook、DOM 属性实现）。
- 禁止写入前端生成映射字段，例如组件实现 ID、标签名、prop 映射或事件映射。
- 运行 `pnpm --filter @ylib/design-spec run design-spec:validate` 校验组件资产与 tokenUsage。
