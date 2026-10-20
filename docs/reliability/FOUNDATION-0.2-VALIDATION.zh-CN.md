# 设计规范 0.2 验收记录

日期：2026-10-20。分支：`codex/design-spec-foundation`。

## 已实施

- 现有 Table 列宽拖拽改动先独立提交为 `4e3f2d8e`。
- Foundation、明暗 CSS、结构校验、React/Vue 契约基线：`c92d26fb`。
- 全局中性色、圆角、字体、动效和层级阴影：`d66644b3`。
- 中性 hover、按钮无阴影、Segmented、炭灰导航：`0d75f3e4`。
- 中英文规范、实时 token 预览、生成 design.md、定制主题文档及 Skill：`172efd78`。
- design-spec / React / Vue 升级至 0.2.0；两个变更的 Skill 包升级至 0.1.0。React 运行时版本改为读取包版本，避免继续导出旧的 0.0.1-beta 常量。

## 验证结果

- `generate:web-seed` 及 `generate:design-md` 已执行，`design-spec:validate` 通过，包含所有生成文件与 design.md 的漂移检查。
- `pnpm typecheck` 通过。
- 主题、契约与 CSS 专项测试：7 个文件、75 项通过。覆盖明暗默认值、组件工厂、自定义背景/文字/圆角/品牌色/投影色、关闭动效、明暗投影与发丝线。
- `pnpm skill:generate:react`、`pnpm skill:aggregate`、两套框架 `build:llm` 已执行；`pnpm skill:validate` 通过。
- `pnpm build` 通过，包含两个框架的静态 CSS 提取。
- `SUE_BROWSER_TEST_PORT=4189 pnpm test:browser`（新服务、普通截图比较模式）：Chromium / Firefox / WebKit 共 10 项通过，2 项按原有测试规则仅在 Chromium 执行。
- `pnpm acceptance:consume` 通过：安装新 tarball、原生 ESM、SSR、类型解析，以及新增 foundation 导出、暗色容器、seed 和运行时版本检查。

- 两套文档站专项浏览器验收：5 个流程全部通过，覆盖 80 个明暗组件 demo 和 10 个中英文规范页，产生 90 张检查截图。Popover/Tooltip 检查打开状态与箭头，Modal/Drawer/Message/Notification 检查打开状态；截图关闭动画，避免记录过渡中的颜色和尺寸。
- 已查看 React/Vue 暗色 Popover、亮色 Modal 和规范色板。React 独立 demo 原有暗色白背景回退已修复为主题 token；两套浮层几何和暗色表面一致，未发现需要额外调整箭头阴影的接缝。
- 原有截图默认像素容差会忽略中性色差；侧栏截图增加 `rgb(24, 24, 24)` 实际颜色断言与零容差比较，检查后仅更新这一张视觉基线。普通浏览器配置不再复用已有服务，支持 SUE_BROWSER_TEST_PORT 指定独立端口。

## 全量门禁尚未通过

阶段 1 恢复 React 测试发现后，完整测试已出现 2,094 个失败；这次非 CI 运行自动写入了 110 个快照，未将这些无关快照变更提交。最终 `CI=1 pnpm check` 在类型检查通过后，于测试阶段退出：803 个文件中 538 通过、265 失败；8,044 项通过、2,199 项失败、53 跳过，另有 8 个错误。两次运行的快照写入模式不同，失败数差值不能直接当作回归数。

失败涉及 Splitter 尺寸测量、旧 DOM 快照、语义 demo 的 `@/hooks/useLocale` 路径解析、日期与触发器 mock 等。没有跳过这些测试或批量接受快照。尚未逐项完成全部失败的归因与修复，因此不宣称全量测试通过，也不满足“每阶段 pnpm check 全绿”的验收条件。阶段 3 首次检查的未使用变量错误已修复，最终类型检查通过。

额外运行 docs-react 全站 `tsc --noEmit` 仍有既有 demo/API 类型错误（例如 Typography JSX 用法、Space 的 middle 值及 ImportMeta.glob 类型）；新增 SpecTokens / MdDocPage 未出现在该次错误列表中。该命令不属于根 typecheck 脚本。

## 浏览器复验方法

- `pnpm --filter @sue/design-web-react test:foundation-docs`：先提取两套 CSS，再启动两个文档站，对比 20 类组件的同一独立 demo、明暗模式与中英文规范页。覆盖浮层、弹窗、抽屉、消息和通知的打开状态。截图保存至 `artifacts/foundation-docs/`，作为检查证据，不自动更新图片基线。
- `pnpm --filter @sue/design-web-react test:table-docs`：既有 Table 文档交互验收。
- 普通 `test:browser` 不收集 `*.docs.spec.ts`；文档测试使用独立配置启动所需的文档站，避免因缺少文档服务而误报。
- 不要在文档浏览器验收期间运行清空 dist 的包构建；先构建再检查。文档截图输出与普通浏览器测试输出目录分离。

浏览器逐页加载还暴露了既有 demo 的 Calendar/Menu 引用错误。组件对比使用文档站已有的独立 demo 路由，规范页通过正式 guide 路由检查，避免其他 demo 的运行错误干扰目标示例。
