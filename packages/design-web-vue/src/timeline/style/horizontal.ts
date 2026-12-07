import type { CSSObject } from '@w-sue/cssinjs'
import type { TimelineToken } from '.'

import type { GenerateStyle } from '../../theme/internal'
import { unit } from '@w-sue/cssinjs'
import { genCssVar } from '../../theme/util/genStyleUtils'

const genHorizontalStyle: GenerateStyle<TimelineToken, CSSObject> = (token) => {
  const { componentCls, fontHeight, antCls, paddingXS } = token

  const [timelineVarName, timelineVarRef] = genCssVar(antCls, 'timeline')

  const itemCls = `${componentCls}-item`

  return {
    [`${componentCls}-horizontal`]: {
      [timelineVarName('title-vertical-row-gap')]: unit(paddingXS),
      [timelineVarName('content-height')]: unit(fontHeight),

      // =============================================================
      // ==                          Share                          ==
      // =============================================================
      display: 'flex',
      alignItems: 'stretch',

      [itemCls]: {
        flex: 1,
        minWidth: 0,

        [`${itemCls}-wrapper`]: {
          height: '100%',
          flexDirection: 'column',
          alignItems: 'stretch',
        },

        [`${itemCls}-icon`]: {
          marginInlineEnd: 0,
          marginBlockEnd: timelineVarRef('title-vertical-row-gap'),
        },

        [`${itemCls}-rail`]: {
          insetBlockStart: `calc(${timelineVarRef('dot-size')} / 2 - ${timelineVarRef('tail-width')} / 2)`,
          insetBlockEnd: 'auto',
          insetInlineStart: timelineVarRef('dot-size'),
          insetInlineEnd: 0,
          borderInlineStart: 0,
          borderBlockStart: `${timelineVarRef('tail-width')} solid ${timelineVarRef('tail-color')}`,

          '&-process': {
            borderBlockStartStyle: 'dotted',
          },
        },
      },

      // =============================================================
      // ==                        Alternate                        ==
      // =============================================================
      [`&${componentCls}-layout-alternate`]: {
        [itemCls]: {
          [`${itemCls}-wrapper`]: {
            [timelineVarName('alternate-content-offset')]:
                `calc(${timelineVarRef('content-height')} + ${timelineVarRef('title-vertical-row-gap')} * 2 + ${timelineVarRef('dot-size')})`,
            height: `calc(${timelineVarRef('content-height')} * 2 + ${timelineVarRef('title-vertical-row-gap')} * 2 + ${timelineVarRef('dot-size')})`,
          },

          // Icon
          [`${itemCls}-icon`]: {
            position: 'absolute',
          },

          // Icon & Rail
          [`${itemCls}-icon, ${itemCls}-rail`]: {
            position: 'absolute',
            top: '50%',
            transform: 'translateY(-50%)',
            margin: 0,
          },

          // Title & Content
          [`${itemCls}-title, ${itemCls}-subtitle, ${itemCls}-content`]: {
            whiteSpace: 'nowrap',
            maxWidth: 'unset',
          },

          // Title
          [`${itemCls}-title`]: {
            position: 'absolute',
            left: {
              _skip_check_: true,
              value: '50%',
            },
            transform: 'translateX(-50%)',
          },

          // Content
          [`${itemCls}-content`]: {
            position: 'absolute',
            left: {
              _skip_check_: true,
              value: '50%',
            },
            transform: 'translateX(-50%)',
          },

          // Placement
          '&-placement-start': {
            [`${itemCls}-title`]: {
              bottom: timelineVarRef('alternate-content-offset'),
            },
            [`${itemCls}-content`]: {
              top: timelineVarRef('alternate-content-offset'),
            },
          },
          '&-placement-end': {
            [`${itemCls}-title`]: {
              top: timelineVarRef('alternate-content-offset'),
            },
            [`${itemCls}-content`]: {
              bottom: timelineVarRef('alternate-content-offset'),
            },
          },
        },
      },

      // =============================================================
      // ==                        Same Side                        ==
      // =============================================================
      [`&:not(${componentCls}-layout-alternate)`]: {
        [`${itemCls}-placement-end`]: {
          display: 'flex',
          alignItems: 'flex-end',

          [`${itemCls}-wrapper`]: {
            flex: 'auto',
            flexDirection: 'column-reverse',
          },

          [`${itemCls}-rail`]: {
            top: 'auto',
            bottom: `calc(${timelineVarRef('dot-size')} / 2)`,
            transform: 'translateY(50%)',
          },
        },
      },
    },
  }
}

export default genHorizontalStyle
