import type { VueNode } from '../../_util/type'
import type { DrawerProps } from '../index'

export interface DrawerFuncProps extends Omit<DrawerProps, 'open' | 'onUpdate:open'> {
  content?: VueNode
}

export type DrawerConfigUpdate = DrawerFuncProps | ((prevConfig: DrawerFuncProps) => DrawerFuncProps)

export interface DrawerInstance {
  destroy: () => void
  update: (configUpdate: DrawerConfigUpdate) => void
}

export interface DrawerHookAPI {
  open: (config: DrawerFuncProps) => DrawerInstance
}
