import React from 'react'
import { createRoot } from 'react-dom/client'

import { Layout, Splitter } from '../../components'

const params = new URLSearchParams(window.location.search)

function Page() {
  if (params.get('demo') === 'splitter') {
    return (
      <Splitter style={{ width: 480, height: 160 }}>
        <Splitter.Panel defaultSize="40%">A</Splitter.Panel>
        <Splitter.Panel>B</Splitter.Panel>
      </Splitter>
    )
  }
  return (
    <Layout style={{ minHeight: 160 }}>
      <Layout.Sider collapsible style={{ color: '#fff' }}>sider</Layout.Sider>
      <Layout.Content>content</Layout.Content>
    </Layout>
  )
}

createRoot(document.getElementById('root')!).render(<Page />)
