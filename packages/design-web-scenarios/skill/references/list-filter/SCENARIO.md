# 筛选列表

## 场景来源

- 需要持续筛选和分页的企业工作区：固定筛选或工具条，数据区使用剩余空间。
- 必须同时处理加载、空数据、请求错误，而不是只画一张表格。

## 业务目标

让用户在确定高度的工作区里筛选、浏览和分页数据。筛选区保持自身高度，主内容区占据剩余空间，状态切换不把整页撑高。

## 场景结构

- 先用 `rule show page.list` 确定工作区边界。独立集合表面填充可用工作区，记录行随内容取高；嵌入的短集合继承宿主面板边界。以下组合适用于持续筛选与翻页。
- 外层 `Flex vertical container="full"`，父级必须有明确高度。
- 固定筛选区：`Form layout="inline"` 或工具条，放在 `container="fixed"`。
- 填充数据区：`Table`、空态、错误提示都放在 `container="fill"` 内。为数据区选择一个滚动容器。
- 固定分页底栏：放在填充数据区之后，和顶部筛选区同为 `container="fixed"`。条数在起始侧，分页在行内末端，窄屏可换行。独立分页时设置 `Table pagination={false}`。

## 核心交互

- 筛选变化后重置到第一页并重新请求。
- `loading` 时表格显示加载，筛选区保持可编辑，除非请求明确要求锁定。
- 无数据时在填充区展示 `Empty`，可附带清空筛选或新建动作。
- 请求失败时在填充区展示 `Alert`，提供重试，不要用整页 Result 替换当前列表上下文。
- 有数据时展示表格；行状态用 `Tag`，不要手写语义色。

## 状态与数据流

- `filters`：筛选表单值。
- `query`：分页、排序，与筛选一起构成请求参数。
- `loading` / `error` / `rows` / `total`：主内容区异步状态。
- 不要用 `calc(100vh - Npx)` 计算表格高度。

## Sue 组件组合

- `Flex`：`full` / `fixed` / `fill`。
- `Form`、`Form.Item`、`Input`、`Select`、`DatePicker`、`Button`。
- `Table`、`Pagination`、`Empty`、`Spin` 或 `Table.loading`、`Alert`、`Tag`。

## 复用建议

- 布局骨架复用 `layout-flex`。本场景只补筛选、表格和三种异步状态的组合。
- 不要抽不存在的 `FilterBar` / `ProTable` 导入；重复出现时再在宿主项目抽本地 helper。
- 两份示例接收宿主的 `requestPage({ keyword, page, pageSize, status?, scope? })`，返回 `{ rows, total }`。React 宿主应传入稳定的函数引用。
- Vue recipe 见 `code/list-filter.vue.tsx`，React recipe 见 `code/list-filter.react.tsx`。

## 反模式

- 虚构 `@w-sue/design-web-scenarios` 的表格容器或筛选条导出。
- 把空态做成全页 Result，导致用户失去筛选上下文。
- 错误时用 `message.error` 一闪而过，填充区仍显示旧数据且不可重试。
- React 任务复制 Vue `.value` 或 `Table full`（若 React 未导出 `full`）。

## 本场景相关 `PATTERNS.md` / `code/` 链接

- `PATTERNS.md`：筛选、请求、空/错/加载态协议。
- `code/list-filter.vue.tsx`：Vue3 TSX 骨架。
- `code/list-filter.react.tsx`：React 骨架。

## 窄屏与分组命中

用 390 px 检查具名侧栏开关与 Escape 的焦点恢复。「更多筛选」保留已应用条件，可清空或保存当前视图。宽表在自身区域横向滚动。宿主可提供记录链接与正文命中，显示片段链接并播报对象数量。范围切换后保留焦点。两端共用 `code/workspace.css`。
