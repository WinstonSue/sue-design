import { SueIcon } from '../_util/icon'
import { Check, ChevronDown, CircleX, Loader2, Search as SearchIcon, X } from 'lucide-react'
import type { ReactNode } from 'react';
import * as React from 'react';

import fallbackProp from '../_util/fallbackProp';

type RenderNode = React.ReactNode | ((props: any) => React.ReactNode);

export default function useIcons({
  suffixIcon,
  contextSuffixIcon,
  clearIcon,
  contextClearIcon,
  menuItemSelectedIcon,
  contextMenuItemSelectedIcon,
  removeIcon,
  contextRemoveIcon,
  loading,
  loadingIcon,
  contextLoadingIcon,
  searchIcon,
  contextSearchIcon,
  multiple,
  hasFeedback,
  showSuffixIcon,
  feedbackIcon,
  componentName,
}: {
  suffixIcon?: React.ReactNode;
  contextSuffixIcon?: React.ReactNode;
  clearIcon?: React.ReactNode;
  contextClearIcon?: React.ReactNode;
  menuItemSelectedIcon?: RenderNode;
  contextMenuItemSelectedIcon?: RenderNode;
  removeIcon?: RenderNode;
  contextRemoveIcon?: RenderNode;
  loading?: boolean;
  loadingIcon?: React.ReactNode;
  contextLoadingIcon?: React.ReactNode;
  searchIcon?: React.ReactNode;
  contextSearchIcon?: React.ReactNode;
  multiple?: boolean;
  hasFeedback?: boolean;
  feedbackIcon?: ReactNode;
  prefixCls: string;
  showSuffixIcon?: boolean;
  componentName: string;
}) {
  return React.useMemo(() => {
    // Clear Icon
    const mergedClearIcon = fallbackProp(clearIcon, contextClearIcon, <SueIcon icon={CircleX} />);

    // Validation Feedback Icon
    const getSuffixIconNode = (arrowIcon?: ReactNode) => {
      if (suffixIcon === null && !hasFeedback && showSuffixIcon === false) {
        return null;
      }
      return (
        <>
          {showSuffixIcon !== false && arrowIcon}
          {hasFeedback && feedbackIcon}
        </>
      );
    };

    // Arrow item icon
    let mergedSuffixIcon = null;
    if (suffixIcon !== undefined) {
      mergedSuffixIcon = getSuffixIconNode(suffixIcon);
    } else if (loading) {
      mergedSuffixIcon = getSuffixIconNode(
        fallbackProp(loadingIcon, contextLoadingIcon, <SueIcon icon={Loader2} spin />),
      );
    } else {
      mergedSuffixIcon = ({ open, showSearch }: { open: boolean; showSearch: boolean }) => {
        if (open && showSearch) {
          return getSuffixIconNode(fallbackProp(searchIcon, contextSearchIcon, <SueIcon icon={SearchIcon} />));
        }
        return getSuffixIconNode(fallbackProp(contextSuffixIcon, <SueIcon icon={ChevronDown} />));
      };
    }

    // Checked item icon
    const mergedItemIcon = fallbackProp(
      menuItemSelectedIcon,
      contextMenuItemSelectedIcon,
      multiple ? <SueIcon icon={Check} /> : null,
    );
    const mergedRemoveIcon = fallbackProp(removeIcon, contextRemoveIcon, <SueIcon icon={X} />);

    return {
      clearIcon: mergedClearIcon,
      suffixIcon: mergedSuffixIcon,
      itemIcon: mergedItemIcon,
      removeIcon: mergedRemoveIcon,
    };
  }, [
    suffixIcon,
    contextSuffixIcon,
    clearIcon,
    contextClearIcon,
    menuItemSelectedIcon,
    contextMenuItemSelectedIcon,
    removeIcon,
    contextRemoveIcon,
    loading,
    loadingIcon,
    contextLoadingIcon,
    searchIcon,
    contextSearchIcon,
    multiple,
    hasFeedback,
    showSuffixIcon,
    feedbackIcon,
  ]);
}
