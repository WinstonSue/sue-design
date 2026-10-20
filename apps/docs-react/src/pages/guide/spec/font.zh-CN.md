---
title: 字体
---

正文保持 14px / 22px，尺寸和行高继续由 `genFontSizes` 派生。常规文字优先使用系统字体，中文回退到 PingFang SC、Hiragino Sans GB、Microsoft YaHei。中文不使用负字距。

代码使用 `ui-monospace`、SFMono-Regular、SF Mono、Menlo、Consolas、Liberation Mono。通过 `fontFamily` 和 `fontFamilyCode` 定制，避免组件内另写字体栈。

文本颜色优先使用 `colorText`、`colorTextSecondary`、`colorTextTertiary`。禁用态使用 quaternary，占位符使用 tertiary。reset 开启抗锯齿并关闭合成字重。
