import { useParentOverlayLayer } from '../../../../_util/overlayLayer'
import type { MouseEventHandler } from '../../../../_util/core/EventInterface'
import type { CSSProperties } from 'vue'
import type { IDialogPropTypes } from '../../IDialogPropTypes'
import { classNames, clsx } from '../../../../_util/core'
import { useLockFocus } from '../../../../_util/core/Dom/focus'
import { useFocusBoundaryProvider } from '../../../../_util/core/Dom/focusBoundary'
import pickAttrs from '../../../../_util/core/pickAttrs'
import { getStylePxValue } from '../../../../_util/core/props-util'
import { computed, defineComponent, shallowRef } from 'vue'
import { useGetRefContext } from '../../context'

export interface PanelProps extends Omit<IDialogPropTypes, 'getOpenCount'> {
  prefixCls: string
  ariaId?: string
  onMouseDown?: (e: MouseEvent) => void
  onMouseUp?: MouseEventHandler
  holderRef?: (el: HTMLDivElement) => void
  /** Used for focus lock. When true and open, focus will lock into the panel */
  isFixedPos?: boolean
}

export interface ContentRef {
  focus: () => void
}

const Panel = defineComponent<PanelProps>(
  (props, { expose, slots }) => {
    // ================================= Refs =================================
    const managedLayer = useParentOverlayLayer()
    const { setPanel } = useGetRefContext()
    const internalRef = shallowRef<HTMLDivElement>()
    const mergeRefFun = (el: HTMLDivElement) => {
      internalRef.value = el
      if (managedLayer.value) managedLayer.value.session.element = el
      setPanel?.(el)
      props?.holderRef?.(el)
    }
    const [, registerAllowedElement] = useLockFocus(
      computed(() => !managedLayer.value && !!props.visible && !!props.isFixedPos && props.focusTrap !== false),
      () => internalRef.value!,
    )
    useFocusBoundaryProvider({
      registerAllowedElement,
    })
    expose({
      focus: () => {
        internalRef.value?.focus?.({ preventScroll: true })
      },
    })
    return () => {
      const {
        width,
        height,
        footer,
        prefixCls,
        classNames: modalClassNames,
        styles: modalStyles,
        title,
        closable,
        closeIcon,
        bodyProps,
        bodyStyle,
        ariaId,
        style,
        className,
        onClose,
        onMouseDown,
        onMouseUp,
        modalRender,
      } = props
      // ================================ Style =================================
      const contentStyle: CSSProperties = {}
      if (width !== undefined) {
        contentStyle.width = getStylePxValue(width)
      }
      if (height !== undefined) {
        contentStyle.height = getStylePxValue(height)
      }

      // ================================ Render ================================
      const footerNode = footer
        ? (
            <div
              class={classNames(`${prefixCls}-footer`, modalClassNames?.footer)}
              style={{ ...modalStyles?.footer }}
            >
              {footer}
            </div>
          )
        : null

      const headerNode = title
        ? (
            <div class={classNames(`${prefixCls}-header`, modalClassNames?.header)} style={{ ...modalStyles?.header }}>
              <div
                class={clsx(`${prefixCls}-title`, modalClassNames?.title)}
                id={ariaId}
                style={{ ...modalStyles?.title }}
              >
                {title}
              </div>
            </div>
          )
        : null

      const closableFun = () => {
        if (typeof closable === 'object' && closable !== null) {
          return closable
        }
        if (closable) {
          return {
            closeIcon: closeIcon ?? <span class={`${prefixCls}-close-x`} />,
          }
        }
        return {}
      }
      const closableObj = closableFun()

      const ariaProps = pickAttrs(closableObj, true)

      const closeBtnIsDisabled = typeof (closable) === 'object' && closable?.disabled

      const closerNode = closable
        ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              {...ariaProps}
              class={classNames(`${prefixCls}-close`, modalClassNames?.close)}
              style={modalStyles?.close}
              disabled={closeBtnIsDisabled}
            >
              {closableObj.closeIcon}
            </button>
          )
        : null

      const content = (
        <div
          class={classNames(`${prefixCls}-container`, modalClassNames?.container)}
          style={modalStyles?.container}
        >
          {closerNode}
          {headerNode}

          <div
            class={classNames(`${prefixCls}-body`, modalClassNames?.body)}
            style={{ ...bodyStyle, ...modalStyles?.body }}
            {...bodyProps}
          >
            {slots?.default?.()}
          </div>
          {footerNode}
        </div>
      )

      const renderContent = () => {
        return modalRender ? modalRender(content) : content
      }

      const explicitLabelledBy = props.dialogAria?.['aria-labelledby']
      const explicitLabel = props.dialogAria?.['aria-label']

      return (
        <div
          key="dialog-element"
          role="dialog"
          aria-labelledby={explicitLabelledBy || (!explicitLabel && title ? ariaId : undefined)}
          aria-label={explicitLabelledBy ? undefined : explicitLabel}
          aria-describedby={props.dialogAria?.['aria-describedby']}
          aria-modal="true"
          ref={el => { if (el) mergeRefFun(el as HTMLDivElement) }}
          style={{ ...style, ...contentStyle }}
          class={[prefixCls, className]}
          onMousedown={onMouseDown}
          onMouseup={onMouseUp}
          tabindex={-1}
        >
          {renderContent()}
        </div>
      )
    }
  },
  {
    name: 'Panel',
    inheritAttrs: false,
  },
)

export default Panel
