---
title: 暗色
---

暗色不是亮色反相：底色/Layout 为 `#0d0d0d`，Container 为 `#181818`，Elevated 为 `#212121`，边框为 `#414141` / `#303030`。Menu/Layout 的暗色导航使用中性炭灰。

## 配对切换

文档站通过 `<html data-theme="dark">` 激活 CSS foundation 暗色块，同时给 ConfigProvider 设置 `algorithm: theme.darkAlgorithm`；亮色切回 `data-theme="light"` 与 `theme.defaultAlgorithm`。两者必须配套，避免 tokens.css 与运行时同名变量出现主题错配。

<SpecTokens group="neutral" />

自定义 `colorBgBase`、`colorTextBase` 后中性色仍通过百分比派生。品牌蓝和功能色继续使用原有色板算法，暗色色板背景与 Container `#181818` 对齐。
