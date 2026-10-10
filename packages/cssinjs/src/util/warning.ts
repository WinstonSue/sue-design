import { isProduction } from './nodeEnv'

export function warning(valid: boolean, message: string) {
  if (!isProduction() && !valid && console !== undefined)
    console.error(`Warning: ${message}`)
}

export default warning
