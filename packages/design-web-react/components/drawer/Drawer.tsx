import * as React from 'react';
import type { Placement, DrawerProps as RcDrawerProps } from '@rc-component/drawer';
import RcDrawer from '@rc-component/drawer';
import type { CSSMotionProps } from '@rc-component/motion';
import { composeRef, useId } from '@rc-component/util';
import { clsx } from 'clsx';

import ContextIsolator from '../_util/ContextIsolator';
import { useMergedMask, useZIndex } from '../_util/hooks';
import type { MaskType } from '../_util/hooks';
import { useMergeSemantic } from '../_util/hooks/useMergeSemantic';
import { isNumber } from '../_util/is';
import { getTransitionName } from '../_util/motion';
import { devUseWarning } from '../_util/warning';
import { OverlayLayerProvider } from '../_util/overlayLayer';
import { ConfigContext } from '../config-provider';
import { useComponentConfig } from '../config-provider/context';
import { usePanelRef } from '../watermark/context';
import type { DrawerPanelProps } from './DrawerPanel';
import DrawerPanel from './DrawerPanel';
import useStyle from './style';
import type { FocusableConfig, OmitFocusType } from './useFocusable';
import useFocusable from './useFocusable';

const _SizeTypes = ['default', 'large'] as const;

type sizeType = (typeof _SizeTypes)[number];

export interface PushState {
  distance: string | number;
}

export interface DrawerResizableConfig {
  onResize?: (size: number) => void;
  onResizeStart?: () => void;
  onResizeEnd?: () => void;
}

// Drawer diff props: 'open' | 'motion' | 'maskMotion' | 'wrapperClassName'
export interface DrawerProps
  extends Omit<
      RcDrawerProps,
      | 'maskStyle'
      | 'destroyOnClose'
      | 'mask'
      | 'maskClosable'
      | 'resizable'
      | 'classNames'
      | 'styles'
      | 'width'
      | 'height'
      | OmitFocusType
    >,
    Omit<DrawerPanelProps, 'prefixCls' | 'ariaId'> {
  size?: sizeType | number | string;
  /** @deprecated Use `size` */
  width?: string | number;
  /** @deprecated Use `size` */
  height?: string | number;
  resizable?: boolean | DrawerResizableConfig;
  open?: boolean;
  afterOpenChange?: (open: boolean) => void;
  /**
   * @since 5.25.0
   */
  destroyOnHidden?: boolean;
  mask?: MaskType;
  focusable?: FocusableConfig;
}

const DEFAULT_PUSH_STATE: PushState = { distance: 180 };

const DEFAULT_SIZE = 378;

const MOTION_CONFIG: CSSMotionProps = {
  motionAppear: true,
  motionEnter: true,
  motionLeave: true,
  motionDeadline: 500,
} as const;

