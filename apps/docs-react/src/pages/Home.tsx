import { Link } from 'react-router-dom'
import { Button, Space } from '@w-sue/design-web-react'
import { useDocsTheme } from '@/context/DocsTheme'

export default function Home() {
  const { locale } = useDocsTheme()
  const isZh = locale === 'zh-CN'
  return (
    <div className="docs-react-home">
      <h1>Sue Design React</h1>
      <p>
        {isZh
          ? '公司内部 React 组件库文档，与 Vue 文档站并列，组件行为对齐 @w-sue/design-web-vue。'
          : 'Internal React component library docs, paired with the Vue docs site.'}
      </p>
      <Space size="middle">
        <Link to={isZh ? '/components/overview-cn' : '/components/overview'}>
          <Button type="primary">{isZh ? '组件总览' : 'Components'}</Button>
        </Link>
        <Link to={isZh ? '/guide/react/introduce-cn' : '/guide/react/introduce'}>
          <Button>{isZh ? '接入指南' : 'Get started'}</Button>
        </Link>
      </Space>
    </div>
  )
}
