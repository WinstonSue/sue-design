import Button from './Button';
import ButtonGroup from './ButtonGroupNamespace';
import ButtonLoading from './ButtonLoading';

export type { SizeType as ButtonSize } from '../config-provider/SizeContext';
export type { ButtonProps } from './Button';
export type { ButtonGroupProps } from './ButtonGroup';
export type {
  ButtonGroupConfirmButtonProps,
  ButtonGroupConfirmProps,
  ButtonGroupConfirmSize,
} from './ButtonGroupConfirm';
export type { ButtonLoadingProps } from './ButtonLoading';

export * from './buttonHelpers';

type CompoundedButton = typeof Button & {
  Loading: typeof ButtonLoading;
};

const Compounded = Button as CompoundedButton;
Compounded.Loading = ButtonLoading;

export { ButtonGroup, ButtonLoading };
export default Compounded;
