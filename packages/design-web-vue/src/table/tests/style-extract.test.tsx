import { createCache, extractStyle, StyleProvider } from '@w-sue/cssinjs'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import Table from '..'
import ConfigProvider from '../../config-provider'

const columns = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
]

const dataSource = [
  { key: '1', name: 'Bamboo' },
]

async function extractTableStyle() {
  const cache = createCache()
  const app = createSSRApp({
    render: () =>
      h(ConfigProvider, { theme: { hashed: false, cssVar: { key: 'table-test' } } }, {
        default: () =>
          h(StyleProvider, { cache, mock: 'server' }, {
            default: () => h(Table, {
              columns,
              dataSource,
              full: true,
              pagination: false,
              scroll: { y: 300 },
            }),
          }),
      }),
  })

  await renderToString(app)

  return extractStyle(cache, { plain: true, types: 'style' })
}

describe('table style extract', () => {
  it('keeps fixed header from stretching and lets body fill full height', async () => {
    const styleText = await extractTableStyle()

    expect(styleText).toContain('.sue-table-wrapper-full .sue-table-header')
    expect(styleText).toContain('flex:none;')
    expect(styleText).toContain('.sue-table-wrapper-full .sue-table-body')
    expect(styleText).toContain('height:100%;')
    expect(styleText).toContain('flex:auto;')
    expect(styleText).toContain('min-height:0;')
  })
})
