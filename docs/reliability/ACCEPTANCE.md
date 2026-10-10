# 验收记录

本地环境是 Node 24.18.1。Node 18、20、22 没有安装，消费矩阵里的这三个版本没有在本机执行。远程发布没有执行。

## 阶段 1：质量门

验证：

- `pnpm exec vitest run --config vitest.unit.config.ts`（`packages/design-web-react`）第二次结果：**失败**。236 个文件里 82 个失败；3178 条用例里 363 失败、2813 通过、当时还有 2 条 `it.skip`。失败主要是组件断言和 jsdom 布局，不是缺测试工具。这两条 skip 已改成正式用例，没有再跑完整单测。
- 清单：`node scripts/inventory-react-tests.mjs` 写出 598 个 `__tests__` 文件。起点 595 个；删除 `components/__tests__/blog.test.ts`（包内没有 `docs/blog`）；React Compiler 的 Babel 检查改成源码约束。新增回归也记在表里。
- Playwright：Chromium、Firefox、WebKit 已安装。`CI=1 pnpm exec playwright test tests/browser/keyboard.spec.ts tests/browser/a11y.spec.ts` **通过**，9 条。视觉基线只生成了 Sider 页的 Chromium 截图。62 个遗留 `image.test.ts` 没有逐个进 Playwright 截图。

未通过：全量 React 单测、demo/semantic/node 项目、Vue/cssinjs 全量、`tsc` 全量。根 `check` 会跑这些命令，当前不能当绿。

## 阶段 2：发布入口

验证：

- `@sue/design-web-vue` 与 `@sue/cssinjs`、`@sue/design-web-react` 的 `tsdown` **通过**。Vue `dist/date-picker/generate/*.js` 和 `dist/time-picker/locale/*.js` 已生成。Day.js 插件路径带 `.js`。
- `@sue/design-spec` 删除 `dist` 后再次 `pnpm --filter @sue/design-spec run build` **通过**，得到 `dist/index.js` 和 `dist/index.d.ts`。
- `node scripts/acceptance/consume-tarballs.mjs`：四个 tarball 能装进临时工程，安装 **通过**。接着的原生 ESM `import` **失败**。React 的 `tsdown` 以 `preserveModules` 把 picker 拆到 `dist/node_modules`，产物里仍有无扩展名的相对导入、目录导入，以及 `@rc-component/overflow` 这类没有随包安装的依赖。`skipLibCheck: false` 因此没有跑到。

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

未通过：两个文档站、整库 `pnpm run build`、`pnpm run check`。

## 版本

`@sue/design-web-react`、`@sue/design-web-vue`、`@sue/design-spec` 为 `0.1.0`。`@sue/cssinjs`、`@sue/design-web-scenarios`、`@sue/design-web-skill` 仍是 `0.0.6`。

## 刻意未做

- 没有 `npm publish` / `pnpm publish`。
- 没有在本机跑 Node 18/20/22 的消费检查。CI 工作流 `.github/workflows/check.yml` 写了 22、24 的全量检查，以及 18/20/22/24 的 tarball 消费，但没有在 GitHub 上跑。
- `artifacts/tarballs/` 是本地 pack 结果，不能当作原生 ESM 验收通过的产物。
