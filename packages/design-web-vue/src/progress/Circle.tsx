import type { SlotsType } from 'vue'
import type { EmptyEmit } from '../_util/type.ts'
import type { ProgressProps, ProgressSemanticClassNames, ProgressSemanticStyles } from './progress'
import { Circle as VCCircle } from './core'
import { clsx } from '../_util/core'
import { omit } from 'es-toolkit'
import { computed, defineComponent } from 'vue'

import { useComponentBaseConfig } from '../config-provider/context.ts'
import Tooltip from '../tooltip'
import { getPercentage, getSize, getStrokeColor } from './utils.ts'

const CIRCLE_MIN_STROKE_WIDTH = 3

const getMinPercent = (width: number): number => (CIRCLE_MIN_STROKE_WIDTH / width) * 100

const OMIT_SEMANTIC_NAMES = ['root', 'body', 'indicator'] as const

export interface CircleProps extends Omit<ProgressProps, 'classes' | 'styles'> {
  prefixCls: string
  progressStatus: string
  strokeColor?: string | Record<string, string>
  classes: ProgressSemanticClassNames
  styles: ProgressSemanticStyles
}

const defaults = {
  strokeLinecap: 'round',
} as any
const Circle = defineComponent<
  CircleProps,
  EmptyEmit,
  string,
  SlotsType<{
    default?: () => any
  }>
>(
  (props = defaults, { slots }) => {
    const size = computed(() => props.size ?? 120)

    const { direction } = useComponentBaseConfig('progress', props)
    const realGapDegree = computed(() => {
      const { gapDegree, type } = props
      // Support gapDeg = 0 when type = 'dashboard'
      if (gapDegree || gapDegree === 0) {
        return gapDegree
      }
      if (type === 'dashboard') {
        return 75
      }
      return undefined
    })

    const gapPos = computed(() => {
      const { gapPlacement, type } = props
      const mergedPlacement = gapPlacement || (type === 'dashboard' && 'bottom') || undefined
      const isRTL = direction.value === 'rtl'
      switch (mergedPlacement) {
        case 'start':
          return isRTL ? 'right' : 'left'
        case 'end':
          return isRTL ? 'left' : 'right'
        default:
          return mergedPlacement
      }
    })
    return () => {
      const {
        railColor,
        strokeColor: customStrokeColor,
        success,
        prefixCls,
        classes,
        styles,
        strokeLinecap,
        steps,
      } = props
      const [width, height] = getSize(size.value, 'circle')
      let strokeWidth = props?.strokeWidth
      if (strokeWidth === undefined) {
        strokeWidth = Math.max(getMinPercent(width), 6)
      }
      const circleStyle = {
        width: `${width}px`,
        height: `${height}px`,
        fontSize: `${width * 0.15 + 6}px`,
      }

      // using className to style stroke color
      const isGradient = Object.prototype.toString.call(customStrokeColor) === '[object Object]'
      const strokeColor = getStrokeColor({ success, strokeColor: props.strokeColor })
      const percentArray = getPercentage(props)

      const wrapperClassName = clsx(
        `${prefixCls}-body`,
        { [`${prefixCls}-circle-gradient`]: isGradient },
        classes.body,
      )

      const circleContent = (
        <VCCircle
          steps={steps}
          percent={steps ? percentArray[1] : percentArray}
          strokeWidth={strokeWidth}
          railWidth={strokeWidth}
          strokeColor={steps ? strokeColor[1] : strokeColor}
          strokeLinecap={strokeLinecap}
          railColor={railColor}
          prefixCls={prefixCls}
          gapDegree={realGapDegree.value}
          gapPosition={gapPos.value}
          classNames={omit(classes, OMIT_SEMANTIC_NAMES)}
          styles={omit(styles, OMIT_SEMANTIC_NAMES)}
        />
      )
      const smallCircle = width <= 20
      const children = slots?.default ? slots.default() : null

      const node = (
        <div class={wrapperClassName} style={{ ...circleStyle, ...styles.body }}>
          {circleContent}
          {!smallCircle && children}
        </div>
      )
      if (smallCircle) {
        return <Tooltip title={children as any}>{node}</Tooltip>
      }
      return node
    }
  },
  {
    name: 'ProgressCircle',
    inheritAttrs: false,
  },
)

export default Circle
