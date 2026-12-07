---
name: design-web-scenarios
description: Sue Design 企业页面场景。用于企业页面场景相关任务，通过固定版本 CLI 按需查询、生成或校验。
---

# 企业页面场景

先读 `rule show global.page-composition`，按主要对象和需要同时比较的内容选构图与密度。用 `rule list --layer page` 比较默认页面；topic visualization 覆盖概览、分析与明细，topic agent 覆盖会话、运行详情与产物。用 `rule show <规则 ID>` 读正文，从 related 选用局部模式；`rule list --layer pattern --topic agent` 可查工具记录、待确认、任务队列等跨页模式。样式任务使用宿主内容和状态的静态样本，操作与状态由宿主给出。需要现成示例时用 scenario list/show 和 template list/show。按宿主 React 或 Vue 选择 generate page，仅向指定目录生成。Step 和 Result 使用宿主内的组合布局。

CLI 版本：0.3.0；Node >=22.12。首次公开发布后，从 npm 官方 registry 调用：

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design schema cli
npx --package @w-sue/design-cli@0.3.0 sue-design template list --target web
```

CLI 默认输出 JSON。先发现资源，再按资源 ID 或名称读取详情。生成与安装先用 --dry-run，冲突时核对清单后使用 --force。依赖安装、宿主接入与 Figma 实际执行由调用方完成。

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design generate page --template layout-flex --framework react --out ./pages/list --dry-run
```
