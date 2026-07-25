import type { SlotsType } from 'vue'
import type { EmptyEmit } from '../../_util/type'
import type { DrawerConfigUpdate, DrawerFuncProps } from './types'
import { defineComponent, onBeforeUnmount, shallowRef } from 'vue'
import { getSlotPropsFnRun } from '../../_util/tools'
import Drawer from '../index'

export interface HookDrawerProps {
  afterClose: () => void
  config: DrawerFuncProps
}

const HookDrawer = defineComponent<
  HookDrawerProps,
  EmptyEmit,
  string,
  SlotsType<{ default?: () => any }>
>(
  (props, { expose }) => {
    const open = shallowRef(true)
    const innerConfig = shallowRef(props.config)
    let closeFallbackTimer: ReturnType<typeof setTimeout> | undefined
    let afterCloseCalled = false
    let afterOpenChangeClosedCalled = false

    const clearCloseFallback = () => {
      if (closeFallbackTimer !== undefined) {
        clearTimeout(closeFallbackTimer)
        closeFallbackTimer = undefined
      }
    }

    const triggerAfterClose = () => {
      if (afterCloseCalled) {
        return
      }
      afterCloseCalled = true
      clearCloseFallback()
      props.afterClose()
    }

    const triggerAfterOpenChange = (nextOpen: boolean) => {
      if (nextOpen) {
        innerConfig.value.afterOpenChange?.(true)
        return
      }

      if (!afterOpenChangeClosedCalled) {
        afterOpenChangeClosedCalled = true
        innerConfig.value.afterOpenChange?.(false)
      }
      triggerAfterClose()
    }

    const close = () => {
      if (!open.value) {
        return
      }
      open.value = false
      closeFallbackTimer = setTimeout(() => {
        triggerAfterOpenChange(false)
      }, 500)
    }

    onBeforeUnmount(clearCloseFallback)

    expose({
      destroy: close,
      update: (configUpdate: DrawerConfigUpdate) => {
        innerConfig.value = typeof configUpdate === 'function'
          ? configUpdate(innerConfig.value)
          : { ...innerConfig.value, ...configUpdate }
      },
    })

    return () => {
      const drawerConfig = { ...innerConfig.value }
      const { onClose } = drawerConfig
      delete drawerConfig.content
      delete drawerConfig.afterOpenChange
      delete drawerConfig.onClose

      return (
        <Drawer
          {...drawerConfig as any}
          open={open.value}
          onClose={(e) => {
            close()
            onClose?.(e)
          }}
          onUpdate:open={(nextOpen) => {
            if (!nextOpen) {
              close()
            }
          }}
          afterOpenChange={triggerAfterOpenChange}
        >
          {getSlotPropsFnRun({}, innerConfig.value, 'content', false)}
        </Drawer>
      )
    }
  },
  {
    name: 'HookDrawer',
    inheritAttrs: false,
  },
)

export default HookDrawer
