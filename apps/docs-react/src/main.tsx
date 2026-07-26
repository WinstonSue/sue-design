import React from 'react'
import ReactDOM from 'react-dom/client'
import { StyleProvider } from '@ant-design/cssinjs'
import { ConfigProvider } from '@sue/design-web-react'
import zhCN from '@sue/design-web-react/locale/zh_CN'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { routes } from './routes'
import './styles.css'
import '@sue/design-spec/reset.css'
import '@sue/design-web-react/dist/yc.css'
import '../../docs-vue/src/assets/styles/markdown/index.css'

const router = createBrowserRouter(routes)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StyleProvider hashPriority="high">
      <ConfigProvider locale={zhCN} theme={{ hashed: false }}>
        <RouterProvider router={router} />
      </ConfigProvider>
    </StyleProvider>
  </React.StrictMode>,
)
