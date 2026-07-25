# Component Usage Share By Project

Project totals after filtering AntD *Item rows: component-usage 14825, control-center 1646, finance 2834.

Filtered AntD *Item usage: component-usage 2149, control-center 341, finance 327.

口径：去掉 Source 后按 `Category + Component` 聚合；Common 下同名 Component 视为同一组件。已过滤 AntD 中以 `Item` 结尾的子组件行，且不回填父组件计数。每个项目占比 = 该组件在当前项目使用次数 / 过滤后的当前项目所有组件使用次数。

design-web 标记：AntD 组件按 `packages/design-web/src/components.ts` 的同名导出判断，Common 组件标记为 `N/A`。

排序：先展示跨项目复用组件（`project_count > 1`），再展示单项目独有组件（`project_count = 1`）；每段内部按三项目合计使用次数降序。

## 跨项目复用组件（project_count > 1）

| # | Category | Component | Total | component-usage | control-center | finance | project_count | design-web |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 1 | AntD | Button | 3574 | 2605 / 17.57% | 249 / 15.13% | 720 / 25.41% | 3 | implemented |
| 2 | AntD | Tooltip | 1417 | 1142 / 7.70% | 47 / 2.86% | 228 / 8.05% | 3 | implemented |
| 3 | AntD | Select | 1224 | 872 / 5.88% | 221 / 13.43% | 131 / 4.62% | 3 | implemented |
| 4 | AntD | SelectOption | 1106 | 793 / 5.35% | 194 / 11.79% | 119 / 4.20% | 3 | implemented |
| 5 | AntD | Radio | 1014 | 697 / 4.70% | 70 / 4.25% | 247 / 8.72% | 3 | implemented |
| 6 | AntD | Input | 1009 | 758 / 5.11% | 155 / 9.42% | 96 / 3.39% | 3 | implemented |
| 7 | Common | openModal | 916 | 727 / 4.90% | 0 / 0.00% | 189 / 6.67% | 2 | N/A |
| 8 | Common | FlexibleContainer | 650 | 456 / 3.08% | 52 / 3.16% | 142 / 5.01% | 3 | N/A |
| 9 | AntD | RadioGroup | 532 | 376 / 2.54% | 34 / 2.07% | 122 / 4.30% | 3 | implemented |
| 10 | AntD | Form | 520 | 380 / 2.56% | 72 / 4.37% | 68 / 2.40% | 3 | implemented |
| 11 | AntD | Table | 481 | 351 / 2.37% | 54 / 3.28% | 76 / 2.68% | 3 | implemented |
| 12 | Common | openDrawer | 472 | 442 / 2.98% | 0 / 0.00% | 30 / 1.06% | 2 | N/A |
| 13 | AntD | Checkbox | 441 | 378 / 2.55% | 7 / 0.43% | 56 / 1.98% | 3 | implemented |
| 14 | AntD | Popover | 372 | 300 / 2.02% | 17 / 1.03% | 55 / 1.94% | 3 | implemented |
| 15 | AntD | InputNumber | 350 | 228 / 1.54% | 17 / 1.03% | 105 / 3.71% | 3 | implemented |
| 16 | AntD | Menu | 342 | 301 / 2.03% | 24 / 1.46% | 17 / 0.60% | 3 | implemented |
| 17 | AntD | Divider | 245 | 220 / 1.48% | 11 / 0.67% | 14 / 0.49% | 3 | implemented |
| 18 | AntD | Dropdown | 245 | 222 / 1.50% | 15 / 0.91% | 8 / 0.28% | 3 | implemented |
| 19 | Common | SelectWithLabel | 222 | 106 / 0.72% | 116 / 7.05% | 0 / 0.00% | 2 | N/A |
| 20 | AntD | Switch | 194 | 166 / 1.12% | 17 / 1.03% | 11 / 0.39% | 3 | implemented |
| 21 | AntD | Tag | 188 | 164 / 1.11% | 24 / 1.46% | 0 / 0.00% | 2 | implemented |
| 22 | AntD | Col | 169 | 106 / 0.72% | 55 / 3.34% | 8 / 0.28% | 3 | implemented |
| 23 | AntD | Spin | 134 | 115 / 0.78% | 4 / 0.24% | 15 / 0.53% | 3 | implemented |
| 24 | AntD | Alert | 132 | 107 / 0.72% | 0 / 0.00% | 25 / 0.88% | 2 | implemented |
| 25 | Common | ElementNetworkStatus | 115 | 113 / 0.76% | 0 / 0.00% | 2 / 0.07% | 2 | N/A |
| 26 | AntD | TabsTabPane | 111 | 85 / 0.57% | 22 / 1.34% | 4 / 0.14% | 3 | missing |
| 27 | AntD | Tabs | 107 | 90 / 0.61% | 11 / 0.67% | 6 / 0.21% | 3 | implemented |
| 28 | AntD | TabPane | 102 | 91 / 0.61% | 6 / 0.36% | 5 / 0.18% | 3 | implemented |
| 29 | Common | DrawerFooterButton | 91 | 90 / 0.61% | 0 / 0.00% | 1 / 0.04% | 2 | N/A |
| 30 | AntD | DatePicker | 87 | 50 / 0.34% | 7 / 0.43% | 30 / 1.06% | 3 | implemented |
| 31 | AntD | RadioButton | 80 | 67 / 0.45% | 5 / 0.30% | 8 / 0.28% | 3 | implemented |
| 32 | AntD | CollapsePanel | 75 | 61 / 0.41% | 0 / 0.00% | 14 / 0.49% | 2 | implemented |
| 33 | AntD | Empty | 75 | 69 / 0.47% | 0 / 0.00% | 6 / 0.21% | 2 | implemented |
| 34 | AntD | Collapse | 70 | 56 / 0.38% | 0 / 0.00% | 14 / 0.49% | 2 | implemented |
| 35 | Common | ObjectTypeIcon | 69 | 67 / 0.45% | 0 / 0.00% | 2 / 0.07% | 2 | N/A |
| 36 | AntD | RangePicker | 68 | 52 / 0.35% | 3 / 0.18% | 13 / 0.46% | 3 | missing |
| 37 | AntD | Row | 65 | 54 / 0.36% | 10 / 0.61% | 1 / 0.04% | 3 | implemented |
| 38 | AntD | Textarea | 64 | 56 / 0.38% | 7 / 0.43% | 1 / 0.04% | 3 | missing |
| 39 | AntD | InputGroup | 55 | 36 / 0.24% | 2 / 0.12% | 17 / 0.60% | 3 | implemented |
| 40 | Common | BaseTag | 52 | 45 / 0.30% | 0 / 0.00% | 7 / 0.25% | 2 | N/A |
| 41 | AntD | SubMenu | 51 | 50 / 0.34% | 0 / 0.00% | 1 / 0.04% | 2 | implemented |
| 42 | AntD | Card | 41 | 40 / 0.27% | 0 / 0.00% | 1 / 0.04% | 2 | implemented |
| 43 | AntD | InputPassword | 41 | 28 / 0.19% | 7 / 0.43% | 6 / 0.21% | 3 | implemented |
| 44 | AntD | Popconfirm | 40 | 30 / 0.20% | 3 / 0.18% | 7 / 0.25% | 3 | implemented |
| 45 | Common | TextEllipsis | 40 | 32 / 0.22% | 0 / 0.00% | 8 / 0.28% | 2 | N/A |
| 46 | AntD | MenuDivider | 39 | 37 / 0.25% | 2 / 0.12% | 0 / 0.00% | 2 | implemented |
| 47 | Common | EditableText | 38 | 37 / 0.25% | 0 / 0.00% | 1 / 0.04% | 2 | N/A |
| 48 | AntD | Tree | 37 | 30 / 0.20% | 1 / 0.06% | 6 / 0.21% | 3 | implemented |
| 49 | AntD | DatePickerRangePicker | 35 | 18 / 0.12% | 7 / 0.43% | 10 / 0.35% | 3 | missing |
| 50 | Common | ModalFooterButton | 35 | 25 / 0.17% | 0 / 0.00% | 10 / 0.35% | 2 | N/A |
| 51 | AntD | SelectOptGroup | 34 | 25 / 0.17% | 1 / 0.06% | 8 / 0.28% | 3 | implemented |
| 52 | Common | FieldTypeIcon | 34 | 27 / 0.18% | 0 / 0.00% | 7 / 0.25% | 2 | N/A |
| 53 | AntD | Badge | 32 | 23 / 0.16% | 0 / 0.00% | 9 / 0.32% | 2 | implemented |
| 54 | AntD | UploadDragger | 30 | 21 / 0.14% | 1 / 0.06% | 8 / 0.28% | 3 | implemented |
| 55 | AntD | Modal | 28 | 26 / 0.18% | 1 / 0.06% | 1 / 0.04% | 3 | implemented |
| 56 | AntD | Pagination | 28 | 27 / 0.18% | 0 / 0.00% | 1 / 0.04% | 2 | implemented |
| 57 | AntD | CheckboxGroup | 27 | 21 / 0.14% | 0 / 0.00% | 6 / 0.21% | 2 | implemented |
| 58 | AntD | Cascader | 26 | 15 / 0.10% | 1 / 0.06% | 10 / 0.35% | 3 | implemented |
| 59 | AntD | Upload | 24 | 18 / 0.12% | 4 / 0.24% | 2 / 0.07% | 3 | implemented |
| 60 | Common | GeneratedIconDisplay | 24 | 22 / 0.15% | 0 / 0.00% | 2 / 0.07% | 2 | N/A |
| 61 | Common | eventBus | 23 | 13 / 0.09% | 0 / 0.00% | 10 / 0.35% | 2 | N/A |
| 62 | Common | LightInput | 21 | 11 / 0.07% | 0 / 0.00% | 10 / 0.35% | 2 | N/A |
| 63 | AntD | Image | 20 | 17 / 0.11% | 1 / 0.06% | 2 / 0.07% | 3 | implemented |
| 64 | AntD | InputTextArea | 20 | 12 / 0.08% | 7 / 0.43% | 1 / 0.04% | 3 | missing |
| 65 | AntD | Breadcrumb | 19 | 15 / 0.10% | 3 / 0.18% | 1 / 0.04% | 3 | implemented |
| 66 | AntD | TreeSelect | 18 | 12 / 0.08% | 1 / 0.06% | 5 / 0.18% | 3 | implemented |
| 67 | AntD | ConfigProvider | 17 | 13 / 0.09% | 3 / 0.18% | 1 / 0.04% | 3 | implemented |
| 68 | AntD | MenuSubMenu | 17 | 15 / 0.10% | 2 / 0.12% | 0 / 0.00% | 2 | missing |
| 69 | Common | DrawerCloseType | 17 | 8 / 0.05% | 0 / 0.00% | 9 / 0.32% | 2 | N/A |
| 70 | AntD | TypographyLink | 14 | 10 / 0.07% | 0 / 0.00% | 4 / 0.14% | 2 | implemented |
| 71 | AntD | Slider | 13 | 7 / 0.05% | 5 / 0.30% | 1 / 0.04% | 3 | implemented |
| 72 | Common | TableBatchAction | 13 | 3 / 0.02% | 10 / 0.61% | 0 / 0.00% | 2 | N/A |
| 73 | AntD | TimePicker | 10 | 7 / 0.05% | 3 / 0.18% | 0 / 0.00% | 2 | implemented |
| 74 | AntD | Progress | 9 | 5 / 0.03% | 4 / 0.24% | 0 / 0.00% | 2 | implemented |
| 75 | AntD | Drawer | 7 | 5 / 0.03% | 1 / 0.06% | 1 / 0.04% | 3 | implemented |
| 76 | Common | ModalCloseType | 7 | 4 / 0.03% | 0 / 0.00% | 3 / 0.11% | 2 | N/A |
| 77 | Common | useDatePicker | 7 | 5 / 0.03% | 0 / 0.00% | 2 / 0.07% | 2 | N/A |
| 78 | Common | usePicker | 7 | 5 / 0.03% | 0 / 0.00% | 2 / 0.07% | 2 | N/A |
| 79 | Common | ChartTypeIcon | 6 | 5 / 0.03% | 0 / 0.00% | 1 / 0.04% | 2 | N/A |
| 80 | AntD | VcSelect | 5 | 3 / 0.02% | 0 / 0.00% | 2 / 0.07% | 2 | missing |
| 81 | Common | getPickerModeAndFormat | 5 | 3 / 0.02% | 0 / 0.00% | 2 / 0.07% | 2 | N/A |
| 82 | Common | HighlightText | 4 | 2 / 0.01% | 0 / 0.00% | 2 / 0.07% | 2 | N/A |
| 83 | Common | ProvideDrawer | 4 | 3 / 0.02% | 0 / 0.00% | 1 / 0.04% | 2 | N/A |
| 84 | Common | ProvideModal | 4 | 3 / 0.02% | 0 / 0.00% | 1 / 0.04% | 2 | N/A |
| 85 | Common | useProvideModalContext | 4 | 2 / 0.01% | 0 / 0.00% | 2 / 0.07% | 2 | N/A |
| 86 | Common | Container | 3 | 1 / 0.01% | 1 / 0.06% | 1 / 0.04% | 3 | N/A |
| 87 | Common | ContainerFixed | 3 | 1 / 0.01% | 1 / 0.06% | 1 / 0.04% | 3 | N/A |
| 88 | Common | ContainerShrink | 3 | 1 / 0.01% | 1 / 0.06% | 1 / 0.04% | 3 | N/A |
| 89 | Common | openMobileModal | 3 | 2 / 0.01% | 0 / 0.00% | 1 / 0.04% | 2 | N/A |
| 90 | Common | ProvideMobileModal | 3 | 2 / 0.01% | 0 / 0.00% | 1 / 0.04% | 2 | N/A |
| 91 | Common | SuccessIcon | 3 | 2 / 0.01% | 0 / 0.00% | 1 / 0.04% | 2 | N/A |
| 92 | AntD | Calendar | 2 | 1 / 0.01% | 0 / 0.00% | 1 / 0.04% | 2 | implemented |
| 93 | AntD | VcPicker | 2 | 1 / 0.01% | 0 / 0.00% | 1 / 0.04% | 2 | missing |
| 94 | AntD | VcTrigger | 2 | 1 / 0.01% | 0 / 0.00% | 1 / 0.04% | 2 | missing |
| 95 | Common | BotSvg | 2 | 1 / 0.01% | 0 / 0.00% | 1 / 0.04% | 2 | N/A |
| 96 | Common | calcTableHeight | 2 | 1 / 0.01% | 0 / 0.00% | 1 / 0.04% | 2 | N/A |
| 97 | Common | DrawerHeader | 2 | 1 / 0.01% | 0 / 0.00% | 1 / 0.04% | 2 | N/A |
| 98 | Common | ResizeActions | 2 | 1 / 0.01% | 0 / 0.00% | 1 / 0.04% | 2 | N/A |
| 99 | Common | TableResizeAction | 2 | 1 / 0.01% | 0 / 0.00% | 1 / 0.04% | 2 | N/A |
| 100 | Common | useProvideDrawerContext | 2 | 1 / 0.01% | 0 / 0.00% | 1 / 0.04% | 2 | N/A |

