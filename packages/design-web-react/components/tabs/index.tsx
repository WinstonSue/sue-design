import { useOverlayLayer, usePopupState } from '../_util/overlayLayer';
import { SueIcon } from '../_util/icon'
import { Ellipsis, Plus, X } from 'lucide-react'
import * as React from 'react';

import type { EditableConfig, MoreProps, TabsProps as RcTabsProps, Tab } from '@rc-component/tabs';
import RcTabs from '@rc-component/tabs';
import { clsx } from 'clsx';

import { useMergeSemantic, useSemanticRootStyle } from '../_util/hooks/useMergeSemantic';
import type { GenerateSemantic } from '../_util/hooks/useMergeSemantic/semanticType';
import { devUseWarning } from '../_util/warning';
import { ConfigContext } from '../config-provider';
import { useComponentConfig } from '../config-provider/context';
import useCSSVarCls from '../config-provider/hooks/useCSSVarCls';
import useSize from '../config-provider/hooks/useSize';
import type { SizeType } from '../config-provider/SizeContext';
import useAnimateConfig from './hooks/useAnimateConfig';
import useStyle from './style';

export type TabsType = 'line' | 'card' | 'editable-card';

export type TabPosition = 'top' | 'right' | 'bottom' | 'left';

export type TabPlacement = 'top' | 'end' | 'bottom' | 'start';

export type TabsSemanticType = {
  classNames?: {
    root?: string;
    item?: string;
    remove?: string;
    indicator?: string;
    body?: string;
    content?: string;
    header?: string;
    popup?: { root?: string };
  };
  styles?: {
    root?: React.CSSProperties;
    item?: React.CSSProperties;
    remove?: React.CSSProperties;
    indicator?: React.CSSProperties;
    body?: React.CSSProperties;
    content?: React.CSSProperties;
    header?: React.CSSProperties;
    popup?: { root?: React.CSSProperties };
  };
};

export type TabsSemanticAllType = GenerateSemantic<TabsSemanticType, TabsProps>;

export interface TabsRef {
  nativeElement: HTMLDivElement | null;
}

export interface TabsProps
  extends Omit<RcTabsProps, 'editable' | 'items' | 'classNames' | 'styles' | 'popupClassName'> {
  type?: TabsType;
  size?: SizeType;
  hideAdd?: boolean;
  centered?: boolean;
  className?: string;
  rootClassName?: string;
  classNames?: TabsSemanticAllType['classNamesAndFn'];
  styles?: TabsSemanticAllType['stylesAndFn'];
  tabPlacement?: TabPlacement;
  onEdit?: (e: React.MouseEvent | React.KeyboardEvent | string, action: 'add' | 'remove') => void;
  items?: Tab[];
  addIcon?: React.ReactNode;
  moreIcon?: React.ReactNode;
  more?: MoreProps;
  removeIcon?: React.ReactNode;
}

