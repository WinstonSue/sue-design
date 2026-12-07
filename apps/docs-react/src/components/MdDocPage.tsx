import type { ReactNode } from 'react'
import { useMemo } from 'react'
import { Anchor } from '@w-sue/design-web-react'
import { SpecTokens } from './SpecTokens'
import { CodeDemo } from './CodeDemo'
import { ComponentTokenTable } from './ComponentTokenTable'
import { ComponentOverview } from './ComponentOverview'
import { InstallDependencies } from './InstallDependencies'

export interface DocHeaderItem {
  title: string
  level: number
  slug: string
  children?: DocHeaderItem[]
}

const DEMO_OPEN = /<demo\b([^>]*)>([\s\S]*?)<\/demo>/gi
const DEMO_SELF = /<demo\b([^>]*)\/\s*>/gi
const TOKEN_OPEN = /<ComponentTokenTable\b([^>]*)>([\s\S]*?)<\/ComponentTokenTable>/gi
const TOKEN_SELF = /<ComponentTokenTable\b([^>]*)\/\s*>/gi
const OVERVIEW_RE = /<ComponentOverview\b([^>]*)>([\s\S]*?)<\/ComponentOverview>|<ComponentOverview\b([^>]*)\/\s*>/gi
const INSTALL_RE = /<InstallDependencies\b([^>]*)>([\s\S]*?)<\/InstallDependencies>|<InstallDependencies\b([^>]*)\/\s*>/gi

