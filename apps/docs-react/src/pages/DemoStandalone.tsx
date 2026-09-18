import { Suspense, lazy } from 'react'
import { useParams } from 'react-router-dom'
import { getDemoLoaderById } from '@/demo-registry'

function lazyDemo(loader: () => Promise<{ default: React.ComponentType }>) {
  return lazy(async () => {
    const mod = await loader()
    if (mod && typeof mod === 'object' && 'default' in mod && mod.default)
      return mod
    return {
      default: function Missing() {
        return <p>Demo has no default export</p>
      },
    }
  })
}

export default function DemoStandalone() {
  const { demoId = '' } = useParams()
  const loader = getDemoLoaderById(demoId)
  if (!loader) {
    return (
      <div className="docs-react-demo-standalone-missing">
        Demo not found: {demoId}
      </div>
    )
  }
  const LazyDemo = lazyDemo(loader)
  return (
    <div className="docs-react-demo-standalone">
      <Suspense fallback={<p>Loading demo…</p>}>
        <LazyDemo />
      </Suspense>
    </div>
  )
}
