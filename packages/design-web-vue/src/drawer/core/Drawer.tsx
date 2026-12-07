import type { PortalProps } from '../../modal/portal'
import type { DrawerPanelEvents } from './DrawerPanel'
import type { DrawerPopupProps } from './DrawerPopup'
import type { DrawerClassNames, DrawerStyles } from './inter'
import Portal from '../../modal/portal'
import { OverlayLayerProvider, useOverlayLayer } from '../../_util/overlayLayer'
import canUseDom from '../../_util/core/Dom/canUseDom'
import { omit } from '../../_util/core/utils/omit'
import { computed, defineComponent, nextTick, shallowRef, watch } from 'vue'
import { useRefProvide } from './context'
import DrawerPopup from './DrawerPopup'
import { warnCheck } from './util'

export type Placement = 'left' | 'top' | 'right' | 'bottom'

export interface DrawerProps extends Omit<DrawerPopupProps, 'prefixCls' | 'inline'>, DrawerPanelEvents {
  prefixCls?: string
  open?: boolean
  onClose?: (e: MouseEvent | KeyboardEvent) => void
  destroyOnHidden?: boolean
  getContainer?: PortalProps['getContainer']
  panelRef?: any
  classNames?: DrawerClassNames
  styles?: DrawerStyles
  focusTriggerAfterClose?: boolean
}

const defaults = {
  prefixCls: 'vc-drawer',
  placement: 'right',
  autoFocus: true,
  keyboard: true,
  mask: true,
  maskClosable: true,
  destroyOnHidden: false,
} as DrawerProps

const Drawer = defineComponent<DrawerProps>({
  name: 'Drawer',
  setup(rawProps = defaults, { slots, expose, attrs }) {
    const mergedOpen = shallowRef<boolean>(!!rawProps.open)

    const mergedProps = computed(() => {
      return {
        ...(attrs as Record<string, any>),
        ...(rawProps as Record<string, any>),
        open: mergedOpen.value,
      } as DrawerProps
    })

    if (process.env.NODE_ENV !== 'production') {
      warnCheck(mergedProps.value)
    }

    const animatedVisible = shallowRef(!!(mergedProps.value.forceRender || mergedOpen.value))
    const prefixCls = computed(() => mergedProps.value.prefixCls ?? 'vc-drawer')
    const lastActiveRef = shallowRef<HTMLElement | null>(null)
    const popupRef = shallowRef<any>()

    const externalPanelRef = shallowRef<any>()
    watch(
      () => mergedProps.value.panelRef,
      () => {
        externalPanelRef.value = mergedProps.value.panelRef
      },
      { immediate: true },
    )

    const { panel } = useRefProvide((el) => {
      const refTarget = externalPanelRef.value
      if (typeof refTarget === 'function') {
        refTarget(el)
      }
      else if (refTarget && typeof refTarget === 'object' && 'value' in refTarget) {
        refTarget.value = el
      }
    })

    watch(
      mergedOpen,
      (visible) => {
        if (visible) {
          animatedVisible.value = true
          lastActiveRef.value = canUseDom() ? document.activeElement as HTMLElement : null
        }
      },
      { immediate: true },
    )

    const internalAfterOpenChange = (nextVisible: boolean, generation: number) => {
      if (generation !== layer.generation || (!nextVisible && layer.open.value)) return
      nextTick(() => {
        if (generation === layer.generation) animatedVisible.value = nextVisible
      })
      if (!nextVisible && !layer.open.value)
        layer.release(generation)
      mergedProps.value.afterOpenChange?.(nextVisible)

      if (!nextVisible && mergedProps.value?.focusTriggerAfterClose !== false && lastActiveRef.value) {
        const panelEl = popupRef.value?.panelRef?.value as HTMLDivElement | undefined
        if (panelEl && !panelEl.contains(lastActiveRef.value)) {
          try {
            lastActiveRef.value?.focus?.({ preventScroll: true } as any)
          }
          catch (e) {
            // Do nothing
          }
        }
      }
    }

    expose({
      panel,
      popupRef,
    })

    const onEsc: PortalProps['onEsc'] = ({ top, event }) => {
      const { keyboard } = rawProps
      if (top && keyboard !== false) {
        event.stopPropagation()
        rawProps?.onClose?.(event)
      }
    }

    const layer = useOverlayLayer({
      kind: 'scope',
      trap: computed(() => rawProps.focusTrap !== false && rawProps.mask !== false),
      restore: computed(() => rawProps.focusTriggerAfterClose !== false),
      open: computed(() => !!rawProps.open),
      zIndex: computed(() => rawProps.zIndex ?? rawProps.rootStyle?.zIndex),
      onEscape: event => onEsc({ top: true, event }),
    })

    return () => {
      const closingGeneration = layer.generation
      mergedOpen.value = !!rawProps.open
      const mp = mergedProps.value
      if (!mp.forceRender && !animatedVisible.value && !mergedOpen.value && mp.destroyOnHidden) {
        return null
      }

      const eventHandlers = {
        onMouseEnter: mp.onMouseEnter,
        onMouseOver: mp.onMouseOver,
        onMouseLeave: mp.onMouseLeave,
        onClick: mp.onClick,
        onKeyDown: mp.onKeyDown,
        onKeyUp: mp.onKeyUp,
      }

      const popupNode = (
        <DrawerPopup
          {...omit(mp, ['onClose'])}
          zIndex={layer.zIndex.value}
          {...eventHandlers}
          onClose={(e) => {
            mp?.onClose?.(e)
          }}
          ref={popupRef}
          mask={mp.mask !== false}
          maskClosable={mp.maskClosable !== false}
          placement={(mp.placement ?? 'right') as any}
          autoFocus={mp.autoFocus !== false}
          keyboard={mp.keyboard !== false}
          prefixCls={prefixCls.value}
          inline={mp.getContainer === false}
          open={layer.open.value}
          afterOpenChange={visible => internalAfterOpenChange(visible, closingGeneration)}
          v-slots={slots}
        />
      )

      return (
        <OverlayLayerProvider value={layer}><Portal
          open={mergedOpen.value || mp.forceRender || animatedVisible.value}
          autoDestroy={false}
          onEsc={onEsc}
          getContainer={mp.getContainer}
          autoLock={mp.mask !== false && (mergedOpen.value || animatedVisible.value)}
        >
          {popupNode}
        </Portal></OverlayLayerProvider>
      )
    }
  },
})

export default Drawer
