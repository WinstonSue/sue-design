---
title: 圆角
---

默认 `borderRadius` 为 8px，算法派生 XS 2 / SM 6 / LG 10 / Outer 6。自定义 seed 时仍由原算法派生，避免手工固定派生值。

## 同心圆角

下拉容器 10px、内边距 4px、菜单项 6px，满足外圆角减内边距等于内圆角。Frame 使用 foundation 的 2/4/6/8/10/12/16/20/24/full 阶梯；组件使用 alias/component token。

<SpecTokens group="radius" />
