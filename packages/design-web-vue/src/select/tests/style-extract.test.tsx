import { createCache, extractStyle, StyleProvider } from '@w-sue/cssinjs'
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
    const selectedIndex = styleText.indexOf('.sue-select-item-option-selected:not(.sue-select-item-option-disabled)')
    const activeIndex = styleText.indexOf('.sue-select-item-option-active:not(.sue-select-item-option-disabled)')

    expect(selectedIndex).toBeGreaterThan(-1)
    expect(activeIndex).toBeGreaterThan(selectedIndex)
  })

  it('restores arrow content gap and search label hiding styles', async () => {
    const styleText = await extractSelectStyle()

    expect(styleText).toContain('margin-inline-end:max(calc(var(--sue-select-show-arrow-padding-inline-end) - var(--sue-font-size-icon)),0px);')
    expect(styleText).toContain('.sue-select-content-has-search-value >:not(.sue-select-input)')
    expect(styleText).toContain('opacity:0;')
  })

  it('uses token font family and aligned error status colors', async () => {
    const styleText = await extractSelectStyle()

    expect(styleText).toContain('font-family:')
    expect(styleText).toContain('--sue-select-border-color:var(--sue-color-error-border-hover)')
    expect(styleText).toContain('--sue-select-color:var(--sue-color-error-text)')
  })

  it('aligns prefix text with select content line height', async () => {
    const styleText = await extractSelectStyle()

    expect(styleText).toMatch(/\.sue-select \.sue-select-prefix\{[^}]*display:inline-flex;[^}]*align-items:center;[^}]*line-height:var\(--sue-select-line-height\);[^}]*white-space:nowrap;/)
  })
})
