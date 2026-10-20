---
title: 色彩
---

Sue 以中性色组织内容，品牌蓝 `#1677ff` 用于行动、选中和聚焦。功能色和色板生成算法保持不变。亮色页面为 `#f9f9f9`，容器为白色。默认按钮与输入框 hover 使用中性灰；主按钮仍用品牌色。

## 中性灰阶

灰阶提供明暗各 25 个阶梯。自定义 Frame 可使用 foundation；组件样式优先使用 `colorBgContainer`、`colorText` 等语义 token。

<SpecTokens group="gray" />

## Alpha 中性色

亮色 alpha 基色为 `#0d0d0d`，暗色为白色。alpha 色随背景合成，不能把透明填充当作固定实色；默认按钮 hover/active 先与容器色合成实色。

<SpecTokens group="alpha" />

## 运行时语义值

文本 alpha 为 .88/.65/.45/.25（暗色正文 .85），占位符使用 tertiary。亮色 secondary/tertiary 填充为 .08/.05，列表 hover 使用 secondary。

<SpecTokens group="neutral" />
