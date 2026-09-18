import React from 'react'
import { createCache, extractStyle, StyleProvider } from '@ant-design/cssinjs'
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import Card from '../components/card'
import ConfigProvider from '../components/config-provider'
import { EditableText } from '../components/editable-text'

function extractCardStyle(theme: Record<string, unknown> = {}) {
  const cache = createCache()

  render(
    <StyleProvider cache={cache}>
      <ConfigProvider theme={{ hashed: false, ...theme }}>
        <Card title="Default">content</Card>
        <Card size="medium" title="Medium">content</Card>
        <Card size="small" title="Small">content</Card>
        <Card size="large" title="Large">content</Card>
        <EditableText level={1}>Typography heading</EditableText>
      </ConfigProvider>
    </StyleProvider>,
  )

  return extractStyle(cache, { plain: true })
}

describe('Card size styles', () => {
  it('marks each explicit size while keeping default on the base style', () => {
    const { container } = render(
      <>
        <Card>Default</Card>
        <Card size="medium">Medium</Card>
        <Card size="small">Small</Card>
        <Card size="large">Large</Card>
      </>,
    )

    const cards = container.querySelectorAll('.sue-card')
    expect(cards[0].classList.contains('sue-card-small')).toBe(false)
    expect(cards[0].classList.contains('sue-card-medium')).toBe(false)
    expect(cards[0].classList.contains('sue-card-large')).toBe(false)
    expect(cards[1].classList.contains('sue-card-medium')).toBe(true)
    expect(cards[2].classList.contains('sue-card-small')).toBe(true)
    expect(cards[3].classList.contains('sue-card-large')).toBe(true)
  })

  it('marks the medium size inherited from ConfigProvider', () => {
    const { container } = render(
      <ConfigProvider componentSize="medium">
        <Card>Content</Card>
      </ConfigProvider>,
    )

    expect(container.querySelector('.sue-card')).toHaveClass('sue-card-medium')
  })

  it('uses spacing tokens for each Card size padding', () => {
    const styleText = extractCardStyle()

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

  it('uses the global 500 strong font weight for Card and Typography headings', () => {
    const styleText = extractCardStyle()

    expect(styleText).toContain('--sue-font-weight-strong:500;')
    expect(styleText).toMatch(/h1[^{}]*\{[^}]*font-weight:var\(--sue-font-weight-strong\)/)
  })

  it('supports component token overrides for each Card size', () => {
    const styleText = extractCardStyle({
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
