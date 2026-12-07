import type { PortalProps } from '../portal'
import type { IDialogPropTypes } from './IDialogPropTypes'
import Portal from '../portal'
import { computed, defineComponent, shallowRef, watch } from 'vue'
import { OverlayLayerProvider, useOverlayLayer } from '../../_util/overlayLayer'
import { useRefProvide } from './context'
import Dialog from './Dialog'

// fix issue #10656
/*
 * getContainer remarks
 * Custom container should not be return, because in the Portal component, it will remove the
 * return container element here, if the custom container is the only child of it's component,
 * like issue #10656, It will has a conflict with removeChild method in react-dom.
 * So here should add a child (div element) to custom container.
 * */

const defaults = {
  getContainer: undefined,
  closeIcon: undefined,
  prefixCls: 'vc-dialog',
  // visible: true,
  keyboard: true,
  focusTriggerAfterClose: true,
  closable: true,
  mask: true,
  maskClosable: true,
  destroyOnHidden: false,
  forceRender: false,
} as IDialogPropTypes
const DialogWrap = defineComponent<IDialogPropTypes>(
  (props = defaults, { slots }) => {
    const animatedVisible = shallowRef(false)
    useRefProvide(props)
    const onEsc: PortalProps['onEsc'] = ({ top, event }) => {
      const { keyboard = true } = props
      if (top && keyboard) {
        event.stopPropagation()
        props?.onClose?.(event)
      }
    }
    const layer = useOverlayLayer({ kind: 'scope', trap: computed(() => props.focusTrap !== false), open: computed(() => !!props.visible),
      restore: computed(() => props.focusTriggerAfterClose !== false),
      zIndex: computed(() => props.zIndex ?? props.styles?.wrapper?.zIndex ?? props.wrapStyle?.zIndex),
      onEscape: event => onEsc({ top: true, event }),
    })
    watch(
      () => props.visible,
      () => {
        if (props.visible) {
          animatedVisible.value = true
        }
      },
      {
        immediate: true,
      },
    )
    return () => {
      const closingGeneration = layer.generation
      const {
        visible,
        getContainer,
        forceRender,
        destroyOnHidden = false,
        scrollLock = true,
        afterClose,
      } = props
      const { scrollLock: _, ...restProps } = props

      // Destroy on close will remove wrapped div
      if (!forceRender && destroyOnHidden && !animatedVisible.value) {
        return null
      }
      return (
        <OverlayLayerProvider value={layer}><Portal
          open={(visible || forceRender || animatedVisible.value)}
          autoDestroy={false}
          onEsc={onEsc}
          getContainer={getContainer}
          autoLock={scrollLock && (visible || animatedVisible.value)}
        >
          <Dialog
            {...restProps}
            zIndex={layer.zIndex.value}
            visible={layer.open.value}
            v-slots={slots}
            destroyOnHidden={destroyOnHidden}
            afterClose={() => {
              if (closingGeneration !== layer.generation || layer.open.value) return
              const closableObj = props.closable && typeof props.closable === 'object' ? props.closable : {}
              closableObj.afterClose?.()
              afterClose?.()
              layer.release(closingGeneration)
              animatedVisible.value = false
            }}
          />
        </Portal></OverlayLayerProvider>
      )
    }
  },
  {
    name: 'Dialog',
  },
)

export default DialogWrap
