---
title: 阴影
---

阴影使用发丝线加柔和投影表达层级。`boxShadow` 由 hairline + overlay 组成；secondary 用 hairline + 两层投影；tertiary 和 Card 用 hairline + 100 + card。

## 明暗层级

暗色使用黑色投影和白色 .12 发丝线，避免白色光晕。`colorShadow` 控制投影色；发丝线始终根据背景亮度选黑或白，不跟随正文色。

CSS foundation 的发丝线默认 1px，在分辨率至少 1.5dppx 时为 .5px。运行时阴影维持确定性的 1px。带箭头浮层要检查接缝；自带边框的卡片要检查双边。

<SpecTokens group="elevation" />
