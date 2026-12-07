import * as React from 'react';
import { clsx } from 'clsx';
import type { LucideIcon, LucideProps } from 'lucide-react';

export const SUE_ICON_CLS = 'sue-icon';

export interface SueIconProps extends Omit<LucideProps, 'ref'> {
  icon: LucideIcon;
  spin?: boolean;
  rotate?: number;
  filled?: boolean;
}

export const SueIcon = React.forwardRef<SVGSVGElement, SueIconProps>((props, ref) => {
  const {
    icon: Icon,
    spin,
    rotate,
    filled,
    className,
    style,
    size,
    color = 'currentColor',
    strokeWidth,
    absoluteStrokeWidth,
    'aria-hidden': ariaHidden,
    'aria-label': ariaLabel,
    role,
    ...rest
  } = props;

  const classes = clsx(SUE_ICON_CLS, spin && `${SUE_ICON_CLS}-spin`, className);
  const cssSize = typeof size === 'string' && /^\d+(?:\.\d+)?$/.test(size.trim()) ? Number(size) : size;
  const mergedStyle: React.CSSProperties = {
    // Presentation attributes alone lose to the shared Lucide 1em reset.
    ...(cssSize != null ? { width: cssSize, height: cssSize } : undefined),
    ...style,
    ...(rotate != null ? { transform: `rotate(${rotate}deg)` } : undefined),
  };
  const decorative = ariaLabel == null && role !== 'img';

  return (
    <Icon
      ref={ref}
      className={classes}
      style={mergedStyle}
      size={size ?? '1em'}
      color={color}
      strokeWidth={filled ? 0 : (strokeWidth ?? 2)}
      absoluteStrokeWidth={absoluteStrokeWidth}
      fill={filled ? 'currentColor' : 'none'}
      role={role ?? (decorative ? undefined : 'img')}
      aria-hidden={ariaHidden ?? decorative}
      aria-label={ariaLabel}
      {...rest}
    />
  );
});

if (process.env.NODE_ENV !== 'production') {
  SueIcon.displayName = 'SueIcon';
}
