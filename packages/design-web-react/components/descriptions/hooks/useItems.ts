import * as React from 'react';

import type { DescriptionsItemType, InternalDescriptionsItemType } from '..';
import { isNumber } from '../../_util/is';
import { matchScreen } from '../../_util/responsiveObserver';
import type { ScreenMap } from '../../_util/responsiveObserver';

export default function useItems(screens: ScreenMap, items?: DescriptionsItemType[]) {
  const mergedItems = React.useMemo<DescriptionsItemType[]>(() => items || [], [items]);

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
