---
name: design-web-skill
description: Sue Design Web 实现策略。用于Web 实现策略相关任务，通过固定版本 CLI 按需查询、生成或校验。
---

# Web 实现策略

先读取宿主项目，确定框架、用户任务、主要对象与可用内容。用 `rule list --layer page` 按适用条件选页面构图，再用 `rule show <规则 ID>` 读取默认值。选风格和实现前都先读 `rule show global.page-composition`，据当前判断安排同屏与按需信息，再选整站风格、局部密度和容器边界。局部区域按需跟随 related，只查询实际用到的组件、模式和全局规则。例如，业务详情里的 AI 摘要可组合 page.detail 与 pattern.agent.inline-suggestion。样式任务基于宿主提供的状态与操作，用固定样本检查首屏主次、密度、窄屏与主题。记录采用的规则 ID。用 mapping show 确认组件、service 或 manual 策略，再查询组件与场景。Tabs 用于面板导航，Segmented 用于紧凑互斥选择。手动实现前记录组件能力缺口。服务 API 以调用方式使用。

按主要任务区分同名页面。用于筛选、分页和处理业务记录的「消息中心」选 `page.list`，集合铺满可用工作区。用于阅读标题、摘要、时间和未读状态的收件箱选 `page.inbox`，面板居中限宽。

实现后用宿主内容和状态在浏览器检查适用的布局。业务 Drawer 先查 `rule show component.drawer --section semantic-dom`，打开后核对正文内边距。分页列表核对集合两侧与宿主工作区网格对齐。概览在一张卡片出现提示或长内容时，检查桌面同排卡片上下边缘对齐，以及窄屏堆叠时各卡按内容取高。

CLI 版本：0.3.0；Node >=22.12。首次公开发布后，从 npm 官方 registry 调用：

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design schema cli
npx --package @w-sue/design-cli@0.3.0 sue-design template list --target web
```

CLI 默认输出 JSON。先发现资源，再按资源 ID 或名称读取详情。生成与安装先用 --dry-run，冲突时核对清单后使用 --force。依赖安装、宿主接入与 Figma 实际执行由调用方完成。

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design generate page --template layout-flex --framework react --out ./pages/list --dry-run
```
