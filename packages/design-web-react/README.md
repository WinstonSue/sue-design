# @ylib/design-web-react

公司内部 React 组件源码包，作为 `@ylib/design-web-react` 的统一组件库入口维护。

## 项目定位

- 维护 Ylib Design Web 侧 React 基础组件源码。
- 对外保持统一入口 `@ylib/design-web-react`。
- 文档与示例见 monorepo 内 [`apps/docs-react`](../../apps/docs-react)（与 Vue 侧 [`apps/docs`](../../apps/docs) 并列）。

## 常用命令

```bash
pnpm --filter @ylib/design-web-react run build
pnpm --filter @ylib/design-web-react test
pnpm --filter docs-react dev
```

## 使用

```tsx
import { Button, ConfigProvider } from '@ylib/design-web-react'
import zhCN from '@ylib/design-web-react/locale/zh_CN'
```

默认样式前缀为 `yc`（与 Vue 包 `@ylib/design-web` 一致）。
