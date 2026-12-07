---
name: sue-design-ui-figma-render-rules
description: Sue Design Figma 渲染规则。用于Figma 渲染规则相关任务，通过固定版本 CLI 按需查询、生成或校验。
---

# Figma 渲染规则

查询 mapping show --target design。按 INSTANCE/FRAME 策略解析目标文件资源，允许规则声明的 fallback；缺少组件时报告待解析项，不虚构 componentKey、字体或变量绑定。

CLI 版本：0.3.0；Node >=22.12。首次公开发布后，从 npm 官方 registry 调用：

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design schema cli
npx --package @w-sue/design-cli@0.3.0 sue-design component list --target design
```

CLI 默认输出 JSON。先发现资源，再按资源 ID 或名称读取详情。生成与安装先用 --dry-run，冲突时核对清单后使用 --force。依赖安装、宿主接入与 Figma 实际执行由调用方完成。

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design generate design --template form-basic --out ./handoff --dry-run
```
