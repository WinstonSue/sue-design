import { createCache, extractStyle, StyleProvider } from '@w-sue/cssinjs'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import ConfigProvider from '../../config-provider'
import EditableText from '../index'

async function extractEditableTextStyle() {
  const cache = createCache()
  const app = createSSRApp({
    render: () =>
      h(ConfigProvider, { theme: { hashed: false, cssVar: { key: 'editable-text-test' } } }, {
        default: () =>
          h(StyleProvider, { cache, mock: 'server' }, {
            default: () => h(EditableText, { disabled: true, copyable: true, level: 6 }, { default: () => 'Text' }),
          }),
      }),
  })

  await renderToString(app)

  return extractStyle(cache, { plain: true, types: 'style' })
}

describe('editable text style extract', () => {
  it('extracts heading level 6 styles', async () => {
    const styleText = await extractEditableTextStyle()

    expect(styleText).toContain('h6.sue-editable-text')
  })

  it('extracts borderless editable textarea styles without legacy offset', async () => {
    const styleText = await extractEditableTextStyle()

    expect(styleText).toContain('.sue-editable-text-edit-content-borderless')
    expect(styleText).toContain('.sue-editable-text-edit-content{display:block;width:100%;max-width:100%;vertical-align:bottom;')
    expect(styleText).toContain('border:0px;')
    expect(styleText).toContain('background:transparent;')
    expect(styleText).toContain('box-shadow:none;')
    expect(styleText).not.toContain('edit-content-confirm')
    expect(styleText).not.toContain('div.sue-editable-text-edit-content{inset-inline-start')
    expect(styleText).not.toContain('div.sue-editable-text-edit-content{inset-block-start')
    expect(styleText).not.toContain('.sue-editable-text-edit-content{position:relative')
  })
})
