---
title: Component Changelog
---
> Changelog aligned with `@w-sue/design-web-vue`; React package is `@w-sue/design-web-react`.


## Unreleased

### Breaking Changes

- Removed the `Steps` standard component, related exports, global component declaration, `ConfigProvider.steps`, and `theme.components.Steps`; step-flow generation guidance now lives in the `step` scenario in `@w-sue/design-web-scenarios`.

## V1.3.3

Release Date: 2026-06-03

### Features

- Added a docs debug-demo switch and kept debug demos hidden in production.

### Fixes

- Fixed Tooltip / Popover arrow shadow stacking.
- Fixed lingering Checkbox hover border styles on touch devices.
- Fixed Modal footer button alignment when `confirmLoading` is enabled.
- Fixed style and behavior details across Select, DatePicker, Empty, Tree, Table, Descriptions, and Tabs.
- Fixed Menu leaking `itemData` to DOM.

### Dependency & Sync

- Synced upstream style and behavior fix batches.
- Upgraded `@v-c/*` dependencies to aligned release versions.
