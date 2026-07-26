import { useMemo } from 'react';

import type { BreadcrumbItemType, BreadcrumbSeparatorType, ItemType } from './Breadcrumb';

export default function useItems(
  items?: ItemType[],
): Partial<BreadcrumbItemType & BreadcrumbSeparatorType>[] | null {
  return useMemo<ItemType[] | null>(() => {
    if (items) {
      return items;
    }

    return null;
  }, [items]);
}
