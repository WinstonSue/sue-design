import { useState } from 'react'
import { createRoot } from 'react-dom/client'

import WorkspaceTheme from '../../../../apps/docs-react/src/pages/components/config-provider/demo/workspace-theme'
import NativeDialog from '../../../../apps/docs-react/src/pages/components/config-provider/demo/native-dialog'
import { ListFilter } from '../../../design-web-scenarios/skill/references/list-filter/code/list-filter.react'
import { requestWorkspaceRecords } from '../../../../tests/shared/workspace-review'
import zhCN from '../../components/locale/zh_CN'
import { ConfigProvider, Splitter } from '../../components'

const params = new URLSearchParams(window.location.search)

function ReviewSplitter() {
  const [sizes, setSizes] = useState<number[]>([])
  const controlled = params.has('controlled')
  const vertical = params.has('vertical')
  return (
    <ConfigProvider direction={params.has('rtl') ? 'rtl' : 'ltr'} locale={params.has('zh') ? zhCN : undefined}>
      <Splitter style={{ width: 500, height: vertical ? 500 : 160 }} orientation={vertical ? 'vertical' : 'horizontal'}
        draggerAccessibility={({ index, value }) => index === 0
          ? { 'aria-labelledby': 'splitter-navigation', 'aria-valuetext': `${value}%` } : undefined}
        onResizeEnd={setSizes} onResize={controlled ? setSizes : undefined}>
        <Splitter.Panel id="splitter-first" defaultSize="40%" size={controlled ? sizes[0] ?? '40%' : undefined} min="20%" max="55%" collapsible><h2 id="splitter-navigation">Navigation</h2></Splitter.Panel>
        <Splitter.Panel defaultSize="30%" size={controlled ? sizes[1] ?? '30%' : undefined} min="10%">Content</Splitter.Panel>
        <Splitter.Panel resizable={!params.has('disabled')}>Details</Splitter.Panel>
      </Splitter>
      <output data-testid="resize-end">{JSON.stringify(sizes)}</output>
    </ConfigProvider>
  )
}

function Page() {
  if (params.get('demo') === 'workspace-theme') return <WorkspaceTheme />
  if (params.get('demo') === 'native-dialog') return <NativeDialog />
  if (params.get('demo') === 'review-splitter') return <ReviewSplitter />
  if (params.get('demo') === 'review-workspace') {
    return <>
      <div style={{ height: '85dvh' }}><ListFilter requestPage={requestWorkspaceRecords} /></div>
      <article id="brief"><h2>Research brief</h2><h3 id="interviews">Research interviews</h3><h3 id="synthesis">Research synthesis</h3></article>
      <article id="plan"><h2>Delivery plan</h2></article>
    </>
  }
  return null
}

createRoot(document.getElementById('root')!).render(<Page />)
