import { createCache, extractStyle, StyleProvider } from '@ylib/cssinjs'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import ConfigProvider from '../../config-provider'
import Spin from '..'

async function extractSpinStyle() {
  const cache = createCache()
  const app = createSSRApp({
    render: () =>
      h(ConfigProvider, { theme: { hashed: false, cssVar: { key: 'spin-test' } } }, {
        default: () =>
          h(StyleProvider, { cache, mock: 'server' }, {
            default: () => h(Spin, { full: true }),
          }),
      }),
  })

  await renderToString(app)

  return extractStyle(cache, { plain: true, types: 'style' })
}

describe('spin style extract', () => {
  it('centers the indicator when full spin renders as the root section', async () => {
    const styleText = await extractSpinStyle()

    expect(styleText).toContain('.yc-spin-full.yc-spin-section{justify-content:center;}')
  })
})
