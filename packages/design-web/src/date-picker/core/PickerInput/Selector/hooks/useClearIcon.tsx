import type { ComputedRef, Ref } from 'vue'
import type { VueNode } from '../../../../../_util/core/type'
import { computed } from 'vue'

export function fillClearIcon(
  prefixCls: string,
  allowClear?: boolean | { clearIcon?: VueNode },
) {
  if (allowClear === false) {
    return null
  }

  const config = allowClear && typeof allowClear === 'object' ? allowClear : {}

  return config.clearIcon || <span class={`${prefixCls}-clear-btn`} />
}

export default function useClearIcon(
  prefixCls: Ref<string>,
  allowClear?: Ref<boolean | { clearIcon?: VueNode }>,
): ComputedRef<VueNode> {
  return computed(() => fillClearIcon(prefixCls.value, allowClear?.value))
}
