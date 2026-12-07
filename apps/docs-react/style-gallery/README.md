# Sue Design 样式图鉴

图鉴使用固定输入展示页面构图和状态。顶部链接切换样例或主题。概览、向导和馆藏核对可以通过键盘或触控操作。会话输入在本地样本中发送，刷新页面会恢复初始内容。页脚列出实际使用的规则 ID。

[打开单文件图鉴](../../../artifacts/design-vote/rules-revision/layout-0.2.2/gallery/index.html)。下载后双击 HTML 即可浏览，页面、样式和脚本都在文件内。更新后在仓库根目录重新打包。

```sh
node apps/docs-react/style-gallery/build-standalone.mjs artifacts/design-vote/rules-revision/layout-0.2.2/gallery/index.html
```

## 本地预览

在仓库根目录运行：

```sh
pnpm --filter @w-sue/design-web-react run build:style
pnpm --dir apps/docs-react exec vite --config style-gallery/vite.config.ts --host 127.0.0.1 --port 4184
```

使用仓库已有的 React 组件包构建输出。若 `packages/design-web-react/dist/index.js` 尚未生成，先执行 `pnpm --filter @w-sue/design-web-react run build`。

打开 [样式图鉴](http://127.0.0.1:4184/)。

| 页面 | 链接与状态 |
|---|---|
| 登录、概览 | [登录](http://127.0.0.1:4184/?page=login) · [交付概览](http://127.0.0.1:4184/?page=overview) · [项目增加](http://127.0.0.1:4184/?page=overview&state=busy) |
| 项目列表 | [常规](http://127.0.0.1:4184/?page=list) · [短列表](http://127.0.0.1:4184/?page=list&state=short) · [完整 18 条](http://127.0.0.1:4184/?page=list&state=all) · [筛选无结果](http://127.0.0.1:4184/?page=list&state=empty) · [请求失败](http://127.0.0.1:4184/?page=list&state=error) |
| 分步表单 | [填写](http://127.0.0.1:4184/?page=wizard) · [确认](http://127.0.0.1:4184/?page=wizard&state=review) · [完成](http://127.0.0.1:4184/?page=wizard&state=success) |
| 设置、消息中心 | [设置](http://127.0.0.1:4184/?page=settings) · [消息](http://127.0.0.1:4184/?page=inbox) · [无未读](http://127.0.0.1:4184/?page=inbox&state=empty) · [导航行动计数](http://127.0.0.1:4184/?page=inbox&state=queue) |
| 对象详情 | [含内嵌 AI 建议](http://127.0.0.1:4184/?page=detail) |
| Agent 会话 | [常规](http://127.0.0.1:4184/?page=conversation) · [长回答与引用](http://127.0.0.1:4184/?page=conversation&state=long) · [嵌入式助手](http://127.0.0.1:4184/?page=conversation&state=embedded) · [嵌入长会话](http://127.0.0.1:4184/?page=conversation&state=embedded-long) |
| 运行过程 | [运行中](http://127.0.0.1:4184/?page=run&state=running) · [工具详情](http://127.0.0.1:4184/?page=run&state=expanded) · [已完成](http://127.0.0.1:4184/?page=run&state=complete) · [执行失败](http://127.0.0.1:4184/?page=run&state=failed) |
| 等待确认 | [普通确认](http://127.0.0.1:4184/?page=run&state=confirmation) · [风险确认](http://127.0.0.1:4184/?page=run&state=risk) · [已失效](http://127.0.0.1:4184/?page=run&state=expired) |
| 产物审阅 | [文档](http://127.0.0.1:4184/?page=artifact&state=document) · [代码](http://127.0.0.1:4184/?page=artifact&state=code) · [表格](http://127.0.0.1:4184/?page=artifact&state=table) |
| Agent 管理 | [多 Agent 任务队列](http://127.0.0.1:4184/?page=queue) · [固定编排画布](http://127.0.0.1:4184/?page=canvas) |
| 业务案例 | [馆藏数字化校对](http://127.0.0.1:4184/?page=museum-ocr) |

概览从六个项目增至十八个时，首屏仍突出同一条今日任务。可打开待确认事项、完整项目列表或项目活动。馆藏页把两处识别差异与原文字样并列；来源使用业务快照中的原扫描件摘录。可查看八条完成记录并返回当前校对。

可在链接后追加 `&theme=dark` 查看深色版，`&frame=clean` 隐藏图鉴工具栏和规则栏。产物页在窄屏默认展示产物，也可追加 `&panel=activity` 查看会话面板的独立布局。待确认页追加 `&history=long` 可对照八条已完成记录的布局。

项目常规列表每页显示 6 条。可通过 `?page=list&listPage=2` 直达第 2 页。窄屏编排页可通过 `?page=canvas&panel=properties` 直达属性。两种状态均可通过刷新和主题切换保留。

## 视觉回归

预览启动后，在仓库根目录运行 `node scripts/acceptance/verify-style-gallery.mjs`。脚本在 1440、1024、390 px 的浅色和深色预览中核对页面、状态、规则标注及实际布局。第二个参数可指定截图输出目录，例如 `node scripts/acceptance/verify-style-gallery.mjs http://127.0.0.1:4184/ /tmp/sue-style-gallery`。

运行 `node scripts/acceptance/verify-gallery-task-layouts.mjs http://127.0.0.1:4184/ /tmp/sue-layout.json /tmp/sue-layout-shots`，核对队列、消息、分页、画布和独立会话的布局、交互及截图。

新增布局用例使用 1440 × 920、1024 × 768 和 390 × 640，覆盖两种主题。对照短长消息的输入区位置、末条消息可读性、列表行高与局部滚动、表单居中、馆藏对照和键盘返回。输出目录包含页面截图、逐视图结果和布局实测数据。
