import * as React from 'react';

import type { SizeType } from '../config-provider/SizeContext';
import Space from '../space';
import type { ButtonProps } from './Button';
import Button from './Button';

export type ButtonGroupConfirmSize = SizeType | 'default';

export type ButtonGroupConfirmButtonProps = Omit<ButtonProps, 'loading' | 'onClick'>;

export interface ButtonGroupConfirmProps {
  onConfirm?: () => unknown;
  onCancel?: () => void;
  confirmText?: string;
  cancelText?: string;
  size?: ButtonGroupConfirmSize;
  confirmProps?: ButtonGroupConfirmButtonProps;
  cancelProps?: ButtonProps;
  className?: string;
  style?: React.CSSProperties;
}

function normalizeSize(size?: ButtonGroupConfirmSize): SizeType {
  return size === 'default' ? undefined : size;
}

function isThenable(value: unknown): value is PromiseLike<unknown> {
  return !!value && typeof (value as PromiseLike<unknown>).then === 'function';
}

const ButtonGroupConfirm: React.FC<ButtonGroupConfirmProps> = (props) => {
  const {
    onConfirm,
    onCancel,
    confirmText = '确定',
    cancelText = '取消',
    size = 'default',
    confirmProps,
    cancelProps,
    className,
    style,
  } = props;

  const inheritedSize = normalizeSize(size);
  const [confirmLoading, setConfirmLoading] = React.useState(false);

  const handleCancel = () => {
    if (confirmLoading) {
      return;
    }
    onCancel?.();
  };

  const handleConfirm = () => {
    if (confirmLoading) {
      return;
    }
    const returnValue = onConfirm?.();
    if (!isThenable(returnValue)) {
      return;
    }
    setConfirmLoading(true);
    returnValue.then(
      () => setConfirmLoading(false),
      () => setConfirmLoading(false),
    );
  };

  const {
    onClick: _ignoredCancelOnClick,
    ...restCancelProps
  } = cancelProps ?? {};
  const {
    loading: _ignoredConfirmLoading,
    onClick: _ignoredConfirmOnClick,
    ...restConfirmProps
  } = (confirmProps ?? {}) as ButtonGroupConfirmButtonProps & Pick<ButtonProps, 'loading' | 'onClick'>;

  return (
    <Space size={8} className={className} style={style}>
      <Button
        size={inheritedSize}
        {...restCancelProps}
        disabled={confirmLoading || restCancelProps.disabled}
        onClick={handleCancel}
      >
        {cancelText}
      </Button>
      <Button
        type="primary"
        size={inheritedSize}
        {...restConfirmProps}
        loading={confirmLoading}
        onClick={handleConfirm}
      >
        {confirmText}
      </Button>
    </Space>
  );
};

ButtonGroupConfirm.displayName = 'SueButtonGroupConfirm';

export default ButtonGroupConfirm;
