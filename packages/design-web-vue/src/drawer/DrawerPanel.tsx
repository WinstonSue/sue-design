import type { DrawerProps as VcDrawerProps } from './core'
import type { CSSProperties } from 'vue'
import type { DrawerProps } from '.'
import type { SemanticClassNamesType, SemanticStylesType } from '../_util/hooks'
import type { ClosableType } from '../_util/hooks/useClosable'
import type { VueNode } from '../_util/type'
import { clsx } from '../_util/core'
import { computed, defineComponent } from 'vue'
import { useMergeSemantic, useToArr, useToProps } from '../_util/hooks'
import useClosable, { pickClosable } from '../_util/hooks/useClosable'
import { getSlotPropsFnRun, toPropsRefs } from '../_util/tools'
import { useComponentBaseConfig } from '../config-provider/context'
import Skeleton from '../skeleton'

export type DrawerSemanticName = keyof DrawerSemanticClassNames & keyof DrawerSemanticStyles

export interface DrawerSemanticClassNames {
  root?: string
  mask?: string
  header?: string
  title?: string
  extra?: string
  section?: string
  body?: string
  wrapper?: string
  dragger?: string
  close?: string
}

export interface DrawerSemanticStyles {
  root?: CSSProperties
  mask?: CSSProperties
  header?: CSSProperties
  title?: CSSProperties
  extra?: CSSProperties
  section?: CSSProperties
  body?: CSSProperties
  wrapper?: CSSProperties
  dragger?: CSSProperties
  close?: CSSProperties
}

export type DrawerClassNamesType = SemanticClassNamesType<DrawerProps, DrawerSemanticClassNames>

export type DrawerStylesType = SemanticStylesType<DrawerProps, DrawerSemanticStyles>

export interface DrawerPanelProps {
  prefixCls: string
  ariaId?: string
  title?: VueNode
  extra?: VueNode
  size?: DrawerProps['size']
  /**
   * Recommend to use closeIcon instead
   *
   * e.g.
   *
   * `<Drawer closeIcon={false} />`
   */
  closable?: boolean | (Extract<ClosableType, object> & { placement?: 'start' | 'end' })
  closeIcon?: VueNode
  onClose?: VcDrawerProps['onClose']
  classes?: DrawerClassNamesType
  styles?: DrawerStylesType
  loading?: boolean
}

const DrawerPanel = defineComponent<DrawerPanelProps>(
  (props, { slots }) => {
    const {
      classes: contextClassNames,
      styles: contextStyles,
      closable: contextClosable,
      closeIcon: contextCloseIcon,
    } = useComponentBaseConfig('drawer', props, ['closable', 'closeIcon'])

    const {
      classes: drawerClassNames,
      styles: drawerStyles,
    } = toPropsRefs(props, 'classes', 'styles')

    const mergedProps = computed(() => {
      return {
        ...props,
        closable: props?.closable ?? contextClosable.value,
      }
    })

    const [mergedClassNames, mergedStyles] = useMergeSemantic<
      DrawerClassNamesType,
      DrawerStylesType,
      DrawerPanelProps
    >(useToArr(contextClassNames, drawerClassNames), useToArr(contextStyles, drawerStyles), useToProps(mergedProps))

    const closablePlacement = computed<'start' | 'end' | undefined>(
      () => {
        const merged = props?.closable ?? contextClosable.value
        if (merged === false) {
          return undefined
        }
        if (typeof merged === 'object' && merged.placement === 'start') {
          return 'start'
        }
        return 'end'
      },
    )

    const customCloseIconRender = (icon: VueNode, options?: { disabled?: boolean }) => {
      icon = getSlotPropsFnRun({}, { icon }, 'icon')
      const { onClose, prefixCls } = props
      return (
        <button
          type="button"
          disabled={options?.disabled}
          onClick={onClose}
          class={clsx(
            `${prefixCls}-close`,
            {
              [`${prefixCls}-close-${closablePlacement.value}`]: closablePlacement.value === 'end',
            },
            mergedClassNames.value.close,
          )}
          style={mergedStyles.value.close}
        >
          {icon}
        </button>
      )
    }

    const closableInfo = useClosable(
      pickClosable(
        computed(() => {
          return {
            closable: props.closable,
            closeIcon: slots?.closeIcon ?? props.closeIcon,
          }
        }),
      ) as any,
      pickClosable(
        computed(() => {
          return {
            closable: contextClosable.value,
            closeIcon: contextCloseIcon.value,
          }
        }),
      ) as any,
      computed(() => {
        return {
          closable: true,
          closeIconRender: customCloseIconRender,
        }
      }) as any,
    )
    return () => {
      const {
        prefixCls,
        ariaId,
        loading,
      } = props
      const title = getSlotPropsFnRun(slots, props, 'title')
      const extra = getSlotPropsFnRun(slots, props, 'extra')
      const [mergedClosable, mergedCloseIcon] = closableInfo.value!
      const renderHeader = () => {
        if (!title && !mergedClosable) {
          return null
        }
        return (
          <div
            style={mergedStyles.value?.header}
            class={clsx(`${prefixCls}-header`, mergedClassNames.value.header, {
              [`${prefixCls}-header-close-only`]: mergedClosable && !title && !extra,
            })}
          >
            <div class={`${prefixCls}-header-title`}>
              {closablePlacement.value === 'start' && mergedCloseIcon}
              {!!title && (
                <div
                  class={clsx(`${prefixCls}-title`, mergedClassNames.value.title)}
                  style={mergedStyles.value.title}
                  id={ariaId}
                >
                  {title}
                </div>
              )}
              {
                !!extra && (
                  <div class={clsx(`${prefixCls}-extra`, mergedClassNames.value.extra)} style={mergedStyles.value.extra}>
                    {extra}
                  </div>
                )
              }
            </div>
            {closablePlacement.value === 'end' && mergedCloseIcon}
          </div>
        )
      }

      return (
        <>
          {renderHeader()}
          <div
            class={clsx(`${prefixCls}-body`, mergedClassNames.value.body)}
            style={mergedStyles.value.body}
          >
            {loading
              ? (
                  <Skeleton active title={false} paragraph={{ rows: 5 }} class={`${prefixCls}-body-skeleton`} />
                )
              : slots?.default?.()}
          </div>
        </>
      )
    }
  },
  {
    name: 'DrawerPanel',
    inheritAttrs: false,
  },
)

export default DrawerPanel
