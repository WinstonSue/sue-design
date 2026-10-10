# 0.1.0 迁移说明

本说明覆盖这次可靠性修复里的公开契约变化。组件行为修复不需要改调用方式，除非下面点名。

## React `Grid`

根入口不再导出 `Grid`。布局改用 `Row`、`Col`，响应式断点改用 `useBreakpoint`。`Grid` 组件文件仍在包内，只是不再作为公开根入口。

## 日期生成器与时间 locale

`@sue/design-web-vue` 保留这些入口：

- `@sue/design-web-vue/date-picker/generate`
- `@sue/design-web-vue/date-picker/generate/dayjs`
- `@sue/design-web-vue/date-picker/generate/moment`
- `@sue/design-web-vue/date-picker/generate/date-fns`
- `@sue/design-web-vue/date-picker/generate/luxon`
- `@sue/design-web-vue/time-picker/locale/*`

不要新增或依赖 `/core`、`/extended`、`/es`、`/lib`。Day.js 插件在发布产物里使用 Node 可解析的 `dayjs/plugin/*.js`。

## `EditableText`

`level={6}` 的类型不变，运行结果改为真实的 `h6`，字号和行高与 Vue 的六级标题一致。

## `tokens.css`

变量名改为和两边运行时相同的 `token2CSSVar` 规则：连续大写后缀 `SM`、`LG`、`XXS` 不再被拆成单个字母，数字后缀会单独成段。数值 token 在 CSS 里带 `px`、`s` 或保持无单位；JavaScript token 仍是数字。

完整替换表：`docs/reliability/tokens-css-renames.md`。

## 规范包入口

`@sue/design-spec` 的根入口是 `dist/index.js` 和 `dist/index.d.ts`。`./tokens.css` 与 `./reset.css` 路径不变。

## 版本

`@sue/design-web-react`、`@sue/design-web-vue`、`@sue/design-spec` 准备为 `0.1.0`。这次没有执行远程发布。
