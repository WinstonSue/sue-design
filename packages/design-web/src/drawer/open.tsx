import type { VNode } from 'vue'
import type { HookDrawerRef } from './useDrawer'
import type { DrawerConfigUpdate, DrawerFuncProps, DrawerInstance } from './useDrawer/types'
import type { AppContext } from 'vue'
import { createVNode, defineComponent, render, shallowRef, watch } from 'vue'
import { getVueInstance } from '../_util/instance'
import { devUseWarning, isDev } from '../_util/warning'
import ConfigProvider, { globalConfig } from '../config-provider'
import HookDrawer from './useDrawer/HookDrawer'

export interface DrawerOpenProps extends DrawerFuncProps {
  appContext?: AppContext
}

export type DrawerOpenConfigUpdate = DrawerOpenProps | ((prevConfig: DrawerOpenProps) => DrawerOpenProps)

export default function open(config: DrawerOpenProps): DrawerInstance {
  const global = globalConfig()

  const warning = devUseWarning('Drawer')
  if (isDev && config.getContainer === false) {
    warning(false, 'usage', 'Static method not support `getContainer` to be `false` since it do not have context env.')
  }

  const container = document.createElement('div')
  document.body.appendChild(container)

  const drawerRef = shallowRef<HookDrawerRef>()
  let currentConfig = { ...config } as DrawerOpenProps
  let destroyed = false

  function destroy() {
    if (destroyed) {
      return
    }
    destroyed = true
    render(null, container)
    container.parentNode?.removeChild(container)
  }

  function getDrawerConfig() {
    const { appContext: _appContext, ...drawerConfig } = currentConfig
    return drawerConfig
  }

  const DrawerOpenWrapper = defineComponent({
    name: 'DrawerOpenWrapper',
    setup() {
      return () => {
        return (
          <HookDrawer
            config={getDrawerConfig()}
            ref={drawerRef as any}
            afterClose={destroy}
          />
        )
      }
    },
  })

  function renderDrawer() {
    const rootPrefixCls = global.getPrefixCls()
    const appContext = currentConfig.appContext ?? getVueInstance() ?? null
    const holderNode = createVNode(DrawerOpenWrapper)
    const configHolderNode = createVNode(
      ConfigProvider,
      {
        prefixCls: rootPrefixCls,
        iconPrefixCls: global.getIconPrefixCls(),
        theme: global.theme.value,
        locale: global.locale,
      },
      {
        default: () => holderNode,
      },
    )
    const vnode = (global.holderRender ? global.holderRender(configHolderNode) : configHolderNode) as VNode
    vnode.appContext = appContext
    watch(
      () => global.theme.value,
      () => {
        vnode.component?.update?.()
      },
    )
    render(vnode, container)
  }

  function update(configUpdate: DrawerConfigUpdate) {
    currentConfig = typeof configUpdate === 'function'
      ? { ...(configUpdate as any)(currentConfig) }
      : { ...currentConfig, ...configUpdate }
    drawerRef.value?.update(getDrawerConfig())
  }

  renderDrawer()

  return {
    destroy: () => {
      drawerRef.value?.destroy()
    },
    update,
  }
}
