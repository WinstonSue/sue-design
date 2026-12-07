---
name: sue-design-ui-tokens
description: Sue Design 设计 token。用于设计 token相关任务，通过固定版本 CLI 按需查询、生成或校验。
---

# 设计 token

查询 token list/show --target design。标准组件使用语义和组件 token，自定义 Frame 使用 foundation。暗色采用规范覆盖，不采用反色算法。

CLI 版本：0.3.0；Node >=22.12。首次公开发布后，从 npm 官方 registry 调用：

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design schema cli
npx --package @w-sue/design-cli@0.3.0 sue-design component list --target design
```

CLI 默认输出 JSON。先发现资源，再按资源 ID 或名称读取详情。生成与安装先用 --dry-run，冲突时核对清单后使用 --force。依赖安装和宿主接入由调用方完成。

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design generate design --template form-basic --out ./design --dry-run
```
