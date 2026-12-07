import type { CSSObject } from '@w-sue/cssinjs'

import type { FullToken, GenerateStyle, GetDefaultToken } from '../../theme/internal'
import { unit } from '@w-sue/cssinjs'
import { resetComponent } from '../../style'
import { genStyleHooks, mergeToken } from '../../theme/internal'
import { genCssVar } from '../../theme/util/genStyleUtils'
import genHorizontalStyle from './horizontal'

export interface ComponentToken {
  /**
   * @desc 轨迹颜色
   * @descEN Line color
   */
  tailColor?: string
  /**
   * @desc 轨迹宽度
   * @descEN Line width
   */
  tailWidth?: number | string
  /**
   * @desc 节点边框宽度
   * @descEN Border width of node
   */
  dotBorderWidth?: number | string
  /**
   * @desc 节点大小
   * @descEN Node size
   */
  dotSize?: number | string
  /**
   * @desc 节点背景色
   * @descEN Background color of node
   */
  dotBg?: string
  /**
   * @desc 时间项下间距
   * @descEN Bottom padding of item
   */
  itemPaddingBottom?: number
}

export interface TimelineToken extends FullToken<'Timeline'> {
  itemHeadSize: number
  customHeadPaddingVertical: number
  paddingInlineEnd: number
}

const genTimelineStyle: GenerateStyle<TimelineToken, CSSObject> = (token) => {
  const {
    componentCls,
    tailColor,
    fontHeight,
    dotSize,
    dotBg,
    dotBorderWidth,
    fontSize,
    lineHeight,
    colorText,
    colorTextDescription,
    tailWidth,
    colorPrimary,
    colorError,
    colorSuccess,
    colorTextDisabled,
    colorBgContainer,
    itemHeadSize,
    itemPaddingBottom,
    marginSM,
    motionDurationMid,
    antCls,
  } = token

  const itemCls = `${componentCls}-item`
  const [varName, varRef] = genCssVar(antCls, 'timeline')

  return {
    [componentCls]: [
      {
        ...resetComponent(token),

        [varName('dot-size')]: unit(dotSize ?? itemHeadSize),
        [varName('dot-border-width')]: unit(dotBorderWidth ?? 0),
        [varName('dot-bg')]: dotBg ?? colorBgContainer,
        [varName('item-icon-dot-color')]: colorPrimary,
        [varName('item-padding-bottom')]: unit(itemPaddingBottom ?? 0),
        [varName('tail-color')]: tailColor,
        [varName('tail-width')]: unit(tailWidth ?? 0),

        [itemCls]: {
          position: 'relative',
          margin: 0,
          paddingBottom: varRef('item-padding-bottom'),
          listStyle: 'none',

          '&:last-child': {
            paddingBottom: 0,
          },

          [`${itemCls}-wrapper`]: {
            position: 'relative',
            display: 'flex',
            flexWrap: 'nowrap',
            alignItems: 'flex-start',
            minHeight: fontHeight,
          },

          [`${itemCls}-icon`]: {
            position: 'relative',
            zIndex: 1,
            display: 'inline-flex',
            flex: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            width: varRef('dot-size'),
            height: varRef('dot-size'),
            marginInlineEnd: marginSM,
            color: varRef('item-icon-dot-color'),
            fontSize: varRef('dot-size'),
            lineHeight: 1,
            transition: `color ${motionDurationMid}`,
          },

          [`${itemCls}-icon-dot`]: {
            boxSizing: 'border-box',
            display: 'block',
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: `${varRef('dot-border-width')} solid ${varRef('item-icon-dot-color')}`,
            backgroundColor: varRef('dot-bg'),
            transition: `background-color ${motionDurationMid}, border-color ${motionDurationMid}`,
          },

          [`${itemCls}-section`]: {
            flex: 'auto',
            minWidth: 0,
          },

          [`${itemCls}-header`]: {
            display: 'flex',
            flexWrap: 'nowrap',
            alignItems: 'center',
            minHeight: varRef('dot-size'),
          },

          [`${itemCls}-title`]: {
            color: colorText,
            fontSize,
            lineHeight,
            wordBreak: 'break-word',
            transition: `color ${motionDurationMid}`,
          },

          [`${itemCls}-subtitle`]: {
            marginInlineStart: marginSM,
            color: colorTextDescription,
            fontSize,
            lineHeight,
            whiteSpace: 'nowrap',
          },

          [`${itemCls}-content`]: {
            color: colorText,
            fontSize,
            lineHeight,
            wordBreak: 'break-word',
            transition: `color ${motionDurationMid}`,
          },

          [`${itemCls}-rail`]: {
            position: 'absolute',
            insetBlockStart: varRef('dot-size'),
            insetBlockEnd: `calc(${varRef('item-padding-bottom')} * -1)`,
            insetInlineStart: `calc(${varRef('dot-size')} / 2 - ${varRef('tail-width')} / 2)`,
            borderInlineStart: `${varRef('tail-width')} solid ${varRef('tail-color')}`,
            transition: `border-color ${motionDurationMid}`,

            '&-process': {
              borderInlineStartStyle: 'dotted',
            },
          },

          [`&${itemCls}-color-blue`]: {
            [varName('item-icon-dot-color')]: colorPrimary,
          },

          [`&${itemCls}-color-red`]: {
            [varName('item-icon-dot-color')]: colorError,
          },

          [`&${itemCls}-color-green`]: {
            [varName('item-icon-dot-color')]: colorSuccess,
          },

          [`&${itemCls}-color-gray`]: {
            [varName('item-icon-dot-color')]: colorTextDisabled,
          },
        },

        [`&${componentCls}-filled`]: {
          [`${itemCls}-icon-dot`]: {
            backgroundColor: varRef('item-icon-dot-color'),
          },
        },
      },
    ],
  }
}

