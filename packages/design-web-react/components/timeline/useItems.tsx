import * as React from 'react';
import LoadingOutlined from '@ant-design/icons/LoadingOutlined';
import { clsx } from 'clsx';

import { genCssVar } from '../theme/util/genStyleUtils';
import type { TimelineItemType, TimelineMode } from './Timeline';

const useItems = (
  rootPrefixCls: string,
  prefixCls: string,
  mode: TimelineMode,
  items?: TimelineItemType[],
) => {
  const itemCls = `${prefixCls}-item`;

  const [varName] = genCssVar(rootPrefixCls, 'cmp-steps');

  return React.useMemo(() => {
    const parseItems = Array.isArray(items) ? items : [];

    return parseItems.map<TimelineItemType>((item, index) => {
      const {
        title,
        content,
        color,
        className,
        style,
        icon,
        placement,
        loading,
        ...restProps
      } = item;

      let mergedStyle = style;
      let mergedClassName = className;

      if (color) {
        if (['blue', 'red', 'green', 'gray'].includes(color)) {
          mergedClassName = clsx(className, `${itemCls}-color-${color}`);
        } else {
          mergedStyle = {
            [varName('item-icon-dot-color')]: color,
            ...style,
          };
        }
      }

      const mergedPlacement =
        placement ?? (mode === 'alternate' ? (index % 2 === 0 ? 'start' : 'end') : mode);

      mergedClassName = clsx(mergedClassName, `${itemCls}-placement-${mergedPlacement}`);

      let mergedIcon = icon;
      if (!mergedIcon && loading) {
        mergedIcon = <LoadingOutlined />;
      }

      return {
        ...restProps,
        title,
        content,
        style: mergedStyle,
        className: mergedClassName,
        icon: mergedIcon,
        status: loading ? 'process' : 'finish',
      };
    });
  }, [items, mode, itemCls, varName]);
};

export default useItems;
