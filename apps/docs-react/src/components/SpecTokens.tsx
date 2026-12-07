import { ConfigProvider, theme } from '@w-sue/design-web-react'
import { foundation } from '@w-sue/design-spec'

export type SpecTokenGroup = 'gray' | 'alpha' | 'neutral' | 'radius' | 'elevation' | 'motion'
const groups: SpecTokenGroup[] = ['gray', 'alpha', 'neutral', 'radius', 'elevation', 'motion']

function alphaColor(hex: string, alpha: number) {
  const parts = hex.slice(1).match(/../g)!.map(value => Number.parseInt(value, 16))
  return `rgba(${parts.join(',')},${alpha})`
}

export function SpecTokens({ group }: { group: string }) {
  if (!groups.includes(group as SpecTokenGroup)) return null
  return (
    <div className="spec-tokens" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 16, marginBlock: 24 }}>
      {(['light', 'dark'] as const).map(mode => {
        const algorithm = mode === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm
        const token = theme.getDesignToken({ algorithm })
        let rows: [string, string | number][] = []
        if (group === 'gray') rows = Object.entries(foundation.gray[mode])
        if (group === 'alpha') rows = Object.entries(foundation.alpha.steps).map(([step, alpha]) => [step, alphaColor(foundation.alpha.base[mode], alpha)])
        if (group === 'neutral') rows = Object.entries(token).filter(([key]) => /^(colorText|colorFill|colorBg|colorBorder)/.test(key)) as [string, string][]
        if (group === 'radius') rows = Object.entries(foundation.radiusScale).map(([key, value]) => [key, `${value}px`])
        if (group === 'elevation') rows = Object.entries(foundation.elevation).map(([key, layer]) => [key, `${layer.offset} ${alphaColor(layer.role === 'hairline' && mode === 'dark' ? '#ffffff' : '#000000', layer[mode])}`])
        if (group === 'motion') rows = Object.entries(foundation.motion).map(([key, value]) => [key, typeof value === 'number' ? `${value}ms` : value])
        return (
          <ConfigProvider key={mode} theme={{ algorithm }}>
            <section data-theme={mode} aria-label={`${group} ${mode}`} style={{ background: token.colorBgContainer, color: token.colorText, border: `1px solid ${token.colorBorderSecondary}`, borderRadius: token.borderRadiusLG, padding: 16, minWidth: 0 }}>
              <h3 style={{ color: token.colorText, marginTop: 0 }}>{mode === 'light' ? 'Light' : 'Dark'}</h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: token.fontSizeSM, lineHeight: token.lineHeightSM }}>
                  <thead><tr><th scope="col" style={{ textAlign: 'left' }}>Token</th><th scope="col" style={{ textAlign: 'left' }}>Value / Preview</th></tr></thead>
                  <tbody>{rows.map(([key, value]) => (
                    <tr key={key} style={{ borderTop: `1px solid ${token.colorBorderSecondary}` }}>
                      <th scope="row" style={{ textAlign: 'left', fontWeight: 400, padding: '8px 12px 8px 0' }}>{key}</th>
                      <td style={{ paddingBlock: 8, overflowWrap: 'anywhere' }}>
                        {['gray', 'alpha', 'neutral'].includes(group) && <span aria-hidden style={{ display: 'inline-block', verticalAlign: 'middle', width: 24, height: 24, background: String(value), border: `1px solid ${token.colorBorder}`, borderRadius: token.borderRadiusXS, marginInlineEnd: 8 }} />}
                        {group === 'radius' && <span aria-hidden style={{ display: 'inline-block', verticalAlign: 'middle', width: 36, height: 28, background: token.colorFillSecondary, border: `1px solid ${token.colorBorder}`, borderRadius: String(value), marginInlineEnd: 8 }} />}
                        {group === 'elevation' && <span aria-hidden style={{ display: 'block', width: 80, height: 32, background: token.colorBgElevated, boxShadow: String(value), borderRadius: token.borderRadius, margin: '12px 8px 20px' }} />}
                        <code style={{ fontFamily: token.fontFamilyCode }}>{value}</code>
                      </td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </section>
          </ConfigProvider>
        )
      })}
    </div>
  )
}