const Drawer: React.FC<DrawerProps> & {
  _InternalPanelDoNotUseOrYouWillBeFired: typeof PurePanel;
} = (props) => {
  const {
    rootClassName,
    size,
    width,
    height,
    defaultSize = DEFAULT_SIZE,
    mask: drawerMask,
    push = DEFAULT_PUSH_STATE,
    open,
    afterOpenChange,
    onClose,
    prefixCls: customizePrefixCls,
    getContainer: customizeGetContainer,
    panelRef = null,
    style,
    className,
    resizable,
    'aria-labelledby': ariaLabelledby,

    // Focus
    focusable,

    destroyOnHidden,
    ...rest
  } = props;

  const id = useId();
  const ariaId = rest.title ? id : undefined;

  const {
    getPopupContainer,
    getPrefixCls,
    direction,
    className: contextClassName,
    style: contextStyle,
    classNames: contextClassNames,
    styles: contextStyles,
    mask: contextMask,
    focusable: contextFocusable,
  } = useComponentConfig('drawer');

  const prefixCls = getPrefixCls('drawer', customizePrefixCls);

  const [hashId, cssVarCls] = useStyle(prefixCls);

  const getContainer =
    // 有可能为 false，所以不能直接判断
    customizeGetContainer === undefined && getPopupContainer
      ? () => getPopupContainer(document.body)
      : customizeGetContainer;

  // ============================ Size ============================
  const drawerSize = React.useMemo<string | number | undefined>(() => {
    const mergedSize = size ?? (props.placement === 'top' || props.placement === 'bottom' ? height : width);
    if (mergedSize === undefined) {
      return undefined;
    }
    if (isNumber(mergedSize)) {
      return mergedSize;
    }

    if (mergedSize === 'large') {
      return 736;
    }

    if (mergedSize === 'default') {
      return DEFAULT_SIZE;
    }

    if (typeof mergedSize === 'string') {
      if (/^\d+(\.\d+)?$/.test(mergedSize)) {
        return Number(mergedSize);
      }
      return mergedSize;
    }

    return undefined;
  }, [size, width, height, props.placement]);

  // =========================== Motion ===========================
  const maskMotion: CSSMotionProps = {
    motionName: getTransitionName(prefixCls, 'mask-motion'),
    ...MOTION_CONFIG,
  };

  const panelMotion: RcDrawerProps['motion'] = (motionPlacement) => ({
    motionName: getTransitionName(prefixCls, `panel-motion-${motionPlacement}`),
    ...MOTION_CONFIG,
  });

  // ============================ Refs ============================
  // Select `ant-drawer-content` by `panelRef`
  const innerPanelRef = usePanelRef();
  const mergedPanelRef = composeRef(panelRef, innerPanelRef, (node: HTMLDivElement | null) => { if (node) contextZIndex.element = node; }) as React.Ref<HTMLDivElement>;

  // =========================== zIndex ===========================
  const [zIndex, contextZIndex, layer] = useZIndex('Drawer', rest.zIndex, !!open, event => { if (props.keyboard !== false) onClose?.(event as any); });
  const closingGeneration = contextZIndex.generation;

  // ============================ Mask ============================
  const [mergedMask, maskBlurClassName, mergedMaskClosable] = useMergedMask(
    drawerMask,
    contextMask,
    prefixCls,
  );

  // ========================== Focusable =========================
  const mergedFocusable = useFocusable(
    { ...contextFocusable, ...focusable },
    getContainer !== false && mergedMask,
  );

  // =========================== Render ===========================
  const { classNames, styles, rootStyle } = rest;
  const mergedProps: DrawerProps = {
    ...props,
    zIndex,
    panelRef,
    mask: mergedMask,
    defaultSize,
    push,
    focusable: mergedFocusable,
  };

  const [mergedClassNames, mergedStyles] = useMergeSemantic(
    [contextClassNames, classNames],
    [contextStyles, styles],
    {
      props: mergedProps,
    },
  );

  const drawerClassName = clsx(
    {
      'no-mask': !mergedMask,
      [`${prefixCls}-rtl`]: direction === 'rtl',
    },
    rootClassName,
    hashId,
    cssVarCls,
    mergedClassNames.root,
  );

  // ========================== Warning ===========================
  if (process.env.NODE_ENV !== 'production') {
    const warning = devUseWarning('Drawer');

    if (getContainer !== undefined && props.style?.position === 'absolute') {
      warning(
        false,
        'breaking',
        '`style` is replaced by `rootStyle` in v5. Please check that `position: absolute` is necessary.',
      );
    }
  }

  contextZIndex.options.trap = mergedFocusable.trap;
  contextZIndex.options.restore = mergedFocusable.focusTriggerAfterClose;
  return (
    <ContextIsolator form space>
      <OverlayLayerProvider session={contextZIndex}>
        <RcDrawer
          prefixCls={prefixCls}
          onClose={onClose}
          maskMotion={maskMotion}
          motion={panelMotion}
          {...rest}
          classNames={{
            mask: clsx(mergedClassNames.mask, maskBlurClassName.mask),
            section: mergedClassNames.section,
            wrapper: mergedClassNames.wrapper,
            dragger: mergedClassNames.dragger,
          }}
          styles={{
            mask: mergedStyles.mask,
            section: mergedStyles.section,
            wrapper: mergedStyles.wrapper,
            dragger: mergedStyles.dragger,
          }}
          open={open && layer.allowed}
          mask={mergedMask}
          maskClosable={mergedMaskClosable}
          push={push}
          size={drawerSize}
          defaultSize={defaultSize}
          style={{ ...contextStyle, ...style }}
          rootStyle={{ ...rootStyle, ...mergedStyles.root }}
          className={clsx(contextClassName, className)}
          rootClassName={drawerClassName}
          getContainer={getContainer}
          afterOpenChange={visible => { if (!visible && (closingGeneration !== contextZIndex.generation || contextZIndex.options.open)) return; layer.afterOpenChange(visible, closingGeneration); afterOpenChange?.(visible); }}
          panelRef={mergedPanelRef}
          zIndex={zIndex}
          {...(resizable ? { resizable } : {})}
          aria-labelledby={ariaLabelledby ?? ariaId}
          destroyOnHidden={destroyOnHidden}
          // Focusable
          focusTriggerAfterClose={false}
          focusTrap={false}
        >
          <DrawerPanel
            prefixCls={prefixCls}
            size={size}
            {...rest}
            ariaId={ariaId}
            onClose={onClose}
          />
        </RcDrawer>
      </OverlayLayerProvider>
    </ContextIsolator>
  );
};

interface PurePanelInterface {
  prefixCls?: string;
  style?: React.CSSProperties;
  className?: string;
  placement?: Placement;
}

/** @private Internal Component. Do not use in your production. */
const PurePanel: React.FC<Omit<DrawerPanelProps, 'prefixCls'> & PurePanelInterface> = (props) => {
  const {
    prefixCls: customizePrefixCls,
    style,
    className,
    placement = 'right',
    ...restProps
  } = props;
  const { getPrefixCls } = React.useContext(ConfigContext);

  const prefixCls = getPrefixCls('drawer', customizePrefixCls);

  const [hashId, cssVarCls] = useStyle(prefixCls);

  const cls = clsx(
    prefixCls,
    `${prefixCls}-pure`,
    `${prefixCls}-${placement}`,
    hashId,
    cssVarCls,
    className,
  );

  return (
    <div className={cls} style={style}>
      <DrawerPanel prefixCls={prefixCls} {...restProps} />
    </div>
  );
};

Drawer._InternalPanelDoNotUseOrYouWillBeFired = PurePanel;

if (process.env.NODE_ENV !== 'production') {
  Drawer.displayName = 'Drawer';
}

export default Drawer;
