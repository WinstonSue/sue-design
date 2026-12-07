# @w-sue/design-web-vue

公司内部 Vue3 组件源码包，作为 `@w-sue/design-web-vue` 的统一组件库入口维护。

## 项目定位

- 维护 Sue Design Web 侧基础组件源码。
- 对外保持统一入口 `@w-sue/design-web-vue`。
- 当前不拆分 `@w-sue/design-web-vue/core` 或 `@w-sue/design-web-vue/extended` 子路径。
- 场景侧最佳实现由 `@w-sue/design-web-scenarios` 承载。

## 分层说明

`design-web` 分为基础组件和场景组件两层。基础组件包含 `core`、`extended`；场景组件统一由 `scenarios` 承载。`extended` 用于表达低频但稳定、可复用的扩展基础能力。

| 分类 | 定位 | 四维规则 | 交付方式 |
|------|------|----------|----------|
| `core` | 核心基础组件 | 高频、高稳定、高复用、低复杂度 | 传统组件库 |
| `extended` | 扩展基础组件 | 低频、高稳定、高复用、低复杂度 | 传统组件库 |

首版分类覆盖 `src/components.ts` 的真实公共组件导出。`@w-sue/design-web-vue` 当前仍是统一组件库入口，暂未拆分 `@w-sue/design-web-vue/core` 或 `@w-sue/design-web-vue/extended` 子路径；`core` 和 `extended` 先作为组件定位与生成侧分类使用。

## 组件清单

core 组件清单（高频）：`Button`, `Tooltip`, `Select`, `SelectOption`, `Radio`, `Input`, `RadioGroup`, `Form`, `Table`, `Checkbox`, `Popover`, `InputNumber`, `Menu`, `Divider`, `Dropdown`, `Switch`, `Tag`, `Col`, `Spin`, `Alert`, `Tabs`, `TabPane`, `DatePicker`, `Empty`, `Row`, `Card`, `Tree`。

extended 组件清单（低频）：`Affix`, `Anchor`, `App`, `AutoComplete`, `AutoCompleteOption`, `Avatar`, `AvatarGroup`, `BackTop`, `Badge`, `BadgeRibbon`, `BorderBeam`, `Breadcrumb`, `BreadcrumbItem`, `BreadcrumbSeparator`, `Calendar`, `CardGrid`, `CardMeta`, `Carousel`, `Cascader`, `CascaderPanel`, `CheckableTag`, `CheckableTagGroup`, `CheckboxGroup`, `Collapse`, `CollapsePanel`, `ColorPicker`, `ConfigProvider`, `DateMonthPicker`, `DateQuarterPicker`, `DateRangePicker`, `DateWeekPicker`, `DateYearPicker`, `Descriptions`, `DescriptionsItem`, `DirectoryTree`, `Drawer`, `EditableParagraph`, `EditableText`, `Flex`, `FloatButton`, `FloatButtonGroup`, `FormItem`, `Image`, `ImagePreviewGroup`, `InputGroup`, `InputOTP`, `InputPassword`, `InputSearch`, `Layout`, `LayoutContent`, `LayoutFooter`, `LayoutHeader`, `LayoutSider`, `Masonry`, `Mentions`, `MentionsOption`, `MenuDivider`, `MenuItem`, `MenuItemGroup`, `message`, `Modal`, `notification`, `Pagination`, `Popconfirm`, `Progress`, `QRCode`, `RadioButton`, `Rate`, `Segmented`, `SelectOptGroup`, `Skeleton`, `SkeletonAvatar`, `SkeletonButton`, `SkeletonImage`, `SkeletonInput`, `SkeletonNode`, `Slider`, `Space`, `SpaceAddon`, `SpaceCompact`, `Splitter`, `SplitterPanel`, `Statistic`, `StatisticTimer`, `SubMenu`, `TableColumn`, `TableColumnGroup`, `TableSummary`, `TableSummaryCell`, `TableSummaryRow`, `TextArea`, `Timeline`, `TimelineItem`, `TimePicker`, `TimeRangePicker`, `Tour`, `Transfer`, `TreeSelect`, `UniqueProvider`, `Upload`, `UploadDragger`, `Watermark`。

`useConfig`, `useLayoutSider`, `useMessage`, `useModal`, `useNotification` 等 hook 不纳入组件清单。

## 安装

```bash
npm install @w-sue/design-web-vue @w-sue/design-spec --save
```

pnpm / yarn / bun 同样需要同时安装 `@w-sue/design-spec`，以便按官方路径引入 `reset.css`。

## 样式接入

运行时 CSS-in-JS 是默认来源。`dist/sue.css` 是全量静态抽取（含日期、时间、日历），发布时已经包在 `@layer sue` 里。`zeroRuntime: true` 时引入它，运行时不再注入。不要写成 `@import ".../sue.css" layer(sue)`，否则会嵌套成 `sue.sue`。

```ts
import '@w-sue/design-spec/reset.css'
// zeroRuntime 时额外引入（文件内已是 @layer sue）：
import '@w-sue/design-web-vue/dist/sue.css'
```

与 Tailwind v4 一起用时，先声明层顺序。`sue` 在 `base` 之后、`utilities` 之前：

```css
@layer theme, base, reset, sue, components, utilities;

@import "tailwindcss";
@import "@w-sue/design-spec/reset.css" layer(reset);
@import "@w-sue/design-web-vue/dist/sue.css";
```

`StyleProvider` 的 `layer` 是布尔开关，运行时样式此时才进入 `@layer sue`。层顺序必须写在任何 `@layer sue` 之前，包括 SSR 注入的样式。

- `reset` / seed token SSOT：`@w-sue/design-spec`
- 全量组件 CSS：`pnpm run build:style` → `dist/sue.css`（不再提供 `antd.css` / `dist/reset.css`）
- 详见仓库根目录 [docs/style-architecture.md](../../docs/style-architecture.md)

### Breaking（相对旧接入）

- `@w-sue/design-web-vue/dist/antd.css` → `@w-sue/design-web-vue/dist/sue.css`
- `@w-sue/design-web-vue/dist/reset.css` → `@w-sue/design-spec/reset.css`

## 常用命令

```bash
pnpm --filter @w-sue/design-web-vue run build
pnpm --filter @w-sue/design-web-vue run build:style
pnpm --filter @w-sue/design-web-vue test
```
