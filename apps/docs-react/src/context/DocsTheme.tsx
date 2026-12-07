import type { CSSProperties, ReactNode } from 'react'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { App, ConfigProvider, theme } from '@w-sue/design-web-react'
import enUS from '@w-sue/design-web-react/locale/en_US'
import zhCN from '@w-sue/design-web-react/locale/zh_CN'

import { docsThemeStyle } from '../../../docs-shared/theme'

function DocsSurface({ children }: { children: ReactNode }) {
  const { token } = theme.useToken()
  return <App className="docs-site" style={docsThemeStyle(token) as CSSProperties}>{children}</App>
}

export type DocsLocale = 'zh-CN' | 'en-US'

interface DocsThemeValue {
  locale: DocsLocale
  dark: boolean
  setDark: (dark: boolean) => void
  toggleDark: () => void
}

const DocsThemeContext = createContext<DocsThemeValue | null>(null)

const DARK_KEY = 'docs-react-dark'

function readStoredDark() {
  if (typeof window === 'undefined')
    return false
  return window.localStorage.getItem(DARK_KEY) === '1'
}

function localeFromPath(pathname: string): DocsLocale {
  if (pathname.startsWith('/~demos') || pathname === '/')
    return 'zh-CN'
  return pathname.endsWith('-cn') ? 'zh-CN' : 'en-US'
}

export function localePath(pathname: string, locale: DocsLocale) {
  if (pathname.startsWith('/~demos'))
    return pathname
  const isCn = pathname.endsWith('-cn')
  if (locale === 'zh-CN')
    return isCn || pathname === '/' ? pathname : `${pathname}-cn`
  return isCn ? pathname.slice(0, -3) || '/' : pathname
}

export function useDocsTheme() {
  const ctx = useContext(DocsThemeContext)
  if (!ctx)
    throw new Error('useDocsTheme must be used within DocsThemeProvider')
  return ctx
}

export function DocsThemeProvider(props: { children: ReactNode }) {
  const location = useLocation()
  const locale = localeFromPath(location.pathname)
  const [dark, setDarkState] = useState(readStoredDark)

  const setDark = useCallback((next: boolean) => {
    setDarkState(next)
    window.localStorage.setItem(DARK_KEY, next ? '1' : '0')
  }, [])

  const toggleDark = useCallback(() => {
    setDark(!dark)
  }, [dark, setDark])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === 'theme-change' && typeof event.data.darkMode === 'boolean')
        setDark(event.data.darkMode)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [setDark])

  const value = useMemo<DocsThemeValue>(() => ({
    locale,
    dark,
    setDark,
    toggleDark,
  }), [locale, dark, setDark, toggleDark])

  return (
    <DocsThemeContext.Provider value={value}>
      <ConfigProvider
        locale={locale === 'zh-CN' ? zhCN : enUS}
        theme={{
          hashed: false,
          algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        }}
      >
        <DocsSurface>
          {props.children}
        </DocsSurface>
      </ConfigProvider>
    </DocsThemeContext.Provider>
  )
}

export function DocsRoot() {
  return (
    <DocsThemeProvider>
      <Outlet />
    </DocsThemeProvider>
  )
}
