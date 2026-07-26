import { isRouteErrorResponse, useRouteError } from 'react-router-dom'

function extractModuleUrl(error: unknown): string | undefined {
  if (!error || typeof error !== 'object')
    return undefined
  const msg = 'message' in error && typeof error.message === 'string' ? error.message : ''
  const match = msg.match(/https?:\/\/\S+\.md\?import|\S+\/src\/pages\/\S+\.md\?import/)
  return match?.[0]
}

/** Friendly error UI for lazy markdown / demo import failures. */
export default function DocsRouteError() {
  const error = useRouteError()
  const moduleUrl = extractModuleUrl(error)

  let title = 'Failed to load documentation page'
  let detail = ''
  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`
    detail = typeof error.data === 'string' ? error.data : ''
  }
  else if (error instanceof Error) {
    detail = error.message
  }
  else if (typeof error === 'string') {
    detail = error
  }

  return (
    <div className="docs-react-route-error">
      <h2>{title}</h2>
      {moduleUrl
        ? (
            <p>
              Module:
              {' '}
              <code>{moduleUrl}</code>
            </p>
          )
        : null}
      {detail ? <pre>{detail}</pre> : null}
      <p className="docs-react-route-error-hint">
        If this is a Vite dynamic import failure, check the Vite terminal for the transform stack,
        then try clearing cache:
        {' '}
        <code>rm -rf apps/docs-react/node_modules/.vite</code>
        {' '}
        and restart
        {' '}
        <code>pnpm --filter docs-react dev</code>
        .
      </p>
    </div>
  )
}
