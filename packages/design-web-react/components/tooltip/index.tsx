import * as React from 'react';
import RcTooltip from '@rc-component/tooltip';
import type { TooltipProps as RcTooltipProps, TooltipRef as RcTooltipRef } from '@rc-component/tooltip/lib/Tooltip';
import type { BuildInPlacements } from '@rc-component/trigger';
import { useControlledState } from '@rc-component/util';
import { clsx } from 'clsx';

import type { PresetColorType } from '../_util/colors';
import ContextIsolator from '../_util/ContextIsolator';
import type { RenderFunction } from '../_util/getRenderPropValue';
import { useZIndex } from '../_util/hooks';
import { useMergeSemantic } from '../_util/hooks/useMergeSemantic';
import type { GenerateSemantic } from '../_util/hooks/useMergeSemantic/semanticType';
import { isFunction } from '../_util/is';
import { getTransitionName } from '../_util/motion';
import type { AdjustOverflow, PlacementsConfig } from '../_util/placements';
import getPlacements from '../_util/placements';
import { cloneElement, isFragment } from '../_util/reactNode';
import type { LiteralUnion } from '../_util/type';
import { useComponentConfig } from '../config-provider/context';
import useCSSVarCls from '../config-provider/hooks/useCSSVarCls';
import TableMeasureRowContext from '../table/TableMeasureRowContext';
import { useToken } from '../theme/internal';
import useMergedArrow from './hook/useMergedArrow';
import PurePanel from './PurePanel';
import useStyle from './style';
import UniqueProvider from './UniqueProvider';
import { parseColor } from './util';

type Placements = NonNullable<RcTooltipProps['builtinPlacements']>;

export type { AdjustOverflow, PlacementsConfig };

export interface TooltipRef {
  forceAlign: VoidFunction;
  /** Wrapped dom element. Not promise valid if child not support ref */
  nativeElement: HTMLElement;
  /** Popup dom element */
  popupElement: HTMLDivElement;
}

export type TooltipPlacement =
  | 'top'
  | 'left'
  | 'right'
  | 'bottom'
  | 'topLeft'
  | 'topRight'
  | 'bottomLeft'
  | 'bottomRight'
  | 'leftTop'
  | 'leftBottom'
  | 'rightTop'
  | 'rightBottom';

// https://github.com/react-component/tooltip
// https://github.com/yiminghe/dom-align
export interface TooltipAlignConfig {
  points?: [string, string];
  offset?: [number | string, number | string];
  targetOffset?: [number | string, number | string];
  overflow?: { adjustX: boolean; adjustY: boolean };
  useCssRight?: boolean;
  useCssBottom?: boolean;
  useCssTransform?: boolean;
}
// remove this after RcTooltip switch visible to open.
interface LegacyTooltipProps
  extends Partial<
    Omit<
      RcTooltipProps,
      | 'children'
      | 'visible'
      | 'defaultVisible'
      | 'onVisibleChange'
      | 'afterVisibleChange'
      | 'destroyTooltipOnHide'
      | 'classNames'
      | 'styles'
    >
  > {
  open?: RcTooltipProps['visible'];
  defaultOpen?: RcTooltipProps['defaultVisible'];
  onOpenChange?: RcTooltipProps['onVisibleChange'];
  afterOpenChange?: RcTooltipProps['afterVisibleChange'];
}

export type TooltipSemanticType = {
  classNames?: {
    root?: string;
    container?: string;
    arrow?: string;
  };
  styles?: {
    root?: React.CSSProperties;
    container?: React.CSSProperties;
    arrow?: React.CSSProperties;
  };
};

export type TooltipSemanticAllType = GenerateSemantic<TooltipSemanticType, TooltipProps>;

export interface AbstractTooltipProps extends LegacyTooltipProps {
  style?: React.CSSProperties;
  className?: string;
  rootClassName?: string;
  color?: LiteralUnion<PresetColorType>;
  placement?: TooltipPlacement;
  builtinPlacements?: Placements;
  openClassName?: string;
  arrow?: boolean | { pointAtCenter?: boolean };
  autoAdjustOverflow?: boolean | AdjustOverflow;
  getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
  children?: React.ReactNode;

  /**
   * @since 5.25.0
   */
  destroyOnHidden?: boolean;
  /** @deprecated Please use `classNames.root` instead */
  overlayClassName?: string;
  /** @deprecated Please use `styles.root` instead */
  overlayStyle?: React.CSSProperties;
  /** @deprecated Please use `styles.container` instead */
  overlayInnerStyle?: React.CSSProperties;
}

