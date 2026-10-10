# React 测试迁移清单

组件 `__tests__` 共 598 个文件。起点是 595 个遗留文件：删除了 `components/__tests__/blog.test.ts`（包内没有 antd 的 `docs/blog`，属于明确不存在的环境），并把 React Compiler 的 Babel 流水线检查改成源码约束。新增的回归文件也记在这张表里。仍在使用的实现测试没有因为失败而被删除。

| 文件 | 处置 | 原因 |
| --- | --- | --- |
| `components/__tests__/17.test.ts` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/__tests__/index.test.ts` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/__tests__/node.test.tsx` | vitest-node | SSR / Node 环境单独成项目，避免被 jsdom 根配置覆盖。 |
| `components/__tests__/setup.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/ContextIsolator.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/capitalize.test.ts` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/copy.test.ts` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/easings.test.ts` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/getScroll.test.ts` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/hooks.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/isPrimitive.test.ts` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/motion.test.ts` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/normalizeIcon.test.ts` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/reactNode.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/responsiveObserve.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/scrollTo.test.ts` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/semanticType.test.ts` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/_util/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/_util/__tests__/useMergeSemantic.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/useMergeSemanticNew.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/useSyncState.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/useZIndex.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/util.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/warning.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/wave-util.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/_util/__tests__/wave.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/affix/__tests__/Affix.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/affix/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/affix/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/affix/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/affix/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/alert/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/alert/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/alert/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/alert/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/alert/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/alert/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/alert/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/anchor/__tests__/Anchor.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/anchor/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/anchor/__tests__/cached-context.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/anchor/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/anchor/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/anchor/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/anchor/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/anchor/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/app/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/app/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/app/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/app/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/app/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/auto-complete/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/auto-complete/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/auto-complete/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/auto-complete/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/auto-complete/__tests__/focus.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/auto-complete/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/auto-complete/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/auto-complete/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/avatar/__tests__/Avatar.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/avatar/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/avatar/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/avatar/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/avatar/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/badge/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/badge/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/badge/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/badge/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/badge/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/badge/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/badge/__tests__/ribbon.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/badge/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/border-beam/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/border-beam/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/border-beam/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/border-beam/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/breadcrumb/__tests__/Breadcrumb.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/breadcrumb/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/breadcrumb/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/breadcrumb/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/breadcrumb/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/breadcrumb/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/breadcrumb/__tests__/itemRender.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/breadcrumb/__tests__/router.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/breadcrumb/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/button/__tests__/ButtonGroupConfirm.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/button/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/button/__tests__/delay-timer.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/button/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/button/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/button/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/button/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/button/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/button/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/button/__tests__/wave.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/calendar/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/calendar/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/calendar/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/calendar/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/calendar/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/calendar/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/calendar/__tests__/select.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/calendar/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/card/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/card/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/card/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/card/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/card/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/card/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/card/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/card/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/carousel/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/carousel/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/carousel/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/carousel/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/carousel/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/cascader/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/cascader/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/cascader/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/cascader/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/cascader/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/cascader/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/cascader/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/cascader/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/checkbox/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/checkbox/__tests__/checkbox.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/checkbox/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/checkbox/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/checkbox/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/checkbox/__tests__/group.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/checkbox/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/checkbox/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/checkbox/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/collapse/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/collapse/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/collapse/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/collapse/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/collapse/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/collapse/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/collapse/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/color-picker/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/color-picker/__tests__/components.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/color-picker/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/color-picker/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/color-picker/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/color-picker/__tests__/gradient.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/color-picker/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/color-picker/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/color-picker/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/config-provider/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/config-provider/__tests__/button.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/components.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/container.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/cssinjs.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/form.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/config-provider/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/locale.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/memo.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/motion.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/nonce.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/pagination.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/popup.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/renderEmpty.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/static.test.ts` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/style.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/target.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/theme.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/useConfig.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/useSize.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/config-provider/__tests__/wave.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/date-picker/__tests__/DatePicker.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/date-picker/__tests__/QuarterPicker.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/date-picker/__tests__/RangePicker.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/date-picker/__tests__/WeekPicker.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/date-picker/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/date-picker/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/date-picker/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/date-picker/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/date-picker/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/date-picker/__tests__/mount.test.ts` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/date-picker/__tests__/other.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/date-picker/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/date-picker/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/descriptions/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/descriptions/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/descriptions/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/descriptions/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/descriptions/__tests__/hooks.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/descriptions/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/descriptions/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/descriptions/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/descriptions/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/divider/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/divider/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/divider/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/divider/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/divider/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/divider/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/divider/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/drawer/__tests__/Drawer.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/drawer/__tests__/DrawerEvent.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/drawer/__tests__/MultiDrawer.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/drawer/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/drawer/__tests__/demo-extend.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/drawer/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/drawer/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/drawer/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/drawer/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/drawer/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/drawer/__tests__/useDrawer.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/dropdown/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/dropdown/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/dropdown/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/dropdown/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/dropdown/__tests__/dropdown-button.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/dropdown/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/dropdown/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/dropdown/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/editable-text/__tests__/level-6.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/empty/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/empty/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/empty/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/empty/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/empty/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/empty/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/empty/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/flex/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/flex/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/flex/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/flex/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/flex/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/float-button/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/float-button/__tests__/back-top.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/float-button/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/float-button/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/float-button/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/float-button/__tests__/group.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/float-button/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/float-button/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/float-button/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/form/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/form/__tests__/compiler.test.ts` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/form/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/form/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/form/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/form/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/form/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/form/__tests__/list-noStyle.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/form/__tests__/list.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/form/__tests__/ref.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/form/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/form/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/grid/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/grid/__tests__/cached-row-context.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/grid/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/grid/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/grid/__tests__/gap.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/grid/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/grid/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/grid/__tests__/server.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/image/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/image/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/image/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/image/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/image/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/image/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/image/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/input-number/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/input-number/__tests__/addon.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/input-number/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/input-number/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/input-number/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/input-number/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/input-number/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/input-number/__tests__/prefix.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/input-number/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/input-number/__tests__/style-class.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/input-number/__tests__/suffix.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/input/__tests__/Password.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/input/__tests__/Search.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/input/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/input/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/input/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/input/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/input/__tests__/focus.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/input/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/input/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/input/__tests__/otp.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/input/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/input/__tests__/textarea.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/input/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/layout/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/layout/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/layout/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/layout/__tests__/dynamic-breakpoint.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/layout/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/layout/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/layout/__tests__/sider-keyboard.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/layout/__tests__/token.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/layout/__tests__/warning.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/locale/__tests__/cached-context.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/locale/__tests__/config.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/locale/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/masonry/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/masonry/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/masonry/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/masonry/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/masonry/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/mentions/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/mentions/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/mentions/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/mentions/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/mentions/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/mentions/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/mentions/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/menu/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/menu/__tests__/cached-context.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/menu/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/menu/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/menu/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/menu/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/menu/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/menu/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/menu/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/message/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/message/__tests__/config.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/message/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/message/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/message/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/message/__tests__/hooks.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/message/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/message/__tests__/immediately.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/message/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/message/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/message/__tests__/static-warning.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/message/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/modal/__tests__/Modal.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/modal/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/modal/__tests__/confirm.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/modal/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/modal/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/modal/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/modal/__tests__/hook.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/modal/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/modal/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/modal/__tests__/static-warning.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/modal/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/notification/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/notification/__tests__/config.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/notification/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/notification/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/notification/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/notification/__tests__/hooks.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/notification/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/notification/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/notification/__tests__/placement.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/notification/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/notification/__tests__/static-warning.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/pagination/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/pagination/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/pagination/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/pagination/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/pagination/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/pagination/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/pagination/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/pagination/__tests__/simple.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/pagination/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/popconfirm/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/popconfirm/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/popconfirm/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/popconfirm/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/popconfirm/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/popconfirm/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/popconfirm/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/popconfirm/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/popover/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/popover/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/popover/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/popover/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/popover/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/popover/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/popover/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/progress/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/progress/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/progress/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/progress/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/progress/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/progress/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/progress/__tests__/placement.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/progress/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/qrcode/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/qrcode/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/qrcode/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/qrcode/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/qrcode/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/qrcode/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/qrcode/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/radio/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/radio/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/radio/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/radio/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/radio/__tests__/group.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/radio/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/radio/__tests__/radio-button.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/radio/__tests__/radio.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/radio/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/radio/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/rate/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/rate/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/rate/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/rate/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/rate/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/segmented/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/segmented/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/segmented/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/segmented/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/segmented/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/segmented/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/segmented/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/select/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/select/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/select/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/select/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/select/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/select/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/select/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/skeleton/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/skeleton/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/skeleton/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/skeleton/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/skeleton/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/skeleton/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/skeleton/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/slider/__tests__/SliderTooltip.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/slider/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/slider/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/slider/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/slider/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/slider/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/slider/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/slider/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/slider/__tests__/tooltip.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/slider/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/space/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/space/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/space/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/space/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/space/__tests__/gap.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/space/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/space/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/space/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/space/__tests__/space-compact.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/spin/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/spin/__tests__/delay.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/spin/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/spin/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/spin/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/spin/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/spin/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/splitter/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/splitter/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/splitter/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/splitter/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/splitter/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/splitter/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/splitter/__tests__/keyboard.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/splitter/__tests__/lazy.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/splitter/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/splitter/__tests__/size.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/splitter/__tests__/ssr.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/statistic/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/statistic/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/statistic/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/statistic/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/statistic/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/statistic/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/statistic/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/switch/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/switch/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/switch/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/switch/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/switch/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/switch/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/switch/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/switch/__tests__/wave.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/table/__tests__/Sorter.value.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/table/__tests__/Table.IE.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/table/__tests__/Table.expand.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/table/__tests__/Table.filter.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/table/__tests__/Table.order.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/table/__tests__/Table.pagination.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/table/__tests__/Table.rowSelection.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/table/__tests__/Table.sorter.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/table/__tests__/Table.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/table/__tests__/Table.virtual.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/table/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/table/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/table/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/table/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/table/__tests__/empty.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/table/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/table/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/table/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/tabs/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/tabs/__tests__/animated.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/tabs/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/tabs/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/tabs/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/tabs/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/tabs/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/tabs/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/tag/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/tag/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/tag/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/tag/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/tag/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/tag/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/tag/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/theme/__tests__/shadow-spec.test.ts` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/theme/__tests__/token.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/theme/__tests__/util.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/time-picker/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/time-picker/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/time-picker/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/time-picker/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/time-picker/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/time-picker/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/time-picker/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/time-picker/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/timeline/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/timeline/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/timeline/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/timeline/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/timeline/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/timeline/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/timeline/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/tooltip/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/tooltip/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/tooltip/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/tooltip/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/tooltip/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/tooltip/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/tooltip/__tests__/tooltip.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/tooltip/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/tooltip/__tests__/unique.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/tour/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/tour/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/tour/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/tour/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/tour/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/tour/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/tour/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/transfer/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/transfer/__tests__/actions.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/transfer/__tests__/customize.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/transfer/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/transfer/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/transfer/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/transfer/__tests__/dropdown.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/transfer/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/transfer/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/transfer/__tests__/search.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/transfer/__tests__/section.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/transfer/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/tree-select/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/tree-select/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/tree-select/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/tree-select/__tests__/demo.test.tsx` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/tree-select/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/tree-select/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/tree-select/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/tree/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/tree/__tests__/checkable-align-debug.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/tree/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/tree/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/tree/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/tree/__tests__/directory.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/tree/__tests__/dropIndicator.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/tree/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/tree/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/tree/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/tree/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/tree/__tests__/util.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/upload/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/upload/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/upload/__tests__/demo-semantic.test.tsx` | vitest-semantic | 语义 demo 快照留在 Vitest jsdom。 |
| `components/upload/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/upload/__tests__/dragger.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/upload/__tests__/image.test.ts` | playwright-visual | 截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。 |
| `components/upload/__tests__/semantic.test.tsx` | vitest-semantic | 语义 classNames/styles 单测留在 Vitest jsdom。 |
| `components/upload/__tests__/type.test.tsx` | compile-and-vitest | 类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。 |
| `components/upload/__tests__/upload.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/upload/__tests__/uploadlist.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |
| `components/watermark/__tests__/a11y.test.ts` | playwright-a11y | 真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。 |
| `components/watermark/__tests__/demo-extend.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/watermark/__tests__/demo.test.ts` | vitest-demo | demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。 |
| `components/watermark/__tests__/index.test.tsx` | vitest-unit | 仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。 |

## 汇总

- compile-and-vitest: 21
- playwright-a11y: 65
- playwright-visual: 62
- vitest-demo: 130
- vitest-node: 1
- vitest-semantic: 111
- vitest-unit: 208
