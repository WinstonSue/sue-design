# Sue Design Skills

把 Sue Design 的设计规范、设计稿生成 skill 和 Web 页面代码生成 skill 拆成独立包，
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
      └── @sue/design-web-skill -> Vue3 TSX / React page generation skills
```

组件、变体、状态、token 均来自 `packages/design-spec/spec-assets` 本地资产。
Figma 渲染规则维护在 `packages/design-ui-skill`，Web 映射规则维护在 `packages/design-web-skill`，并按宿主框架分流。

## 包结构

| 包 | 作用 |
|----|------|
| `packages/design-spec` | 规范资产包：中立组件语义、token、presets、`reset.css` / `tokens.css` |
| `packages/design-web-react` | Sue Design React 组件源码包（`@sue/design-web-react`） |
| `packages/design-ui-skill` | 设计稿生成 skill：面向 Figma 生成流程与渲染规则 |
| `packages/design-web-skill` | 前端代码生成 skills：Vue3 TSX / React 策略映射，以及对应组件 API 资料 |
| `packages/design-web-vue` | Sue Design Vue3 组件源码包（`@sue/design-web-vue`），内部维护说明见 `packages/design-web-vue/README.md` |
| `packages/design-web-scenarios` | 场景实现参考包（`@sue/design-web-scenarios`），含 Vue 与 React recipe |

## 框架分流

Agent 先读宿主依赖，锁定唯一 `importSource`，再只使用该框架的 mapping rules、组件参考和场景 recipe：

- `@sue/design-web-vue` → `skill-references/` 现有 Vue 资料与 `web-mapping-rules.ts`
- `@sue/design-web-react` → `skill-references/react/` 与 `web-mapping-rules.react.ts`

禁止把 Vue 导入、`v-model`、`#slot` 或 SFC 示例写进 React 实现，也禁止反向混用。

## Web 组件分层说明

Web 侧组件分层是项目级/组件库级定位，不属于 `design-web-skill` 的消费方运行资产。

| 分类 | 定位 | 四维规则 | 包归属 |
|------|------|----------|--------|
| `core` | 核心基础组件 | 高频、高稳定、高复用、低复杂度 | `@sue/design-web-vue` / `@sue/design-web-react` |
| `extended` | 扩展基础组件 | 低频、高稳定、高复用、低复杂度 | `@sue/design-web-vue` / `@sue/design-web-react` |
| `scenarios` | 场景组件最佳实现 | 高频、高稳定、复用和复杂度视场景而定 | `@sue/design-web-scenarios` |

`core`、`extended`、`scenarios` 只表达组件定位和项目归属，不是导入子路径。消费方仍统一从当前框架的组件包导入基础组件，不使用 `/core` 或 `/extended` 子路径。

## Out of Scope（非目标范围）

- `@sue/design-spec` 不维护 Figma 渲染规则、框架 import、prop 映射或事件映射。
- `@sue/design-ui-skill` 不生成前端业务代码。
- `@sue/design-web-skill` 按宿主框架分流，不在同一份实现里混用 Vue 与 React API。
- `design-web-scenarios` 只提供企业后台场景实现参考，不虚构 `@sue/design-web-scenarios` 尚未导出的组件，也不上推宿主产品的页面壳或品牌主题。

## 下游接入契约

- 设计侧输入：产品意图或 design-spec 节点 + `@sue/design-spec` 版本。
- 设计侧输出：可落到 Figma 的组件实例、Frame 层级、token 应用与布局策略。
- 前端侧输入：产品意图或 design-spec 节点 + 宿主使用的 `@sue/design-web-vue` 或 `@sue/design-web-react` 版本。
- 前端侧输出：当前框架的页面代码与可追踪的组件映射。

skills-manager 通过各包 `package.json` 的 `skills` 字段安装 `dist/` 下的 skill 目录。npx bin 仍按命令分别安装，默认行为不变。

## 常用命令

```bash
pnpm install        # 安装依赖
pnpm build          # 构建所有 packages
pnpm --filter @sue/design-web-skill run skill:generate:react  # 从 docs-react 生成 React 组件参考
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

## 规范演进原则

`@sue/design-spec` 统一维护 foundation、seed 与明暗语义 token。组件保留 antd 风格的 token API；组件使用 alias/component token，自定义 Frame 使用 foundation。React/Vue 必须同步更新并通过同一规范的契约测试。修改规范后运行 `generate:web-seed` 与 `generate:design-md`，禁止手工改生成文件。0.x 视觉默认值变更按 minor 升级，并提供兼容覆盖；品牌色、功能色算法、正文 14/22 和控件高度保持既定约定。CSS data-theme 与运行时主题算法必须配套。
