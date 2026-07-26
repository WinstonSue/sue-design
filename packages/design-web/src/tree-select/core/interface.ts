import type { Key, DataNode as TreeDataNode } from '../../tree/core'

export type { Key }

export type SafeKey = Key

export interface DataNode extends Record<string, any>, Omit<TreeDataNode, 'key' | 'children'> {
  key?: Key
  value?: Key
  children?: DataNode[]
}

export type SelectSource = 'option' | 'selection' | 'input' | 'clear'

export interface LabeledValueType {
  key?: Key
  value?: Key
  label?: any
  /** Only works on `treeCheckStrictly` */
  halfChecked?: boolean
}

export type DefaultValueType = Key | LabeledValueType | (Key | LabeledValueType)[]

export interface LegacyDataNode extends DataNode {
  props: any
}

export interface FlattenDataNode {
  data: DataNode
  key: Key
  value: Key
  level: number
  parent?: FlattenDataNode
}

export interface SimpleModeConfig {
  id?: string
  pId?: string
  rootPId?: SafeKey | null
}

export interface ChangeEventExtra {
  triggerValue: Key
}

export interface FieldNames {
  value?: string
  label?: string
  children?: string
  _title?: string[]
}
