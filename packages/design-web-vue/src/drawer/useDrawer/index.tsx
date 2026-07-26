import type { DefineComponent, VNode } from 'vue'
import type { HookDrawerRef } from './interface'
import type { DrawerHookAPI, DrawerInstance } from './types'
import { defineComponent, shallowRef, watch } from 'vue'
import { usePatchElement } from '../../_util/hooks/usePatchElement'
import HookDrawer from './HookDrawer'

let uuid = 0

export { type HookDrawerRef } from './interface'

interface ElementsHolderRef {
  patchElement: (element: VNode) => () => void
}

const ElementsHolder = defineComponent(
  (_, { expose }) => {
    const [elements, patchElement] = usePatchElement()
    expose({
      patchElement,
    })
    return () => {
      return <>{elements.value}</>
    }
  },
  {
    name: 'DrawerElementsHolder',
    inheritAttrs: false,
  },
)

export default function useDrawer(): readonly [instance: DrawerHookAPI, contextHolder: DefineComponent] {
  const holderRef = shallowRef<ElementsHolderRef>()

  // ========================== Effect ==========================
  const actionQueue = shallowRef<VoidFunction[]>([])

  watch(
    actionQueue,
    () => {
      if (actionQueue.value.length) {
        const cloneQueue = [...actionQueue.value]
        cloneQueue.forEach(action => action())
        actionQueue.value = []
      }
    },
    {
      immediate: true,
    },
  )

  // =========================== Hook ===========================
  const open: DrawerHookAPI['open'] = (config) => {
    uuid += 1
    const drawerRef = shallowRef<HookDrawerRef>()

    let closePatch: VoidFunction | undefined
    function closeFunc() {
      closePatch?.()
    }

    const DrawerWrapper = defineComponent({
      name: 'DrawerWrapper',
      setup() {
        return () => (
          <HookDrawer
            config={config}
            ref={drawerRef as any}
            afterClose={closeFunc}
          />
        )
      },
    })

    const drawer = <DrawerWrapper key={`drawer-${uuid}`} />
    closePatch = holderRef.value?.patchElement(drawer as any)

    const instance: DrawerInstance = {
      destroy: () => {
        const destroyAction = () => drawerRef.value?.destroy()
        if (drawerRef.value) {
          destroyAction()
        }
        else {
          actionQueue.value = [...actionQueue.value, destroyAction]
        }
      },
      update: (newConfig) => {
        const updateAction = () => drawerRef.value?.update(newConfig)
        if (drawerRef.value) {
          updateAction()
        }
        else {
          actionQueue.value = [...actionQueue.value, updateAction]
        }
      },
    }

    return instance
  }

  const fns: DrawerHookAPI = {
    open,
  }

  const contextHolder = defineComponent(
    () => {
      return () => {
        return (
          <ElementsHolder key="drawer-holder" ref={holderRef as any} />
        )
      }
    },
    {
      name: 'DrawerContextHolder',
      inheritAttrs: false,
    },
  )

  return [fns, contextHolder as any] as const
}

export type { DrawerConfigUpdate, DrawerFuncProps, DrawerHookAPI, DrawerInstance } from './types'
