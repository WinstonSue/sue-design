import { createCache, extractStyle, StyleProvider } from '@ylib/cssinjs'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import Select from '..'
import ConfigProvider from '../../config-provider'

async function extractSelectStyle() {
  const cache = createCache()
  const app = createSSRApp({
    render: () =>
      h(ConfigProvider, { theme: { hashed: false, cssVar: { key: 'select-test' } } }, {
        default: () =>
          h(StyleProvider, { cache, mock: 'server' }, {
            default: () => h(Select, {
              options: [{ label: 'Bamboo', value: 'bamboo' }],
              variant: 'underlined',
            }),
          }),
      }),
  })

  await renderToString(app)

  return extractStyle(cache, { plain: true, types: 'style' })
}

describe('select style extract', () => {
  it('uses logical inline border color for underlined variant', async () => {
    const styleText = await extractSelectStyle()

    expect(styleText).toContain('border-inline-color:transparent;')
    expect(styleText).not.toContain('border-right-color:transparent;')
    expect(styleText).not.toContain('border-left-color:transparent;')
  })

  it('keeps active option style after selected option style', async () => {
    const styleText = await extractSelectStyle()
    const selectedIndex = styleText.indexOf('.yc-select-item-option-selected:not(.yc-select-item-option-disabled)')
    const activeIndex = styleText.indexOf('.yc-select-item-option-active:not(.yc-select-item-option-disabled)')

    expect(selectedIndex).toBeGreaterThan(-1)
    expect(activeIndex).toBeGreaterThan(selectedIndex)
  })

  it('restores arrow content gap and search label hiding styles', async () => {
    const styleText = await extractSelectStyle()

    expect(styleText).toContain('margin-inline-end:max(calc(var(--yc-select-show-arrow-padding-inline-end) - var(--yc-font-size-icon)),0px);')
    expect(styleText).toContain('.yc-select-content-has-search-value >:not(.yc-select-input)')
    expect(styleText).toContain('opacity:0;')
  })

  it('uses token font family and aligned error status colors', async () => {
    const styleText = await extractSelectStyle()

    expect(styleText).toContain('font-family:')
    expect(styleText).toContain('--yc-select-border-color:var(--yc-color-error-border-hover)')
    expect(styleText).toContain('--yc-select-color:var(--yc-color-error-text)')
  })

  it('aligns prefix text with select content line height', async () => {
    const styleText = await extractSelectStyle()

    expect(styleText).toMatch(/\.yc-select \.yc-select-prefix\{[^}]*display:inline-flex;[^}]*align-items:center;[^}]*line-height:var\(--yc-select-line-height\);[^}]*white-space:nowrap;/)
  })
})
