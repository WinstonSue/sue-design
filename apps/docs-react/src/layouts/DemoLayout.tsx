import { theme } from '@w-sue/design-web-react'
import DemoStandalone from '@/pages/DemoStandalone'

export default function DemoLayout() {
  const { token } = theme.useToken()
  return (
    <div
      className="docs-react-demo-layout"
      style={{
        background: token.colorBgContainer,
        color: token.colorText,
        fontFamily: token.fontFamily,
        fontSize: token.fontSize,
        lineHeight: token.lineHeight,
      }}
    >
      <DemoStandalone />
    </div>
  )
}
