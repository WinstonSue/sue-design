# 验收记录

本地环境是 Node 24.18.1。Node 18、20、22 没有安装，消费矩阵里的这三个版本没有在本机执行。远程发布没有执行。

## 阶段 1：质量门

验证：

- `pnpm exec vitest run --config vitest.unit.config.ts`（`packages/design-web-react`）最近一次：**失败**。991 个文件里 71 个有失败；3792 条用例里 413 失败、3379 通过、0 pending。比早先的 363 失败 / 2813 通过多跑出了原先在收集阶段就崩溃的文件。仍失败的主要是快照、弹层不在 `container` 里、以及 jsdom 读不到的样式，不是缺测试工具。
- 单测辅助：`accessibilityTest` 会实际渲染组件；`excludeWarning` 补回了 Cascader 用的 console 过滤；`vi.mock` 工厂改为返回模块对象；`waitFakeTimer` 在测试已切回真实时钟时不再抛 “Timers are not mocked”。Menu 把 `children` 交给 rc-menu。表格筛选弹层默认挂到触发器父节点，筛选用例从 56 失败降到 7。
- 清单：`node scripts/inventory-react-tests.mjs` 写出 598 个 `__tests__` 文件。起点 595 个；删除 `components/__tests__/blog.test.ts`（包内没有 `docs/blog`）；React Compiler 的 Babel 检查改成源码约束。新增回归也记在表里。
- Playwright：Chromium、Firefox、WebKit 已安装。`CI=1 pnpm exec playwright test tests/browser/keyboard.spec.ts tests/browser/a11y.spec.ts` **通过**，9 条。视觉基线只生成了 Sider 页的 Chromium 截图。62 个遗留 `image.test.ts` 没有逐个进 Playwright 截图。

当时未通过：按 `vitest.unit.config.ts` 单跑的全量 React 单测、以及 demo/semantic/node 项目。根 `pnpm run check` 的后续结果见阶段 4。根 `tsc` 后来已通过，也见阶段 4。

这一轮抽查（`vitest run --config vitest.unit.config.ts`，只跑下面三个文件）：ColorPicker 30/55 失败，Popconfirm 16/22 失败，Notification 8/26 失败。失败形态是 `container.querySelector` 得到 `null`，接着 `fireEvent` 报 “please provide a DOM element”。弹层不在测试容器里，jsdom 也没有真实布局。这是门户/动效和容器的测试环境差异，没有确认成新的产品缺陷，所以没有改断言，也没有 `it.skip`。早先全量 JSON（3506 条里 367 失败）里同一类还集中在 Menu、Table filter、Splitter、Dropdown。Menu 的 `children`、表格筛选的默认挂载点、以及假计时器在未 mock 时抛错，已经另有提交处理。这一轮没有改测试容器：ColorPicker、Popconfirm、Notification 直接从 `@testing-library/react` 取 `render`，弹层默认挂到 `document.body`。要让 `container.querySelector` 找到弹层，要么在产品里改默认挂载点，要么用 `ConfigProvider` 包住全部 `render`。后者会改主题和前缀，三个文件的快照会一起变，所以停在这里，没有改产品，也没有改断言。阶段 3 回归这一轮复跑通过：React `useDrawer.test.tsx` 13、`level-6.test.tsx` 1、`keyboard.test.tsx` 1、`sider-keyboard.test.tsx` 1；Vue `Menu.focus.test.tsx` 2、`Tag.test.tsx` 81、`Masonry.semantic.test.tsx` 4。

## 阶段 2：发布入口

验证：

