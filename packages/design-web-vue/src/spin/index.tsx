import type { App, CSSProperties, SlotsType } from 'vue'
import type { SemanticClassNamesType, SemanticStylesType } from '../_util/hooks'
import type { EmptyEmit, VueNode } from '../_util/type.ts'
import type { ComponentBaseProps } from '../config-provider/context'
import type { SizeType } from '../config-provider/SizeContext.tsx'
import { classNames } from '../_util/core'
import { filterEmpty } from '../_util/core/props-util'
import { debounce } from 'throttle-debounce'
import { computed, defineComponent, shallowRef, watch } from 'vue'
import { getAttrStyleAndClass, useMergeSemantic, useToArr, useToProps } from '../_util/hooks'
import { getSlotPropsFnRun, toPropsRefs } from '../_util/tools.ts'
import { useComponentBaseConfig, useComponentConfig } from '../config-provider/context'
import { useSize } from '../config-provider/hooks/useSize.ts'
import Indicator from './Indicator'
import useStyle from './style/index'
import usePercent from './usePercent.ts'

export type SpinSemanticName = keyof SpinSemanticClassNames & keyof SpinSemanticStyles

export interface SpinSemanticClassNames {
  root?: string
  section?: string
  indicator?: string
  description?: string

  container?: string
}

export interface SpinSemanticStyles {
  root?: CSSProperties
  section?: CSSProperties
  indicator?: CSSProperties
  description?: CSSProperties

  container?: CSSProperties
}

export type SpinClassNamesType = SemanticClassNamesType<SpinProps, SpinSemanticClassNames>

export type SpinStylesType = SemanticStylesType<SpinProps, SpinSemanticStyles>

export interface SpinProps extends ComponentBaseProps {
  /** Whether Spin is spinning */
  spinning?: boolean
  size?: SizeType
  /** Customize description content when Spin has children */
  description?: VueNode
  /** Specifies a delay in milliseconds for loading state (prevent flush) */
  delay?: number
  /** React node of the spinning indicator */
  indicator?: VueNode
  /** Display a backdrop with the `Spin` component */
  fullscreen?: boolean
  /** Fill parent width and height */
  full?: boolean
  percent?: number | 'auto'
  classes?: SpinClassNamesType
  styles?: SpinStylesType
}

export interface SpinSlots {
  indicator?: () => any
  description?: () => any
  default?: () => any
}

// Render indicator
let defaultIndicator: VueNode

function shouldDelay(spinning?: boolean, delay?: number): boolean {
  return !!spinning && !!delay && !Number.isNaN(Number(delay))
}

const defaultSpinProps = {
  spinning: true,
  delay: 0,
  fullscreen: false,
  full: false,
} as any

const Spin = defineComponent<
  SpinProps,
  EmptyEmit,
  string,
  SlotsType<SpinSlots>
