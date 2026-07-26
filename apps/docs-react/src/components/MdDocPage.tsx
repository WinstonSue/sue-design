import type { ReactNode } from 'react'
import { lazy, Suspense, useMemo } from 'react'
import { ComponentTokenTable } from './ComponentTokenTable'
import { DemoErrorBoundary } from './DemoErrorBoundary'

const demoLoaders = import.meta.glob<{ default: React.ComponentType }>(
  '/src/pages/**/demo/*.{tsx,ts}',
)

function lazyDemo(loader: () => Promise<{ default: React.ComponentType } | React.ComponentType>) {
  return lazy(async () => {
    const mod = await loader()
    if (mod && typeof mod === 'object' && 'default' in mod && mod.default)
      return mod as { default: React.ComponentType }
    if (typeof mod === 'function')
      return { default: mod as React.ComponentType }
    return {
      default: function DemoLoadFailed() {
        return <p className="docs-react-demo--missing">Demo has no default export</p>
      },
    }
  })
}

function normalizeSrc(src: string) {
  const trimmed = src.trim()
  if (trimmed.startsWith('/src/pages/'))
    return trimmed
  if (trimmed.startsWith('/components/'))
    return `/src/pages${trimmed}`
  if (trimmed.startsWith('components/'))
    return `/src/pages/${trimmed}`
  return `/src/pages/${trimmed.replace(/^\.\//, '')}`
}

export function CodeDemo(props: { src: string; title?: string; debug?: boolean }) {
  const { src, title, debug } = props
  if (debug && import.meta.env.PROD)
    return null

  const normalized = normalizeSrc(src)
  let loader = demoLoaders[normalized] ?? demoLoaders[`${normalized.replace(/\.tsx$/, '.ts')}`]
  if (!loader && !/\.(tsx|ts)$/.test(normalized)) {
    loader = demoLoaders[`${normalized}.tsx`] ?? demoLoaders[`${normalized}.ts`]
  }

  const LazyDemo = useMemo(() => {
    if (!loader)
      return null
    return lazyDemo(loader as () => Promise<{ default: React.ComponentType } | React.ComponentType>)
  }, [loader])

  if (!LazyDemo) {
    if (/\/demo\/_/.test(normalized))
      return null
    return (
      <div className="docs-react-demo docs-react-demo--missing">
        <p>Demo not found: {normalized}</p>
      </div>
    )
  }

  return (
    <div className="docs-react-demo">
      {title ? <div className="docs-react-demo-title">{title}</div> : null}
      <DemoErrorBoundary name={normalized}>
        <Suspense fallback={<div>Loading demo…</div>}>
          <LazyDemo />
        </Suspense>
      </DemoErrorBoundary>
    </div>
  )
}

const DEMO_OPEN = /<demo\b([^>]*)>([\s\S]*?)<\/demo>/gi
const DEMO_SELF = /<demo\b([^>]*)\/\s*>/gi
const TOKEN_OPEN = /<ComponentTokenTable\b([^>]*)>([\s\S]*?)<\/ComponentTokenTable>/gi
const TOKEN_SELF = /<ComponentTokenTable\b([^>]*)\/\s*>/gi

function parseAttrs(attrStr: string): Record<string, string> {
  const attrs: Record<string, string> = {}
  attrStr.replace(/(\w+)=("([^"]*)"|'([^']*)')/g, (_, key, _q, v1, v2) => {
    attrs[key] = v1 ?? v2 ?? ''
    return ''
  })
  return attrs
}

type Marker =
  | { kind: 'demo'; index: number; length: number; attrs: Record<string, string>; inner: string }
  | { kind: 'token'; index: number; length: number; attrs: Record<string, string> }

function collectMarkers(html: string): Marker[] {
  const markers: Marker[] = []
  const pushDemo = (re: RegExp, self: boolean) => {
    re.lastIndex = 0
    let m: RegExpExecArray | null
    // eslint-disable-next-line no-cond-assign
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
    // eslint-disable-next-line no-cond-assign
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
  markers.sort((a, b) => a.index - b.index)
  return markers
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

export function MdDocPage(props: {
  html: string
  frontmatter: Record<string, unknown>
  title: string
}) {
  const { html, title, frontmatter } = props
  const subtitle = typeof frontmatter.subtitle === 'string' ? frontmatter.subtitle : ''
  const nodes = useMemo(() => renderHtmlChunk(html, title || 'doc'), [html, title])

  return (
    <article className="docs-react-doc">
      <header className="docs-react-doc-header">
        <h1>{title}</h1>
        {subtitle ? <p className="docs-react-doc-subtitle">{subtitle}</p> : null}
      </header>
      {nodes}
    </article>
  )
}