const InternalTabs = React.forwardRef<TabsRef, TabsProps>((props, ref) => {
  const {
    type,
    className,
    rootClassName,
    size: customSize,
    onEdit,
    hideAdd,
    centered,
    addIcon,
    removeIcon,
    moreIcon,
    more,
    items,
    animated,
    style,
    indicator,
    classNames,
    styles,
    destroyOnHidden,
    tabPlacement,
    ...restProps
  } = props;

  const { prefixCls: customizePrefixCls } = restProps;

  const {
    getPrefixCls,
    direction,
    getPopupContainer,
    className: contextClassName,
    style: contextStyle,
    classNames: contextClassNames,
    styles: contextStyles,
  } = useComponentConfig('tabs');

  const { tabs } = React.useContext(ConfigContext);
  const prefixCls = getPrefixCls('tabs', customizePrefixCls);
  const rootCls = useCSSVarCls(prefixCls);
  const [hashId, cssVarCls] = useStyle(prefixCls, rootCls);

  const tabsRef = React.useRef<TabsRef['nativeElement']>(null);

  React.useImperativeHandle(ref, () => ({
    nativeElement: tabsRef.current,
  }));

  let editable: EditableConfig | undefined;
  if (type === 'editable-card') {
    editable = {
      onEdit: (editType, { key, event }) => {
        onEdit?.(editType === 'add' ? event : key!, editType);
      },
      removeIcon: removeIcon ?? tabs?.removeIcon ?? <SueIcon icon={X} />,
      addIcon: (addIcon ?? tabs?.addIcon) || <SueIcon icon={Plus} />,
      showAdd: hideAdd !== true,
    };
  }
  const rootPrefixCls = getPrefixCls();

  if (process.env.NODE_ENV !== 'production') {
    const warning = devUseWarning('Tabs');
    warning(
      !('onPrevClick' in props) && !('onNextClick' in props),
      'breaking',
      '`onPrevClick` and `onNextClick` has been removed. Please use `onTabScroll` instead.',
    );
  }

  const size = useSize(customSize);

  const mergedAnimated = useAnimateConfig(prefixCls, animated);

  const mergedIndicator: TabsProps['indicator'] = {
    align: indicator?.align ?? tabs?.indicator?.align,
    size: indicator?.size ?? tabs?.indicator?.size,
  };

  const mergedPlacement: TabPosition | undefined = React.useMemo(() => {
    const placement = tabPlacement ?? undefined;
    const isRTL = direction === 'rtl';
    switch (placement) {
      case 'start':
        return isRTL ? 'right' : 'left';
      case 'end':
        return isRTL ? 'left' : 'right';
      default:
        return placement;
    }
  }, [tabPlacement, direction]);

  // =========== Merged Props for Semantic ===========
  const mergedProps: TabsProps = {
    ...props,
    size,
    tabPlacement: mergedPlacement as TabPlacement,
    items,
  };

  // ========================= Style ==========================
  const contextStyleRoot = useSemanticRootStyle(contextStyle);
  const styleRoot = useSemanticRootStyle(style);

  const [mergedClassNames, mergedStyles] = useMergeSemantic<
    TabsSemanticAllType['classNames'],
    TabsSemanticAllType['styles'],
    TabsProps
  >(
    [contextClassNames, classNames],
    [contextStyles, contextStyleRoot, styles, styleRoot],
    {
      props: mergedProps,
    },
    {
      popup: {
        _default: 'root',
      },
    },
  );

  const [moreOpen, changeMoreOpen] = usePopupState(more?.visible, false, more?.onVisibleChange);
  const moreLayer = useOverlayLayer({ open: moreOpen, zIndex: (more?.overlayStyle?.zIndex ?? mergedStyles.popup?.root?.zIndex) as number | undefined, onEscape: () => changeMoreOpen(false) });
  React.useEffect(() => { if (!items?.length && moreOpen) changeMoreOpen(false); }, [items?.length, moreOpen]);
  return (
    <RcTabs
      ref={tabsRef}
      direction={direction}
      getPopupContainer={getPopupContainer}
      {...restProps}
      items={items}
      className={clsx(
        {
          [`${prefixCls}-large`]: size === 'large',
          [`${prefixCls}-small`]: size === 'small',
          [`${prefixCls}-card`]: ['card', 'editable-card'].includes(type!),
          [`${prefixCls}-editable-card`]: type === 'editable-card',
          [`${prefixCls}-centered`]: centered,
        },
        contextClassName,
        className,
        rootClassName,
        mergedClassNames.root,
        hashId,
        cssVarCls,
        rootCls,
      )}
      classNames={{
        ...mergedClassNames,
        popup: clsx(hashId, cssVarCls, rootCls, mergedClassNames.popup?.root),
      }}
      styles={{
        ...mergedStyles,
        popup: { ...mergedStyles.popup?.root, zIndex: moreLayer.zIndex },
      }}
      style={mergedStyles.root}
      editable={editable}
      more={{
        icon: tabs?.more?.icon ?? tabs?.moreIcon ?? moreIcon ?? <SueIcon icon={Ellipsis} />,
        transitionName: `${rootPrefixCls}-slide-up`,
        ...more,
        visible: moreOpen && moreLayer.allowed,
        onVisibleChange: changeMoreOpen,
        overlayStyle: { ...mergedStyles.popup?.root, ...more?.overlayStyle, zIndex: moreLayer.zIndex },
      }}
      prefixCls={prefixCls}
      animated={mergedAnimated}
      indicator={mergedIndicator}
      destroyOnHidden={destroyOnHidden}
      tabPosition={mergedPlacement}
    />
  );
});

if (process.env.NODE_ENV !== 'production') {
  InternalTabs.displayName = 'Tabs';
}

export default InternalTabs;
