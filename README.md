# Ylib Design Skills

把 Ylib Design 的设计规范、设计稿生成 skill 和 Vue3 TSX 页面代码生成 skill 拆成独立包，
让上游规范与下游实现规则各自可版本化、可校验、可演进。

项目目标：建立设计系统规范事实源（SSOT），并为设计侧、前端侧分别提供可分发的 Codex skill。

## 架构总览

```text
ProductIntent
      │
      ▼
@sue/design-spec (components + tokens)
      │
      ├── @sue/design-ui-skill  -> Figma design generation
      └── @sue/design-web-skill -> Vue3 TSX page generation skills
```

组件、变体、状态、token 均来自 `packages/design-spec/spec-assets` 本地资产。
Figma 渲染规则维护在 `packages/design-ui-skill`，Vue3 TSX 映射规则维护在 `packages/design-web-skill`。

## 包结构

| 包 | 作用 |
|----|------|
| `packages/design-spec` | 规范资产包：中立组件语义、token、presets、`reset.css` / `tokens.css` |
| `packages/design-web-react` | Ylib Design React 组件源码包（`@sue/design-web-react`） |
| `packages/design-ui-skill` | 设计稿生成 skill：面向 Figma 生成流程与渲染规则 |
| `packages/design-web-skill` | 前端代码生成 skills：面向 Vue3 TSX 策略映射与 `@sue/design-web-vue` 组件 API 资料 |
| `packages/design-web-vue` | Ylib Design Vue3 组件源码包（`@sue/design-web-vue`），内部维护说明见 `packages/design-web-vue/README.md` |
| `packages/design-web-scenarios` | 场景组件最佳实现占位包（`@sue/design-web-scenarios`） |

## Web 组件分层说明

Web 侧组件分层是项目级/组件库级定位，不属于 `design-web-skill` 的消费方运行资产。

| 分类 | 定位 | 四维规则 | 包归属 |
|------|------|----------|--------|
| `core` | 核心基础组件 | 高频、高稳定、高复用、低复杂度 | `@sue/design-web-vue` |
| `extended` | 扩展基础组件 | 低频、高稳定、高复用、低复杂度 | `@sue/design-web-vue` |
| `scenarios` | 场景组件最佳实现 | 高频、高稳定、复用和复杂度视场景而定 | `@sue/design-web-scenarios` |

`core`、`extended`、`scenarios` 只表达组件定位和项目归属，不是导入子路径。消费方仍统一从 `@sue/design-web-vue` 导入基础组件，不使用 `@sue/design-web-vue/core` 或 `@sue/design-web-vue/extended`。

## Out of Scope（非目标范围）

- `@sue/design-spec` 不维护 Figma 渲染规则、Vue import、prop 映射或事件映射。
- `@sue/design-ui-skill` 不生成前端业务代码。
- `@sue/design-web-skill` v1 只生成 Vue3 TSX，不同时支持 SFC 或 React。
- `design-web-scenarios` 只提供企业后台场景实现参考，不虚构 `@sue/design-web-scenarios` 尚未导出的组件。

## 下游接入契约

- 设计侧输入：产品意图或 design-spec 节点 + `@sue/design-spec` 版本。
- 设计侧输出：可落到 Figma 的组件实例、Frame 层级、token 应用与布局策略。
- 前端侧输入：产品意图或 design-spec 节点 + `@sue/design-web-vue` 组件源码版本。
- 前端侧输出：Vue3 TSX 页面代码与可追踪的组件映射。

## 常用命令

```bash
pnpm install        # 安装依赖
pnpm build          # 构建所有 packages
pnpm skill:aggregate # 聚合各 skill 包的 dist 产物
pnpm skill:validate # 校验规范、Figma 规则与 Web 映射
pnpm test           # 运行单元 / 集成测试
pnpm typecheck      # 类型检查
```

## 通过 npx 安装 skills

各 skill 包发布后都可以直接通过 npx 安装。默认会以当前 Git 仓库根目录为基准，扫描项目内已存在的 `.codex`、`.cursor`、`.claude` 目录，并安装到对应的 `skills` 子目录；如果都不存在，则安装到项目内兜底目录 `.agents/skills` 并输出提示。`@sue/design-web-skill` 提供 `design-web-skill` 和 `design-web-components` 两个独立安装命令；`design-web-scenarios` 由 `@sue/design-web-scenarios` 单独安装。

```bash
npx @sue/design-ui-skill
npx @sue/design-web-skill
npx --package @sue/design-web-skill design-web-components
npx @sue/design-web-scenarios
```

可用参数：

```bash
npx @sue/design-ui-skill --agent codex --agent cursor
npx @sue/design-web-skill --global --all
npx --package @sue/design-web-skill design-web-components --global --all
npx @sue/design-ui-skill --global --agent cursor
npx @sue/design-web-skill --path ~/.codex/skills
```

传 `--global` 时使用同样规则扫描用户全局目录 `~/.codex`、`~/.cursor`、`~/.claude`；如果都不存在，则安装到 `~/.agents/skills` 并输出提示。传 `--agent` 会只安装到指定 agent 目录，目录不存在也会创建。传 `--path` 时直接安装到自定义 skills 根目录，优先级最高。出现同名 skill 时默认覆盖。

## 规范演进原则

- `@sue/design-spec` 是规范事实源，禁止写入下游实现字段。
- Figma 规则和 Web 映射是下游对齐规则，分别放在对应 skill 包内。
- 上游组件源码变化通过映射资产升级与校验命令引入，保持规范层接口稳定。
- 静态样式：`reset` / seed token 出自 `@sue/design-spec`；全量组件 CSS 为各 web 包 `dist/sue.css`。消费方（含 docs）只引包路径，详见 [docs/style-architecture.md](docs/style-architecture.md)。
