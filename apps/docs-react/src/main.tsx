import React from 'react'
import ReactDOM from 'react-dom/client'
import { StyleProvider } from '@ant-design/cssinjs'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { routes } from './routes'
import './styles.css'
import '@sue/design-spec/reset.css'
import '@sue/design-web-react/dist/sue.css'
import './styles/markdown.css'

const router = createBrowserRouter(routes)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StyleProvider hashPriority="high">
      <RouterProvider router={router} />
    </StyleProvider>
  </React.StrictMode>,
)
