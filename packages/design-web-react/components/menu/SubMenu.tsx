import * as React from 'react';
import { SubMenu as RcSubMenu, useFullPath } from '@rc-component/menu';
import { omit } from '@rc-component/util';
import { clsx } from 'clsx';

import { useZIndex } from '../_util/hooks';
import { cloneElement } from '../_util/reactNode';
import type { SubMenuType } from './interface';
import type { MenuContextProps } from './MenuContext';
import MenuContext from './MenuContext';
import ZIndexContext from '../_util/zindexContext';

export interface SubMenuProps extends Omit<SubMenuType, 'ref' | 'key' | 'children' | 'label'> {
  eventKey?: string;
  title?: React.ReactNode;
  children?: React.ReactNode;
}

const SubMenu: React.FC<SubMenuProps> = (props) => {
  const { popupClassName, icon, title, theme: customTheme } = props;
  const context = React.useContext(MenuContext);
  const triggerOwner = React.useContext(ZIndexContext);
  const { prefixCls, inlineCollapsed, theme: contextTheme, classNames, styles } = context;

  const parentPath = useFullPath();

  let titleNode: React.ReactNode;

  if (!icon) {
    titleNode =
      inlineCollapsed && !parentPath.length && title && typeof title === 'string' ? (
        <div className={`${prefixCls}-inline-collapsed-noicon`}>{title.charAt(0)}</div>
      ) : (
        <span className={`${prefixCls}-title-content`}>{title}</span>
      );
  } else {
    // inline-collapsed.md demo 依赖 span 来隐藏文字,有 icon 属性，则内部包裹一个 span
    const titleIsSpan = React.isValidElement(title) && title.type === 'span';
    titleNode = (
      <>
        {cloneElement(icon, (oriProps) => ({
          className: clsx(oriProps.className, `${prefixCls}-item-icon`, classNames?.itemIcon),
          style: { ...oriProps.style, ...styles?.itemIcon },
        }))}
        {titleIsSpan ? title : <span className={`${prefixCls}-title-content`}>{title}</span>}
      </>
    );
  }

  const contextValue = React.useMemo<MenuContextProps>(
    () => ({ ...context, firstLevel: false }),
    [context],
  );

  // ============================ zIndex ============================
  const popupOpen = context.mode !== 'inline' && !!context.openKeys?.includes(props.eventKey as string);
  const [zIndex, , layer] = useZIndex('Menu', (props.popupStyle?.zIndex ?? styles?.popup?.root?.zIndex) as number, popupOpen, () => context.closeSubMenu?.(props.eventKey!));

  return layer.wrap(
    <MenuContext.Provider value={contextValue}>
      <RcSubMenu
        {...omit(props, ['icon'])}
        title={<ZIndexContext.Provider value={triggerOwner}>{titleNode}</ZIndexContext.Provider>}
        classNames={{ list: classNames?.subMenu?.list, listTitle: classNames?.subMenu?.itemTitle }}
        styles={{ list: styles?.subMenu?.list, listTitle: styles?.subMenu?.itemTitle }}
        popupClassName={clsx(
          prefixCls,
          popupClassName,
          classNames?.popup?.root,
          `${prefixCls}-${customTheme || contextTheme}`,
        )}
        popupStyle={{
          ...props.popupStyle,
          ...styles?.popup?.root,
          zIndex,
        }}
      />
    </MenuContext.Provider>
  );
};

export default SubMenu;
