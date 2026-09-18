export function normalizeDemoSrc(src: string) {
  const trimmed = src.trim().replace(/\\/g, '/')
  if (trimmed.startsWith('/src/pages/'))
    return trimmed
  if (trimmed.startsWith('/components/') || trimmed.startsWith('/guide/'))
    return `/src/pages${trimmed}`
  if (trimmed.startsWith('components/') || trimmed.startsWith('guide/'))
    return `/src/pages/${trimmed}`
  return `/src/pages/${trimmed.replace(/^\.\//, '')}`
}

/** Match docs-vue `/~demos/anchor-demo-targetOffset` ids. */
export function getDemoId(src: string) {
  let s = normalizeDemoSrc(src)
  s = s.replace(/^\/src\/pages\/components\//, '')
  s = s.replace(/^\/src\/pages\//, '')
  s = s.replace(/\.(tsx|ts|jsx|js)$/, '')
  return s.replace(/[/\\.]/g, '-')
}