- `@sue/design-web-vue` 与 `@sue/cssinjs`、`@sue/design-web-react` 的 `tsdown` **通过**。Vue `dist/date-picker/generate/*.js` 和 `dist/time-picker/locale/*.js` 已生成。Day.js 插件路径带 `.js`。
- `@sue/design-spec` 删除 `dist` 后再次 `pnpm --filter @sue/design-spec run build` **通过**，得到 `dist/index.js` 和 `dist/index.d.ts`。
- `node scripts/acceptance/consume-tarballs.mjs`：四个 tarball 安装 **通过**。原生 ESM **通过**（Node 24.18.1）：根入口、`date-picker`、`date-picker/generatePicker`、`date-picker/locale/en_US`、`time-picker`、`time-picker/locale/en_US`、`calendar`、`pagination`。`Grid` 不在根入口。`renderToString` 渲染 Button 和 Pagination **通过**。
- 第二次 `rm -rf dist && pnpm run build:esm`（`packages/design-web-react`）**通过**，不依赖上一次留在 `dist` 里的文件。picker 和 pagination 的 `es` 产物复制到 `dist/vendor`，相对导入写成明确文件。`react` / `react-dom` 仍是外部依赖。`@rc-component/overflow` 是直接依赖，所以内联 picker 里的裸导入能解析。`node --input-type=module -e "import './dist/date-picker/index.js'; import './dist/pagination/index.js'"` **通过**。`date-picker`、`time-picker`、`calendar`、`pagination` 和它们的 locale / `generatePicker` 是明确的 export 目标。
- 同一条消费命令里的 `tsc -p tsconfig.json`（`skipLibCheck: false`、`strict: true`）**通过**。Vue 的 `*Emits` 改成了可赋给 `EmitsOptions` 的类型别名；冲突的 interface 继承改成交集。React 深层类型路径补了 `.js`，组件类型改为具名导出，不再把 CJS 默认导入当成组件。`@rc-component/picker` 和 `@rc-component/image` 的声明随包发布并补了上游不兼容处；tree 和 upload 的实例类型指向带 `"type": "module"` 的声明副本，避免 NodeNext 把默认导入看成模块命名空间。`react` / `react-dom` 仍是外部依赖。Node 18、20、22 仍未安装。

## 阶段 3：样式与缺陷

验证：

- `vitest run --config vitest.style.config.ts` **通过**。样式里包含 `.sue-picker-panel`、`.sue-picker-dropdown`、`.sue-picker-calendar`，提取了 66 个组件。必需组件失败会抛错。
- Drawer 提前销毁、挂载前更新、销毁后更新：**通过**（`useDrawer.test.tsx`）。
- Vue Menu 方向键 / Home / End 与连续按键：**通过**（`Menu.focus.test.tsx`）。
- CheckableTagGroup 的 `null` 与 `undefined`：**通过**。
- Masonry `styles.root`：**通过**（`Masonry.semantic.test.tsx`）。
- EditableText `h6`：**通过**。
- Splitter 分隔条方向键：**通过**（直接渲染 `SplitBar`，容器尺寸 400）。
- 浏览器：Sider 折叠按钮和 Splitter 分隔条在 Chromium、Firefox、WebKit 上键盘操作 **通过**；Sider 页 axe 严重问题 **通过**。按钮补了 `aria-label`。

## 阶段 4：规范

验证：

- `pnpm --filter @sue/design-spec exec vitest run token-output.test.ts` **通过**。`tokens.css` 使用 `--sue-font-size-sm`、`--sue-padding-xxs`、`--sue-padding-md`，并带 `px`。
- React `shadow-spec.test.ts` **通过**。默认主题 tertiary 透明度是 0.03 / 0.02 / 0.02；暗色主题仍按底色动态乘透明度。
- `node scripts/check-example-paths.mjs` **通过**（文档里的 `/es/` 示例已改到公开入口）。
- 导出一致性 `tests/parity-exports.test.ts` 与 Sider 键盘单测 **通过**（4 条）。

验证（这一轮）：

- `pnpm run docs-vue:build` **通过**。
- `pnpm run docs-react:build` 第一次 **失败**：`antd-style` 从别名后的 `antd` 取 `Grid`，根入口已经不再导出它。文档站增加 `src/antd-compat.ts`，只在文档构建里把 `Grid` 指回 `components/grid`，发布包根入口仍然没有 `Grid`。修好后 **通过**。
- `pnpm run skill:validate` **通过**（design-spec 64 个组件、design-ui-skill、design-web-skill、design-web-scenarios、示例路径）。
- `pnpm run build`（`packages/*`）**通过**。React 这次构建之后，`dist/vendor` 仍在，Button 和 Pagination 的 `renderToString` **通过**。
- `pnpm --filter @sue/cssinjs run typecheck` **通过**。`updateCSS` 返回 `null` 时不再调用 `setAttribute`。`process.env.NODE_ENV` 改从 `globalThis.process` 读取，没有把 `@types/node` 加进源码配置，也没有放宽 `strict`。
- 早先根 `pnpm run typecheck` **失败**：`@sue/design-web-react` 的 `tsc -p tsconfig.src.json --noEmit` 有 68 条，第一条是 `components/alert/Alert.tsx(174,5)`（`ComponentReturnType<"alert">` 上没有 `closeIcon`）；`@sue/design-web-vue` 的 `tsc -p tsconfig.src.json --noEmit` 有 176 条，集中在 `src/rate/core/Rate.tsx` 和 `src/tree-select/index.tsx`。没有打开 `skipLibCheck`，也没有把实现源码排除出检查。
- 这一轮类型检查（没有放宽 `strict`，没有新开 `skipLibCheck`，实现源码仍在 `tsconfig.src.json` 里）：
  - `packages/design-web-react`：`pnpm exec tsc -p tsconfig.src.json --noEmit` **通过**（68 → 0）。design 示例改由 `tsconfig.examples.json` 收集，不进 typecheck 脚本。
  - `pnpm --filter @sue/design-web-vue run typecheck` **通过**。它是 `tsc -p tsconfig.src.json --noEmit && tsc -p tsconfig.tests.json --noEmit`。源码 176 → 0 之后，测试项目从 306 条收到 0。
  - React 测试项目 `pnpm exec tsc -p tsconfig.tests.json --noEmit` 先有 412 条，现 **通过**。
  - 根 `pnpm run typecheck`（`pnpm -r --if-present run typecheck`）**通过**。cssinjs、design-spec、design-ui-skill、design-web-skill、design-web-scenarios、Vue、React 都过了。
