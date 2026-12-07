import { getSplitterKeyDirection, restoreSplitterCollapseFocus } from '../../../design-web-shared/src/splitterAccessibility';
import type { SplitterDraggerInfo } from '../../../design-web-shared/src/splitterAccessibility';
import { SueIcon } from '../_util/icon'
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react'
import React, { useRef, useState } from 'react';

import { useEvent, useLayoutEffect } from '@rc-component/util';
import { clsx } from 'clsx';

import { isNumber } from '../_util/is';
import { genCssVar } from '../theme/util/genStyleUtils';
import type { SplitterProps, SplitterSemanticAllType } from './interface';

export type ShowCollapsibleIconMode = boolean | 'auto';

export interface SplitBarProps {
  index: number;
  active: boolean;
  draggerStyle?: NonNullable<SplitterSemanticAllType['styles']>['dragger'];
  draggerClassName?: NonNullable<SplitterSemanticAllType['classNamesNoString']>['dragger'];
  prefixCls: string;
  rootPrefixCls: string;
  resizable: boolean;
  startCollapsible: boolean;
  endCollapsible: boolean;
  draggerIcon?: SplitterProps['draggerIcon'];
  collapsibleIcon?: NonNullable<SplitterProps['collapsible']>['icon'];
  showStartCollapsibleIcon: ShowCollapsibleIconMode;
  showEndCollapsibleIcon: ShowCollapsibleIconMode;
  onDraggerDoubleClick?: (index: number) => void;
  onOffsetStart: (index: number) => void;
  onOffsetUpdate: (index: number, offsetX: number, offsetY: number, lazyEnd?: boolean) => void;
  onOffsetEnd: (lazyEnd?: boolean) => void;
  onCollapse: (index: number, type: 'start' | 'end') => void;
  vertical: boolean;
  draggerRange?: SplitterDraggerInfo;
  draggerLabel?: string;
  draggerLabelledBy?: string;
  draggerValueText?: string;
  controls?: string;
  collapseStartLabel?: string;
  collapseEndLabel?: string;
  onKeyboardResize: (index: number, offset: number) => void;
  ariaNow: number;
  ariaMin: number;
  ariaMax: number;
  lazy?: boolean;
  containerSize: number;
}

const getValidNumber = (num?: number) => {
  return isNumber(num) && Number.isFinite(num) ? Math.round(num) : 0;
};

const DOUBLE_CLICK_TIME_GAP = 300;

