import { SueIcon } from '../_util/icon'
import { X } from '@lucide/vue'
import { getSlotPropsFnRun } from '../_util/tools.ts'

export function renderCloseIcon(prefixCls: string, closeIcon?: any) {
  closeIcon = getSlotPropsFnRun({}, { closeIcon }, 'closeIcon')

  return (
    <span class={`${prefixCls}-close-x`}>
      {closeIcon || <SueIcon icon={X} class={`${prefixCls}-close-icon`} />}
    </span>
  )
}
