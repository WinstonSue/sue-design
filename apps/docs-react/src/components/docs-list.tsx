import type { CSSProperties, ReactNode } from 'react'

export interface DocsListItemMetaProps {
  avatar?: ReactNode
  title?: ReactNode
  description?: ReactNode
}

function DocsListItemMeta(props: DocsListItemMetaProps) {
  const { avatar, title, description } = props
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flex: 1 }}>
      {avatar}
      <div style={{ flex: 1, minWidth: 0 }}>
        {title ? <div style={{ fontWeight: 600, marginBottom: 4 }}>{title}</div> : null}
        {description
          ? (
              <div style={{ color: 'var(--sue-color-text-secondary, rgba(0,0,0,0.65))' }}>
                {description}
              </div>
            )
          : null}
      </div>
    </div>
  )
}

export interface DocsListItemProps {
  children?: ReactNode
  actions?: ReactNode[]
  extra?: ReactNode
  style?: CSSProperties
  className?: string
}

function DocsListItem(props: DocsListItemProps) {
  const { children, actions, extra, style, className } = props
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        gap: 16,
        alignItems: 'flex-start',
        padding: '12px 0',
        borderBottom: '1px solid var(--sue-color-border-secondary, #f0f0f0)',
        ...style,
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
      {actions?.length
        ? (
            <div style={{ display: 'flex', gap: 12, flexShrink: 0 }}>
              {actions}
            </div>
          )
        : null}
      {extra}
    </div>
  )
}

DocsListItem.Meta = DocsListItemMeta

export interface DocsListProps<T = unknown> {
  dataSource?: T[]
  renderItem?: (item: T, index: number) => ReactNode
  bordered?: boolean
  itemLayout?: 'horizontal' | 'vertical'
  size?: 'default' | 'large' | 'small'
  children?: ReactNode
  style?: CSSProperties
  className?: string
  header?: ReactNode
  footer?: ReactNode
  locale?: { emptyText?: ReactNode }
}

function DocsList<T>(props: DocsListProps<T>) {
  const { dataSource, renderItem, bordered, children, style, className, header, footer, locale } = props
  const items = dataSource && renderItem
    ? dataSource.map((item, i) => renderItem(item, i))
    : children

  const empty = !dataSource?.length && !children

  return (
    <div
      className={className}
      style={{
        border: bordered ? '1px solid var(--sue-color-border, #d9d9d9)' : undefined,
        borderRadius: bordered ? 8 : undefined,
        padding: bordered ? '0 16px' : undefined,
        ...style,
      }}
    >
      {header}
      {empty ? (locale?.emptyText ?? <div style={{ padding: 24, textAlign: 'center' }}>No data</div>) : items}
      {footer}
    </div>
  )
}

DocsList.Item = DocsListItem

/** Docs-only stand-in for non-exported List barrel symbol. */
export default DocsList