## 单项目独有组件（project_count = 1）

| # | Category | Component | Total | component-usage | control-center | finance | project_count | design-web |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 1 | Common | FieldType | 258 | 258 / 1.74% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 2 | AntD | TableColumn | 168 | 168 / 1.13% | 0 / 0.00% | 0 / 0.00% | 1 | implemented |
| 3 | Common | ResourceIcon | 83 | 83 / 0.56% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 4 | AntD | Step | 42 | 42 / 0.28% | 0 / 0.00% | 0 / 0.00% | 1 | missing |
| 5 | AntD | Space | 33 | 33 / 0.22% | 0 / 0.00% | 0 / 0.00% | 1 | implemented |
| 6 | Common | select-with-label | 31 | 0 / 0.00% | 0 / 0.00% | 31 / 1.09% | 1 | N/A |
| 7 | Common | SetSliderValue | 27 | 27 / 0.18% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 8 | Common | TableTypeIcon | 27 | 27 / 0.18% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 9 | Common | FooterButton | 22 | 0 / 0.00% | 22 / 1.34% | 0 / 0.00% | 1 | N/A |
| 10 | AntD | Steps | 21 | 21 / 0.14% | 0 / 0.00% | 0 / 0.00% | 1 | implemented |
| 11 | AntD | TypographyText | 19 | 19 / 0.13% | 0 / 0.00% | 0 / 0.00% | 1 | implemented |
| 12 | Common | showGlobalLoading | 19 | 19 / 0.13% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 13 | AntD | DirectoryTree | 14 | 14 / 0.09% | 0 / 0.00% | 0 / 0.00% | 1 | implemented |
| 14 | Common | FavButton | 13 | 13 / 0.09% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 15 | Common | RenameModal | 13 | 13 / 0.09% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 16 | Common | SaveComponent | 12 | 12 / 0.08% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 17 | Common | NgStatus | 11 | 11 / 0.07% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 18 | Common | renderStyledPropBlockWithRawDTO | 11 | 11 / 0.07% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 19 | Common | ResourceIconVue | 11 | 11 / 0.07% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 20 | AntD | AnchorLink | 10 | 0 / 0.00% | 10 / 0.61% | 0 / 0.00% | 1 | missing |
| 21 | Common | Empty | 10 | 10 / 0.07% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 22 | Common | ObjectTypeLinkIcon | 10 | 10 / 0.07% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 23 | Common | TableLoading | 10 | 10 / 0.07% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 24 | Common | CardFixedHeader | 9 | 9 / 0.06% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 25 | Common | ColorListPicker | 9 | 9 / 0.06% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 26 | AntD | StepsStep | 8 | 8 / 0.05% | 0 / 0.00% | 0 / 0.00% | 1 | missing |
| 27 | Common | showConfirmDialog | 8 | 8 / 0.05% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 28 | Common | BottomResizeDrawer | 7 | 7 / 0.05% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 29 | Common | IconButton | 7 | 7 / 0.05% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 30 | Common | InputModal | 7 | 7 / 0.05% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 31 | Common | RadioGroup | 6 | 6 / 0.04% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 32 | Common | TagOverflow | 6 | 6 / 0.04% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 33 | AntD | Skeleton | 5 | 5 / 0.03% | 0 / 0.00% | 0 / 0.00% | 1 | implemented |
| 34 | Common | Avatar | 5 | 0 / 0.00% | 5 / 0.30% | 0 / 0.00% | 1 | N/A |
| 35 | Common | RoundIcon | 5 | 5 / 0.03% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 36 | Common | SecondaryPage | 5 | 5 / 0.03% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 37 | AntD | FormItemRest | 4 | 4 / 0.03% | 0 / 0.00% | 0 / 0.00% | 1 | missing |
| 38 | AntD | InputSearch | 4 | 4 / 0.03% | 0 / 0.00% | 0 / 0.00% | 1 | implemented |
| 39 | AntD | Util | 4 | 4 / 0.03% | 0 / 0.00% | 0 / 0.00% | 1 | missing |
| 40 | Common | ChangeObjectTypeIconDisplay | 4 | 4 / 0.03% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 41 | Common | DrawerContentContainer | 4 | 4 / 0.03% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 42 | Common | ExternalAsset | 4 | 0 / 0.00% | 4 / 0.24% | 0 / 0.00% | 1 | N/A |
| 43 | Common | FieldIcon | 4 | 4 / 0.03% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 44 | Common | ImageUploader | 4 | 4 / 0.03% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 45 | Common | Loading | 4 | 4 / 0.03% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 46 | Common | StyledPropBlock | 4 | 4 / 0.03% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 47 | AntD | Affix | 3 | 3 / 0.02% | 0 / 0.00% | 0 / 0.00% | 1 | implemented |
| 48 | AntD | AutoComplete | 3 | 3 / 0.02% | 0 / 0.00% | 0 / 0.00% | 1 | implemented |
| 49 | AntD | Icon | 3 | 3 / 0.02% | 0 / 0.00% | 0 / 0.00% | 1 | missing |
| 50 | Common | DrilldownBreadcrumb | 3 | 3 / 0.02% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 51 | Common | FLC | 3 | 3 / 0.02% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 52 | Common | table-batch-action | 3 | 0 / 0.00% | 0 / 0.00% | 3 / 0.11% | 1 | N/A |
| 53 | AntD | Anchor | 2 | 0 / 0.00% | 2 / 0.12% | 0 / 0.00% | 1 | implemented |
| 54 | AntD | Descriptions | 2 | 2 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | implemented |
| 55 | AntD | Option | 2 | 2 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | missing |
| 56 | AntD | Timeline | 2 | 2 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | implemented |
| 57 | Common | block-radio-group | 2 | 0 / 0.00% | 0 / 0.00% | 2 / 0.07% | 1 | N/A |
| 58 | Common | BlockRadioGroup | 2 | 2 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 59 | Common | fieldType | 2 | 2 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 60 | Common | LoadingButton | 2 | 2 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 61 | Common | NormalDropdown | 2 | 2 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 62 | Common | openViewImageModal | 2 | 2 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 63 | AntD | BaseSelect | 1 | 1 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | missing |
| 64 | AntD | ImagePreviewGroup | 1 | 1 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | implemented |
| 65 | AntD | List | 1 | 1 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | missing |
| 66 | AntD | MenuItemGroup | 1 | 1 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | implemented |
| 67 | AntD | TabPanel | 1 | 1 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | missing |
| 68 | AntD | TimeRangePicker | 1 | 1 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | implemented |
| 69 | AntD | VcDialog | 1 | 0 / 0.00% | 0 / 0.00% | 1 / 0.04% | 1 | missing |
| 70 | Common | AIWorkForceLayout | 1 | 0 / 0.00% | 1 / 0.06% | 0 / 0.00% | 1 | N/A |
| 71 | Common | BotIcon | 1 | 1 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 72 | Common | ContainerLoading | 1 | 1 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 73 | Common | FieldTypeComp | 1 | 1 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 74 | Common | GenerateIconForm | 1 | 1 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 75 | Common | isStyleConfigured | 1 | 1 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 76 | Common | Layout | 1 | 0 / 0.00% | 1 / 0.06% | 0 / 0.00% | 1 | N/A |
| 77 | Common | LoadingBig | 1 | 0 / 0.00% | 0 / 0.00% | 1 / 0.04% | 1 | N/A |
| 78 | Common | ModalContentContainer | 1 | 0 / 0.00% | 0 / 0.00% | 1 / 0.04% | 1 | N/A |
| 79 | Common | MoreDropdown | 1 | 1 / 0.01% | 0 / 0.00% | 0 / 0.00% | 1 | N/A |
| 80 | Common | SchemaFormItem | 1 | 0 / 0.00% | 1 / 0.06% | 0 / 0.00% | 1 | N/A |
| 81 | Common | UserSelect | 1 | 0 / 0.00% | 1 / 0.06% | 0 / 0.00% | 1 | N/A |

[完整 CSV](./component-usage-share-by-project-clean.csv)
