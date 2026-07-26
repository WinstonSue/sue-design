import rcWarning, { resetWarned as rcResetWarned } from './core/warning'

export function noop() {}

export function resetWarned() {
  rcResetWarned()
}

// @ts-expect-error this is node
export const isDev = process.env.NODE_ENV !== 'production'

type Warning = (valid: boolean, component: string, message?: string) => void

let _warning: Warning = noop
if (isDev) {
  _warning = (valid, component, message) => {
    rcWarning(valid, `[antd: ${component}] ${message}`)

    // StrictMode will inject console which will not throw warning in React 17.
    if (isDev) {
      resetWarned()
    }
  }
}
const warning = _warning

type BaseTypeWarning = (
  valid: boolean,
  /**
   * - usage: Some API usage is not correct.
   * - breaking: Breaking change like API is removed.
   */
  type: 'usage' | 'breaking',
  message?: string,
) => void

type TypeWarning = BaseTypeWarning

/**
 * This is a hook but we not named as `useWarning`
 * since this is only used in development.
 * We should always wrap this in `if (process.env.NODE_ENV !== 'production')` condition
 */
export const devUseWarning: (component: string) => TypeWarning
  = isDev
    ? (component) => {
        const typeWarning: TypeWarning = (valid, type, message) => {
          if (!valid) {
            warning(valid, component, message)
          }
        }

        return typeWarning
      }
    : () => {
        return noop
      }

export default warning
