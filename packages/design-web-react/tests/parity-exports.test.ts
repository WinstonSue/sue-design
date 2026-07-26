import { describe, expect, it } from 'vitest'

import * as DesignWebReact from '../components/index'
import {
  FORBIDDEN_VALUE_EXPORTS,
  REACT_INTENTIONAL_EXTRA_EXPORTS,
  REQUIRED_VALUE_EXPORTS,
} from '../scripts/parity/vue-value-exports'

describe('design-web-react export parity with design-web', () => {
  const exportedKeys = Object.keys(DesignWebReact).filter(
    (key) => key !== '__esModule' && key !== 'default',
  )

  it('exports every required Vue value symbol', () => {
    const missing = REQUIRED_VALUE_EXPORTS.filter((name) => !(name in DesignWebReact))
    expect(missing, `Missing exports:\n${missing.join('\n')}`).toEqual([])
  })

  it('does not export shrunk React-only components', () => {
    const forbidden = FORBIDDEN_VALUE_EXPORTS.filter((name) => name in DesignWebReact)
    expect(forbidden, `Forbidden exports still present:\n${forbidden.join('\n')}`).toEqual([])
  })

  it('has no unexpected extra value exports', () => {
    const allow = new Set<string>([
      ...REQUIRED_VALUE_EXPORTS,
      ...REACT_INTENTIONAL_EXTRA_EXPORTS,
    ])
    const extras = exportedKeys.filter((key) => !allow.has(key))
    expect(extras, `Unexpected exports:\n${extras.join('\n')}`).toEqual([])
  })
})
