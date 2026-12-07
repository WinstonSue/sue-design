import { createCache, extractStyle, StyleProvider } from '@w-sue/cssinjs'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { describe, expect, it } from 'vitest'
import Card from '..'
import ConfigProvider from '../../config-provider'
import Pagination from '../../pagination'

async function extractCardStyle(theme: Record<string, unknown> = {}) {
  const cache = createCache()
  const app = createSSRApp({
    render: () =>
      h(ConfigProvider, { theme: { hashed: false, ...theme } }, {
        default: () =>
          h(StyleProvider, { cache, mock: 'server' }, {
            default: () => [
              h(Card, { title: 'Default' }, { default: () => 'content' }),
              h(Card, { size: 'medium', title: 'Medium' }, { default: () => 'content' }),
              h(Card, { size: 'small', title: 'Small' }, { default: () => 'content' }),
              h(Card, { size: 'large', title: 'Large' }, { default: () => 'content' }),
              h(Pagination, { current: 1, total: 50 }),
            ],
          }),
      }),
  })

  await renderToString(app)

  return extractStyle(cache, { plain: true })
}

describe('Card style extract', () => {
  it('uses spacing tokens for each Card size padding', async () => {
    const styleText = await extractCardStyle()

    expect(styleText).toContain('--sue-card-body-padding:12px 16px;')
    expect(styleText).toContain('--sue-card-header-padding:16px;')
    expect(styleText).toContain('--sue-card-body-padding-sm:8px 12px;')
    expect(styleText).toContain('--sue-card-header-padding-sm:12px;')
    expect(styleText).toContain('--sue-card-body-padding-lg:16px 24px;')
    expect(styleText).toContain('--sue-card-header-padding-lg:24px;')
    expect(styleText).toContain('--sue-card-header-height:48px;')
    expect(styleText).toContain('--sue-card-header-height-sm:38px;')
    expect(styleText).toContain('--sue-card-header-height-lg:56px;')
  })

  it('uses the global 500 strong font weight for Card and Pagination', async () => {
    const styleText = await extractCardStyle()

    expect(styleText).toContain('--sue-font-weight-strong:500;')
    expect(styleText).toMatch(/sue-pagination-item-active[^{}]*\{[^}]*font-weight:var\(--sue-font-weight-strong\)/)
  })

  it('supports component token overrides for each Card size', async () => {
    const styleText = await extractCardStyle({
      components: {
        Card: {
          bodyPadding: '11px 12px',
          headerPadding: 13,
          bodyPaddingSM: '14px 15px',
          headerPaddingSM: 16,
          bodyPaddingLG: '17px 18px',
          headerPaddingLG: 19,
          headerHeight: 40,
          headerHeightSM: 41,
          headerHeightLG: 42,
        },
      },
    })

    expect(styleText).toContain('--sue-card-body-padding:11px 12px;')
    expect(styleText).toContain('--sue-card-header-padding:13px;')
    expect(styleText).toContain('--sue-card-body-padding-sm:14px 15px;')
    expect(styleText).toContain('--sue-card-header-padding-sm:16px;')
    expect(styleText).toContain('--sue-card-body-padding-lg:17px 18px;')
    expect(styleText).toContain('--sue-card-header-padding-lg:19px;')
    expect(styleText).toContain('--sue-card-header-height:40px;')
    expect(styleText).toContain('--sue-card-header-height-sm:41px;')
    expect(styleText).toContain('--sue-card-header-height-lg:42px;')
  })
})