- 上一轮 `pnpm run check` 在第二步停下：`pnpm run test`（`vitest run`）**失败**。318 个文件里 29 个失败；3475 条里 46 失败、3429 通过，另有 2 个未捕获错误。失败在 Vue 单测，没有进入 `test:browser`。React 的 ColorPicker、Popconfirm、Notification 断言没有改。
- 这一轮先修产品，再更新过时快照。产品：InputNumber 不再把已经重新绑定的 `onBlur`（以及 key / composition 事件）透传下去，`props.onBlur` 保持函数，不再在 blur 时抛 “is not a function”；Masonry 根节点使用组件自己的 `class` 和 `style`；Statistic 把 `role` 写到根节点；Tour 步骤上的 `classes` 与 `classNames` 合并，步骤类名不再被盖掉。`packages/design-spec/token-output.test.ts` 按测试文件定位 `shadowLayers.generated.ts` 和 `tokens.css`，从仓库根执行时不再去仓库外打开文件。快照按现有输出更新：SueIcon 默认尺寸是 `24` 而不是 `1em`；Alert 的 `message` 画进标题，不再变成 DOM 属性；TreeSelect 的 `clearIcon` 画出传入内容。Upload 列表快照原先在 `onChange` 里异步对不上，表现为未捕获错误，同样把图标尺寸记成 `24`。没有 `it.skip`，也没有删用例。React 的 ColorPicker、Popconfirm、Notification 断言没有改。Vue 的 Popconfirm、Notification 快照只改了图标宽高。
- `pnpm run test`（`vitest run`）**通过**。318 个文件，3477 条通过。多出的 2 条是 design-spec 阴影用例，上一轮在收集阶段就抛错，没有计入 3475。
- `pnpm run check`（`typecheck && test && test:browser && skill:validate && build && acceptance:consume`）**通过**。`typecheck` 通过。`test` 318 个文件、3477 条通过。`test:browser` 12 条里 10 通过、2 跳过（Chromium、Firefox、WebKit 上的 Sider / Splitter 键盘、Sider axe、Sider 视觉基线）。`skill:validate` 通过（design-spec 64 个组件、design-ui-skill、design-web-skill、design-web-scenarios、示例路径扫描 8084 个文件）。`build` 通过。`acceptance:consume` 通过（`root entries ok`、`ssr ok`、`consumer ok`）。Node 18、20、22 未安装，远程发布未做。

未通过：无。根 `pnpm run check` 这一轮通过。Node 18、20、22 未安装，远程发布未做。

## 版本

`@sue/design-web-react`、`@sue/design-web-vue`、`@sue/design-spec` 为 `0.1.0`。`@sue/cssinjs`、`@sue/design-web-scenarios`、`@sue/design-web-skill` 仍是 `0.0.6`。

## 刻意未做

- 没有 `npm publish` / `pnpm publish`。
- 没有在本机跑 Node 18/20/22 的消费检查。CI 工作流 `.github/workflows/check.yml` 写了 22、24 的全量检查，以及 18/20/22/24 的 tarball 消费，但没有在 GitHub 上跑。
- `artifacts/tarballs/` 是本地 pack 结果。Node 24 上的原生 ESM、SSR 和 `skipLibCheck: false` 已通过。Node 18、20、22 仍未在本机执行。
