# Sue Design

把 Sue Design 的设计规范、设计稿生成 skill、Web 页面代码生成 skill 和组件查询 CLI 拆成独立包，
让上游规范与下游实现规则各自可版本化、可校验、可演进。

项目目标：建立设计系统规范事实源（SSOT），为设计侧、前端侧提供可分发的 skill，并让第三方 agent 通过 CLI 按需查询组件资料。

## 架构总览

```text
ProductIntent
      │
      ▼
@w-sue/design-spec (components + tokens)
      │
      ├── @w-sue/design-ui-skill  -> design documents
      └── @w-sue/design-web-skill -> Vue3 TSX / React page generation skills
                    │
                    └── @w-sue/design-cli -> offline component queries / JSON
```

组件、变体、状态、token 均来自 `packages/design-spec/spec-assets` 本地资产。
设计文档工作流维护在 `packages/design-ui-skill`，Web 映射规则维护在 `packages/design-web-skill`，并按宿主框架分流。

## 包结构

| 包 | 作用 |
|----|------|
| `packages/design-spec` | 规范资产包：中立组件语义、token、presets、`reset.css` / `tokens.css` |
| `packages/design-web-react` | Sue Design React 组件源码包（`@w-sue/design-web-react`） |
| `packages/design-ui-skill` | 设计稿生成 skill：面向 中立设计文档与规范查询 |
| `packages/design-web-skill` | Vue3 TSX / React 映射规则和轻量 Web skills |
| `packages/design-cli` | 第三方 agent 与终端的离线查询入口：组件发现、API、示例、Token、语义映射与依赖诊断 |
| `packages/design-web-vue` | Sue Design Vue3 组件源码包（`@w-sue/design-web-vue`），内部维护说明见 `packages/design-web-vue/README.md` |
| `packages/design-web-scenarios` | 场景实现参考包（`@w-sue/design-web-scenarios`），含 Vue 与 React recipe |

## 框架分流

Agent 先读宿主依赖，锁定唯一 `importSource`，再通过 CLI 查询对应框架的映射、组件资料和场景 recipe。

- `@w-sue/design-web-vue` 使用 `--framework vue`。
- `@w-sue/design-web-react` 使用 `--framework react`。

禁止把 Vue 导入、`v-model`、`#slot` 或 SFC 示例写进 React 实现，也禁止反向混用。

## Web 组件分层说明

Web 侧组件分层是项目级/组件库级定位，不属于 `design-web-skill` 的消费方运行资产。

| 分类 | 定位 | 四维规则 | 包归属 |
|------|------|----------|--------|
| `core` | 核心基础组件 | 高频、高稳定、高复用、低复杂度 | `@w-sue/design-web-vue` / `@w-sue/design-web-react` |
| `extended` | 扩展基础组件 | 低频、高稳定、高复用、低复杂度 | `@w-sue/design-web-vue` / `@w-sue/design-web-react` |
| `scenarios` | 场景组件最佳实现 | 高频、高稳定、复用和复杂度视场景而定 | `@w-sue/design-web-scenarios` |

`core`、`extended`、`scenarios` 只表达组件定位和项目归属，不是导入子路径。消费方仍统一从当前框架的组件包导入基础组件，不使用 `/core` 或 `/extended` 子路径。

## Out of Scope（非目标范围）

- `@w-sue/design-spec` 不维护 框架 import、prop 映射或事件映射。
- `@w-sue/design-ui-skill` 不生成前端业务代码。
- `@w-sue/design-web-skill` 按宿主框架分流，不在同一份实现里混用 Vue 与 React API。
- `design-web-scenarios` 只提供企业后台场景实现参考，不虚构 `@w-sue/design-web-scenarios` 尚未导出的组件，也不上推宿主产品的页面壳或品牌主题。

## 下游接入契约

- 设计侧输入：产品意图或 design-spec 节点 + `@w-sue/design-spec` 版本。
- 设计侧输出：设计文档、组件语义、token 与布局声明。
- 前端侧输入：产品意图或 design-spec 节点 + 宿主使用的 `@w-sue/design-web-vue` 或 `@w-sue/design-web-react` 版本。
- 前端侧输出：当前框架的页面代码与可追踪的组件映射。

skills-manager 通过各包 `package.json` 的 `skills` 字段安装 `dist/` 下的 skill 目录。npx bin 仍按命令分别安装，默认行为不变。

## 常用命令

```bash
pnpm install        # 安装依赖
pnpm build          # 构建所有 packages
pnpm skill:aggregate # 聚合各 skill 包的 dist 产物
pnpm skill:validate # 校验规范、Skills 与 Web 映射
pnpm test           # 运行单元 / 集成测试
pnpm typecheck      # 类型检查
pnpm --filter @w-sue/design-cli build # 生成 CLI 离线资产
pnpm --silent design component list --framework react # 通过 CLI 查询组件
pnpm test:cli       # 验证 CLI
pnpm test:cli:pack  # 验证 CLI 独立打包消费
```

## 通过 CLI 接入

外部项目使用固定版本的 `@w-sue/design-cli` 查询。需要 Node ≥22.12，可从 npm 官方 registry 安装。安装后查询可离线运行，默认输出 `schemaVersion: 2` 的 JSON。需要 Agent 工作流指引时再安装轻量 skills。

在宿主项目中可运行以下命令。用 `npx --package /absolute/path/w-sue-design-cli-0.3.1.tgz sue-design schema cli` 验证本地 tarball。

