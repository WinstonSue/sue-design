import { SueIcon } from '../../_util/icon'
import { ChevronDown, File, Loader2, SquareMinus, SquarePlus } from 'lucide-react'
import * as React from 'react';

import { clsx } from 'clsx';

import { isFunction, isPlainObject } from '../../_util/is';
import { cloneElement } from '../../_util/reactNode';
import type { AntTreeNodeProps, SwitcherIcon, TreeLeafIcon } from '../Tree';

interface SwitcherIconProps {
  prefixCls: string;
  treeNodeProps: AntTreeNodeProps;
  switcherIcon?: SwitcherIcon;
  switcherLoadingIcon?: React.ReactNode;
  showLine?: boolean | { showLeafIcon: boolean | TreeLeafIcon };
}

const SwitcherIconCom: React.FC<SwitcherIconProps> = (props) => {
  const { prefixCls, switcherIcon, treeNodeProps, showLine, switcherLoadingIcon } = props;

  const { isLeaf, expanded, loading } = treeNodeProps;

  if (loading) {
    if (React.isValidElement(switcherLoadingIcon)) {
      return switcherLoadingIcon;
    }
    return <SueIcon icon={Loader2} spin className={`${prefixCls}-switcher-loading-icon`} />;
  }
  let showLeafIcon: boolean | TreeLeafIcon;
  if (isPlainObject(showLine)) {
    showLeafIcon = showLine.showLeafIcon;
  }

  if (isLeaf) {
    if (!showLine) {
      return null;
    }

    if (typeof showLeafIcon !== 'boolean' && showLeafIcon) {
      const leafIcon = isFunction(showLeafIcon) ? showLeafIcon(treeNodeProps) : showLeafIcon;
      const leafCls = `${prefixCls}-switcher-line-custom-icon`;

      if (React.isValidElement<{ className?: string }>(leafIcon)) {
        return cloneElement(leafIcon, {
          className: clsx(leafIcon.props?.className, leafCls),
        });
      }

      return leafIcon as unknown as React.ReactElement<any>;
    }

    return showLeafIcon ? (
      <SueIcon icon={File} className={`${prefixCls}-switcher-line-icon`} />
    ) : (
      <span className={`${prefixCls}-switcher-leaf-line`} />
    );
  }

  const switcherCls = `${prefixCls}-switcher-icon`;

  const switcher = isFunction(switcherIcon) ? switcherIcon(treeNodeProps) : switcherIcon;

  if (React.isValidElement<{ className?: string }>(switcher)) {
    return cloneElement(switcher, {
      className: clsx(
        switcher.props?.className,
        showLine ? `${prefixCls}-switcher-line-icon` : switcherCls,
      ),
    });
  }

  if (switcher !== undefined) {
    return switcher as unknown as React.ReactElement<any>;
  }

  if (showLine) {
    return expanded ? (
      <SueIcon icon={SquareMinus} className={`${prefixCls}-switcher-line-icon`} />
    ) : (
      <SueIcon icon={SquarePlus} className={`${prefixCls}-switcher-line-icon`} />
    );
  }
  return <SueIcon icon={ChevronDown} className={switcherCls} />;
};

export default SwitcherIconCom;
