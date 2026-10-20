---
title: Dark theme
---

Dark theme is designed independently: base/Layout `#0d0d0d`, Container `#181818`, Elevated `#212121`, and borders `#414141` / `#303030`. Dark Menu/Layout navigation uses neutral charcoal.

## Paired switching

Set `<html data-theme="dark">` for foundation CSS and ConfigProvider `algorithm: theme.darkAlgorithm` together. Restore `data-theme="light"` and `theme.defaultAlgorithm` for light mode. Pair both settings because tokens.css shares variable names with runtime CSS variables.

<SpecTokens group="neutral" />

Custom `colorBgBase` and `colorTextBase` values still derive neutrals by percentage. Brand and functional colors retain the palette algorithm, with the dark background aligned to Container `#181818`.
