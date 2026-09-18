import type { CSSProperties, FunctionalComponent } from 'vue'
import type { LucideProps } from '@lucide/vue'
import { clsx } from './core'

export const SUE_ICON_CLS = 'sue-icon'

export interface SueIconProps extends /* @vue-ignore */ Omit<LucideProps, 'ref'> {
  icon: FunctionalComponent<LucideProps>
  spin?: boolean
  rotate?: number
  filled?: boolean
  class?: any
  style?: CSSProperties
}

export const SueIcon: FunctionalComponent<SueIconProps> = (props, { attrs }) => {
  const Icon = props.icon
  const filled = props.filled
  const {
    class: _class,
    style: _style,
    role,
    'aria-label': ariaLabel,
    'aria-hidden': ariaHidden,
    ...restAttrs
  } = attrs
  const decorative = ariaLabel == null && role !== 'img'
  const className = clsx(
    SUE_ICON_CLS,
    props.spin && `${SUE_ICON_CLS}-spin`,
    _class,
    props.class,
  )
  const style: CSSProperties = {
    ...(typeof _style === 'object' && _style ? _style as CSSProperties : {}),
    ...(props.style ?? {}),
    ...(props.rotate != null ? { transform: `rotate(${props.rotate}deg)` } : {}),
  }

  return (
    <Icon
      {...restAttrs}
      class={className}
      style={style}
      size={props.size ?? '1em'}
      color={props.color ?? 'currentColor'}
      stroke-width={filled ? 0 : (props.strokeWidth ?? props['stroke-width'] ?? 2)}
      fill={filled ? 'currentColor' : 'none'}
      role={role ?? (decorative ? undefined : 'img')}
      aria-hidden={ariaHidden ?? decorative}
      aria-label={ariaLabel}
    />
  )
}

SueIcon.displayName = 'SueIcon'
SueIcon.inheritAttrs = false
SueIcon.props = ['icon', 'spin', 'rotate', 'filled', 'size', 'color', 'strokeWidth', 'class', 'style']
