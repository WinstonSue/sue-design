---
title: Typography
---

Body text remains 14px / 22px, derived by `genFontSizes`. Prefer system fonts with PingFang SC, Hiragino Sans GB and Microsoft YaHei as Chinese fallbacks. Do not apply negative letter spacing to Chinese text.

Code uses ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas and Liberation Mono. Customize `fontFamily` and `fontFamilyCode` instead of writing per-component font stacks.

Use `colorText`, `colorTextSecondary` and `colorTextTertiary` for text hierarchy. Disabled text uses quaternary; placeholders use tertiary. The reset enables font smoothing and disables synthetic weights.
