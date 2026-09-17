---
group:
  title: AI
  order: 0.9
order: 2.5
title: Skills
tag: New
---

Agent Skills 是扩展 AI 功能的模块化能力。Yuce Design React Skills 为 AI Agent（含 Cursor）提供组件库专业知识，让 AI 能准确理解并使用 `@sue/design-web-react`。

## 什么是 Agent Skills？

Agent Skills 是可重用的、基于文件系统的资源，为 AI Agent 提供特定领域的工作流、上下文和最佳实践。与一次性提示不同，**Skills 按需加载，无需在多个对话中重复相同指导**。

### 为什么使用 React Skills？

- **专业化 AI**：让 Agent 熟悉 Yuce Design React 的组件、Props 与主题约定
- **减少重复**：安装一次，相关请求自动带上规范
- **减少幻觉**：以真实文档与示例约束生成结果
- **适配 Cursor**：可在 Cursor Skills / Agent 流程中按需触发

## 安装

通过 Skills CLI 安装（包路径以仓库实际发布为准）：

```bash
npx @sue/design-web-skill
npx --package @sue/design-web-skill design-web-components
npx @sue/design-web-scenarios
```

若团队使用 Cursor 项目级 skill，也可将相关 `SKILL.md` 放到仓库的 `.cursor/skills` 或约定目录中，由 Agent 自动发现。

## 使用方法

安装后，在与组件相关的请求前显式声明更稳定：

```
use @sue/design-web-react skill, <你的需求>
```

### 使用示例

**基础页面**：
```
use @sue/design-web-react skill, 创建一个包含表单验证的登录页面
```

**表格交互**：
```
use @sue/design-web-react skill, 实现带搜索、分页和筛选的数据表格
```

**问题诊断**：
```
use @sue/design-web-react skill, 为什么我的 Form 校验不生效？
```

## 与 Vue Skills 的关系

Vue 文档站提供 `@sue/design-web-vue` 对应 Skills。请安装同一套 `@sue/design-web-skill`，由 skill 按宿主框架分流。React 与 Vue **共享设计语言与组件清单**，但 API（Props / hooks / JSX）不同，避免混用 Vue SFC 示例。

## 支持的平台

可作为自定义 Skill 在以下环境使用：

1. Cursor
2. Claude Code
3. Codex
4. GitHub Copilot
5. 其他支持 Agent Skills 的工具
