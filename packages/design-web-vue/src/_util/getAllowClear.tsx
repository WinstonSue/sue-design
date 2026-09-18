// @ts-expect-error this is type
import { SueIcon } from '../_util/icon'
import { CircleX } from '@lucide/vue'
import type { BaseInputProps } from '../input/core/interface'

export type AllowClear = BaseInputProps['allowClear']

function getAllowClear(allowClear: AllowClear): AllowClear {
  let mergedAllowClear: AllowClear
  if (typeof allowClear === 'object' && allowClear?.clearIcon) {
    mergedAllowClear = allowClear
  }
  else if (allowClear) {
    mergedAllowClear = {
      clearIcon: <SueIcon icon={CircleX} />,
    }
  }

  return mergedAllowClear
}

export default getAllowClear
