# design-web-react ↔ design-web-vue parity

SSOT: [`@sue/design-web-vue`](../../design-web-vue) Vue package (`src/components.ts` + README core/extended).

## Status legend

| Status | Meaning |
|--------|---------|
| `aligned` | Public API / ConfigProvider / known Vue behavior notes matched |
| `export-ok` | Named export present; deeper behavior still pending |
| `in-progress` | Actively being ported |
| `not-started` | Not yet aligned |
| `intentional-skip` | Framework difference; reason required |

## Export gate

- Allowlist: [`scripts/parity/vue-value-exports.ts`](../scripts/parity/vue-value-exports.ts)
- CI test: [`tests/parity-exports.test.ts`](../tests/parity-exports.test.ts)
- Forbidden React-only public APIs: `List`, `Result`, `Steps`, `Typography`, `Grid` (source may remain; not barrel-exported)

## Behavior change index (from Vue comments)

| Area | Vue note | React status |
|------|----------|--------------|
| Select maxCount | antdv-next#529 | intentional-skip — React `@rc-component/select` already enforces maxCount upstream |
| Select trigger | antdv-next#594 | intentional-skip — Vue antdv-next fork issue; React uses rc-trigger |
| Tooltip trigger | antdv-next#623 | intentional-skip — Vue antdv-next fork issue |
| Message semantic / placement | ant-design 6.4 | export-ok |
| Notification closable pad | ant-design#57821 | export-ok — verify style when touching notification |
| Input.Search enterButton / searchIcon | ant-design 6.4 PR#57256 | aligned — `searchIcon` present |
| Table useFilledColumns | ant-design 6.4 | export-ok |
| Upload image ext avif/tif | yc-design 6.4 | aligned — `utils.ts` includes avif/tif/tiff |
| App holder | ant-design 6.4 PR#56951 | export-ok |

## Core matrix

| Symbol | Tier | ConfigProvider | React status |
|--------|------|----------------|--------------|
| Button | core | button | aligned |
| ButtonGroup / Confirm | extended | — | aligned |
| ButtonLoading | extended | — | aligned |
| Tooltip | core | tooltip | export-ok |
| Select | core | select | aligned |
| Radio / RadioGroup | core | radio | export-ok |
| Input | core | input | aligned |
| Form | core | form | export-ok |
| Table | core | table | export-ok |
| Checkbox | core | checkbox | export-ok |
| Popover | core | popover | export-ok |
| InputNumber | core | inputNumber | export-ok |
| Menu | core | menu | export-ok |
| Divider | core | divider | export-ok |
| Dropdown | core | dropdown | export-ok |
| Switch | core | switch | export-ok |
| Tag | core | tag | export-ok |
| Col / Row | core | — | export-ok |
| Spin | core | spin | export-ok |
| Alert | core | alert | export-ok |
| Tabs / TabPane | core | tabs | export-ok |
| DatePicker | core | datePicker | export-ok |
| Empty | core | empty | export-ok |
| Card | core | card | export-ok |
| Tree | core | tree | export-ok |

## Extended highlights

| Symbol | React status | Notes |
|--------|--------------|-------|
| EditableText / EditableParagraph | aligned | Wrapper over Typography Text/Paragraph; ConfigProvider `editableText` |
| BorderBeam / Masonry | export-ok | Already present |
| useMessage / useModal / useNotification / useDrawer / useConfig / useLayoutSider | aligned | Named barrel exports |
| UniqueProvider | export-ok | From tooltip |
| Icons (`_util/icons`) | aligned | Named exports match Vue; DesignIcon + `@ant-design/icons` / `@ant-design/icons-vue` |
| extended barrel symbols | export-ok | All Vue `components.ts` value exports present; deeper per-component behavior tracked above |

## Infra

| Item | Status |
|------|--------|
| prefix `sue` | aligned |
| Static `sue.css` full extract | aligned — `pnpm build:style` extracts via vitest (CJS inline); skips date/time/calendar (Node `@rc-component/picker` ESM gaps). Output: `dist/sue.css` only |
| `@sue/cssinjs` migration | intentional-skip for now — vitest alias ready; runtime still `@ant-design/cssinjs` (follow-up) |
| Shrink List/Result/Steps/Typography/Grid from barrel | aligned |
| docs-react menu / EditableText / ButtonGroup demos | aligned |

## intentional-skip rules

1. Vue `*Emits` / `*Slots` types have no React twin.
2. React may keep compound APIs (`Button.Group`, `FloatButton.BackTop`) **in addition to** Vue-named exports.
3. Full static CSS extract blocked until rc ESM resolution is fixed.
