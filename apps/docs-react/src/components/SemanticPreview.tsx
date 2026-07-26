import type { ReactElement, ReactNode } from 'react'
import { Children, cloneElement, isValidElement, useMemo, useState } from 'react'

export interface SemanticItem {
  name: string
  desc: string
  version?: string
}

export interface SemanticPreviewProps {
  componentName?: string
  semantics: SemanticItem[]
  children: ReactNode
  height?: number | string
  /** Accepted for upstream demo compatibility; unused. */
  itemsAPI?: string
  padding?: boolean | number | string
}

/**
 * Lightweight stand-in for ant-design dumi SemanticPreview.
 * Highlights the selected semantic classNames key on the child component.
 */
export default function SemanticPreview(props: SemanticPreviewProps) {
  const { componentName, semantics, children, height } = props
  const [active, setActive] = useState(semantics[0]?.name ?? '')

  const child = useMemo(() => {
    const only = Children.only(children)
    if (!isValidElement(only))
      return children
    const el = only as ReactElement<{ classNames?: Record<string, string> }>
    const classNames = { ...(el.props.classNames ?? {}) }
    if (active)
      classNames[active] = [classNames[active], 'docs-react-semantic-active'].filter(Boolean).join(' ')
    return cloneElement(el, { classNames })
  }, [children, active])

  return (
    <div className="docs-react-semantic" style={{ minHeight: height }}>
      {componentName
        ? <div className="docs-react-semantic-name">{componentName} Semantic DOM</div>
        : null}
      <div className="docs-react-semantic-body">
        <div className="docs-react-semantic-preview">{child}</div>
        <ul className="docs-react-semantic-list">
          {semantics.map(item => (
            <li key={item.name}>
              <button
                type="button"
                className={item.name === active ? 'is-active' : undefined}
                onClick={() => setActive(item.name)}
              >
                <code>{item.name}</code>
                {item.version ? <span className="docs-react-semantic-ver">{item.version}</span> : null}
                <span className="docs-react-semantic-desc">{item.desc}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
