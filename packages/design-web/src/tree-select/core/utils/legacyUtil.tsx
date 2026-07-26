import type { VNode } from 'vue'
import type { DataNode } from '../interface'
import warning from '../../../_util/core/warning'
import { isVNode, toRaw } from 'vue'

function getNodeChildren(children: any): VNode[] {
  let finalChildren = children
  if (typeof children === 'function') {
    finalChildren = children()
  }
  else if (children && typeof children === 'object' && 'default' in children) {
    finalChildren = typeof children.default === 'function' ? children.default() : children.default
  }
  return Array.isArray(finalChildren) ? finalChildren : []
}

export function convertChildrenToData(nodes: VNode[] = []): DataNode[] {
  return toRaw(nodes)
    .map((node: VNode) => {
      if (!isVNode(node) || !node.type) {
        return null
      }

      const {
        key,
        props,
        children,
      } = node as any

      const { value, ...restProps } = props || {}

      const data: DataNode = {
        key,
        value,
        ...restProps,
      }

      const childData = convertChildrenToData(getNodeChildren(children))
      if (childData.length) {
        data.children = childData
      }

      return data
    })
    .filter((data): data is DataNode => data !== null)
}

export function fillLegacyProps(dataNode: DataNode) {
  if (!dataNode) {
    return dataNode
  }

  const cloneNode = { ...dataNode } as any

  if (!('props' in cloneNode)) {
    Object.defineProperty(cloneNode, 'props', {
      get() {
        warning(
          false,
          'New `vc-tree-select` not support return node instance as argument anymore. Please consider to remove `props` access.',
        )
        return cloneNode
      },
    })
  }

  return cloneNode
}
