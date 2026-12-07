import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { Check, CodeXml, Copy, ExternalLink } from 'lucide-react'
import { Tooltip } from '@w-sue/design-web-react'
import { DemoErrorBoundary } from './DemoErrorBoundary'
import { CodeIframe } from './CodeIframe'
import { getDemoLoader, getDemoSourceLoader } from '@/demo-registry'
import { getDemoId, normalizeDemoSrc } from '@/utils/getDemoId'
import { copyText } from '@/hooks/useCopyCode'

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

export interface CodeDemoProps {
  src: string
  title?: string
  debug?: boolean
  iframe?: string
  simplify?: boolean
  compact?: boolean
  background?: string
}

export function CodeDemo(props: CodeDemoProps) {
  const { src, title, debug, iframe, simplify, compact, background } = props
  const [showCode, setShowCode] = useState(false)
  const [copied, setCopied] = useState(false)
  const [source, setSource] = useState('')
  const hidden = Boolean(debug) && import.meta.env.PROD

  const normalized = normalizeDemoSrc(src)
  const id = getDemoId(normalized)
  const loader = getDemoLoader(src)
  const sourceLoader = getDemoSourceLoader(src)

  const LazyDemo = useMemo(() => {
    if (!loader)
      return null
    return lazyDemo(loader as () => Promise<{ default: React.ComponentType } | React.ComponentType>)
  }, [loader])

  useEffect(() => {
    if (!showCode || !sourceLoader || source)
      return
    sourceLoader().then(setSource)
  }, [showCode, sourceLoader, source])

  if (hidden)
    return null

  if (!LazyDemo) {
    if (/\/demo\/_/.test(normalized))
      return null
    return (
      <div className="docs-react-demo-box docs-react-demo--missing">
        <p>Demo not found: {normalized}</p>
      </div>
    )
  }

  const preview = (
    <DemoErrorBoundary name={normalized}>
      <Suspense fallback={<div>Loading demo…</div>}>
        <LazyDemo />
      </Suspense>
    </DemoErrorBoundary>
  )

  const className = [
    'docs-react-demo-box',
    simplify ? 'docs-react-demo-box-simplify' : '',
    compact ? 'docs-react-demo-box-compact' : '',
    debug ? 'docs-react-demo-box-debug' : '',
  ].filter(Boolean).join(' ')

  const demoStyle = {
    ...(background ? { background: background === 'grey' ? 'var(--docs-bg)' : background } : {}),
    ...(compact ? { padding: 0 } : {}),
  }

  async function handleCopy() {
    const text = source || (sourceLoader ? await sourceLoader() : '')
    if (!text)
      return
    if (!source)
      setSource(text)
    await copyText(text)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  if (simplify) {
    return (
      <section id={id} className={className}>
        <section className="vp-raw docs-react-demo-box-demo" style={demoStyle}>
          {preview}
        </section>
      </section>
    )
  }

  return (
    <section id={id} className={className}>
      {iframe
        ? <CodeIframe src={id} height={iframe} />
        : (
            <section className="vp-raw docs-react-demo-box-demo" style={demoStyle}>
              {preview}
            </section>
          )}
      <section className="docs-react-demo-box-meta">
        {title
          ? (
              <div className="docs-react-demo-box-title">
                <a href={`#${id}`}>{title}</a>
              </div>
            )
          : null}
        <div className="docs-react-demo-box-actions">
          {iframe
            ? (
                <Tooltip title="Open in new tab">
                  <a aria-label="Open in new tab" className="docs-react-demo-box-action" href={`/~demos/${id}`} target="_blank" rel="noreferrer">
                    <ExternalLink size="1em" />
                  </a>
                </Tooltip>
              )
            : null}
          <Tooltip title={copied ? 'Copied' : 'Copy source'}>
            <button type="button" className="docs-react-demo-box-action" aria-label={copied ? 'Copied' : 'Copy source'} onClick={handleCopy}>
              {copied ? <Check size="1em" /> : <Copy size="1em" />}
            </button>
          </Tooltip>
          <Tooltip title={showCode ? 'Hide code' : 'Show code'}>
            <button type="button" className="docs-react-demo-box-action" aria-label={showCode ? 'Hide code' : 'Show code'} aria-expanded={showCode} onClick={() => setShowCode(v => !v)}>
              <CodeXml size="1em" />
            </button>
          </Tooltip>
        </div>
      </section>
      {showCode
        ? (
            <div className="docs-react-demo-box-code">
              <pre><code>{source || 'Loading source…'}</code></pre>
            </div>
          )
        : null}
    </section>
  )
}
