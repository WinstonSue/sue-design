import type { ExpandableConfig } from '../interface'

export const INTERNAL_COL_DEFINE = 'VC_TABLE_INTERNAL_COL_DEFINE'

export function getExpandableProps<RecordType>(
  props: {
    expandable?: ExpandableConfig<RecordType>
  },
): ExpandableConfig<RecordType> {
  const { expandable } = props
  let config: ExpandableConfig<RecordType> = expandable ? { ...expandable } : {}

  if (config.showExpandColumn === false) {
    config.expandIconColumnIndex = -1
  }

  return config
}
