import { useEffect, useRef, useState } from 'react'
import { Spin } from '@w-sue/design-web-react'
import { useDocsTheme } from '@/context/DocsTheme'

export function CodeIframe(props: { src: string; height?: string }) {
  const { src, height } = props
  const { dark } = useDocsTheme()
  const containerRef = useRef<HTMLDivElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [loading, setLoading] = useState(true)

  const iframeHeight = /^\d+$/.test(height || '') ? `${height}px` : (height || '300px')
  const iframeSrc = src.startsWith('http') ? src : `/~demos/${src}`

  useEffect(() => {
    const node = containerRef.current
    if (!node)
      return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    iframeRef.current?.contentWindow?.postMessage({ type: 'theme-change', darkMode: dark }, '*')
  }, [dark, shouldLoad])

  return (
    <div
      ref={containerRef}
      className="docs-react-code-iframe"
      style={{ minHeight: loading ? iframeHeight : undefined }}
    >
      {shouldLoad
        ? (
            <iframe
              ref={iframeRef}
              src={iframeSrc}
              height={iframeHeight}
              title={src}
              onLoad={() => {
                setLoading(false)
                iframeRef.current?.contentWindow?.postMessage({ type: 'theme-change', darkMode: dark }, '*')
              }}
            />
          )
        : null}
      {loading
        ? (
            <div className="docs-react-code-iframe-spin">
              <Spin />
            </div>
          )
        : null}
    </div>
  )
}

export default CodeIframe
