import * as React from 'react';
import { clsx } from 'clsx';

import { useComponentConfig } from '../config-provider/context';
import type { TextProps } from './typography/Text';
import Text from './typography/Text';
import Title from './typography/Title';
import { devUseWarning } from '../_util/warning';

const TITLE_ELE_LIST = [1, 2, 3, 4, 5, 6] as const;

export interface EditableTextProps extends Omit<TextProps, 'ref'> {
  level?: (typeof TITLE_ELE_LIST)[number];
}

const EditableText = React.forwardRef<HTMLElement, EditableTextProps>((props, ref) => {
  const { level, className, style, ...rest } = props;
  const {
    className: contextClassName,
    style: contextStyle,
  } = useComponentConfig('editableText');

  if (process.env.NODE_ENV !== 'production') {
    const warning = devUseWarning('EditableText');
    warning(
      level === undefined || TITLE_ELE_LIST.includes(level as any),
      'usage',
      'EditableText only accept `1 | 2 | 3 | 4 | 5 | 6` as `level` value.',
    );
  }

  const mergedClassName = clsx(contextClassName, className);
  const mergedStyle = { ...contextStyle, ...style };

  if (level !== undefined && level >= 1 && level <= 6) {
    return (
      <Title
        ref={ref}
        level={level as 1 | 2 | 3 | 4 | 5 | 6}
        className={mergedClassName}
        style={mergedStyle}
        {...(rest as any)}
      />
    );
  }

  return (
    <Text ref={ref as React.Ref<HTMLSpanElement>} className={mergedClassName} style={mergedStyle} {...rest} />
  );
});

EditableText.displayName = 'SueEditableText';

export default EditableText;
