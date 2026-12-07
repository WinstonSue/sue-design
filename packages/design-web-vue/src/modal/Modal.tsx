import { SueIcon } from '../_util/icon'
import { X } from '@lucide/vue'
import type { DialogProps } from './core'
import type { DialogAria } from './core/IDialogPropTypes'
import type { SlotsType } from 'vue'
import type { Breakpoint } from '../_util/responsiveObserver'
import type { ModalClassNamesType, ModalEmits, ModalProps, ModalSlots, ModalStylesType, MousePosition } from './interface'
import Dialog from './core'
import { clsx } from '../_util/core'
import { getTransitionName } from '../_util/core/utils/transition'
import { omit } from 'es-toolkit'
import { computed, defineComponent } from 'vue'
import { ContextIsolator } from '../_util/ContextIsolator.tsx'
import { getAttrStyleAndClass, useMergedMask, useMergeSemantic, useToArr, useToProps, useZIndex } from '../_util/hooks'
import useClosable, { pickClosable } from '../_util/hooks/useClosable.tsx'
import { canUseDocElement } from '../_util/styleChecker'
import { getSlotPropsFnRun, toPropsRefs } from '../_util/tools'
import { ZIndexProvider } from '../_util/zindexContext.ts'
import { useBaseConfig, useComponentBaseConfig } from '../config-provider/context'
import useCSSVarCls from '../config-provider/hooks/useCSSVarCls'
import useFocusable from '../drawer/useFocusable.ts'
import Skeleton from '../skeleton'
import { usePanelRef } from '../watermark/context.ts'
import { renderCloseIcon } from './shared.tsx'

import useStyle from './style'

let mousePosition: MousePosition

function getClickPosition(e: MouseEvent) {
  mousePosition = {
    x: e.pageX,
    y: e.pageY,
  }
  // 100ms 内发生过点击事件，则从点击位置动画展示
  // 否则直接 zoom 展示
  // 这样可以兼容非点击方式展开
  setTimeout(() => {
    mousePosition = null
  }, 100)
}

// 只有点击事件支持从鼠标位置动画展开
if (canUseDocElement()) {
  document.documentElement.addEventListener('click', getClickPosition, true)
}

const defaults = {
  focusTriggerAfterClose: true,
  width: 520,
} as any

export interface InternalModalProps extends ModalProps,
  /* @vue-ignore */
  ModalEmitsProps {}

export interface ModalEmitsProps {
  onCancel?: ModalEmits['cancel']
  'onUpdate:open'?: ModalEmits['update:open']
}

const Modal = defineComponent<
  InternalModalProps,
  ModalEmits,
  string,
  SlotsType<ModalSlots>
