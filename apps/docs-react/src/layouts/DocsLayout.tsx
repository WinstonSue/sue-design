import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Button, Drawer, FloatButton, Menu } from '@w-sue/design-web-react'
import type { MenuProps } from '@w-sue/design-web-react'
import { ChevronLeft, ChevronRight, Menu as MenuIcon, Moon, Sun } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { guideMenuGroups } from '@/config/guide-menu'
import { menuEntries, menuGroups } from '@/config/menu.generated'
import { localePath, useDocsTheme } from '@/context/DocsTheme'
import { useCopyCode } from '@/hooks/useCopyCode'

type MenuItem = NonNullable<MenuProps['items']>[number]

function flattenKeys(items: MenuItem[]): string[] {
  const keys: string[] = []
  for (const item of items) {
    if (!item || typeof item !== 'object')
      continue
    if ('type' in item && item.type === 'group' && 'children' in item)
      keys.push(...flattenKeys((item.children ?? []) as MenuItem[]))
    else if ('key' in item && item.key)
      keys.push(String(item.key))
  }
  return keys
}

export default function DocsLayout() {
  useCopyCode()
  const [navigationOpen, setNavigationOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { locale, dark, toggleDark } = useDocsTheme()
  const isGuide = location.pathname.startsWith('/guide/')
  const suffix = locale === 'zh-CN' ? '-cn' : ''
  const basePath = location.pathname.endsWith('-cn')
    ? location.pathname.slice(0, -3)
    : location.pathname

  const siderItems = useMemo<MenuItem[]>(() => {
    if (isGuide) {
      return guideMenuGroups.map(group => ({
        type: 'group',
        key: group.title,
        label: group.title,
        children: group.items.map(item => ({
          key: item.key,
          label: locale === 'zh-CN' ? item.label : item.labelEn,
        })),
      }))
    }
    return menuGroups.map(group => ({
      type: 'group',
      key: group,
      label: group,
      children: menuEntries
        .filter(entry => entry.group === group)
        .map(entry => ({
          key: entry.key,
          label: entry.label,
        })),
    }))
  }, [isGuide, locale])

  const pageKeys = useMemo(() => flattenKeys(siderItems), [siderItems])
  const currentIndex = pageKeys.indexOf(basePath)
  const prevKey = currentIndex > 0 ? pageKeys[currentIndex - 1] : undefined
  const nextKey = currentIndex >= 0 && currentIndex < pageKeys.length - 1 ? pageKeys[currentIndex + 1] : undefined
  const labelOf = (key?: string) => {
    if (!key)
      return ''
    const guide = guideMenuGroups.flatMap(g => g.items).find(item => item.key === key)
    if (guide)
      return locale === 'zh-CN' ? guide.label : guide.labelEn
    return menuEntries.find(item => item.key === key)?.label ?? key
  }

  const headerSelected = isGuide ? '/guide/react/introduce' : '/components/overview'

  useEffect(() => { setNavigationOpen(false) }, [location.pathname])

  useEffect(() => {
    if (!location.hash)
      return
    const id = decodeURIComponent(location.hash.slice(1))
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' })
    }, 0)
    return () => window.clearTimeout(timer)
  }, [location.hash, location.pathname])

  return (
    <div className={`docs-react-layout ${location.pathname === '/' ? 'docs-react-layout-home' : 'docs-page'}`}>
      <header className="docs-react-header">
        <Button className="docs-react-mobile-toggle" type="text" aria-label={locale === 'zh-CN' ? '打开导航' : 'Open navigation'} aria-expanded={navigationOpen} icon={<MenuIcon size={18} />} onClick={() => setNavigationOpen(true)} />
        <Link to="/" className="docs-react-brand">
          <span className="docs-react-brand-mark" />
          Sue Design React
        </Link>
        <Menu
          mode="horizontal"
          selectedKeys={[headerSelected]}
          className="docs-react-header-menu"
          disabledOverflow
          items={[
            { key: '/guide/react/introduce', label: locale === 'zh-CN' ? '指南' : 'Guide' },
            { key: '/components/overview', label: locale === 'zh-CN' ? '组件' : 'Components' },
          ]}
          onClick={(info) => navigate(`${info.key}${suffix}`)}
        />
        <div className="docs-react-header-actions">
          <Button
            type="text"
            onClick={() => {
              const nextLocale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'
              navigate(localePath(location.pathname, nextLocale))
            }}
          >
            {locale === 'zh-CN' ? 'En' : '中'}
          </Button>
          <Button aria-label={locale === 'zh-CN' ? '切换主题' : 'Toggle theme'} type="text" icon={dark ? <Sun size="1em" /> : <Moon size="1em" />} onClick={toggleDark} />
        </div>
      </header>
      <div className="docs-react-body">
        <aside className="docs-react-aside">
          <Menu
            mode="inline"
            selectedKeys={[basePath]}
            defaultOpenKeys={siderItems.map(item => String(item?.key ?? ''))}
            items={siderItems}
            className="docs-react-sider-menu"
            onClick={(info) => navigate(`${info.key}${suffix}`)}
          />
        </aside>
        <main className="docs-react-content">
          <Outlet />
          {location.pathname !== '/'
            ? (
                <div className="docs-react-pager">
                  {prevKey
                    ? (
                        <Link to={`${prevKey}${suffix}`} className="docs-react-pager-prev">
                          <ChevronLeft size="1em" />
                          <span>
                            <small>{locale === 'zh-CN' ? '上一篇' : 'Previous'}</small>
                            <strong>{labelOf(prevKey)}</strong>
                          </span>
                        </Link>
                      )
                    : <span />}
                  {nextKey
                    ? (
                        <Link to={`${nextKey}${suffix}`} className="docs-react-pager-next">
                          <span>
                            <small>{locale === 'zh-CN' ? '下一篇' : 'Next'}</small>
                            <strong>{labelOf(nextKey)}</strong>
                          </span>
                          <ChevronRight size="1em" />
                        </Link>
                      )
                    : null}
                </div>
              )
            : null}
          <footer className="docs-react-footer">
            Sue Design React · aligned with docs-vue
          </footer>
        </main>
      </div>
      <Drawer
        title={locale === 'zh-CN' ? '文档导航' : 'Documentation'}
        open={navigationOpen}
        onClose={() => setNavigationOpen(false)}
        placement="left"
        width="min(320px, 90vw)"
        className="docs-react-mobile-navigation"
      >
        <nav aria-label={locale === 'zh-CN' ? '文档导航' : 'Documentation'}>
          <div className="docs-react-mobile-sections">
            <Link to={`/guide/react/introduce${suffix}`}>{locale === 'zh-CN' ? '指南' : 'Guide'}</Link>
            <Link to={`/components/overview${suffix}`}>{locale === 'zh-CN' ? '组件' : 'Components'}</Link>
          </div>
          <Menu key={String(isGuide)} mode="inline" selectedKeys={[basePath]} defaultOpenKeys={siderItems.map(item => String(item?.key ?? ''))} items={siderItems} onClick={(info) => { navigate(`${info.key}${suffix}`); setNavigationOpen(false) }} />
        </nav>
      </Drawer>
      <FloatButton.BackTop />
    </div>
  )
}
