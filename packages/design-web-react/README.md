# @w-sue/design-web-react

公司内部 React 组件源码包，作为 `@w-sue/design-web-react` 的统一组件库入口维护。

与 Vue 包 [`@w-sue/design-web-vue`](../design-web-vue) 对齐：同一套公共导出、ConfigProvider、`sue` 前缀与 Sue 扩展 API。对照矩阵见 [`scripts/parity/vue-value-exports.ts`](./scripts/parity/vue-value-exports.ts)。

## 项目定位

- 维护 Sue Design Web 侧 React 基础组件源码。
- 对外保持统一入口 `@w-sue/design-web-react`。
- 当前不拆分 `core` / `extended` 子路径。
- 文档与示例见 monorepo 内 [`apps/docs-react`](../../apps/docs-react)（与 Vue 侧 [`apps/docs-vue`](../../apps/docs-vue) 并列）。

## 分层说明

与 Vue 包一致：`core`（高频基础）与 `extended`（低频扩展基础）。分类用于定位与生成侧，不作为导入子路径。

core（高频）：`Button`, `Tooltip`, `Select`, `Radio`, `Input`, `Form`, `Table`, `Checkbox`, `Popover`, `InputNumber`, `Menu`, `Divider`, `Dropdown`, `Switch`, `Tag`, `Col`, `Spin`, `Alert`, `Tabs`, `DatePicker`, `Empty`, `Row`, `Card`, `Tree`。

extended 另含 Sue 扩展：`EditableText`, `EditableParagraph`, `ButtonGroup.Confirm`, `ButtonLoading`, `BorderBeam`, `Masonry` 等（完整清单以 Vue README / `scripts/parity/vue-value-exports.ts` 为准）。

**不对外导出**（相对上游 antd）：`Grid`（公开 API 是 `Row` / `Col` / `useBreakpoint`）。`List` / `Result` 已移除；`Steps` 仅作为 Timeline 内部实现；`Typography` 仅作为 EditableText 内部实现。

## 安装

```bash
npm install @w-sue/design-web-react @w-sue/design-spec --save
```

pnpm / yarn / bun 同样需要同时安装 `@w-sue/design-spec`，以便按官方路径引入 `reset.css`。

## 样式接入

运行时 CSS-in-JS 是默认来源，覆盖全部组件（含 DatePicker、TimePicker、Calendar）。`dist/sue.css` 是另一份静态抽取，发布时已经包在 `@layer sue` 里，`hashed` 为 false，并且不含日期、时间、日历（Node 下 `@rc-component/picker` 的 ESM 导出会断）。

```ts
import '@w-sue/design-spec/reset.css'
```

三种接法：

- 只跑运行时：不要引入 `sue.css`。日期、时间、日历都有样式。
- `zeroRuntime: true` 时再引入 `sue.css`。运行时不再注入，日期、时间、日历没有样式。
- 两份一起加载（True North 当前如此）：不是 zeroRuntime。日期、时间、日历只靠运行时，其余组件静态文件和运行时各有一份。未开 `StyleProvider layer` 时，未分层的运行时样式权重大于 `@layer sue`，`sue.css` 盖不住已挂载组件，也补不上这三个组件。开了 `layer` 之后两边都在 `sue` 里，同优先级时后出现的规则生效，非日期组件仍然是重复 CSS。

```ts
import { ConfigProvider, StyleProvider } from '@w-sue/design-web-react'
import '@w-sue/design-web-react/dist/sue.css'
```

与 Tailwind v4 一起用时，先声明层顺序，再引入。`sue.css` 不要再加 `layer()`，否则会嵌套成 `sue.sue`：

```css
@layer theme, base, reset, sue, components, utilities;

@import "tailwindcss";
@import "@w-sue/design-spec/reset.css" layer(reset);
@import "@w-sue/design-web-react/dist/sue.css";
```

```tsx
<StyleProvider layer>
  <ConfigProvider>{children}</ConfigProvider>
</StyleProvider>
```

`layer` 是布尔开关，层名固定为 `sue`。子树里必须有 `ConfigProvider`，图标重置样式才会进同一层。这段 `@layer` 顺序要出现在任何 `@layer sue` 之前，包括 SSR 注入的运行时样式。

- `reset` / seed token SSOT：`@w-sue/design-spec`
- 静态组件 CSS：`pnpm run build:style` → `dist/sue.css`
- 不再提供 `dist/reset.css`
- 详见 [docs/style-architecture.md](../../docs/style-architecture.md)

## 常用命令

```bash
pnpm --filter @w-sue/design-web-react run build
pnpm --filter @w-sue/design-web-react run build:style
pnpm --filter @w-sue/design-web-react test
pnpm --filter docs-react dev
```

导出门禁：

```bash
pnpm --filter @w-sue/design-web-react exec vitest run tests/parity-exports.test.ts
```

## 使用

```tsx
import { Button, ButtonGroup, ConfigProvider, EditableText } from '@w-sue/design-web-react'
import zhCN from '@w-sue/design-web-react/locale/zh_CN'

export default () => (
  <ConfigProvider locale={zhCN}>
    <Button type="primary">OK</Button>
    <ButtonGroup.Confirm onConfirm={async () => {}} />
    <EditableText editable>text</EditableText>
  </ConfigProvider>
)
```

默认样式前缀为 `sue`（与 Vue 包 `@w-sue/design-web-vue` 一致）。
