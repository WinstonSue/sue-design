import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import { createElement } from 'react'

type TextType = 'secondary' | 'success' | 'warning' | 'danger'

const typeColor: Record<TextType, string> = {
  secondary: 'var(--sue-color-text-secondary, rgba(0,0,0,0.65))',
  success: 'var(--sue-color-success, #52c41a)',
  warning: 'var(--sue-color-warning, #faad14)',
  danger: 'var(--sue-color-error, #ff4d4f)',
}

export interface DocsTextProps extends HTMLAttributes<HTMLSpanElement> {
  type?: TextType
  strong?: boolean
  code?: boolean
  mark?: boolean
  underline?: boolean
  delete?: boolean
  italic?: boolean
  children?: ReactNode
}

export function DocsText(props: DocsTextProps) {
  const { type, strong, code, mark, underline, delete: del, italic, style, children, ...rest } = props
  const merged: CSSProperties = {
    color: type ? typeColor[type] : undefined,
    fontWeight: strong ? 600 : undefined,
    textDecoration: underline ? 'underline' : del ? 'line-through' : undefined,
    fontStyle: italic ? 'italic' : undefined,
    ...style,
  }
  let node: ReactNode = children
  if (code)
    node = <code>{node}</code>
  if (mark)
    node = <mark>{node}</mark>
  return (
    <span {...rest} style={merged}>
      {node}
    </span>
  )
}

export interface DocsTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5
  children?: ReactNode
}

export function DocsTitle(props: DocsTitleProps) {
  const { level = 1, style, children, ...rest } = props
  return createElement(
    `h${level}`,
    {
      ...rest,
      style: { margin: level >= 5 ? 0 : undefined, ...style },
    },
    children,
  )
}

export interface DocsParagraphProps extends HTMLAttributes<HTMLParagraphElement> {
  children?: ReactNode
  type?: TextType
  strong?: boolean
}

export function DocsParagraph(props: DocsParagraphProps) {
  const { type, strong, style, children, ...rest } = props
  return (
    <p
      {...rest}
      style={{
        color: type ? typeColor[type] : undefined,
        fontWeight: strong ? 600 : undefined,
        ...style,
      }}
    >
      {children}
    </p>
  )
}

export interface DocsLinkProps extends HTMLAttributes<HTMLAnchorElement> {
  href?: string
  children?: ReactNode
}

export function DocsLink(props: DocsLinkProps) {
  const { style, children, ...rest } = props
  return (
    <a {...rest} style={{ color: 'var(--sue-color-link, #1677ff)', ...style }}>
      {children}
    </a>
  )
}

/** Docs-only stand-in for non-exported Typography barrel symbol. */
function DocsTypography(props: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} />
}

export default Object.assign(DocsTypography, {
  Text: DocsText,
  Title: DocsTitle,
  Paragraph: DocsParagraph,
  Link: DocsLink,
})
