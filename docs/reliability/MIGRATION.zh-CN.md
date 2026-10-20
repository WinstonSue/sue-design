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

## 设计规范 0.2 视觉变更

设计规范、React 和 Vue 升级到 0.2.0。运行时 seed/alias/component token 名称不变；本次是 0.x 的视觉 minor 变更。品牌蓝 #1677ff、功能色及 generate 算法、正文 14/22、控件高度 28/32/36 保持不变。

| 维度 | Token | 现值 | 目标值 |
|---|---|---|---|
| 圆角 | `borderRadius` (XS/SM/LG/Outer) | 6 (2/4/8/4) | **8** (2/6/10/6)，算法不变 |
| 页面底色 | `colorBgLayout` | `#f5f5f5` | `#f9f9f9`（gray-50） |
| 中性基色 | 亮色默认 `colorTextBase` | `#000` | `#0d0d0d`；文本 alpha .88/.65/.45/.25 不变 |
| 占位符 | `colorTextPlaceholder` | Quaternary (.25) | Tertiary (.45)，对比度从 1.8 提到 3.3 |
| 填充 | `colorFillSecondary` / `colorFillTertiary` | .06 / .04 | .08 / .05 |
| 列表 hover | `controlItemBgHover` | FillTertiary | FillSecondary (.08) |
| 边框 | `colorBorder` / `colorBorderSecondary` | `#d9d9d9` / `#f0f0f0` | 不变（≈ alpha-16 / alpha-06） |
| 遮罩 | `colorBgMask` | 两套主题都是 .45 | 亮色 .30 / 暗色 .50 |
| 阴影 | `boxShadow` | 三层重阴影 | 发丝线 `0 0 0 1px` + `0 16px 32px -8px` |
| | `boxShadowSecondary` | 三层 | 发丝线 + `0 10px 15px -3px` + `0 4px 6px -4px` |
| | `boxShadowTertiary` | 三层轻阴影 | 发丝线 + `0 1px 2px -1px` + `0 4px 16px 0` |
| | 其余派生阴影（Card/Drawer/弹出箭头/drop-shadow） | antd 公式 | 统一由 elevation 层级组合，`alias.ts` 不再硬编码 alpha |
| 暗色阴影 | `colorShadow`（暗色） | 白色 .2 光晕 | 黑色投影（alpha 约为亮色的 2–2.5 倍）+ 白色发丝线 .12 |
| 暗色中性 | 底 / Layout / Container / Elevated | `#000` / `#000` / `#141414` / `#1f1f1f` | `#0d0d0d` / `#0d0d0d` / `#181818` / `#212121` |
| | Spotlight / Border / BorderSecondary | `#424242` / `#424242` / `#303030` | `#414141` / `#414141` / `#303030` |
| 字体 | `fontFamily` | antd 默认栈 | `-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans', 'Helvetica Neue', Arial, sans-serif` + emoji 字体 |
| | `fontFamilyCode` | … | `ui-monospace, 'SFMono-Regular', 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace` |
| 动效 | `motionEaseOutCirc`（进入） | (0.08,0.82,0.17,1) | (0.19,1,0.22,1) |
| | `motionEaseInOutCirc`（退出） | (0.78,0.14,0.15,0.86) | (0.8,0,0.4,1) |
| | `motionEaseInOut`（移动） | (0.645,0.045,0.355,1) | (0.65,0,0.35,1)；时长 0.1/0.2/0.3s 不变 |
| Button | 默认按钮 hover/active | 文字和边框变蓝，底部 2px 阴影 | 文字不变、边框 `colorTextQuaternary`、底色为 alpha .02/.05 合成的实色；所有按钮阴影改为 `none` |
| | `textHoverBg` | .04 | `colorFillSecondary` (.08) |
| 输入类 | `hoverBorderColor` | `colorPrimaryHover` | `colorTextQuaternary`（中性）；聚焦仍为蓝边加光晕 |
| Segmented | `trackBg` | `colorBgLayout` | `colorFillSecondary`，避免在 `#f9f9f9` 上过浅 |
| 暗色导航 | Menu `dark*Bg` / Layout header、sider、trigger | `#001529` / `#000c17` / `#002140` | `#181818` / `#0d0d0d` / `#212121`，取自 foundation 灰阶 |

