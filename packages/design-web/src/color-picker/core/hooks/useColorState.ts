import type { ComputedRef } from 'vue'
import type { Color } from '../color'
import type { ColorGenInput } from '../interface'
import useMergedState from '../../../_util/core/hooks/useMergedState'
import { computed } from 'vue'
import { generateColor } from '../util'

type ColorValue = ColorGenInput | undefined

function useColorState(
  defaultValue: ColorValue,
  value?: any,
): [ComputedRef<Color>, (value: any) => void] {
  const [mergedValue, setValue] = useMergedState(defaultValue, {
    value,
    defaultValue,
  })
  const color = computed(() => generateColor(mergedValue.value!))

  return [color, setValue]
}

export default useColorState
