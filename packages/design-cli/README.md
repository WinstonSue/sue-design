# @w-sue/design-cli 0.2

外部 Agent 默认通过 `sue-design` 查询设计和 Web 资料。CLI 也提供双框架模板、设计交接校验和六个可按需安装的轻量 skills。需要 Node ≥22.12。`0.3.0` 待发布。

## 使用

发布后从宿主项目通过 npm 官方 registry 运行固定版本。资料随 CLI 分发，安装后查询可离线运行。

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design component show Button --framework react --section API
```

在本仓库中使用以下命令。

```bash
pnpm --filter @w-sue/design-cli build
pnpm --silent design schema cli
pnpm --silent design rule list --layer page --topic visualization
pnpm --silent design rule show page.visualization.overview
pnpm --silent design rule show component.statistic --framework react
pnpm --silent design search 按钮 --target all
pnpm --silent design component show Button --framework react --section API
pnpm --silent design example list button --framework vue
pnpm --silent design example show button basic --framework vue
pnpm --silent design token show global --framework react
pnpm --silent design mapping show RadioButtonGroup --framework react
pnpm --silent design scenario show layout-flex
pnpm --silent design template list --target design
pnpm --silent design init /path/to/app --template form-basic --framework react --dry-run
pnpm --silent design generate page --template layout-flex --framework vue --out /path/to/pages/list --dry-run
pnpm --silent design generate design --template form-step --out /path/to/design --dry-run
pnpm --silent design validate design /path/to/design/design.json
pnpm --silent design skills install --target all --agent codex --dry-run
```

发布前运行 `pnpm --dir packages/design-cli pack --pack-destination /private/tmp/sue-cli` 生成本地包，再用 `npx --package /private/tmp/sue-cli/w-sue-design-cli-0.3.0.tgz sue-design schema cli` 验证。

需要工作流指引时，发布后用 `npx --package @w-sue/design-cli@0.3.0 sue-design skills install --target web --agent codex --dry-run` 预览安装，再移除 `--dry-run` 执行。更新旧 Skill 时预览和执行均加 `--force`，它会替换选中的同名 skill 目录。批量语义 DOM 可从对应框架的文档站读取 `/llms-semantic.json`。

## 命令协议

0.2 直接替换旧版 `list/docs/examples` 等平铺命令；默认 JSON，不再需要 `--json`。成功或错误均输出单个 `schemaVersion: 2` 信封，包含 `cliVersion/command/target/framework/sources/warnings` 及 `data` 或 `error`。失败退出码 1。`--format markdown` 用于人工阅读。通过 `schema cli` 发现命令与生成参数。

`component/example/token/scenario/template/guide` 使用 `list/show`；`mapping show` 接受语义组件或别名。show 可按稳定资源 ID 读取。`--locale zh-CN|en-US` 默认中文，缺少译文返回来源语言并警告。结果包含来源文件、版本及 SHA-256，API 以分节正文提供，不是完整类型数据库。SFC 示例与 TSX 模板分别标记，不能直接混用。模板目录包含六类 × React/Vue3 TSX；list-filter 仍是可查询 recipe。

Web 查询支持 `--framework react|vue`，否则读取 `--cwd` 下最近 package.json 的依赖，Sue 包优先。歧义必须明确指定。跨目标搜索和模板目录可不指定框架；新项目 init 必须指定框架。设计查询与框架无关。

## 按页面任务查规则

用 `rule list` 比较候选。结果只有元数据，包含规则 ID、层级、主题、适用条件、规则性质和适用范围。四个层级是 `global`、`page`、`pattern`、`component`。用 `--topic` 缩小主题，例如 `visualization`、`detail` 或 `tabs`。默认查询 Web 和共享规则，`--target design` 查询 设计与共享规则，`--target all` 查找两侧的候选。

用 `rule show <ID>` 读取选中的规则。页面规则的 `related` 可给出组件在该页的用途和适用条件。只继续查询实际用到的组件和模式，并在方案里记录规则 ID。需要进一步缩小正文时，可用 `--section` 加稳定锚点、唯一标题或完整标题路径，例如 `--section overview`。同名标题会返回候选路径。

共享规则可以在空目录查询。框架专属规则使用宿主项目或显式 `--framework`。规则返回实际语言、源文件、源版本和哈希值。`level` 为 `requirement`、`default` 或 `reference`。历史研究和案例仍可查询，标为 `reference`。示例和生成模板通过各自的命令获取。

## 生成与接入

`init` 提供独立 Vite 项目；`generate page` 提供 Page.tsx、model.ts、CSS 与接入说明。模板使用 Button/Card 等真实公开导出及可访问的原生表单与表格；静态示例通过类型明确的 actions 接口连接宿主请求与路由。依赖精确固定，安装由调用方执行。生成器不改宿主依赖、路由或权限。

生成和初始化命令先计算文件清单。`--dry-run` 预览清单，已有文件冲突时默认失败。`--force` 只替换清单中的生成文件，写入失败会恢复已有文件。`skills install` 支持 `--agent codex|cursor|claude`（可重复）、`--all`、`--global`、`--path`，并记录安装版本与哈希。



## 验证

```bash
pnpm test:cli
pnpm --filter @w-sue/design-cli typecheck
pnpm skill:validate
pnpm test:cli:pack
```

pack 验收在仓库外安装 tarballs，生成全部十二个项目并执行类型检查、生产构建和浏览器交互；六份设计产物及六个 skills 同时验收。tarballs 和结果保存于 artifacts/agent-cli。

## 设计 JSON

`schema design` 返回 Sue 设计文档规范。用 `validate design <file>` 校验，或从本项目的模板生成设计文档。`generate design --input <file> --out <dir>` 校验后保留输入文档和 token 快照，输出 `design.json` 和说明。
