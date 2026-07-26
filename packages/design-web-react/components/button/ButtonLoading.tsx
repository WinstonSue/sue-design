import * as React from 'react';

import type { ButtonProps } from './Button';
import Button from './Button';

function isThenable(value: unknown): value is PromiseLike<unknown> {
  return !!value && typeof (value as PromiseLike<unknown>).then === 'function';
}

export interface ButtonLoadingProps extends Omit<ButtonProps, 'loading' | 'onClick'> {
  onClick?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => unknown;
}

const ButtonLoading: React.FC<ButtonLoadingProps> = (props) => {
  const { onClick, ...rest } = props;
  const [loading, setLoading] = React.useState(false);

  const handleClick: ButtonProps['onClick'] = (event) => {
    if (loading) {
      return;
    }
    const returnValue = onClick?.(event);
    if (!isThenable(returnValue)) {
      return;
    }
    setLoading(true);
    returnValue.then(
      () => setLoading(false),
      () => setLoading(false),
    );
  };

  return <Button {...rest} loading={loading} onClick={handleClick} />;
};

ButtonLoading.displayName = 'SueButtonLoading';

export default ButtonLoading;
