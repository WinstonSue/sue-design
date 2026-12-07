import type { CSSObject } from '@w-sue/cssinjs'

export function genNoMotionStyle(): CSSObject {
  return {
    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none',
      animation: 'none',
    },
  }
}