>(
  (props = defaultSpinProps, { slots, attrs }) => {
    const componentCtx = useComponentConfig('spin')
    const {
      direction,
      prefixCls,
      class: contextClassName,
      style: contextStyle,
      classes: contextClassNames,
      styles: contextStyles,
    } = useComponentBaseConfig('spin', props, ['indicator'])
    const [hashId, cssVarCls] = useStyle(prefixCls)
    const { classes, styles } = toPropsRefs(props, 'classes', 'styles')
    const spinning = shallowRef(shouldDelay(props.spinning, props.delay) ? false : !!props.spinning)
    const mergedPercent = usePercent(spinning, computed(() => props.percent))

    watch(
      [() => props.delay, () => props.spinning],
      (_, _p, onCleanup) => {
        if (props.spinning) {
          const showSpinning = debounce(
            props?.delay ?? 0,
            () => {
              spinning.value = true
            },
          )
          showSpinning()
          onCleanup(() => {
            showSpinning?.cancel?.()
          })
          return
        }
        spinning.value = false
      },
      {
        immediate: true,
      },
    )

    const mergedSize = useSize(ctx => props.size ?? ctx)

    // =========== Merged Props for Semantic ===========
    const mergedProps = computed(() => {
      return {
        ...props,
        size: mergedSize.value as SpinProps['size'],
        spinning: spinning.value,
        fullscreen: props.fullscreen,
        percent: mergedPercent.value,
      }
    })
    // ========================= Style ==========================
    const [mergedClassNames, mergedStyles] = useMergeSemantic<
      SpinClassNamesType,
      SpinStylesType,
      SpinProps
    >(useToArr(contextClassNames, classes), useToArr(contextStyles, styles), useToProps(mergedProps))
    return () => {
      const { fullscreen, full, rootClass } = props
      const children = filterEmpty(slots?.default?.() || [])
      const indicator = getSlotPropsFnRun(slots, props, 'indicator')
      const contextIndicator = getSlotPropsFnRun({}, componentCtx.value, 'indicator')
      const hasChildren = children.length > 0
      const isNested = hasChildren || fullscreen
      const description = getSlotPropsFnRun(slots, props, 'description')
      const mergedDescription = description
      const { style, className, restAttrs } = getAttrStyleAndClass(attrs)

      // ======================= Indicator ========================
      const mergedIndicator = indicator ?? contextIndicator ?? defaultIndicator

      // ========================= Render =========================
      const indicatorNode = (
        <>
          <Indicator
            class={classNames(mergedClassNames.value.indicator)}
            style={mergedStyles.value.indicator}
            prefixCls={prefixCls.value}
            indicator={mergedIndicator}
            percent={mergedPercent.value as any}
          />
          {mergedDescription && (
            <div
              class={classNames(
                `${prefixCls.value}-description`,
                mergedClassNames.value.description,
              )}
              style={mergedStyles.value.description}
            >
              {mergedDescription}
            </div>
          )}
        </>
      )

      return (
        <div
          {...restAttrs}
          class={classNames(
            prefixCls.value,
            {
              [`${prefixCls.value}-sm`]: mergedSize.value === 'small',
              [`${prefixCls.value}-lg`]: mergedSize.value === 'large',
              [`${prefixCls.value}-spinning`]: spinning.value,
              [`${prefixCls.value}-rtl`]: direction.value === 'rtl',
              [`${prefixCls.value}-fullscreen`]: fullscreen,
              [`${prefixCls.value}-full`]: full,
            },
            rootClass,
            mergedClassNames.value.root,
            isNested ? null : [`${prefixCls.value}-section`, mergedClassNames.value.section],
            contextClassName.value,
            className,
            hashId.value,
            cssVarCls.value,
          )}
          style={{
            ...mergedStyles.value.root,
            ...(!isNested ? mergedStyles.value.section : {}),
            ...contextStyle.value,
            ...style,
          }}
          aria-live="polite"
          aria-busy={spinning.value}
        >
          {/* Indicator */}
          {spinning.value
            && (isNested
              ? (
                  <div
                    class={classNames(`${prefixCls.value}-section`, mergedClassNames.value.section)}
                    style={mergedStyles.value.section}
                  >
                    {indicatorNode}
                  </div>
                )
              : (
                  indicatorNode
                ))}

          {/* Children */}
          {hasChildren && (
            <div
              class={classNames(`${prefixCls.value}-container`, mergedClassNames.value.container)}
              style={mergedStyles.value.container}
            >
              {children}
            </div>
          )}
        </div>
      )
    }
  },
  {
    name: 'SueSpin',
    inheritAttrs: false,
  },
)

;(Spin as any).setDefaultIndicator = (indicator: VueNode) => {
  defaultIndicator = indicator
}

;(Spin as any).install = (app: App) => {
  app.component(Spin.name, Spin)
}
export default Spin as typeof Spin & {
  setDefaultIndicator: (indicator: VueNode) => void
}
