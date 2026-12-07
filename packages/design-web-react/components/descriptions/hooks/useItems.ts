import * as React from 'react';
import { toArray } from '@rc-component/util';

import type { DescriptionsItemType, InternalDescriptionsItemType } from '..';
import { isNumber } from '../../_util/is';
import { matchScreen } from '../../_util/responsiveObserver';
import type { ScreenMap } from '../../_util/responsiveObserver';

export default function useItems(
  screens: ScreenMap,
  items?: DescriptionsItemType[],
  children?: React.ReactNode,
) {
  const mergedItems = React.useMemo<DescriptionsItemType[]>(() => {
    if (items) {
      return items;
    }
    return toArray(children).map((child) => {
      if (!React.isValidElement(child)) {
        return { children: child } as DescriptionsItemType;
      }
      return { key: child.key ?? undefined, ...(child.props as object) } as DescriptionsItemType;
    });
  }, [items, children]);

  const responsiveItems = React.useMemo<InternalDescriptionsItemType[]>(
    () =>
      mergedItems.map(({ span, ...restItem }) => {
        if (span === 'filled') {
          return { ...restItem, filled: true };
        }
        return { ...restItem, span: isNumber(span) ? span : matchScreen(screens, span) };
      }),
    [mergedItems, screens],
  );

  return responsiveItems;
}
