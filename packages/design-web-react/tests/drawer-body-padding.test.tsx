import React from 'react'
import { createCache, extractStyle, StyleProvider } from '@ant-design/cssinjs'
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import ConfigProvider from '../components/config-provider'
import Drawer from '../components/drawer'

function extractDrawerStyle() {
  const cache = createCache()

  render(
    <StyleProvider cache={cache}>
      <ConfigProvider theme={{ hashed: false }}>
        <Drawer open title="Drawer" getContainer={false}>
          content
        </Drawer>
      </ConfigProvider>
    </StyleProvider>,
  )

  return extractStyle(cache, { plain: true })
}

describe('Drawer body padding', () => {
  it('uses zero padding on the drawer body', () => {
    const styleText = extractDrawerStyle()

    expect(styleText).toMatch(/sue-drawer-body[^{}]*\{[^}]*padding:0(?:px)?;?/)
  })

  it('renders drawer body without default padding', () => {
    const { container } = render(
      <Drawer open title="Drawer" getContainer={false}>
        content
      </Drawer>,
    )

    const body = container.querySelector('.sue-drawer-body') as HTMLElement
    expect(body).toBeTruthy()
    expect(getComputedStyle(body).padding).toBe('0px')
  })
})
