import { CloseOutlined } from '../_util/icons'
import { getSlotPropsFnRun } from '../_util/tools.ts'

export function renderCloseIcon(prefixCls: string, closeIcon?: any) {
  closeIcon = getSlotPropsFnRun({}, { closeIcon }, 'closeIcon')

  return (
    <span class={`${prefixCls}-close-x`}>
      {closeIcon || <CloseOutlined class={`${prefixCls}-close-icon`} />}
    </span>
  )
}
