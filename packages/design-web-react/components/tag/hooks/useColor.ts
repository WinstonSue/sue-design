import * as React from 'react';
import { FastColor } from '@ant-design/fast-color';

import type { TagProps } from '..';
import { isPresetColor, isPresetStatusColor } from '../../_util/colors';

/**
 * Convert color related props to a unified object,
 * which is used to flatten the compatibility requirements.
 */
export default function useColor(
  props: Pick<TagProps, 'color' | 'variant'>,
  contextVariant?: TagProps['variant'],
) {
  const { color, variant } = props;

  return React.useMemo(() => {
    const inverseColor = color?.endsWith('-inverse') && isPresetColor(color)
      ? color.slice(0, -'-inverse'.length)
      : undefined;

    // =================== Variant ===================
    const nextVariant: TagProps['variant'] = variant ?? contextVariant ?? (inverseColor ? 'solid' : 'filled');

    // ==================== Color ====================
    let nextColor = inverseColor ?? color;

    if (nextColor === undefined && nextVariant === 'solid') {
      nextColor = 'default';
    }

    // =============== Preset & Status ===============
    const nextIsPreset = isPresetColor(nextColor);
    const nextIsStatus = isPresetStatusColor(nextColor);

    // ================== Customize ==================
    // When `color` is not preset color,
    // dynamic calculate the color pair.
    const tagStyle: React.CSSProperties = {};

    if (!nextIsPreset && !nextIsStatus && nextColor) {
      if (nextVariant === 'solid') {
        tagStyle.backgroundColor = color;
      } else {
        const hsl = new FastColor(nextColor).toHsl();
        hsl.l = 0.95;
        tagStyle.backgroundColor = new FastColor(hsl).toHexString();
        tagStyle.color = color;

        if (nextVariant === 'outlined') {
          tagStyle.borderColor = color;
        }
      }
    }

    return [nextVariant, nextColor, nextIsPreset, nextIsStatus, tagStyle] as const;
  }, [color, variant, contextVariant]);
}
