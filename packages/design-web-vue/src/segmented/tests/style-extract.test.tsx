import { createCache, extractStyle, StyleProvider } from '@w-sue/cssinjs'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import Segmented from '..'
import ConfigProvider from '../../config-provider'
import { prepareComponentToken } from '../style'

async function extractSegmentedStyle() {
  const cache = createCache()
  const app = createSSRApp({
    render: () =>
      h(ConfigProvider, { theme: { hashed: false } }, {
        default: () =>
          h(StyleProvider, { cache, mock: 'server' }, {
            default: () => h(Segmented, { options: ['A', 'B'], value: 'A' }),
          }),
      }),
  })

  await renderToString(app)

  return extractStyle(cache, { plain: true, types: 'style' })
}

describe('segmented style extract', () => {
  it('uses the theme primary color as the default selected text color', () => {
    const getDefaultToken = prepareComponentToken as (token: any) => { itemSelectedColor: string }
    const token = getDefaultToken({
      colorTextLabel: '#000',
      colorText: '#111',
      colorFillSecondary: '#222',
      colorBgElevated: '#333',
      colorFill: '#444',
      lineWidthBold: 1,
      colorBgLayout: '#555',
      colorPrimary: '#1677ff',
    } as any)

    expect(token.itemSelectedColor).toBe('#1677ff')
  })

  it('uses flex label layout and primary, medium-weight selected items', async () => {
    const styleText = await extractSegmentedStyle()

    expect(styleText).toContain('.sue-segmented-item-label{display:flex;align-items:center;justify-content:center')
    expect(styleText).toContain('.sue-segmented-item-selected')
    expect(styleText).toContain('color:var(--sue-segmented-item-selected-color);font-weight:500')
    expect(styleText).not.toContain('.sue-segmented-item-icon+*')
  })
})
