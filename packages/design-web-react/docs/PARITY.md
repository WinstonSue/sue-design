# design-web-react ↔ design-web-vue parity

SSOT: [`@sue/design-web-vue`](../../design-web-vue) Vue package (`src/components.ts` + README core/extended).

Docs SSOT: [`scripts/parity/docs-vue-manifest.json`](../scripts/parity/docs-vue-manifest.json) (generated from `apps/docs-vue`).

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

## Docs gate

- Manifest: `pnpm exec tsx scripts/parity/generate-docs-vue-manifest.ts`
- docs-react sync: `apps/docs-react` scripts `docs:manifest` / `docs:menu` / `docs:sync-demos`
- Demo basename set must equal Vue SSOT (extension ignored)

## Behavior change index (from Vue comments)

| Area | Vue note | React status |
|------|----------|--------------|
| Select maxCount | antdv-next#529 | intentional-skip — React `@rc-component/select` already enforces maxCount upstream |
| Select trigger | antdv-next#594 | intentional-skip — Vue antdv-next fork issue; React uses rc-trigger |
| Tooltip trigger | antdv-next#623 | intentional-skip — Vue antdv-next fork issue |
| Message semantic / placement | ant-design 6.4 | aligned — barrel + demos match Vue SSOT |
| Notification closable pad | ant-design#57821 | aligned — style present; verify when touching notification |
| Input.Search enterButton / searchIcon | ant-design 6.4 PR#57256 | aligned — `searchIcon` present |
| Table useFilledColumns | ant-design 6.4 | aligned — export + table demos synced to Vue |
| Upload image ext avif/tif | yc-design 6.4 | aligned — `utils.ts` includes avif/tif/tiff |
| App holder | ant-design 6.4 PR#56951 | aligned — App holder + docs demos |

## Core matrix

| Symbol | Tier | ConfigProvider | React status |
|--------|------|----------------|--------------|
| Button | core | button | aligned |
| ButtonGroup / Confirm | extended | — | aligned |
| ButtonLoading | extended | — | aligned |
| Tooltip | core | tooltip | intentional-skip — trigger fork; export aligned |
| Select | core | select | aligned |
| Radio / RadioGroup | core | radio | aligned |
| Input | core | input | aligned |
| Form | core | form | aligned |
| Table | core | table | aligned |
| Checkbox | core | checkbox | aligned |
| Popover | core | popover | aligned |
| InputNumber | core | inputNumber | aligned |
| Menu | core | menu | aligned |
| Divider | core | divider | aligned |
| Dropdown | core | dropdown | aligned |
| Switch | core | switch | aligned |
| Tag | core | tag | aligned |
| Col / Row | core | — | aligned |
| Spin | core | spin | aligned |
| Alert | core | alert | aligned |
| Tabs / TabPane | core | tabs | aligned |
| DatePicker | core | datePicker | aligned |
| Empty | core | empty | aligned |
| Card | core | card | aligned |
| Tree | core | tree | aligned |

## Extended highlights

| Symbol | React status | Notes |
|--------|--------------|-------|
| EditableText / EditableParagraph | aligned | Docs demos match Vue SSOT (9+semantic) |
| BorderBeam / Masonry | aligned | Docs demos trimmed to Vue set |
| useMessage / useModal / useNotification / useDrawer / useConfig / useLayoutSider | aligned | Named barrel exports |
| UniqueProvider | aligned | From tooltip |
| Icons (`_util/icons`) | aligned | Named exports match Vue |
| QRCode | aligned | Canonical dir `components/qrcode` (legacy `qr-code` re-export) |
| extended barrel symbols | aligned | All Vue `components.ts` value exports present |

## Infra

| Item | Status |
|------|--------|
| prefix `sue` | aligned |
| Static `sue.css` full extract | aligned — `pnpm build:style` extracts via vitest (CJS inline); skips date/time/calendar (Node `@rc-component/picker` ESM gaps). Output: `dist/sue.css` only |
| `@sue/cssinjs` migration | intentional-skip — `@sue/cssinjs` is Vue-only (`defineComponent`); React stays on `@ant-design/cssinjs` |
| Shrink List/Result/Steps/Typography/Grid from barrel | aligned |
| docs-react menu / demos vs docs-vue | aligned — manifest driven |

## intentional-skip rules

1. Vue `*Emits` / `*Slots` types have no React twin.
2. React may keep compound APIs (`Button.Group`, `FloatButton.BackTop`) **in addition to** Vue-named exports.
3. Full static CSS extract blocked until rc ESM resolution is fixed.
4. Vue-only demo APIs (`valueFormat`, Flex `container`, Spin `full`, static `Drawer.open` / `Modal.open`) approximated in React demos.
