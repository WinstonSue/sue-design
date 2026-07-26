import type { Components } from '../core'
import PickerButton from '../PickerButton'

export default function useComponents(components?: Components) {
  return {
    button: PickerButton,
    ...(components ?? {}),
  }
}
