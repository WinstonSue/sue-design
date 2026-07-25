// @ts-expect-error this is type
import type { BaseInputProps } from '../input/core/interface'
import { CloseCircleFilled } from './icons'

export type AllowClear = BaseInputProps['allowClear']

function getAllowClear(allowClear: AllowClear): AllowClear {
  let mergedAllowClear: AllowClear
  if (typeof allowClear === 'object' && allowClear?.clearIcon) {
    mergedAllowClear = allowClear
  }
  else if (allowClear) {
    mergedAllowClear = {
      clearIcon: <CloseCircleFilled />,
    }
  }

  return mergedAllowClear
}

export default getAllowClear
