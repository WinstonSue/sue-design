---
name: sue-design-ui
description: Sue Design 设计生成与交接。用于设计生成与交接相关任务，通过固定版本 CLI 按需查询、生成或校验。
---

# 设计生成与交接

风格提案与设计实现共用 `rule show global.page-composition --target design`，先确定当前判断、同屏比较和按需资料，再选风格。按用户任务用 `rule list --layer page --target design` 比较范式，读取选中的范式与适用的组件规范。记录已采用的规则 ID。用 generate design 创建 design.json，再用 validate design 校验。

CLI 版本：0.3.0；Node >=22.12。首次公开发布后，从 npm 官方 registry 调用：

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design schema cli
npx --package @w-sue/design-cli@0.3.0 sue-design component list --target design
```

CLI 默认输出 JSON。先发现资源，再按资源 ID 或名称读取详情。生成与安装先用 --dry-run，冲突时核对清单后使用 --force。依赖安装和宿主接入由调用方完成。

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design generate design --template form-basic --out ./design --dry-run
```
