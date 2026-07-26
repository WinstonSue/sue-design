import * as React from 'react';
import { clsx } from 'clsx';

import { useComponentConfig } from '../config-provider/context';
import type { ParagraphProps } from '../typography/Paragraph';
import Paragraph from '../typography/Paragraph';

export type EditableParagraphProps = ParagraphProps;

const EditableParagraph = React.forwardRef<HTMLElement, EditableParagraphProps>((props, ref) => {
  const { className, style, ...rest } = props;
  const {
    className: contextClassName,
    style: contextStyle,
  } = useComponentConfig('editableText');

  return (
    <Paragraph
      ref={ref}
      className={clsx(contextClassName, className)}
      style={{ ...contextStyle, ...style }}
      {...rest}
    />
  );
});

EditableParagraph.displayName = 'SueEditableParagraph';

export default EditableParagraph;
