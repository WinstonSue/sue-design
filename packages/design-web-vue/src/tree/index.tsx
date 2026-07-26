import type { App } from 'vue'

import { TreeNode } from './core'
import DirectoryTree from './DirectoryTree'
import TreePure from './Tree'

export type {
  DirectoryTreeEmits,
  ExpandAction as DirectoryTreeExpandAction,
  DirectoryTreeProps,
  DirectoryTreeSlots,
} from './DirectoryTree'

export type {
  AntdTreeNodeAttribute,
  AntTreeNode,
  AntTreeNodeCheckedEvent,
  AntTreeNodeExpandedEvent,
  AntTreeNodeMouseEvent,
  AntTreeNodeProps,
  AntTreeNodeSelectedEvent,
  TreeEmits,
  TreeProps,
  TreeSlots,
} from './Tree'

export type {
  BasicDataNode,
  DataNode,
  EventDataNode,
} from './core'

const Tree = TreePure as typeof TreePure & {
  DirectoryTree: typeof DirectoryTree
  TreeNode: typeof TreeNode
}

Tree.DirectoryTree = DirectoryTree
Tree.TreeNode = TreeNode

;(Tree as any).install = (app: App) => {
  app.component(Tree.name, Tree)
  app.component(DirectoryTree.name, DirectoryTree)
  app.component('SueTreeOption', TreeNode)
}
export {
  DirectoryTree,
}
export default Tree