### 恢复常用的旧观感

以下配置用于亮色常用样式和旧暗色导航。将 legacyTheme 传给 React/Vue ConfigProvider 的 theme。业务定制过品牌色时同步调整 hover/active 值。

```ts
const legacyTheme = {
  token: {
    borderRadius: 6,
    colorTextBase: '#000',
    colorBgLayout: '#f5f5f5',
    colorFillSecondary: 'rgba(0,0,0,0.06)',
    colorFillTertiary: 'rgba(0,0,0,0.04)',
    colorTextPlaceholder: 'rgba(0,0,0,0.25)',
    controlItemBgHover: 'rgba(0,0,0,0.04)',
    colorBgMask: 'rgba(0,0,0,0.45)',
    motionEaseOutCirc: 'cubic-bezier(0.08, 0.82, 0.17, 1)',
    motionEaseInOutCirc: 'cubic-bezier(0.78, 0.14, 0.15, 0.86)',
    motionEaseInOut: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
    boxShadow: '0 6px 16px 0 rgba(0,0,0,0.08), 0 3px 6px -4px rgba(0,0,0,0.12), 0 9px 28px 8px rgba(0,0,0,0.05)',
    boxShadowSecondary: '0 6px 16px 0 rgba(0,0,0,0.08), 0 3px 6px -4px rgba(0,0,0,0.12), 0 9px 28px 8px rgba(0,0,0,0.05)',
    boxShadowTertiary: '0 1px 2px 0 rgba(0,0,0,0.03), 0 1px 6px -1px rgba(0,0,0,0.02), 0 2px 4px 0 rgba(0,0,0,0.02)',
  },
  components: {
    Button: {
      defaultShadow: '0 2px 0 rgba(0,0,0,0.02)',
      primaryShadow: '0 2px 0 rgba(5,145,255,0.1)',
      dangerShadow: '0 2px 0 rgba(255,38,5,0.06)',
      defaultHoverColor: '#4096ff', defaultHoverBorderColor: '#4096ff', defaultHoverBg: '#fff',
      defaultActiveColor: '#0958d9', defaultActiveBorderColor: '#0958d9', defaultActiveBg: '#fff',
      textHoverBg: 'rgba(0,0,0,0.04)',
    },
    Input: { hoverBorderColor: '#4096ff' },
    InputNumber: { hoverBorderColor: '#4096ff' },
    DatePicker: { hoverBorderColor: '#4096ff' },
    TimePicker: { hoverBorderColor: '#4096ff' },
    Mentions: { hoverBorderColor: '#4096ff' },
    Select: { hoverBorderColor: '#4096ff' },
    Segmented: { trackBg: '#f5f5f5' },
    Menu: { darkItemBg: '#001529', darkPopupBg: '#001529', darkSubMenuItemBg: '#000c17' },
    Layout: { headerBg: '#001529', siderBg: '#001529', triggerBg: '#002140' },
  },
}
```

暗色使用 darkAlgorithm；如需旧表面色，可覆盖 colorBgBase/colorBgLayout 为 #000、colorBgContainer 为 #141414、colorBgElevated 为 #1f1f1f、colorBgSpotlight/colorBorder 为 #424242、colorBorderSecondary 为 #303030。白色阴影光晕需显式覆盖各 boxShadow*；colorShadow 不再控制发丝线。更多兼容片段见 React/Vue 定制主题文档。

### 新基础层与使用边界

Foundation 由 foundation.ts 导出：gray、alpha、neutralPalette、radiusScale、elevation、shadow、motion、control。组件继续使用语义 alias/component token，自定义 Frame 可使用 foundation 与 tokens.css。CSS 的 data-theme="dark" 必须与 darkAlgorithm 配套；light 与 defaultAlgorithm 配套。运行时自定义 seed 仍按参数派生，固定基础灰阶不随 seed 改写。

明暗阴影由共同 elevation 组合，暗色是黑色投影加白色发丝线。带箭头浮层需检查接缝，自带边框的组件需检查双边。中文不使用负字距；应用层遵循 prefers-reduced-motion。
