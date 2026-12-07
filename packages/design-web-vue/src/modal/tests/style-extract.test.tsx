import { createCache, extractStyle, StyleProvider } from '@w-sue/cssinjs'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import ConfigProvider from '../../config-provider'
import PurePanel from '../PurePanel'
import { prepareComponentToken } from '../style'

async function extractModalStyle() {
  const cache = createCache()
  const app = createSSRApp({
    render: () =>
      h(ConfigProvider, { theme: { hashed: false, cssVar: { key: 'modal-test' } } }, {
        default: () =>
          h(StyleProvider, { cache, mock: 'server' }, {
            default: () => [
              h(PurePanel, { title: 'Title' }, { default: () => 'Content' }),
              h(PurePanel, { type: 'confirm', title: 'Confirm' }, { default: () => 'Confirm content' }),
            ],
          }),
      }),
  })

  await renderToString(app)

  return extractStyle(cache, { plain: true, types: 'style' })
}

describe('modal style extract', () => {
  it('prepares regular modal padding from content spacing tokens', () => {
    const token = prepareComponentToken({
      colorBgElevated: '#fff',
      colorTextHeading: '#000',
      fontSizeHeading5: 16,
      lineHeightHeading5: 1.5,
      marginSM: 12,
      marginXS: 8,
      padding: 16,
      paddingContentHorizontalLG: 24,
      paddingContentVerticalLG: 16,
      paddingLG: 24,
      wireframe: false,
    } as any)

    expect(token.contentPadding).toBe(0)
    expect(token.headerPadding).toBe('16px 24px')
    expect(token.bodyPadding).toBe('0 24px 16px 24px')
  })

  it('uses content padding tokens for regular modal sections without changing confirm layout', async () => {
    const styleText = await extractModalStyle()

    expect(styleText).toContain('.sue-modal .sue-modal-container{')
    expect(styleText).toContain('padding:var(--sue-modal-content-padding);')
    expect(styleText).toContain('.sue-modal .sue-modal-header{')
    expect(styleText).toContain('padding:var(--sue-modal-header-padding);')
    expect(styleText).toContain('.sue-modal .sue-modal-body{')
    expect(styleText).toContain('padding:var(--sue-modal-body-padding);')

    expect(styleText).toContain('.sue-modal-confirm.sue-modal .sue-modal-container{padding:var(--sue-padding-content-vertical-lg) var(--sue-padding-content-horizontal-lg);}')
    expect(styleText).toContain('.sue-modal-confirm.sue-modal .sue-modal-body{padding:var(--sue-modal-confirm-body-padding);}')
  })
})
