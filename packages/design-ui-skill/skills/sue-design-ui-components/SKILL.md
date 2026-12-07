---
name: sue-design-ui-components
description: Sue Design 语义组件规范。用于语义组件规范相关任务，通过固定版本 CLI 按需查询、生成或校验。
---

# 语义组件规范

查询 component show --target design，按真实枚举使用变体、尺寸、状态及 slot。组件节点包含 componentType/specRef；布局与文本不伪造组件名。

CLI 版本：0.3.0；Node >=22.12。首次公开发布后，从 npm 官方 registry 调用：

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design schema cli
npx --package @w-sue/design-cli@0.3.0 sue-design component list --target design
```

CLI 默认输出 JSON。先发现资源，再按资源 ID 或名称读取详情。生成与安装先用 --dry-run，冲突时核对清单后使用 --force。依赖安装和宿主接入由调用方完成。

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design generate design --template form-basic --out ./design --dry-run
```
