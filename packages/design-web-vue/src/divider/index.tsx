import type { App, CSSProperties } from 'vue'
import type { Orientation, SemanticClassNamesType, SemanticStylesType } from '../_util/hooks'
import type { ComponentBaseProps } from '../config-provider/context.ts'
import type { SizeType } from '../config-provider/SizeContext.tsx'
import { classNames } from '../_util/core'
import { filterEmpty } from '../_util/core/props-util'
import { computed, defineComponent } from 'vue'
import { pureAttrs, useMergeSemantic, useOrientation, useToArr } from '../_util/hooks'
import { toPropsRefs } from '../_util/tools.ts'
import { useComponentBaseConfig } from '../config-provider/context.ts'
import { useSize } from '../config-provider/hooks/useSize.ts'
import useStyle from './style'

export type TitlePlacement
  = | 'left'
    | 'right'
    | 'center'
    | 'start'
    | 'end'

const titlePlacementList = ['left', 'right', 'center', 'start', 'end']

export type DividerSemanticName = keyof DividerSemanticClassNames & keyof DividerSemanticStyles

export interface DividerSemanticClassNames {
  root?: string
  rail?: string
  content?: string
}

export interface DividerSemanticStyles {
  root?: CSSProperties
  rail?: CSSProperties
  content?: CSSProperties
}

export type DividerClassNamesType = SemanticClassNamesType<Omit<DividerProps, 'classes' | 'styles'>, DividerSemanticClassNames>

export type DividerStylesType = SemanticStylesType<Omit<DividerProps, 'classes' | 'styles'>, DividerSemanticStyles>

export interface DividerProps extends ComponentBaseProps {
  /**
   * @default center
   */
  orientation?: Orientation
  vertical?: boolean
  titlePlacement?: TitlePlacement
  dashed?: boolean
  /**
   * @since 5.20.0
   * @default solid
   */
  variant?: 'dashed' | 'dotted' | 'solid'
  size?: SizeType
  plain?: boolean
  classes?: DividerClassNamesType
  styles?: DividerStylesType
}

const defaultProps = {
  orientation: 'center',
  variant: 'solid',
} as any
const Divider = defineComponent<DividerProps>(
  (props = defaultProps, { slots, attrs }) => {
    const {
      class: contextClassName,
      classes: contextClassNames,
      styles: contextStyles,
      direction,
      prefixCls,
    } = useComponentBaseConfig('divider', props)
    const { vertical, orientation, classes, styles, size } = toPropsRefs(props, 'orientation', 'vertical', 'classes', 'styles', 'size')
    const [hashId, cssVarCls] = useStyle(prefixCls)
    const sizeFullName = useSize(size)
    const validTitlePlacement = computed(() => titlePlacementList.includes(orientation.value || ''))
    const mergedTitlePlacement = computed<'start' | 'end' | 'center'>(() => {
      const placement = props?.titlePlacement ?? (validTitlePlacement.value ? (orientation.value as TitlePlacement) : 'center')
      if (placement === 'left') {
        return direction.value === 'rtl' ? 'end' : 'start'
      }
      if (placement === 'right') {
        return direction.value === 'rtl' ? 'start' : 'end'
      }
      return placement
    })

    const [mergedOrientation, mergedVertical] = useOrientation(orientation, vertical)

    // ========================= Semantic =========================
    const mergedProps = computed(() => {
      return {
        ...props,
        orientation: mergedOrientation.value,
        titlePlacement: mergedTitlePlacement.value,
        size: sizeFullName.value,
      }
    })

    const [mergedClassNames, mergedStyles] = useMergeSemantic<DividerClassNamesType, DividerStylesType, DividerProps>(
      useToArr(contextClassNames, classes),
      useToArr(contextStyles, styles),
      computed(() => {
        return {
          props: mergedProps.value,
        }
      }),
    )
    return () => {
      const {
        variant,
        dashed,
        plain,
        rootClass,
      } = props
      const children = filterEmpty(slots?.default?.())
      const hasChildren = children.length > 0
      const railCls = `${prefixCls.value}-rail`
      const classString = classNames(
        prefixCls.value,
        contextClassName?.value,
        hashId.value,
        cssVarCls.value,
        `${prefixCls.value}-${mergedOrientation.value}`,
        {
          [`${prefixCls.value}-with-text`]: hasChildren,
          [`${prefixCls.value}-with-text-${mergedTitlePlacement.value}`]: hasChildren,
          [`${prefixCls.value}-dashed`]: !!dashed,
          [`${prefixCls.value}-${variant}`]: variant !== 'solid',
          [`${prefixCls.value}-plain`]: !!plain,
          [`${prefixCls.value}-rtl`]: direction.value === 'rtl',
          [`${prefixCls.value}-md`]: sizeFullName.value === 'medium',
          [`${prefixCls.value}-sm`]: sizeFullName.value === 'small',
          [railCls]: !hasChildren,
          [mergedClassNames.value.rail as string]: mergedClassNames.value.rail && !hasChildren,
        },
        rootClass,
        (attrs as any).class,
        mergedClassNames.value.root,
      )
      return (
        <div
          class={classString}
          style={[
            contextStyles.value,
            mergedStyles.value.root,
            hasChildren ? {} : mergedStyles.value.rail,
            (attrs as any).style,
          ]}
          {...pureAttrs(attrs)}
          role="separator"
        >
          {hasChildren && !mergedVertical.value && (
            <>
              <div
                class={classNames(railCls, `${railCls}-start`, mergedClassNames.value.rail)}
                style={mergedStyles.value.rail}
              />
              <span
                class={classNames(
                  `${prefixCls.value}-inner-text`,
                  mergedClassNames.value.content,
                )}
                style={mergedStyles.value.content}
              >
                {children}
              </span>

              <div
                class={classNames(railCls, `${railCls}-end`, mergedClassNames.value.rail)}
                style={mergedStyles.value.rail}
              />
            </>
          )}
        </div>
      )
    }
  },
  {
    name: 'SueDivider',
    inheritAttrs: false,
  },
)

  ; (Divider as any).install = (app: App) => {
  app.component(Divider.name, Divider)
}

export default Divider
