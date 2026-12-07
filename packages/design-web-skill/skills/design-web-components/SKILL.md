---
name: design-web-components
description: Sue Design 组件 API 与示例。用于组件 API 与示例相关任务，通过固定版本 CLI 按需查询、生成或校验。
---

# 组件 API 与示例

先 component show，再 example list/show。示例按 format 区分 SFC 与 TSX；禁止将 Vue API 混入 React。token 查询用于 ConfigProvider。文档来源版本不替代宿主类型检查。

CLI 版本：0.3.0；Node >=22.12。首次公开发布后，从 npm 官方 registry 调用：

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design schema cli
npx --package @w-sue/design-cli@0.3.0 sue-design template list --target web
```

CLI 默认输出 JSON。先发现资源，再按资源 ID 或名称读取详情。生成与安装先用 --dry-run，冲突时核对清单后使用 --force。依赖安装、宿主接入与 Figma 实际执行由调用方完成。

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design generate page --template layout-flex --framework react --out ./pages/list --dry-run
```
