import type { VNode } from 'vue'
import type { InternalModalProps } from './Modal'
import type { AppContext } from 'vue'
import type { VueNode } from '../_util/type'
import { createVNode, render, watch } from 'vue'
import { getVueInstance } from '../_util/instance'
import { getSlotPropsFnRun } from '../_util/tools'
import { devUseWarning, isDev } from '../_util/warning'
import ConfigProvider, { globalConfig } from '../config-provider'
import Modal from './Modal'

export interface ModalOpenProps extends Omit<InternalModalProps, 'open' | 'onUpdate:open'> {
  content?: VueNode
  appContext?: AppContext
}

export type ModalOpenConfigUpdate = ModalOpenProps | ((prevConfig: ModalOpenProps) => ModalOpenProps)

export interface ModalInstance {
  destroy: () => void
  update: (configUpdate: ModalOpenConfigUpdate) => void
}

const ModalOpenWrapper = (props: ModalOpenProps) => {
  const content = getSlotPropsFnRun({}, props, 'content', false)

  return (
    <Modal {...props as any}>
      {content}
    </Modal>
  )
}

export default function open(config: ModalOpenProps): ModalInstance {
  const global = globalConfig()

  const warning = devUseWarning('Modal')
  if (isDev && config.getContainer === false) {
    warning(false, 'usage', 'Static method not support `getContainer` to be `false` since it do not have context env.')
  }

  const container = document.createElement('div')
  document.body.appendChild(container)

  let currentConfig = { ...config, open: true } as ModalOpenProps & { open: boolean }
  let destroyed = false

  function destroy() {
    if (destroyed) {
      return
    }
    destroyed = true
    render(null, container)
    container.parentNode?.removeChild(container)
  }

  function renderWithProps(props: ModalOpenProps & { open: boolean }) {
    const rootPrefixCls = global.getPrefixCls()
    const theme = global.theme.value
    const appContext = props.appContext ?? getVueInstance() ?? null
    const { content, appContext: _appContext, afterClose, onCancel, ...restProps } = props

    const holderNode = createVNode(ModalOpenWrapper, {
      ...restProps,
      content,
      afterClose: () => {
        afterClose?.()
        if (!currentConfig.open) {
          destroy()
        }
      },
      onCancel: (e: MouseEvent | KeyboardEvent) => {
        close()
        onCancel?.(e)
      },
      'onUpdate:open': (nextOpen: boolean) => {
        if (!nextOpen) {
          close()
        }
      },
    } as any)
    const configHolderNode = createVNode(
      ConfigProvider,
      {
        prefixCls: rootPrefixCls,
        iconPrefixCls: global.getIconPrefixCls(),
        theme,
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

  function close() {
    if (!currentConfig.open) {
      return
    }
    currentConfig = {
      ...currentConfig,
      open: false,
    }
    renderWithProps(currentConfig)
  }

  function update(configUpdate: ModalOpenConfigUpdate) {
    currentConfig = typeof configUpdate === 'function'
      ? { ...(configUpdate as any)(currentConfig), open: currentConfig.open }
      : { ...currentConfig, ...configUpdate }
    renderWithProps(currentConfig)
  }

  renderWithProps(currentConfig)

  return {
    destroy: close,
    update,
  }
}
