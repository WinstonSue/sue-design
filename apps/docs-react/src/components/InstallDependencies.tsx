import { Tabs } from '@w-sue/design-web-react'

export function InstallDependencies(props: {
  npm?: string
  yarn?: string
  pnpm?: string
  bun?: string
}) {
  const items = [
    props.npm ? { key: 'npm', label: 'npm', children: <pre className="docs-react-install-code"><code>{props.npm}</code></pre> } : null,
    props.yarn ? { key: 'yarn', label: 'yarn', children: <pre className="docs-react-install-code"><code>{props.yarn}</code></pre> } : null,
    props.pnpm ? { key: 'pnpm', label: 'pnpm', children: <pre className="docs-react-install-code"><code>{props.pnpm}</code></pre> } : null,
    props.bun ? { key: 'bun', label: 'Bun', children: <pre className="docs-react-install-code"><code>{props.bun}</code></pre> } : null,
  ].filter(Boolean) as { key: string; label: string; children: React.ReactNode }[]

  if (!items.length)
    return null

  return <Tabs size="small" defaultActiveKey={items[0]?.key} items={items} />
}
