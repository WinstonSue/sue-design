import { createCache, extractStyle, StyleProvider } from '@w-sue/cssinjs'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import Input from '..'
import ConfigProvider from '../../config-provider'
import OTP from '../OTP'

async function extractInputStyle(children = h(Input, { disabled: true })) {
  const cache = createCache()
  const app = createSSRApp({
    render: () =>
      h(ConfigProvider, { theme: { hashed: false, cssVar: { key: 'input-test' } } }, {
        default: () =>
          h(StyleProvider, { cache, mock: 'server' }, {
            default: () => children,
          }),
      }),
  })

  await renderToString(app)

  return extractStyle(cache, { plain: true, types: 'style' })
}

describe('input style extract', () => {
  it('uses colorBorderDisabled for disabled outlined inputs', async () => {
    const styleText = await extractInputStyle()

    expect(styleText).toContain('border-color:var(--sue-color-border-disabled);')
    expect(styleText).toContain('.sue-input-outlined.sue-input-disabled:hover:not([disabled]),.sue-input-outlined[disabled]:hover:not([disabled]){border-color:var(--sue-color-border-disabled);')
  })

  it('keeps OTP masked selection text transparent', async () => {
    const styleText = await extractInputStyle(h(OTP, { mask: true }))

    expect(styleText).toContain('.sue-otp .sue-otp-input-wrapper .sue-otp-mask-input::selection{color:transparent;}')
  })

  it('adds focus-visible outline to the clear button', async () => {
    const styleText = await extractInputStyle(h(Input, { allowClear: true, value: 'text' }))

    expect(styleText).toContain('.sue-input-clear-icon:focus-visible')
    expect(styleText).toContain('outline:')
  })

  it('uses affix color tokens for error and warning statuses', async () => {
    const styleText = await extractInputStyle(h(Input, { prefix: '$', suffix: 'USD', status: 'error' }))

    expect(styleText).toContain('color:var(--sue-color-error-affix);')
    expect(styleText).toContain('color:var(--sue-color-warning-affix);')
  })
})
