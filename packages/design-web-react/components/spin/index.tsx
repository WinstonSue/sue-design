import { createPortal } from 'react-dom';
import { useOverlayLayer } from '../_util/overlayLayer';
import * as React from 'react';
import { clsx } from 'clsx';
import { debounce } from 'throttle-debounce';

import { useMergeSemantic } from '../_util/hooks/useMergeSemantic';
import type { GenerateSemantic } from '../_util/hooks/useMergeSemantic/semanticType';
import { useComponentConfig } from '../config-provider/context';
import useSize from '../config-provider/hooks/useSize';
import type { SizeType } from '../config-provider/SizeContext';
import Indicator from './Indicator';
import useStyle from './style/index';
import usePercent from './usePercent';

export type SpinIndicator = React.ReactElement<HTMLElement>;

const subscribePortal = () => () => {};
const hasPortalDocument = () => typeof document !== 'undefined';
const noServerPortal = () => false;

export type SpinSemanticType = {
  classNames?: {
    root?: string;
    section?: string;
    indicator?: string;
    description?: string;

    container?: string;
  };
  styles?: {
    root?: React.CSSProperties;
    section?: React.CSSProperties;
    indicator?: React.CSSProperties;
    description?: React.CSSProperties;

    container?: React.CSSProperties;
  };
};

export type SpinSemanticAllType = GenerateSemantic<SpinSemanticType, SpinProps>;

export interface SpinProps {
  prefixCls?: string;
  className?: string;
  rootClassName?: string;
  /** Whether Spin is spinning */
  spinning?: boolean;
  style?: React.CSSProperties;
  size?: SizeType;
  /** Customize description content when Spin has children */
  description?: React.ReactNode;
  /** Specifies a delay in milliseconds for loading state (prevent flush) */
  delay?: number;
  /** React node of the spinning indicator */
  indicator?: SpinIndicator;
  children?: React.ReactNode;
  /** Display a backdrop with the `Spin` component */
  fullscreen?: boolean;
  percent?: number | 'auto';
  classNames?: SpinSemanticAllType['classNamesAndFn'];
  styles?: SpinSemanticAllType['stylesAndFn'];
}

export type SpinType = React.FC<SpinProps> & {
  setDefaultIndicator: (indicator: React.ReactNode) => void;
};

// Render indicator
let defaultIndicator: React.ReactNode | undefined;

function shouldDelay(spinning?: boolean, delay?: number): boolean {
  return !!spinning && !!delay && !Number.isNaN(Number(delay));
}

const Spin: SpinType = (props) => {
  const {
    prefixCls: customizePrefixCls,
    spinning: customSpinning = true,
    delay = 0,
    className,
    rootClassName,
    size = 'medium',
    description,
    style,
    children,
    fullscreen = false,
    indicator,
    percent,
    classNames,
    styles,
    ...restProps
  } = props;

  const {
    getPrefixCls,
    direction,
    indicator: contextIndicator,
    className: contextClassName,
    style: contextStyle,
    classNames: contextClassNames,
    styles: contextStyles,
  } = useComponentConfig('spin');

  const prefixCls = getPrefixCls('spin', customizePrefixCls);

  const [hashId, cssVarCls] = useStyle(prefixCls);

  const [spinning, setSpinning] = React.useState<boolean>(
    () => customSpinning && !shouldDelay(customSpinning, delay),
  );

  const mergedPercent = usePercent(spinning, percent);

  React.useEffect(() => {
    if (customSpinning) {
      const showSpinning = debounce(delay, () => {
        setSpinning(true);
      });
      showSpinning();
      return () => {
        showSpinning?.cancel?.();
      };
    }

    setSpinning(false);
  }, [delay, customSpinning]);

  // ======================= Size ======================
  const mergedSize = useSize((ctx) => size ?? ctx);

  // ======================= Description ======================
  const mergedDescription = description;

  // =============== Merged Props for Semantic ================
  const mergedProps: SpinProps = {
    ...props,
    size: mergedSize,
    spinning,
    description: mergedDescription,
    fullscreen,
    children,
    percent: mergedPercent,
  };

  // ========================= Style ==========================
  const [mergedClassNames, mergedStyles] = useMergeSemantic(
    [contextClassNames, classNames],
    [contextStyles, styles],
    {
      props: mergedProps,
    },
  );
  const portalReady = React.useSyncExternalStore(subscribePortal, hasPortalDocument, noServerPortal);
  const layer = useOverlayLayer({ open: fullscreen && spinning && portalReady, kind: 'scope', zIndex: (style?.zIndex ?? contextStyle?.zIndex ?? mergedStyles.root?.zIndex) as number | undefined });

  // ======================= Indicator ========================
  const mergedIndicator = indicator ?? contextIndicator ?? defaultIndicator;

  // ========================= Render =========================
  const hasChildren = typeof children !== 'undefined';
  const isNested = hasChildren || fullscreen;

  const indicatorNode = (
    <>
      <Indicator
        className={clsx(mergedClassNames.indicator)}
        style={mergedStyles.indicator}
        prefixCls={prefixCls}
        indicator={mergedIndicator}
        percent={mergedPercent}
      />
      {mergedDescription && (
        <div
          className={clsx(`${prefixCls}-description`, mergedClassNames.description)}
          style={mergedStyles.description}
        >
          {mergedDescription}
        </div>
      )}
    </>
  );

  const node = (
    <div
      className={clsx(
        prefixCls,
        {
          [`${prefixCls}-sm`]: mergedSize === 'small',
          [`${prefixCls}-lg`]: mergedSize === 'large',
          [`${prefixCls}-spinning`]: spinning,
          [`${prefixCls}-rtl`]: direction === 'rtl',
          [`${prefixCls}-fullscreen`]: fullscreen,
        },
        rootClassName,
        mergedClassNames.root,
        !isNested && [`${prefixCls}-section`, mergedClassNames.section],
        contextClassName,
        className,
        hashId,
        cssVarCls,
      )}
      style={{
        ...mergedStyles.root,
        ...(!isNested ? mergedStyles.section : {}),
        ...contextStyle,
        ...style,
        ...(fullscreen ? { zIndex: layer.zIndex } : {}),
      }}
      aria-live="polite"
      aria-busy={spinning}
      {...restProps}
    >
      {/* Indicator */}
      {spinning &&
        (isNested ? (
          <div
            className={clsx(`${prefixCls}-section`, mergedClassNames.section)}
            style={mergedStyles.section}
          >
            {indicatorNode}
          </div>
        ) : (
          indicatorNode
        ))}

      {/* Children */}
      {hasChildren && (
        <div
          className={clsx(`${prefixCls}-container`, mergedClassNames.container)}
          style={mergedStyles.container}
        >
          {children}
        </div>
      )}
    </div>
  );
  return fullscreen ? portalReady ? layer.wrap(createPortal(node, document.body)) : null : node;
};

Spin.setDefaultIndicator = (indicator: React.ReactNode) => {
  defaultIndicator = indicator;
};

if (process.env.NODE_ENV !== 'production') {
  Spin.displayName = 'Spin';
}

export default Spin;