```bash
npx --package @w-sue/design-cli@0.3.1 sue-design component show Button --framework react --section API
npx --package @w-sue/design-cli@0.3.1 sue-design example list button --framework vue
npx --package @w-sue/design-cli@0.3.1 sue-design skills install --target web --agent codex --dry-run
```

在本仓库中用 `pnpm --silent design` 调用本地构建。

```bash
pnpm --filter @w-sue/design-cli build
pnpm --silent design search 按钮 --target all
pnpm --silent design component show Button --framework react
pnpm --silent design template list
pnpm --silent design generate page --template layout-flex --framework vue --out ./pages/list --dry-run
pnpm --silent design generate design --template form-step --out ./handoff --dry-run
pnpm --silent design skills install --target all --agent codex --dry-run
```

旧版 Web skill 升级时，用 `skills install --target web --agent codex --force --dry-run` 确认目标，再移除 `--dry-run` 执行。`--force` 会替换选中的同名 skill 目录。批量语义 DOM 可直接从 React 或 Vue 文档站读取 `/llms-semantic.json`。

详见 [中文接入文档](packages/design-cli/README.md) / [English](packages/design-cli/README.en-US.md)。本地 tarball 和验收结果位于 `artifacts/agent-cli`。

### 发布 npm 包

在 `main` 上统一更新 `code-task.json` 中 `sue-design` 发布组的八个包版本，同时更新引用 CLI 版本的 skill 文档并重新构建。确认 `main` 的检查通过后，向 GitHub 推送对应的 `vX.Y.Z` 标签。Actions 会再次运行完整 CI，通过 npm Trusted Publishing 发布已验收的 tarball，并从 npm 安装精确版本复核。

首次配置时，由 npm 包管理员为发布组中的每个现有包绑定 `WinstonSue/sue-design` 的 `publish.yml`，授予发布权限。以下以 CLI 包为例。完成绑定后在 npm 的两天确认期内完成首发。

```sh
npm trust github @w-sue/design-cli --repo WinstonSue/sue-design --file publish.yml --allow-publish
```

遇到部分包已发布的情况，在同一次 Actions 运行中重试失败的发布任务即可复用原始 tarball。脚本会跳过完整性一致的已发布版本，发现同版本内容冲突时会停止。

发布前可指定临时目录保存候选包，并核对包的版本、完整性与 npm 发布配置。

```bash
release_dir="$(mktemp -d)"
SUE_ACCEPTANCE_ARTIFACTS="$release_dir" pnpm test:cli:pack
node scripts/release-schema-dependencies.mjs "$release_dir" --dry-run
```

### 页面样式规则与示例

生成界面时，先按主要内容选择页面构图，再读取关联的局部样式规则。Agent 界面沿用同一套布局和主题规则，宿主提供内容、状态和可用操作。

```bash
pnpm --silent design rule list --layer page
pnpm --silent design rule show global.page-composition
pnpm --silent design rule show page.agent.run --locale zh-CN
```

[静态视觉样例](apps/docs-react/style-gallery/README.md)覆盖普通工作台、Agent 使用端和管理端，并提供关键状态的预览入口。

## 独立 Skill 安装命令

各 skill 包发布后都可以直接通过 npx 安装。默认会以当前 Git 仓库根目录为基准，扫描项目内已存在的 `.codex`、`.cursor`、`.claude` 目录，并安装到对应的 `skills` 子目录；如果都不存在，则安装到项目内兜底目录 `.agents/skills` 并输出提示。`@w-sue/design-web-skill` 提供 `design-web-skill` 和 `design-web-components` 两个独立安装命令；`design-web-scenarios` 由 `@w-sue/design-web-scenarios` 单独安装。

```bash
npx @w-sue/design-ui-skill
npx @w-sue/design-web-skill
npx --package @w-sue/design-web-skill design-web-components
npx @w-sue/design-web-scenarios
```

可用参数：

```bash
npx @w-sue/design-ui-skill --agent codex --agent cursor
npx @w-sue/design-web-skill --global --all
npx --package @w-sue/design-web-skill design-web-components --global --all
npx @w-sue/design-ui-skill --global --agent cursor
npx @w-sue/design-web-skill --path ~/.codex/skills
```

传 `--global` 时在用户目录下使用同样的扫描规则。`--agent` 指定安装目标，`--path` 指定自定义 skills 根目录并优先采用。遇到同名 skill 时默认报冲突，使用 `--force` 可替换。

## 规范演进原则

- `@w-sue/design-spec` 是规范事实源，禁止写入下游实现字段。
- 设计文档工作流和 Web 映射是下游对齐规则，分别放在对应 skill 包内。
- 上游组件源码变化通过映射资产升级与校验命令引入，保持规范层接口稳定。
- 静态样式：`reset` / seed token 出自 `@w-sue/design-spec`；全量组件 CSS 为各 web 包 `dist/sue.css`。消费方（含 docs）只引包路径，详见 [docs/style-architecture.md](docs/style-architecture.md)。

## 规范演进原则

`@w-sue/design-spec` 统一维护 foundation、seed 与明暗语义 token。组件保留 antd 风格的 token API；组件使用 alias/component token，自定义 Frame 使用 foundation。React/Vue 必须同步更新并通过同一规范的契约测试。修改规范后运行 `generate:web-seed` 与 `generate:design-md`，禁止手工改生成文件。0.x 视觉默认值变更按 minor 升级，并提供兼容覆盖；品牌色、功能色算法、正文 14/22 和控件高度保持既定约定。CSS data-theme 与运行时主题算法必须配套。
