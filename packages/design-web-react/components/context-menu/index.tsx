import * as React from 'react';

import type { DropdownProps } from '../dropdown';
import Dropdown from '../dropdown';

export type ContextMenuProps = Omit<DropdownProps, 'trigger'>;

type CompoundedComponent = React.ForwardRefExoticComponent<
  ContextMenuProps & React.RefAttributes<HTMLElement>
> & {
  _InternalPanelDoNotUseOrYouWillBeFired: typeof Dropdown._InternalPanelDoNotUseOrYouWillBeFired;
};

const ContextMenu = React.forwardRef<HTMLElement, ContextMenuProps>((props, ref) => (
  <Dropdown {...props} trigger={['contextMenu']} ref={ref} />
)) as CompoundedComponent;

ContextMenu._InternalPanelDoNotUseOrYouWillBeFired = Dropdown._InternalPanelDoNotUseOrYouWillBeFired;

if (process.env.NODE_ENV !== 'production') {
  ContextMenu.displayName = 'ContextMenu';
}

export default ContextMenu;
