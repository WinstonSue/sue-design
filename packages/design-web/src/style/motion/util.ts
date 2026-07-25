import type { CSSObject } from '@ylib/cssinjs'

export function genNoMotionStyle(): CSSObject {
  return {
    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none',
      animation: 'none',
    },
  }
}
