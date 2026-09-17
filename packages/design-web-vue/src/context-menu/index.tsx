import type { App } from 'vue'
import InternalContextMenu from './context-menu'

const ContextMenu = InternalContextMenu as typeof InternalContextMenu & {
  install: (app: App) => void
}

ContextMenu.install = (app: App) => {
  app.component(ContextMenu.name, ContextMenu)
}

export default ContextMenu

export type {
  ContextMenuArrowOptions,
  ContextMenuEmits,
  ContextMenuProps,
  ContextMenuSlots,
} from './context-menu'
