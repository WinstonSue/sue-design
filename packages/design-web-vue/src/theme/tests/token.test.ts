import { describe, expect, it } from 'vitest'
import theme from '..'

describe('theme tokens', () => {
  it('uses 500 as the default strong font weight', () => {
    expect(theme.getDesignToken().fontWeightStrong).toBe(500)
  })

  it('derives control heights with a 4px interval', () => {
    const token = theme.getDesignToken()
    expect(token.controlHeightSM).toBe(28)
    expect(token.controlHeight).toBe(32)
    expect(token.controlHeightLG).toBe(36)
  })

  it('derives shadow aliases from the dark theme shadow token', () => {
    const token = theme.getDesignToken({
      algorithm: theme.darkAlgorithm,
    })

    expect(token.boxShadow).toContain('rgba(255,255,255,')
    expect(token.boxShadow).toContain('rgba(0,0,0,0.3)')
    expect(token.boxShadowPopoverArrow).toContain('rgba(0,0,0,')
    expect(token.boxShadowTabsOverflowLeft).toContain('rgba(0,0,0,')
  })
})
