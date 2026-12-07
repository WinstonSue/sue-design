/** Docs-only semantic variables. Never override a demo's component theme. */
export function docsThemeStyle(token: {
  colorBgLayout: string
  colorBgContainer: string
  colorBgElevated: string
  colorText: string
  colorTextSecondary: string
  colorTextTertiary: string
  colorBorderSecondary: string
  colorFillQuaternary: string
  colorFillTertiary: string
  colorPrimary: string
  colorPrimaryBg: string
  fontFamily: string
  fontFamilyCode: string
}) {
  return {
    '--docs-bg': token.colorBgLayout,
    '--docs-surface': token.colorBgContainer,
    '--docs-elevated': token.colorBgElevated,
    '--docs-text': token.colorText,
    '--docs-muted': token.colorTextSecondary,
    '--docs-subtle': token.colorTextTertiary,
    '--docs-border': token.colorBorderSecondary,
    '--docs-hover': token.colorFillQuaternary,
    '--docs-fill': token.colorFillTertiary,
    '--docs-accent': token.colorPrimary,
    '--docs-accent-bg': token.colorPrimaryBg,
    '--docs-font': token.fontFamily,
    '--docs-code-font': token.fontFamilyCode,
  }
}
