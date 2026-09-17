import ButtonGroupConfirm from './ButtonGroupConfirm';

export type {
  ButtonGroupConfirmButtonProps,
  ButtonGroupConfirmProps,
  ButtonGroupConfirmSize,
} from './ButtonGroupConfirm';

export interface ButtonGroupComponent {
  Confirm: typeof ButtonGroupConfirm;
}

/**
 * Sue ButtonGroup namespace (Vue parity).
 * Not the deprecated `Button.Group` layout helper.
 */
const ButtonGroup = {
  Confirm: ButtonGroupConfirm,
} as ButtonGroupComponent;

export { ButtonGroupConfirm };
export default ButtonGroup;
