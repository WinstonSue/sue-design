import type { CSSProperties, ReactNode } from 'react'

export interface DocsStepItem {
  title?: ReactNode
  description?: ReactNode
  status?: 'wait' | 'process' | 'finish' | 'error'
  icon?: ReactNode
}

export interface DocsStepsProps {
  current?: number
  onChange?: (current: number) => void
  items?: DocsStepItem[]
  type?: 'default' | 'navigation' | 'inline'
  size?: 'default' | 'small'
  direction?: 'horizontal' | 'vertical'
  percent?: number
  style?: CSSProperties
  className?: string
  children?: ReactNode
}

/** Docs-only stand-in for non-exported Steps barrel symbol. */
export default function DocsSteps(props: DocsStepsProps) {
  const { current = 0, onChange, items = [], style, className, direction = 'horizontal' } = props
  const vertical = direction === 'vertical'

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: vertical ? 'column' : 'row',
        gap: vertical ? 12 : 24,
        ...style,
      }}
    >
      {items.map((item, index) => {
        const active = index === current
        const done = index < current
        return (
          <button
            key={index}
            type="button"
            onClick={() => onChange?.(index)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              border: 'none',
              background: 'transparent',
              cursor: onChange ? 'pointer' : 'default',
              padding: 0,
              textAlign: 'start',
              color: active
                ? 'var(--sue-color-primary, #1677ff)'
                : done
                  ? 'var(--sue-color-text, rgba(0,0,0,0.88))'
                  : 'var(--sue-color-text-secondary, rgba(0,0,0,0.45))',
            }}
          >
            <span
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `1px solid ${active || done ? 'var(--sue-color-primary, #1677ff)' : 'var(--sue-color-border, #d9d9d9)'}`,
                background: done ? 'var(--sue-color-primary, #1677ff)' : 'transparent',
                color: done ? '#fff' : undefined,
                flexShrink: 0,
                fontSize: 12,
              }}
            >
              {item.icon ?? index + 1}
            </span>
            <span>
              <div style={{ fontWeight: active ? 600 : 400 }}>{item.title}</div>
              {item.description
                ? (
                    <div style={{ fontSize: 12, color: 'var(--sue-color-text-secondary, rgba(0,0,0,0.45))' }}>
                      {item.description}
                    </div>
                  )
                : null}
            </span>
          </button>
        )
      })}
    </div>
  )
}
