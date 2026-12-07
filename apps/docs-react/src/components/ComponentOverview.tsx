import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, Col, Divider, Input, Row, Space, Tag } from '@w-sue/design-web-react'
import { Search } from 'lucide-react'
import { menuEntries, menuGroups } from '@/config/menu.generated'
import { useDocsTheme } from '@/context/DocsTheme'

function toPascal(slug: string) {
  return slug
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}

export function ComponentOverview() {
  const { locale } = useDocsTheme()
  const [query, setQuery] = useState('')
  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    return menuGroups
      .filter(group => group !== '概览')
      .map(group => ({
        group,
        items: menuEntries.filter((entry) => {
          if (entry.group !== group || entry.tag === 'version')
            return false
          if (!q)
            return true
          return entry.label.toLowerCase().includes(q) || entry.key.toLowerCase().includes(q)
        }),
      }))
      .filter(group => group.items.length > 0)
  }, [query])

  const suffix = locale === 'zh-CN' ? '-cn' : ''

  return (
    <section className="docs-react-overview">
      <Divider />
      <Input
        size="large"
        variant="borderless"
        placeholder={locale === 'zh-CN' ? '搜索组件' : 'Search components'}
        prefix={<Search size="1em" />}
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="docs-react-overview-search"
      />
      <Divider />
      {groups.map(({ group, items }) => (
        <div key={group} className="docs-react-overview-group">
          <h2>
            <Space>
              {group}
              <Tag>{items.length}</Tag>
            </Space>
          </h2>
          <Row gutter={[24, 24]}>
            {items.map(item => (
              <Col key={item.key} xs={24} sm={12} lg={8} xl={6}>
                <Link to={`${item.key}${suffix}`} className="docs-react-overview-link">
                  <Card size="small" hoverable title={item.label}>
                    <div className="docs-react-overview-name">{toPascal(item.key.split('/').pop() || item.label)}</div>
                  </Card>
                </Link>
              </Col>
            ))}
          </Row>
        </div>
      ))}
    </section>
  )
}
