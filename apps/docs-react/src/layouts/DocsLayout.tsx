import { Link, Outlet, useLocation } from 'react-router-dom'
import { guideMenuGroups } from '@/config/guide-menu'
import { menuEntries, menuGroups } from '@/config/menu.generated'

export default function DocsLayout() {
  const location = useLocation()
  const isGuide = location.pathname.startsWith('/guide/')

  const componentGrouped = menuGroups.map(group => ({
    group,
    items: menuEntries.filter(e => e.group === group),
  }))

  return (
    <div className="docs-react-layout">
      <header className="docs-react-header">
        <Link to="/" className="docs-react-brand">Yuce Design React</Link>
        <nav className="docs-react-header-nav">
          <Link
            to="/guide/react/introduce-cn"
            className={isGuide ? 'active' : undefined}
          >
            指南
          </Link>
          <Link
            to="/components/overview-cn"
            className={!isGuide ? 'active' : undefined}
          >
            组件
          </Link>
        </nav>
      </header>
      <div className="docs-react-body">
        <aside className="docs-react-aside">
          <nav>
            {isGuide
              ? guideMenuGroups.map(group => (
                  <div key={group.title} className="docs-react-menu-group">
                    <div className="docs-react-menu-group-title">{group.title}</div>
                    <ul>
                      {group.items.map(item => (
                        <li key={item.key}>
                          <Link
                            to={`${item.key}-cn`}
                            className={location.pathname === `${item.key}-cn` ? 'active' : ''}
                          >
                            {item.label}
                          </Link>
                          <Link
                            to={item.key}
                            className={`docs-react-menu-en ${location.pathname === item.key ? 'active' : ''}`}
                          >
                            EN
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              : componentGrouped.map(({ group, items }) => (
                  <div key={group} className="docs-react-menu-group">
                    <div className="docs-react-menu-group-title">{group}</div>
                    <ul>
                      {items.map(item => (
                        <li key={item.key}>
                          <Link
                            to={`${item.key}-cn`}
                            className={location.pathname === `${item.key}-cn` ? 'active' : ''}
                          >
                            {item.label}
                            {item.tag && item.tag !== 'version'
                              ? (
                                  <span className="docs-react-menu-tag">{item.tag}</span>
                                )
                              : null}
                          </Link>
                          <Link
                            to={item.key}
                            className={`docs-react-menu-en ${location.pathname === item.key ? 'active' : ''}`}
                          >
                            EN
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
          </nav>
        </aside>
        <main className="docs-react-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
