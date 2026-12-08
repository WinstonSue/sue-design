---
group:
  title: AI
  order: 0.9
order: 2.5
title: Skills
tag: New
---

使用 `sue-design` 查询 Sue Design React 的组件 API、示例、主题 Token 和语义映射。查询可直接从终端运行。需要 Agent 工作流指引时，可安装轻量 Skills。

## 查询组件资料

需要 Node ≥22.12。`0.3.1` 发布后，从宿主项目通过 npm 官方 registry 运行固定版本。资料随 CLI 分发，安装后可离线查询。

```bash
npx --package @w-sue/design-cli@0.3.1 sue-design component show Button --framework react --section API
npx --package @w-sue/design-cli@0.3.1 sue-design example list button --framework react
npx --package @w-sue/design-cli@0.3.1 sue-design example show button basic --framework react
```

使用 `--locale zh-CN` 或 `--locale en-US` 指定文档语言。`token show` 查询主题 Token，`mapping show` 查询设计语义对应的组件或服务。示例标明 `react-tsx` 格式。批量语义 DOM 可读取本站的 [`llms-semantic.json`](/llms-semantic.json)。

发布前，可用本地包验证同一入口。

```bash
npx --package /absolute/path/w-sue-design-cli-0.3.1.tgz sue-design schema cli
```

## 安装或更新 Skills

CLI 可安装 Web 实现、组件查询和页面场景指引。以 Codex 为例，发布后先预览安装路径，再移除 `--dry-run` 执行。Cursor 和 Claude Code 分别使用 `--agent cursor` 和 `--agent claude`。

```bash
npx --package @w-sue/design-cli@0.3.1 sue-design skills install --target web --agent codex --dry-run
```

已有旧 Skill 时，在预览命令中加 `--force`，确认选中的同名目录后移除 `--dry-run` 执行。`--force` 会替换这些目录。安装后可以用 `design-web-components` 查询组件用法，或用 `design-web-skill` 按宿主框架生成和评审页面。
