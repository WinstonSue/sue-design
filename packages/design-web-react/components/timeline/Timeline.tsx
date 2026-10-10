import * as React from 'react';
import { UnstableContext } from '@rc-component/steps';
import { clsx } from 'clsx';

import { useMergeSemantic } from '../_util/hooks/useMergeSemantic';
import type { GenerateSemantic } from '../_util/hooks/useMergeSemantic/semanticType';
import { isNonNullable, isNumber } from '../_util/is';
import type { GetProp, GetProps, LiteralUnion } from '../_util/type';
import { useComponentConfig } from '../config-provider/context';
import Steps from './steps';
import type { StepsProps, StepsSemanticType } from './steps';
import { InternalContext } from './steps/context';
import { genCssVar } from '../theme/util/genStyleUtils';
import useStyle from './style';
import useItems from './useItems';

const stepInternalContext = {
  rootComponent: 'ol',
  itemComponent: 'li',
};

export type ItemPlacement = 'start' | 'end';

export type TimelineMode = ItemPlacement | 'alternate' | 'left' | 'right';

type Color = 'blue' | 'red' | 'green' | 'gray';

export interface TimelineItemType {
  color?: LiteralUnion<Color>;
  className?: string;
  style?: React.CSSProperties;
  classNames?: GetProp<StepsProps, 'items'>[number]['classNames'];
  styles?: GetProp<StepsProps, 'items'>[number]['styles'];

  // Design
  placement?: ItemPlacement;
  loading?: boolean;

  // Data
  key?: React.Key;
  title?: React.ReactNode;
  content?: React.ReactNode;

  // Icon
  icon?: React.ReactNode;
}

export type TimelineSemanticType = {
  classNames?: Omit<StepsSemanticType['classNames'], 'itemSubtitle'>;
  styles?: Omit<StepsSemanticType['styles'], 'itemSubtitle'>;
};

export type TimelineSemanticAllType = GenerateSemantic<TimelineSemanticType, TimelineProps>;

export interface TimelineProps {
  // Style
  prefixCls?: string;
  className?: string;
  style?: React.CSSProperties;
  classNames?: TimelineSemanticAllType['classNamesAndFn'];
  styles?: TimelineSemanticAllType['stylesAndFn'];
  rootClassName?: string;

  // Design
  variant?: StepsProps['variant'];
  mode?: TimelineMode;
  orientation?: 'horizontal' | 'vertical';
  titleSpan?: string | number;

  // Data
  items?: TimelineItemType[];
  reverse?: boolean;
}

const Timeline: React.FC<TimelineProps> = (props) => {
  const {
    getPrefixCls,
    direction,
    className: contextClassName,
    style: contextStyle,
    classNames: contextClassNames,
    styles: contextStyles,
  } = useComponentConfig('timeline');

  const {
    prefixCls: customizePrefixCls,

    // Style
    className,
    style,
    classNames,
    styles,

    // Design
    variant = 'outlined',
    mode,
    orientation = 'vertical',
    titleSpan,

    // Data
    items,
    reverse,

    ...restProps
  } = props;

  // ===================== MISC =======================
  const rootPrefixCls = getPrefixCls();
  const prefixCls = getPrefixCls('timeline', customizePrefixCls);

  // ==================== Styles ======================
  // This will be duplicated with Steps's hashId & cssVarCls when they have same token
  // But this is safe to keep here since web will do nothing
  const [hashId, cssVarCls] = useStyle(prefixCls);

  const [varName] = genCssVar(rootPrefixCls, 'timeline');

  const stepsClassNames = React.useMemo<StepsProps['classNames']>(
    () => ({
      item: `${prefixCls}-item`,
      itemTitle: `${prefixCls}-item-title`,
      itemIcon: `${prefixCls}-item-icon`,
      itemContent: `${prefixCls}-item-content`,
      itemRail: `${prefixCls}-item-rail`,
      itemWrapper: `${prefixCls}-item-wrapper`,
      itemSection: `${prefixCls}-item-section`,
      itemHeader: `${prefixCls}-item-header`,
    }),
    [prefixCls],
  );

  // ===================== Mode =======================
  const mergedMode = React.useMemo(() => {
    if (mode === 'left') {
      return 'start';
    }
    if (mode === 'right') {
      return 'end';
    }
    const modeList: (string | undefined)[] = ['alternate', 'start', 'end'];
    return (modeList.includes(mode) ? mode : 'start') as TimelineMode;
  }, [mode]);

  // ===================== Data =======================
  const rawItems = useItems(rootPrefixCls, prefixCls, mergedMode, items);

  const mergedItems = React.useMemo(
    () => (reverse ? [...rawItems].reverse() : rawItems),
    [reverse, rawItems],
  );

  // =========== Merged Props for Semantic ===========
  const mergedProps: TimelineProps = {
    ...props,
    variant,
    mode: mergedMode,
    orientation,
    items: mergedItems,
  };

  const [mergedClassNames, mergedStyles] = useMergeSemantic(
    [stepsClassNames, contextClassNames, classNames],
    [contextStyles, styles],
    {
      props: mergedProps,
    },
  );

  const stepContext = React.useMemo<GetProps<typeof UnstableContext>>(
    () => ({ railFollowPrevStatus: reverse }),
    [reverse],
  );

  // ==================== Design ======================
  const layoutAlternate = React.useMemo(
    () =>
      mergedMode === 'alternate' ||
      (orientation === 'vertical' && mergedItems.some((item) => item.title)),
    [mergedItems, mergedMode, orientation],
  );

  // ==================== Render ======================
  const stepStyle: React.CSSProperties & Record<`--${string}`, string | number> = { ...contextStyle, ...style };

  if (isNonNullable(titleSpan) && mergedMode !== 'alternate') {
    if (isNumber(titleSpan)) {
      stepStyle[varName('head-span')] = titleSpan;
    } else {
      stepStyle[varName('head-span-ptg')] = titleSpan;
    }
  }

  return (
    <InternalContext.Provider value={stepInternalContext}>
      <UnstableContext.Provider value={stepContext}>
        <Steps
          {...restProps}
          // Style
          className={clsx(prefixCls, contextClassName, className, hashId, cssVarCls, {
            [`${prefixCls}-${orientation}`]: orientation === 'horizontal',
            [`${prefixCls}-layout-alternate`]: layoutAlternate,
            [`${prefixCls}-rtl`]: direction === 'rtl',
          })}
          style={stepStyle}
          classNames={mergedClassNames}
          styles={mergedStyles}
          // Design
          variant={variant}
          orientation={orientation}
          // Layout
          type="dot"
          items={mergedItems}
          current={mergedItems.length - 1}
        />
      </UnstableContext.Provider>
    </InternalContext.Provider>
  );
};

if (process.env.NODE_ENV !== 'production') {
  Timeline.displayName = 'Timeline';
}

export default Timeline;
