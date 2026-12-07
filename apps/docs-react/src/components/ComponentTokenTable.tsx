import { useMemo, useState } from 'react'
import { theme } from '@w-sue/design-web-react'
import tokenDataRes from '../../../docs-vue/src/assets/token.json'
import tokenMetaRes from '../../../docs-vue/src/assets/token-meta.json'

interface TokenRow {
  name: string
  desc: string
  type: string
  value: unknown
}

function asRecord(v: unknown): Record<string, any> {
  return v && typeof v === 'object' ? (v as Record<string, any>) : {}
}

export function ComponentTokenTable(props: { component: string }) {
  const { component } = props
  const [openComponent, setOpenComponent] = useState(true)
  const [openGlobal, setOpenGlobal] = useState(false)
  const designToken = theme.getDesignToken()

  const tokenMeta = asRecord(tokenMetaRes)
  const tokenData = asRecord(tokenDataRes)
  const componentsMeta = asRecord(tokenMeta.components)
  const globalMeta = asRecord(tokenMeta.global)
  const componentMetaList: Array<{ token: string; desc?: string; descEn?: string; type?: string }>
    = Array.isArray(componentsMeta[component]) ? componentsMeta[component] : []

  const componentRows: TokenRow[] = useMemo(() => {
    const data = asRecord(tokenData[component])
    const values = asRecord(data.component)
    return componentMetaList.map((item) => ({
      name: item.token,
      desc: item.desc || item.descEn || '',
      type: item.type || '',
      value: values[item.token] ?? (designToken as Record<string, unknown>)[item.token],
    }))
  }, [component, componentMetaList, designToken, tokenData])

  const globalNames: string[] = useMemo(() => {
    const data = asRecord(tokenData[component])
    return Array.isArray(data.global) ? data.global : []
  }, [component, tokenData])

  const globalRows: TokenRow[] = useMemo(() => {
    return globalNames.map((name) => {
      const meta = asRecord(globalMeta[name])
      return {
        name,
        desc: meta.desc || meta.descEn || '',
        type: meta.type || '',
        value: (designToken as Record<string, unknown>)[name],
      }
    })
  }, [designToken, globalMeta, globalNames])

  const sample = `<ConfigProvider
  theme={{
    components: {
      ${component}: {
        /* component tokens */
      },
    },
  }}
>
  ...
</ConfigProvider>`

  if (!componentRows.length && !globalRows.length) {
    return (
      <div className="docs-react-token-table">
        <p>
          Customize
          {' '}
          <code>{component}</code>
          {' '}
          Design Token via
          {' '}
          <code>ConfigProvider</code>
          :
        </p>
        <pre className="docs-react-token-sample"><code>{sample}</code></pre>
      </div>
    )
  }

  return (
    <div className="docs-react-token-table">
      {componentRows.length > 0
        ? (
            <section>
              <button type="button" className="docs-react-token-toggle" onClick={() => setOpenComponent(v => !v)}>
                Component Token
              </button>
              {openComponent ? <TokenTable rows={componentRows} /> : null}
            </section>
          )
        : null}
      {globalRows.length > 0
        ? (
            <section>
              <button type="button" className="docs-react-token-toggle" onClick={() => setOpenGlobal(v => !v)}>
                Global Token
              </button>
              {openGlobal ? <TokenTable rows={globalRows} /> : null}
            </section>
          )
        : null}
    </div>
  )
}

function TokenTable(props: { rows: TokenRow[] }) {
  return (
    <table className="component-table-api docs-react-token-grid">
      <thead>
        <tr>
          <th>Token</th>
          <th>Description</th>
          <th>Type</th>
          <th>Default</th>
        </tr>
      </thead>
      <tbody>
        {props.rows.map(row => (
          <tr key={row.name}>
            <td><code>{row.name}</code></td>
            <td>{row.desc}</td>
            <td><code>{row.type}</code></td>
            <td>{formatValue(row.value)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function formatValue(value: unknown): string {
  if (value == null)
    return '-'
  if (typeof value === 'object')
    return JSON.stringify(value)
  return String(value)
}

export default ComponentTokenTable
