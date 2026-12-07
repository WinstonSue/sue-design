import { createRoot } from 'react-dom/client'

import { primaryButtonTheme } from '../../../../tests/shared/primary-button-theme'
import { Button, ConfigProvider, Layout, Splitter, theme } from '../../components'

const params = new URLSearchParams(window.location.search)

function Page() {
  if (params.get('demo') === 'primary-button') {
    const algorithm = params.get('appearance') === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm
    const brandTheme = params.has('brand') ? primaryButtonTheme : undefined
    return (
      <ConfigProvider theme={{ algorithm, ...brandTheme }}>
        <main style={{ padding: 24 }}>
          <Button type="primary">Primary action</Button>
        </main>
      </ConfigProvider>
    )
  }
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