const SplitBar: React.FC<SplitBarProps> = (props) => {
  const {
    prefixCls,
    rootPrefixCls,
    vertical,
    index,
    active,
    ariaNow,
    ariaMin,
    ariaMax,
    resizable,
    draggerIcon,
    draggerStyle,
    draggerClassName,
    collapsibleIcon,
    startCollapsible,
    endCollapsible,
    onDraggerDoubleClick,
    onOffsetStart,
    onOffsetUpdate,
    onOffsetEnd,
    onCollapse,
    lazy,
    containerSize,
    showStartCollapsibleIcon,
    showEndCollapsibleIcon,
  } = props;

  const splitBarPrefixCls = `${prefixCls}-bar`;

  const separatorRef = useRef<HTMLDivElement>(null);
  const startControlRef = useRef<HTMLDivElement>(null);
  const endControlRef = useRef<HTMLDivElement>(null);
  const collapsedFrom = useRef<{ element: HTMLDivElement; type: 'start' | 'end' }>();
  useLayoutEffect(() => {
    const pending = collapsedFrom.current;
    if (pending) {
      collapsedFrom.current = undefined;
      restoreSplitterCollapseFocus(
        pending.element,
        (pending.type === 'start' ? endControlRef : startControlRef).current,
        separatorRef.current,
      );
    }
  }, [startCollapsible, endCollapsible]);

  const lastClickTimeRef = useRef<number>(0);
  const [varName] = genCssVar(rootPrefixCls, 'splitter');

  // ======================== Resize ========================
  const [startPos, setStartPos] = useState<[x: number, y: number] | null>(null);
  const [constrainedOffset, setConstrainedOffset] = useState<number>(0);

  const constrainedOffsetX = vertical ? 0 : constrainedOffset;
  const constrainedOffsetY = vertical ? constrainedOffset : 0;

  const onMouseDown: React.MouseEventHandler<HTMLDivElement> = (e) => {
    e.stopPropagation();

    const currentTime = Date.now();
    const timeGap = currentTime - lastClickTimeRef.current;

    if (timeGap > 0 && timeGap < DOUBLE_CLICK_TIME_GAP) {
      // Prevent drag start if it's a double-click action
      return;
    }

    lastClickTimeRef.current = currentTime;

    if (resizable && e.currentTarget) {
      setStartPos([e.pageX, e.pageY]);
      onOffsetStart(index);
    }
  };

  const onTouchStart: React.TouchEventHandler<HTMLDivElement> = (e) => {
    if (resizable && e.touches.length === 1) {
      const touch = e.touches[0];
      setStartPos([touch.pageX, touch.pageY]);
      onOffsetStart(index);
    }
  };

  // Updated constraint calculation
  const getConstrainedOffset = (rawOffset: number) => {
    const currentPos = (containerSize * ariaNow) / 100;
    const newPos = currentPos + rawOffset;

    // Calculate available space
    const minAllowed = Math.max(0, (containerSize * ariaMin) / 100);
    const maxAllowed = Math.min(containerSize, (containerSize * ariaMax) / 100);

    // Constrain new position within bounds
    const clampedPos = Math.max(minAllowed, Math.min(maxAllowed, newPos));
    return clampedPos - currentPos;
  };

  const handleLazyMove = useEvent((offsetX: number, offsetY: number) => {
    const constrainedOffsetValue = getConstrainedOffset(vertical ? offsetY : offsetX);
    setConstrainedOffset(constrainedOffsetValue);
  });

  const handleLazyEnd = useEvent(() => {
    onOffsetUpdate(index, constrainedOffsetX, constrainedOffsetY, true);
    setConstrainedOffset(0);
    onOffsetEnd(true);
  });

  const onCollapseKeyDown = (e: React.KeyboardEvent<HTMLDivElement>, type: 'start' | 'end') => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      collapsedFrom.current = { element: e.currentTarget, type };
      onCollapse(index, type);
    }
  };

  const onDraggerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const direction = getSplitterKeyDirection(e.key, vertical);
    if (!resizable || !containerSize || !direction) {
      return;
    }
    e.preventDefault();
    props.onKeyboardResize(index, direction * (e.shiftKey ? 0.1 : 0.01) * containerSize);
  };

  const getVisibilityClass = (mode: ShowCollapsibleIconMode): string => {
    switch (mode) {
      case true:
        return `${splitBarPrefixCls}-collapse-bar-always-visible`;
      case false:
        return `${splitBarPrefixCls}-collapse-bar-always-hidden`;
      case 'auto':
        return `${splitBarPrefixCls}-collapse-bar-hover-only`;
    }
  };

  useLayoutEffect(() => {
    if (!startPos) {
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      const { pageX, pageY } = e;
      const offsetX = pageX - startPos[0];
      const offsetY = pageY - startPos[1];
      if (lazy) {
        handleLazyMove(offsetX, offsetY);
      } else {
        onOffsetUpdate(index, offsetX, offsetY);
      }
    };

    const onMouseUp = () => {
      if (lazy) {
        handleLazyEnd();
      } else {
        onOffsetEnd();
      }
      setStartPos(null);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        const touch = e.touches[0];
        const offsetX = touch.pageX - startPos[0];
        const offsetY = touch.pageY - startPos[1];
        if (lazy) {
          handleLazyMove(offsetX, offsetY);
        } else {
          onOffsetUpdate(index, offsetX, offsetY);
        }
      }
    };

    const handleTouchEnd = () => {
      if (lazy) {
        handleLazyEnd();
      } else {
        onOffsetEnd();
      }
      setStartPos(null);
    };

    const eventHandlerMap: Partial<Record<keyof WindowEventMap, EventListener>> = {
      mousemove: onMouseMove as EventListener,
      mouseup: onMouseUp,
      touchmove: handleTouchMove as EventListener,
      touchend: handleTouchEnd,
    };

    for (const [event, handler] of Object.entries(eventHandlerMap)) {
      // eslint-disable-next-line react/web-api-no-leaked-event-listener
      window.addEventListener(event, handler);
    }

    return () => {
      for (const [event, handler] of Object.entries(eventHandlerMap)) {
        window.removeEventListener(event, handler);
      }
    };
  }, [startPos, index, lazy]);

  const transformStyle: React.CSSProperties = {
    [varName('bar-preview-offset')]: `${constrainedOffset}px`,
  };

  // ======================== Render ========================
  const [startIcon, endIcon, startCustomize, endCustomize] = React.useMemo(() => {
    let startIcon = null;
    let endIcon = null;
    const startCustomize = collapsibleIcon?.start !== undefined;
    const endCustomize = collapsibleIcon?.end !== undefined;

    if (vertical) {
      startIcon = startCustomize ? collapsibleIcon.start : <SueIcon icon={ChevronUp} />;
      endIcon = endCustomize ? collapsibleIcon.end : <SueIcon icon={ChevronDown} />;
    } else {
      startIcon = startCustomize ? collapsibleIcon.start : <SueIcon icon={ChevronLeft} />;
      endIcon = endCustomize ? collapsibleIcon.end : <SueIcon icon={ChevronRight} />;
    }

    return [startIcon, endIcon, startCustomize, endCustomize];
  }, [collapsibleIcon, vertical]);

  return (
    <div className={splitBarPrefixCls}>
      {lazy && (
        <div
          className={clsx(`${splitBarPrefixCls}-preview`, {
            [`${splitBarPrefixCls}-preview-active`]: !!constrainedOffset,
          })}
          style={transformStyle}
        />
      )}

      <div
        style={draggerStyle?.default}
        className={clsx(
          `${splitBarPrefixCls}-dragger`,
          {
            [`${splitBarPrefixCls}-dragger-disabled`]: !resizable,
            [`${splitBarPrefixCls}-dragger-active`]: active,
            [`${splitBarPrefixCls}-dragger-customize`]: draggerIcon !== undefined,
          },
          draggerClassName?.default,
          active && draggerClassName?.active,
        )}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onKeyDown={onDraggerKeyDown}
        onDoubleClick={() => onDraggerDoubleClick?.(index)}
        tabIndex={resizable ? 0 : -1}
        ref={separatorRef}
        role="separator"
        aria-controls={props.controls}
        aria-label={props.draggerLabelledBy ? undefined : props.draggerLabel}
        aria-labelledby={props.draggerLabelledBy}
        aria-valuetext={props.draggerValueText}
        aria-disabled={!resizable}
        aria-orientation={vertical ? 'horizontal' : 'vertical'}
        aria-valuenow={props.draggerRange?.value ?? getValidNumber(ariaNow)}
        aria-valuemin={props.draggerRange?.min ?? getValidNumber(ariaMin)}
        aria-valuemax={props.draggerRange?.max ?? getValidNumber(ariaMax)}
      >
        {draggerIcon !== undefined ? (
          <div className={clsx(`${splitBarPrefixCls}-dragger-icon`)}>{draggerIcon}</div>
        ) : null}
      </div>

      {/* Start Collapsible */}
      {startCollapsible && (
        <div
          className={clsx(
            `${splitBarPrefixCls}-collapse-bar`,
            `${splitBarPrefixCls}-collapse-bar-start`,
            {
              [`${splitBarPrefixCls}-collapse-bar-customize`]: startCustomize,
            },
            getVisibilityClass(showStartCollapsibleIcon),
          )}
          role="button"
          tabIndex={0}
          ref={startControlRef}
          aria-label={props.collapseStartLabel}
          onClick={() => onCollapse(index, 'start')}
          onKeyDown={(e) => onCollapseKeyDown(e, 'start')}
        >
          <span
            className={clsx(
              `${splitBarPrefixCls}-collapse-icon`,
              `${splitBarPrefixCls}-collapse-start`,
            )}
          >
            {startIcon}
          </span>
        </div>
      )}

      {/* End Collapsible */}
      {endCollapsible && (
        <div
          className={clsx(
            `${splitBarPrefixCls}-collapse-bar`,
            `${splitBarPrefixCls}-collapse-bar-end`,
            {
              [`${splitBarPrefixCls}-collapse-bar-customize`]: endCustomize,
            },
            getVisibilityClass(showEndCollapsibleIcon),
          )}
          role="button"
          tabIndex={0}
          ref={endControlRef}
          aria-label={props.collapseEndLabel}
          onClick={() => onCollapse(index, 'end')}
          onKeyDown={(e) => onCollapseKeyDown(e, 'end')}
        >
          <span
            className={clsx(
              `${splitBarPrefixCls}-collapse-icon`,
              `${splitBarPrefixCls}-collapse-end`,
            )}
          >
            {endIcon}
          </span>
        </div>
      )}
    </div>
  );
};

export default SplitBar;
