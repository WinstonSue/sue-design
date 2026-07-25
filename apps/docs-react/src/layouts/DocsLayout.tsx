import { Link, Outlet, useLocation } from 'react-router-dom'
import { menuEntries, menuGroups } from '@/config/menu.generated'

export default function DocsLayout() {
  const location = useLocation()
  const grouped = menuGroups.map(group => ({
    group,
    items: menuEntries.filter(e => e.group === group),
  }))

  return (
    <div className="docs-react-layout">
      <header className="docs-react-header">
        <Link to="/" className="docs-react-brand">Yuce Design React</Link>
        <nav className="docs-react-header-nav">
          <Link to="/guide/react/introduce-cn">指南</Link>
        </nav>
      </header>
      <div className="docs-react-body">
        <aside className="docs-react-aside">
          <nav>
            {grouped.map(({ group, items }) => (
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
