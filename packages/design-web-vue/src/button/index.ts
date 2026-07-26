import type { App } from 'vue'
import Button from './Button'
import ButtonGroup, { ButtonGroupConfirm } from './ButtonGroup'
import ButtonLoading from './ButtonLoading'

export type { SizeType as ButtonSize } from '../config-provider/SizeContext'
export type {
  BaseButtonProps,
  ButtonEmits,
  ButtonProps,
  ButtonSemanticName,
  ButtonSlots,
  LegacyButtonType,
} from './Button'
export type {
  ButtonGroupConfirmButtonProps,
  ButtonGroupConfirmProps,
  ButtonGroupConfirmSize,
} from './ButtonGroup'
export type {
  ButtonLoadingProps,
  ButtonLoadingSlots,
} from './ButtonLoading'
export { convertLegacyProps } from './Button'

export * from './buttonHelper'

type CompoundedComponent = typeof Button & {
  Loading: typeof ButtonLoading
}

const CompoundedButton = Button as CompoundedComponent

CompoundedButton.Loading = ButtonLoading

;(CompoundedButton as any).install = (app: App) => {
  app.component(Button.name ?? 'SueButton', CompoundedButton)
  app.component(ButtonLoading.name ?? 'SueButtonLoading', ButtonLoading)
  app.component(ButtonGroupConfirm.name ?? 'SueButtonGroupConfirm', ButtonGroupConfirm)
}

export { ButtonGroup, ButtonLoading }
export default CompoundedButton