export interface TooltipProps extends AbstractTooltipProps {
  title?: React.ReactNode | RenderFunction;
  overlay?: React.ReactNode | RenderFunction;
  classNames?: TooltipSemanticAllType['classNamesAndFn'];
  styles?: TooltipSemanticAllType['stylesAndFn'];
}

interface InternalTooltipProps extends TooltipProps {
  /**
   * @internal
   * Internal props type with hidden properties
   */
  'data-popover-inject'?: boolean;
}

const InternalTooltip = React.forwardRef<TooltipRef, InternalTooltipProps>((props, ref) => {
  const {
    prefixCls: customizePrefixCls,
    openClassName,
    getTooltipContainer,
    color,

    children,
    afterOpenChange,
    arrow: tooltipArrow,
    destroyOnHidden,
    title,
    overlay,
    trigger,
    builtinPlacements,
    autoAdjustOverflow = true,
    motion,
    getPopupContainer,
    placement = 'top',
    mouseEnterDelay = 0.1,
    mouseLeaveDelay = 0.1,

    rootClassName,

    styles,
    classNames,
    onOpenChange,

    ...restProps
  } = props;

  const [, token] = useToken();

  const injectFromPopover = props['data-popover-inject'];

  const {
    getPopupContainer: getContextPopupContainer,
    getPrefixCls,
    direction,
    ...semanticConfig
  } = useComponentConfig('tooltip');

  // When injected from Popover/Popconfirm, skip tooltip-specific semantic config
  // to prevent ConfigProvider tooltip config from leaking into those components
  const {
    className: contextClassName,
    style: contextStyle,
    classNames: contextClassNames,
    styles: contextStyles,
    arrow: contextArrow,
    trigger: contextTrigger,
  }: Partial<typeof semanticConfig> = injectFromPopover ? {} : semanticConfig;

  const mergedArrow = useMergedArrow(tooltipArrow, contextArrow);
  const mergedShowArrow = mergedArrow.show;
  const mergedTrigger = trigger || contextTrigger || 'hover';
  const mergedGetPopupContainer = getPopupContainer || getContextPopupContainer;
  const mergedDestroyOnHidden = !!destroyOnHidden;
  const inTableMeasureRow = React.useContext(TableMeasureRowContext);

  // ============================== Ref ===============================
  const tooltipRef = React.useRef<RcTooltipRef>(null);

  const forceAlign = () => {
    tooltipRef.current?.forceAlign();
  };

  React.useImperativeHandle(ref, () => ({
    forceAlign,
    nativeElement: tooltipRef.current?.nativeElement!,
    popupElement: tooltipRef.current?.popupElement!,
  }));

  // ============================== Open ==============================
  const [open, setOpen] = useControlledState(props.defaultOpen ?? false, props.open);

  const noTitle = !title && !overlay && title !== 0; // overlay for old version compatibility

  const onInternalOpenChange = (vis: boolean): void => {
    if (vis) layer.session.setSuspended(false);
    setOpen(noTitle ? false : vis);
    if (!noTitle && onOpenChange) {
      onOpenChange(vis);
    }
  };

  const tooltipPlacements = React.useMemo<BuildInPlacements>(() => {
    return (
      builtinPlacements ||
      getPlacements({
        arrowPointAtCenter: mergedArrow?.pointAtCenter ?? false,
        autoAdjustOverflow,
        arrowWidth: mergedShowArrow ? token.sizePopupArrow : 0,
        borderRadius: token.borderRadius,
        offset: token.marginXXS,
        visibleFirst: true,
      })
    );
  }, [mergedArrow, builtinPlacements, token, mergedShowArrow, autoAdjustOverflow]);

  const memoOverlay = React.useMemo<TooltipProps['overlay']>(() => {
    if (title === 0) {
      return title;
    }
    return overlay || title || '';
  }, [overlay, title]);

  const memoOverlayWrapper = (
    <ContextIsolator space form>
      {isFunction(memoOverlay) ? memoOverlay() : memoOverlay}
    </ContextIsolator>
  );

  // =========== Merged Props for Semantic ===========
  const mergedProps: TooltipProps = {
    ...props,
    trigger: mergedTrigger,
    builtinPlacements: tooltipPlacements,
    getPopupContainer: mergedGetPopupContainer,
    destroyOnHidden: mergedDestroyOnHidden,
  };

  const [mergedClassNames, mergedStyles] = useMergeSemantic(
    [contextClassNames, classNames],
    [contextStyles, styles],
    {
      props: mergedProps,
    },
  );

  const prefixCls = getPrefixCls('tooltip', customizePrefixCls);

  const rootPrefixCls = getPrefixCls();

  let tempOpen = open;
  // Hide tooltip when there is no title or in table measure row
  if ((!('open' in props) && noTitle) || inTableMeasureRow) {
    tempOpen = false;
  }

  // ============================= Render =============================
  const child =
    React.isValidElement(children) && !isFragment(children) ? children : <span>{children}</span>;
  const childProps = child.props;
  const childCls =
    !childProps.className || typeof childProps.className === 'string'
      ? clsx(childProps.className, openClassName || `${prefixCls}-open`)
      : childProps.className;

  // Style
  const rootCls = useCSSVarCls(prefixCls);
  const [hashId, cssVarCls] = useStyle(prefixCls, rootCls, !injectFromPopover);

  // Color
  const colorInfo = parseColor(rootPrefixCls, prefixCls, color);
  const arrowContentStyle = colorInfo.arrowStyle;

  const themeCls = clsx(rootCls, hashId, cssVarCls);

  const rootClassNames = clsx(
    { [`${prefixCls}-rtl`]: direction === 'rtl' },
    colorInfo.className,
    rootClassName,
    themeCls,
    contextClassName,
    mergedClassNames.root,
  );

  // ============================ zIndex ============================
  const [zIndex, contextZIndex, layer] = useZIndex('Tooltip', restProps.zIndex ?? mergedStyles.root?.zIndex as number, !!tempOpen, () => onInternalOpenChange(false));
  const closingGeneration = contextZIndex.generation;

  const containerStyle: React.CSSProperties = {
    ...mergedStyles.container,
    ...colorInfo.overlayStyle,
  };

  const content = (
    <RcTooltip
      unique
      {...restProps}
      zIndex={zIndex}
      showArrow={mergedShowArrow}
      placement={placement}
      mouseEnterDelay={mouseEnterDelay}
      mouseLeaveDelay={mouseLeaveDelay}
      prefixCls={prefixCls}
      classNames={{
        root: rootClassNames,
        container: mergedClassNames.container,
        arrow: mergedClassNames.arrow,
        uniqueContainer: clsx(themeCls, mergedClassNames.container),
      }}
      styles={{
        root: {
          ...arrowContentStyle,
          ...mergedStyles.root,
          ...contextStyle,
        },
        container: containerStyle,
        uniqueContainer: containerStyle,
        arrow: mergedStyles.arrow,
      }}
      ref={tooltipRef}
      overlay={layer.wrapPopup(memoOverlayWrapper)}
      visible={tempOpen && layer.allowed}
      onVisibleChange={onInternalOpenChange}
      afterVisibleChange={visible => { if (!visible && (closingGeneration !== contextZIndex.generation || contextZIndex.options.open)) return; layer.afterOpenChange(visible, closingGeneration); afterOpenChange?.(visible); }}
      arrowContent={<span className={`${prefixCls}-arrow-content`} />}
      motion={{
        motionName: getTransitionName(
          rootPrefixCls,
          'zoom-big-fast',
          typeof motion?.motionName === 'string' ? motion?.motionName : undefined,
        ),
        motionDeadline: 1000,
      }}
      trigger={mergedTrigger}
      builtinPlacements={tooltipPlacements}
      getTooltipContainer={mergedGetPopupContainer}
      destroyOnHidden={mergedDestroyOnHidden}
    >
      {tempOpen ? cloneElement(child, { className: childCls }) : child}
    </RcTooltip>
  );

  return content;
});

type CompoundedComponent = typeof InternalTooltip & {
  _InternalPanelDoNotUseOrYouWillBeFired: typeof PurePanel;
  UniqueProvider: typeof UniqueProvider;
};

const Tooltip = InternalTooltip as CompoundedComponent;

if (process.env.NODE_ENV !== 'production') {
  Tooltip.displayName = 'Tooltip';
}

Tooltip._InternalPanelDoNotUseOrYouWillBeFired = PurePanel;
Tooltip.UniqueProvider = UniqueProvider;

export default Tooltip;
