export function shouldShowBeian(hostname: string): boolean {
  const normalizedHostname = hostname.trim().toLowerCase().replace(/\.$/, '')

  if (!normalizedHostname) {
    return false
  }

  return normalizedHostname === 'localhost'
    || normalizedHostname === '127.0.0.1'
    || normalizedHostname === '@sue/design-web-vue.cn'
    || normalizedHostname.endsWith('.@sue/design-web-vue.cn')
}
