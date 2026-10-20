---
title: 动效
---

进入使用 enter `(0.19,1,0.22,1)`；退出使用 exit `(0.8,0,0.4,1)`；位置变化使用 move `(0.65,0,0.35,1)`。Foundation 提供 basic 150ms 和 relaxed 300ms；运行时组件时长仍为 0.1/0.2/0.3s。

<SpecTokens group="motion" />

## 减少动效

遵循用户的 `prefers-reduced-motion` 设置：在应用层根据媒体查询给 ConfigProvider 设置 `theme={{ token: { motion: false } }}`，使运行时时长变成 0s。自定义 Frame 在该媒体查询中关闭非必要的动画和过渡。
