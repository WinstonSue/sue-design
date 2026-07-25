export function shouldShowBeian(hostname: string): boolean {
  const normalizedHostname = hostname.trim().toLowerCase().replace(/\.$/, '')

  if (!normalizedHostname) {
    return false
  }

  return normalizedHostname === 'localhost'
    || normalizedHostname === '127.0.0.1'
    || normalizedHostname === '@ylib/design-web.cn'
    || normalizedHostname.endsWith('.@ylib/design-web.cn')
}