const genVerticalStyle: GenerateStyle<TimelineToken, CSSObject> = (token) => {
  const { calc, componentCls, margin, antCls } = token
  const itemCls = `${componentCls}-item`

  const [, timelineVarRef] = genCssVar(antCls, 'timeline')
  const [timelineVarName] = genCssVar(antCls, 'timeline')

  return {
    [`${componentCls}:not(${componentCls}-horizontal)`]: {
      [timelineVarName('head-span')]: '12',
      [timelineVarName('head-span-ptg')]: `calc(${timelineVarRef('head-span')} / 24 * 100%)`,

      [`&${componentCls}-layout-alternate`]: {
        [itemCls]: {
          [timelineVarName('alternate-gap')]: calc(margin)
            .mul(2)
            .add(timelineVarRef('dot-size'))
            .equal(),

          minHeight: 'auto',

          [`${itemCls}-icon, ${itemCls}-rail`]: {
            position: 'absolute',
            insetInlineStart: timelineVarRef('head-span-ptg'),
          },

          [`${itemCls}-icon`]: {
            marginInlineStart: `calc(${timelineVarRef('dot-size')} / -2)`,
          },

          [`${itemCls}-section`]: {
            display: 'flex',
            flexWrap: 'nowrap',
            gap: timelineVarRef('alternate-gap'),
          },

          [`${itemCls}-header`]: {
            flex: `1 1 calc(${timelineVarRef('head-span-ptg')} - ${timelineVarRef('alternate-gap')} / 2)`,
            flexDirection: 'column',
            alignItems: 'stretch',
            textAlign: 'end',
          },

          [`${itemCls}-content`]: {
            flex: `1 1 calc(100% - ${timelineVarRef('head-span-ptg')} - ${timelineVarRef('alternate-gap')} / 2)`,
            textAlign: 'start',
          },

          '&-placement-end': {
            [`${itemCls}-header`]: {
              order: 1,
              textAlign: 'start',
            },

            [`${itemCls}-content`]: {
              textAlign: 'end',
            },

            [`${itemCls}-icon, ${itemCls}-rail`]: {
              insetInlineStart: `calc(100% - ${timelineVarRef('head-span-ptg')})`,
            },
          },
        },
      },

      [`&:not(${componentCls}-layout-alternate)`]: {
        [`${itemCls}-placement-end`]: {
          textAlign: 'end',

          [`${itemCls}-icon`]: {
            order: 1,
            marginInlineEnd: 0,
            marginInlineStart: margin,
          },

          [`${itemCls}-rail`]: {
            insetInlineStart: 'auto',
            insetInlineEnd: `calc(${timelineVarRef('dot-size')} / 2 - ${timelineVarRef('tail-width')} / 2)`,
          },
        },
      },
    },
  }
}

// ============================== Export ==============================
export const prepareComponentToken: GetDefaultToken<'Timeline'> = token => ({
  tailColor: token.colorSplit,
  tailWidth: token.lineWidthBold,
  dotBorderWidth: token.lineWidthBold,
  dotBg: undefined,
  dotSize: undefined,
  itemPaddingBottom: token.padding * 1.25,
})

export default genStyleHooks(
  'Timeline',
  (token) => {
    const timeLineToken = mergeToken<TimelineToken>(token, {
      itemHeadSize: 10,
      customHeadPaddingVertical: token.paddingXXS,
      paddingInlineEnd: 2,
    })
    return [
      genTimelineStyle(timeLineToken),
      genVerticalStyle(timeLineToken),
      genHorizontalStyle(timeLineToken),
    ]
  },
  prepareComponentToken,
)
