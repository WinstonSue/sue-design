import type { Ref } from 'vue'
import type { ValueDate } from '../../interface'
import { computed } from 'vue'

export default function usePresets<DateType = any>(
  presets: Ref<ValueDate<DateType>[] | undefined>,
) {
  return computed(() => presets.value ?? [])
}
