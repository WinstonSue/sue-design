import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="docs-react-home">
      <h1>@sue/design-web-react</h1>
      <p>公司内部 React 组件库文档（从 ant-design v6.5.2 同步，与 Vue 侧 apps/docs-vue 并列）。</p>
      <p>
        <Link to="/components/button-cn">Button 按钮（中文）</Link>
        {' · '}
        <Link to="/components/button">Button (EN)</Link>
      </p>
      <p>
        <Link to="/guide/react/introduce-cn">React 接入指南</Link>
      </p>
    </div>
  )
}
