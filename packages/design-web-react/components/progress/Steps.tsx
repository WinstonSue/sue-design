import * as React from 'react';
import { clsx } from 'clsx';

import type { ProgressProps, ProgressSemanticAllType } from './progress';
import { getSize } from './utils';

interface ProgressStepsProps extends Omit<ProgressProps, 'classNames' | 'styles'> {
  steps: number;
  strokeColor?: string | string[];
  railColor?: string;
  classNames: NonNullable<ProgressSemanticAllType['classNames']>;
  styles: NonNullable<ProgressSemanticAllType['styles']>;
}

const Steps: React.FC<ProgressStepsProps> = (props) => {
  const {
    classNames,
    styles,
    size,
    steps,
    rounding: customRounding = Math.round,
    percent = 0,
    strokeColor,
    railColor,
    prefixCls,
    children,
  } = props;
  const current = customRounding(steps * (percent / 100));
  const stepWidth = size === 'small' ? 2 : 14;
  const mergedSize = size ?? [stepWidth, 8];
  const [width, height] = getSize(mergedSize, 'step', { steps });
  const unitWidth = width / steps;
  const styledSteps = Array.from<React.ReactNode>({ length: steps });

  for (let i = 0; i < steps; i++) {
    const color = Array.isArray(strokeColor) ? strokeColor[i] : strokeColor;
    styledSteps[i] = (
      <div
        key={i}
        className={clsx(
          `${prefixCls}-steps-item`,
          { [`${prefixCls}-steps-item-active`]: i <= current - 1 },
          classNames.track,
        )}
        style={{
          backgroundColor: i <= current - 1 ? color : railColor,
          width: unitWidth,
          height,
          ...styles.track,
        }}
      />
    );
  }
  return (
    <div className={clsx(`${prefixCls}-steps-body`, classNames.body)} style={styles.body}>
      {styledSteps}
      {children}
    </div>
  );
};

export default Steps;
