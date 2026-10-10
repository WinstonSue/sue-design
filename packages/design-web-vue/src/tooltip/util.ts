import type { ColorGenInput } from '../color-picker/core'

import type { CSSProperties } from 'vue'
import { classNames } from '../_util/core'
import { isPresetColor } from '../_util/colors'
import { generateColor } from '../color-picker/util'
import { genCssVar } from '../theme/util/genStyleUtils'

export function parseColor(rootPrefixCls: string, prefixCls: string, color?: string) {
  const isInternalColor = isPresetColor(color)

  const [varName] = genCssVar(rootPrefixCls, 'tooltip')

  const className = classNames({
    [`${prefixCls}-${color}`]: color && isInternalColor,
  })

  const overlayStyle: CSSProperties = {}
  const arrowStyle: CSSProperties = {}
  const rgb = generateColor(color as ColorGenInput).toRgb()
  const luminance = (0.299 * Number(rgb.r) + 0.587 * Number(rgb.g) + 0.114 * Number(rgb.b)) / 255
  const textColor = luminance < 0.5 ? '#FFF' : '#000'
  if (color && !isInternalColor) {
    overlayStyle.background = color
    overlayStyle[varName('overlay-color')] = textColor
    arrowStyle[varName('arrow-background-color')] = color
  }

  return { className, overlayStyle, arrowStyle }
}