function parseAttrs(attrStr: string): Record<string, string> {
  const attrs: Record<string, string> = {}
  attrStr.replace(/([\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g, (_, key, doubleQuoted, singleQuoted, unquoted) => {
    attrs[key] = doubleQuoted ?? singleQuoted ?? unquoted ?? ''
    return ''
  })
  return attrs
}

type Marker =
  | { kind: 'spec'; index: number; length: number; attrs: Record<string, string> }
  | { kind: 'demo'; index: number; length: number; attrs: Record<string, string>; inner: string }
  | { kind: 'token'; index: number; length: number; attrs: Record<string, string> }
  | { kind: 'overview'; index: number; length: number }
  | { kind: 'install'; index: number; length: number; attrs: Record<string, string> }

function collectMarkers(html: string): Marker[] {
  const markers: Marker[] = []
  const pushDemo = (re: RegExp, self: boolean) => {
    re.lastIndex = 0
    let m: RegExpExecArray | null
    while ((m = re.exec(html)) !== null) {
      markers.push({
        kind: 'demo',
        index: m.index,
        length: m[0].length,
        attrs: parseAttrs(m[1] ?? ''),
        inner: self ? '' : (m[2] ?? ''),
      })
    }
  }
  const pushToken = (re: RegExp) => {
    re.lastIndex = 0
    let m: RegExpExecArray | null
    while ((m = re.exec(html)) !== null) {
      markers.push({
        kind: 'token',
        index: m.index,
        length: m[0].length,
        attrs: parseAttrs(m[1] ?? ''),
      })
    }
  }
  pushDemo(DEMO_OPEN, false)
  pushDemo(DEMO_SELF, true)
  pushToken(TOKEN_OPEN)
  pushToken(TOKEN_SELF)
  OVERVIEW_RE.lastIndex = 0
  let om: RegExpExecArray | null
  while ((om = OVERVIEW_RE.exec(html)) !== null) {
    markers.push({ kind: 'overview', index: om.index, length: om[0].length })
  }
  INSTALL_RE.lastIndex = 0
  let im: RegExpExecArray | null
  while ((im = INSTALL_RE.exec(html)) !== null) {
    markers.push({
      kind: 'install',
      index: im.index,
      length: im[0].length,
      attrs: parseAttrs(im[1] || im[3] || ''),
    })
  }
  const specRe = /<SpecTokens\b([^>]*?)(?:\/\s*>|>[\s\S]*?<\/SpecTokens>)/gi
  let sm: RegExpExecArray | null
  while ((sm = specRe.exec(html)) !== null) {
    markers.push({ kind: 'spec', index: sm.index, length: sm[0].length, attrs: parseAttrs(sm[1] || '') })
  }
  markers.sort((a, b) => a.index - b.index)
  return markers
}

function truthy(value?: string) {
  if (value == null)
    return false
  return value === '' || value === 'true' || value === '1'
}

function renderHtmlChunk(html: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let last = 0
  let i = 0
  for (const marker of collectMarkers(html)) {
    if (marker.index < last)
      continue
    if (marker.index > last) {
      nodes.push(
        <div
          key={`${keyPrefix}-html-${i}`}
          className="vp-doc"
          dangerouslySetInnerHTML={{ __html: html.slice(last, marker.index) }}
        />,
      )
    }
    if (marker.kind === 'demo' && marker.attrs.src) {
      nodes.push(
        <CodeDemo
          key={`${keyPrefix}-demo-${i}`}
          src={marker.attrs.src}
          title={marker.inner.trim() || undefined}
          debug={marker.attrs.debug !== undefined}
          iframe={marker.attrs.iframe}
          simplify={truthy(marker.attrs.simplify) || marker.attrs.simplify === ''}
          compact={truthy(marker.attrs.compact) || marker.attrs.compact === ''}
          background={marker.attrs.background}
        />,
      )
    }
    else if (marker.kind === 'token' && marker.attrs.component) {
      nodes.push(
        <ComponentTokenTable
          key={`${keyPrefix}-token-${i}`}
          component={marker.attrs.component}
        />,
      )
    }
    else if (marker.kind === 'spec') {
      nodes.push(<SpecTokens key={`${keyPrefix}-spec-${i}`} group={marker.attrs.group || ''} />)
    }
    else if (marker.kind === 'overview') {
      nodes.push(<ComponentOverview key={`${keyPrefix}-overview-${i}`} />)
    }
    else if (marker.kind === 'install') {
      nodes.push(
        <InstallDependencies
          key={`${keyPrefix}-install-${i}`}
          npm={marker.attrs.npm}
          yarn={marker.attrs.yarn}
          pnpm={marker.attrs.pnpm}
          bun={marker.attrs.bun}
        />,
      )
    }
    last = marker.index + marker.length
    i++
  }
  if (last < html.length) {
    nodes.push(
      <div
        key={`${keyPrefix}-html-tail`}
        className="vp-doc"
        dangerouslySetInnerHTML={{ __html: html.slice(last) }}
      />,
    )
  }
  return nodes
}

function toAnchorItems(headers: DocHeaderItem[]): { key: string; href: string; title: string; children?: ReturnType<typeof toAnchorItems> }[] {
  return headers.map(header => ({
    key: header.slug,
    href: `#${header.slug}`,
    title: header.title,
    children: header.children?.length ? toAnchorItems(header.children) : undefined,
  }))
}

export function MdDocPage(props: {
  html: string
  frontmatter: Record<string, unknown>
  title: string
  headers?: DocHeaderItem[]
}) {
  const { html, title, frontmatter, headers = [] } = props
  const description = typeof frontmatter.description === 'string' ? frontmatter.description : ''
  const subtitle = typeof frontmatter.subtitle === 'string' ? frontmatter.subtitle : ''
  const nodes = useMemo(() => renderHtmlChunk(html, title || 'doc'), [html, title])
  const anchorItems = useMemo(() => toAnchorItems(headers), [headers])

  return (
    <article className="docs-react-doc">
      <header className="docs-react-doc-header">
        <h1>{title}</h1>
        {subtitle ? <p className="docs-react-doc-subtitle">{subtitle}</p> : null}
        {description ? <p className="docs-react-doc-description">{description}</p> : null}
      </header>
      {nodes}
      {anchorItems.length
        ? (
            <DocToc items={anchorItems} />
          )
        : null}
    </article>
  )
}

function DocToc(props: { items: ReturnType<typeof toAnchorItems> }) {
  return (
    <aside className="docs-react-toc">
      <Anchor
        affix={false}
        offsetTop={88}
        items={props.items}
      />
    </aside>
  )
}