>(
  (props = defaults, { slots, attrs, emit }) => {
    const {
      getPopupContainer: getContextPopupContainer,
      getPrefixCls,
      prefixCls,
      direction,
      class: contextClassName,
      style: contextStyle,
      classes: contextClassNames,
      styles: contextStyles,
      centered: contextCentered,
      mask: contextMask,
      focusable: contextFocusable,
    } = useComponentBaseConfig('modal', props, [
      'centered',
      'mask',
      'focusable',
    ])

    const {
      mask: modalMask,
      classes,
      styles,
      zIndex: customZIndex,
      width: widthRef,
      panelRef: panelRefRef,
      focusable,
      focusTriggerAfterClose,
    } = toPropsRefs(
      props,
      'mask',
      'classes',
      'styles',
      'zIndex',
      'width',
      'panelRef',
      'focusable',
      'focusTriggerAfterClose',
    )
    const { modal: modalContext } = useBaseConfig()
    const modalRenderRef = computed(() => slots.modalRender || props.modalRender)
    const rootPrefixCls = computed(() => getPrefixCls())
    const closableContext = computed(() => {
      const { closable } = props
      if (typeof closable === 'boolean') {
        return [undefined, undefined]
      }
      return [closable?.afterClose, closable?.onClose]
    })
    // ============================ Mask ============================
    const [mergedMask, maskBlurClassName, mergeMaskClosable] = useMergedMask(modalMask, contextMask, prefixCls)

    // ========================== Focusable =========================
    const mergedFocusableInput = computed(() => ({
      ...(contextFocusable?.value ?? {}),
      ...(focusable.value ?? {}),
    }))
    const mergedFocusable = useFocusable(mergedFocusableInput, mergedMask, focusTriggerAfterClose)

    const onClose = () => {
      closableContext.value?.[1]?.()
    }

    const handleCancel = (e: MouseEvent | KeyboardEvent) => {
      emit('cancel', e)
      emit('update:open', false)
      onClose()
    }

    // Style
    const rootCls = useCSSVarCls(prefixCls)
    const [hashId, cssVarCls] = useStyle(prefixCls, rootCls)

    const closableProps = computed(() => ({
      ...props,
      closeIcon: getSlotPropsFnRun(slots, props, 'closeIcon', false),
    }))

    const closableIconContext = useClosable(
      pickClosable(closableProps as any) as any,
      pickClosable(modalContext as any) as any,
      computed(() => {
        return {
          closable: true,
          closeIcon: <SueIcon icon={X} class={`${prefixCls.value}-close-icon`} />,
          closeIconRender: icon => renderCloseIcon(prefixCls.value, icon as any),
        }
      }),
    )

    const [zIndex, contextZIndex] = useZIndex('Modal', customZIndex)

    const mergedProps = computed(() => ({
      ...props,
      mask: mergedMask.value,
      zIndex: zIndex.value,
      focusTriggerAfterClose: mergedFocusable.value?.focusTriggerAfterClose,
      focusable: mergedFocusable.value,
    }) as ModalProps)

    const [mergedClassNames, mergedStyles] = useMergeSemantic<
      ModalClassNamesType,
      ModalStylesType,
      ModalProps
    >(
      useToArr(contextClassNames, classes, maskBlurClassName),
      useToArr(contextStyles, styles),
      useToProps(mergedProps),
    )

    const numWidth = computed(() => {
      if (widthRef.value && typeof widthRef.value === 'object') {
        return undefined
      }
      return widthRef.value
    })

    const responsiveWidth = computed<Partial<Record<Breakpoint, string | number>> | undefined>(() => {
      if (widthRef.value && typeof widthRef.value === 'object') {
        return widthRef.value
      }
      return undefined
    })

    const responsiveWidthVars = computed(() => {
      const vars: Record<string, string> = {}
      if (responsiveWidth.value) {
        Object.keys(responsiveWidth.value).forEach((breakpoint) => {
          const breakpointWidth = responsiveWidth.value?.[breakpoint as Breakpoint]
          if (breakpointWidth !== undefined) {
            vars[`--${prefixCls.value}-${breakpoint}-width`] = typeof breakpointWidth === 'number'
              ? `${breakpointWidth}px`
              : breakpointWidth
          }
        })
      }
      return vars
    })

    const panelSelector = computed(() => `.${prefixCls.value}-${modalRenderRef.value ? 'render' : 'container'}`)
    const innerPanelRef = usePanelRef(panelSelector)
    const mergedPanelRef = (instance: any) => {
      innerPanelRef(instance)
      const panelRef = panelRefRef?.value
      if (typeof panelRef === 'function') {
        panelRef(instance)
      }
      else if (panelRef && typeof panelRef === 'object') {
        (panelRef as any).value = instance
      }
    }
    return () => {
      const {
        wrapClassName,
        centered,
        loading,
        destroyOnHidden,
        getContainer: customizeGetContainer,
      } = props
      const { className, style: attrStyle, restAttrs: rawRestAttrs } = getAttrStyleAndClass(attrs)
      const dialogAria = resolveDialogAria(props, rawRestAttrs)
      const restAttrs = omit(rawRestAttrs, [
        'footer',
        'okText',
        'cancelText',
        'okType',
        'confirmLoading',
        'okButtonProps',
        'cancelButtonProps',
        'onOk',
      ] as any)
      const wrapClassNameExtended = clsx(wrapClassName, {
        [`${prefixCls.value}-centered`]: centered ?? contextCentered.value,
        [`${prefixCls.value}-wrap-rtl`]: direction.value === 'rtl',
      })
      const [rawClosable, mergedCloseIcon, closeBtnIsDisabled, ariaProps] = closableIconContext.value as any
      const [closableAfterClose] = closableContext.value

      const mergedClosable = rawClosable
        ? {
            disabled: closeBtnIsDisabled,
            closeIcon: mergedCloseIcon,
            afterClose: () => {
              closableAfterClose?.()
            },
            ...ariaProps,
          }
        : false

      const mergedModalRender = modalRenderRef.value
        ? (node: any) => (
            <div class={`${prefixCls.value}-render`}>
              {getSlotPropsFnRun(slots, { modalRender: modalRenderRef.value }, 'modalRender', true, node)}
            </div>
          )
        : undefined

      const restProps = omit(props as any, [
        'open',
        'prefixCls',
        'wrapClassName',
        'centered',
        'width',
        'footer',
        'okText',
        'cancelText',
        'okType',
        'class',
        'style',
        'classes',
        'styles',
        'loading',
        'confirmLoading',
        'okButtonProps',
        'cancelButtonProps',
        'onOk',
        'mask',
        'zIndex',
        'modalRender',
        'closeIcon',
        'destroyOnHidden',
        'mousePosition',
        'focusTriggerAfterClose',
        'panelRef',
        'aria-label',
        'aria-labelledby',
        'aria-describedby',
        'focusable',
        'aria-label',
        'aria-labelledby',
        'aria-describedby',
        'dialogAria',
      ] as any)

      const titleNode = getSlotPropsFnRun(slots, props, 'title')
      const mergedClassName = clsx(hashId.value, contextClassName.value, className)
      const mergedRootClassName = clsx(
        hashId.value,
        cssVarCls.value,
        rootCls.value,
        mergedClassNames.value.root,
      )

      const getContainer
      // 有可能为 false，所以不能直接判断
        = customizeGetContainer === undefined
          ? getContextPopupContainer
          : customizeGetContainer
      return (
        <ContextIsolator form space>
          <ZIndexProvider value={contextZIndex.value}>
            <Dialog
              {...omit(restAttrs as Record<string, any>, ['content']) as any}
              {...restProps as any}
              width={numWidth.value}
              zIndex={zIndex.value}
              getContainer={getContainer}
              prefixCls={prefixCls.value}
              rootClassName={mergedRootClassName}
              rootStyle={mergedStyles.value.root}
              footer={null}
              title={titleNode}
              visible={props.open}
              mousePosition={props.mousePosition ?? mousePosition}
              onClose={handleCancel as DialogProps['onClose']}
              closable={mergedClosable as any}
              closeIcon={mergedCloseIcon}
              focusTriggerAfterClose={mergedFocusable.value?.focusTriggerAfterClose}
              focusTrap={mergedFocusable.value?.trap}
              transitionName={getTransitionName(rootPrefixCls.value, 'zoom', props.transitionName)}
              maskTransitionName={getTransitionName(rootPrefixCls.value, 'fade', props.maskTransitionName)}
              mask={mergedMask.value}
              maskClosable={mergeMaskClosable.value}
              className={mergedClassName}
              style={{ ...contextStyle.value, ...responsiveWidthVars.value, ...attrStyle }}
              classNames={{
                ...mergedClassNames.value,
                wrapper: clsx(mergedClassNames.value.wrapper, wrapClassNameExtended),
              }}
              styles={mergedStyles.value}
              panelRef={mergedPanelRef}
              dialogAria={dialogAria}
              destroyOnHidden={destroyOnHidden}
              modalRender={mergedModalRender}
            >
              {loading
                ? (
                    <Skeleton
                      active
                      title={false}
                      paragraph={{ rows: 4 }}
                      class={`${prefixCls.value}-body-skeleton`}
                    />
                  )
                : slots.default?.()}
            </Dialog>
          </ZIndexProvider>
        </ContextIsolator>
      )
    }
  },
  {
    name: 'SueModal',
    inheritAttrs: false,
  },
)

function ariaString(value: unknown) {
  return typeof value === 'string' && value.length > 0 ? value : undefined
}

function readAria(
  props: InternalModalProps,
  attrs: Record<string, unknown>,
  name: 'aria-label' | 'aria-labelledby' | 'aria-describedby',
) {
  const camelName = name.replace(/-([a-z])/g, (_, char: string) => char.toUpperCase())
  const propRecord = props as unknown as Record<string, unknown>
  return ariaString(propRecord[name] ?? propRecord[camelName] ?? attrs[name] ?? attrs[camelName])
}

function resolveDialogAria(
  props: InternalModalProps,
  attrs: Record<string, unknown>,
): DialogAria {
  return {
    'aria-labelledby': readAria(props, attrs, 'aria-labelledby'),
    'aria-label': readAria(props, attrs, 'aria-label'),
    'aria-describedby': readAria(props, attrs, 'aria-describedby'),
  }
}

export default Modal
