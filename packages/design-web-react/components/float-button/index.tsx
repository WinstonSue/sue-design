import BackTop from './BackTop';
import FloatButton from './FloatButton';
import FloatButtonGroup from './FloatButtonGroup';
import PurePanel from './PurePanel';

export type { FloatButtonProps, FloatButtonRef } from './FloatButton';
export type { FloatButtonGroupProps } from './FloatButtonGroup';
export type { BackTopProps } from './BackTop';

FloatButton.BackTop = BackTop;
FloatButton.Group = FloatButtonGroup;
FloatButton._InternalPanelDoNotUseOrYouWillBeFired = PurePanel;

export { BackTop, FloatButtonGroup };
export default FloatButton;
