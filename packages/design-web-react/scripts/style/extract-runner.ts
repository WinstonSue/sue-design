import React, { Fragment, createElement } from 'react'
import ReactDOMServer from 'react-dom/server'
import { createCache, extractStyle, StyleProvider } from '@ant-design/cssinjs'
import * as antd from './extract-entry'

const blackList = new Set(['ConfigProvider'])

export const requiredExtractComponents = ['DatePicker', 'TimePicker', 'Calendar'] as const

type RenderFn = (component: any) => React.ReactNode

const ComponentCustomizeRender: Record<string, RenderFn> = {
  Affix: Affix => createElement(Affix, null, createElement('div')),
  Cascader: Cascader => createElement(Cascader, { options: [] }),
  Dropdown: Dropdown => createElement(Dropdown, { menu: { items: [] } }, createElement('div')),
  Menu: Menu => createElement(Menu, { items: [] }),
  QRCode: QRCode => createElement(QRCode, { value: 'https://sue.design' }),
  Tree: Tree => createElement(Tree, { treeData: [] }),
  TreeSelect: TreeSelect => createElement(TreeSelect, { treeData: [] }),
  Transfer: Transfer => createElement(Transfer, { dataSource: [], targetKeys: [] }),
  Table: Table => createElement(Table, { columns: [], dataSource: [] }),
  Tag: Tag => createElement(Fragment, null,
    createElement(Tag, { color: 'blue' }, 'Tag'),
    createElement(Tag, { color: 'success' }, 'Tag'),
  ),
  Badge: Badge => createElement(Fragment, null,
    createElement(Badge),
    Badge.Ribbon ? createElement(Badge.Ribbon, { text: 'Ribbon' }, createElement('div')) : null,
  ),
  Space: Space => createElement(Space, null, createElement(antd.Button)),
  Input: Input => createElement(Fragment, null,
    createElement(Input),
    Input.Search ? createElement(Input.Search) : null,
    Input.TextArea ? createElement(Input.TextArea) : null,
    Input.Password ? createElement(Input.Password) : null,
  ),
  Modal: (Modal) => {
    const Pure = (Modal as any)._InternalPanelDoNotUseOrYouWillBeFired
    return createElement(Fragment, null,
      createElement(Modal),
      Pure ? createElement(Pure) : null,
      Pure ? createElement(Pure, { type: 'confirm' }) : null,
    )
  },
  message: (messageApi: any) => {
    const Pure = messageApi._InternalPanelDoNotUseOrYouWillBeFired
    return Pure ? createElement(Pure) : null
  },
  notification: (notificationApi: any) => {
    const Pure = notificationApi._InternalPanelDoNotUseOrYouWillBeFired
    return Pure ? createElement(Pure) : null
  },
  Layout: () => createElement(antd.Layout, null, 'content'),
  DatePicker: (DatePicker: any) => {
    const Panel = DatePicker._InternalPanelDoNotUseOrYouWillBeFired
    const Range = DatePicker._InternalRangePanelDoNotUseOrYouWillBeFired
    return createElement(Fragment, null,
      createElement(DatePicker),
      Panel ? createElement(Panel) : null,
      Range ? createElement(Range) : null,
    )
  },
  TimePicker: (TimePicker: any) => {
    const Panel = TimePicker._InternalPanelDoNotUseOrYouWillBeFired
    return createElement(Fragment, null,
      createElement(TimePicker),
      Panel ? createElement(Panel) : null,
    )
  },
  Calendar: (Calendar: any) => createElement(Calendar),
}

function isRenderable(name: string, component: any) {
  if (blackList.has(name) || !component)
    return false
  if (name[0] !== name[0]?.toUpperCase() && name !== 'message' && name !== 'notification')
    return false
  return typeof component === 'function' || typeof component === 'object'
}

export async function extractStyleText() {
  const cache = createCache()
  const ok: string[] = []
  const failed: string[] = []

  for (const name of Object.keys(antd)) {
    const Comp = (antd as any)[name]
    if (!isRenderable(name, Comp) && !ComponentCustomizeRender[name])
      continue
    try {
      const renderFunc = ComponentCustomizeRender[name]
      const rendered = renderFunc ? renderFunc(Comp) : createElement(Comp)
      ReactDOMServer.renderToString(
        createElement(StyleProvider as any, { cache },
          createElement(antd.ConfigProvider as any, { theme: { hashed: false } }, rendered),
        ),
      )
      ok.push(name)
    }
    catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      failed.push(`${name}: ${message.split('\n')[0]}`)
    }
  }

  const missing = requiredExtractComponents.filter(name => !ok.includes(name))
  if (missing.length) {
    throw new Error(
      `[design-web-react/build-style] required style extract failed. missing=${missing.join(', ')}; failed=${failed.join('; ') || 'none'}`,
    )
  }
  if (failed.length) {
    console.warn(`[design-web-react/build-style] non-required extract failures: ${failed.join('; ')}`)
  }

  const css = extractStyle(cache, { plain: true, types: 'style' })
  console.log(`[design-web-react/build-style] extracted ${ok.length} components`)
  return css
}
