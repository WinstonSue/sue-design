import { createCache, extractStyle, StyleProvider } from '@w-sue/cssinjs'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { describe, expect, it } from 'vitest'
import ConfigProvider from '../../config-provider'
import Drawer from '..'

async function extractDrawerStyle() {
  const cache = createCache()
  const app = createSSRApp({
    render: () =>
      h(ConfigProvider, { theme: { hashed: false } }, {
        default: () =>
          h(StyleProvider, { cache, mock: 'server' }, {
            default: () =>
              h(Drawer, { open: true, title: 'Drawer', getContainer: false }, {
                default: () => 'content',
              }),
          }),
      }),
  })

  await renderToString(app)

  return extractStyle(cache, { plain: true })
}

describe('Drawer style extract', () => {
  it('uses zero padding on the drawer body', async () => {
    const styleText = await extractDrawerStyle()

    expect(styleText).toMatch(/sue-drawer-body[^{}]*\{[^}]*padding:0(?:px)?;?/)
  })
})
