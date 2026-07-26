import * as React from 'react';
import DownOutlined from '@ant-design/icons/DownOutlined';
import MinusOutlined from '@ant-design/icons/MinusOutlined';
import PlusOutlined from '@ant-design/icons/PlusOutlined';
import UpOutlined from '@ant-design/icons/UpOutlined';
import RcInputNumber from '@rc-component/input-number';
import type {
  InputNumberProps as RcInputNumberProps,
  InputNumberRef as RcInputNumberRef,
  ValueType,
} from '@rc-component/input-number';
import { clsx } from 'clsx';

import { useMergeSemantic, useSemanticRootStyle } from '../_util/hooks/useMergeSemantic';
import type { GenerateSemantic } from '../_util/hooks/useMergeSemantic/semanticType';
import { isPlainObject } from '../_util/is';
import type { InputStatus } from '../_util/statusUtils';
import { getMergedStatus, getStatusClassNames } from '../_util/statusUtils';
import { devUseWarning } from '../_util/warning';
import ConfigProvider from '../config-provider';
import type { Variant } from '../config-provider';
import { useComponentConfig } from '../config-provider/context';
import DisabledContext from '../config-provider/DisabledContext';
import useCSSVarCls from '../config-provider/hooks/useCSSVarCls';
import useSize from '../config-provider/hooks/useSize';
import type { SizeType } from '../config-provider/SizeContext';
import { FormItemInputContext } from '../form/context';
import useVariant from '../form/hooks/useVariants';
import { useCompactItemContext } from '../space/Compact';
import useStyle from './style';

export type InputNumberSemanticType = {
  classNames?: {
    root?: string;
    prefix?: string;
    suffix?: string;
    input?: string;
    actions?: string;
  };
  styles?: {
    root?: React.CSSProperties;
    prefix?: React.CSSProperties;
    suffix?: React.CSSProperties;
    input?: React.CSSProperties;
    actions?: React.CSSProperties;
  };
};

export type InputNumberSemanticAllType = GenerateSemantic<
  InputNumberSemanticType,
  InputNumberProps
>;

export interface InputNumberProps<T extends ValueType = ValueType>
  extends Omit<RcInputNumberProps<T>, 'prefix' | 'size' | 'controls' | 'classNames' | 'styles'> {
  prefixCls?: string;
  rootClassName?: string;
  classNames?: InputNumberSemanticAllType['classNamesAndFn'];
  styles?: InputNumberSemanticAllType['stylesAndFn'];
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  size?: SizeType;
  disabled?: boolean;
  status?: InputStatus;
  controls?:
    | boolean
    | {
        upIcon?: React.ReactNode;
        downIcon?: React.ReactNode;
      };
  /**
   * @since 5.13.0
   * @default "outlined"
   */
  variant?: Variant;
}

type InternalInputNumberProps = InputNumberProps & {
  prefixCls: string;
};

const InternalInputNumber = React.forwardRef<RcInputNumberRef, InternalInputNumberProps>(
  (props, ref) => {
    const inputRef = React.useRef<RcInputNumberRef>(null);

    React.useImperativeHandle(ref, () => inputRef.current!);

    const {
      rootClassName,
      size: customizeSize,
      disabled: customDisabled,
      prefixCls,
      prefix,
      suffix,
      readOnly,
      status,
      controls = true,
      variant: customVariant,
      className,
      style,
      classNames,
      styles,
      mode,
      ...others
    } = props;

    const {
      direction,
      className: contextClassName,
      style: contextStyle,
      styles: contextStyles,
      classNames: contextClassNames,
    } = useComponentConfig('inputNumber');

    // ===================== Disabled =====================
    const disabled = React.useContext(DisabledContext);
    const mergedDisabled = customDisabled ?? disabled;

    // controls && !mergedDisabled && !readOnly;
    const mergedControls = React.useMemo(() => {
      if (!controls || mergedDisabled || readOnly) {
        return false;
      }
      return controls;
    }, [controls, mergedDisabled, readOnly]);

    const { compactSize, compactItemClassnames } = useCompactItemContext(prefixCls, direction);
    let upIcon: React.ReactNode = mode === 'spinner' ? <PlusOutlined /> : <UpOutlined />;
    let downIcon: React.ReactNode = mode === 'spinner' ? <MinusOutlined /> : <DownOutlined />;
    const controlsTemp = typeof mergedControls === 'boolean' ? mergedControls : undefined;

    if (isPlainObject(mergedControls)) {
      upIcon = mergedControls.upIcon || upIcon;
      downIcon = mergedControls.downIcon || downIcon;
    }

    const { hasFeedback, isFormItemInput, feedbackIcon } = React.useContext(FormItemInputContext);

    const mergedSize = useSize((ctx) => customizeSize ?? compactSize ?? ctx);

    const [variant, enableVariantCls] = useVariant('inputNumber', customVariant);

    const suffixNode = (hasFeedback || suffix) && (
      <>
        {suffix}
        {hasFeedback && feedbackIcon}
      </>
    );

    // =========== Merged Props for Semantic ==========
    const mergedProps: InputNumberProps = {
      ...props,
      size: mergedSize,
      disabled: mergedDisabled,
      controls: mergedControls,
    };

    const contextStyleRoot = useSemanticRootStyle(contextStyle);
    const styleRoot = useSemanticRootStyle(style);

    const [mergedClassNames, mergedStyles] = useMergeSemantic<
      InputNumberSemanticAllType['classNames'],
      InputNumberSemanticAllType['styles'],
      InputNumberProps
    >([contextClassNames, classNames], [contextStyles, contextStyleRoot, styles, styleRoot], {
      props: mergedProps,
    });

    return (
      <RcInputNumber
        ref={inputRef}
        mode={mode}
        disabled={mergedDisabled}
        className={clsx(
          className,
          rootClassName,
          mergedClassNames.root,
          contextClassName,
          compactItemClassnames,

          getStatusClassNames(prefixCls, status, hasFeedback),
          {
            [`${prefixCls}-${variant}`]: enableVariantCls,
            [`${prefixCls}-lg`]: mergedSize === 'large',
            [`${prefixCls}-sm`]: mergedSize === 'small',
            [`${prefixCls}-rtl`]: direction === 'rtl',
            [`${prefixCls}-in-form-item`]: isFormItemInput,
            [`${prefixCls}-without-controls`]: !mergedControls,
          },
        )}
        style={mergedStyles.root}
        upHandler={upIcon}
        downHandler={downIcon}
        prefixCls={prefixCls}
        readOnly={readOnly}
        controls={controlsTemp}
        prefix={prefix}
        suffix={suffixNode}
        classNames={mergedClassNames}
        styles={mergedStyles}
        {...others}
      />
    );
  },
);

// ===================================================================
// ==                          InputNumber                          ==
// ===================================================================
const InputNumber = React.forwardRef<RcInputNumberRef, InputNumberProps>((props, ref) => {
  const {
    prefixCls: customizePrefixCls,
    className,
    status: customStatus,
    rootClassName,
    ...rest
  } = props;

  const { getPrefixCls } = useComponentConfig('inputNumber');
  const prefixCls = getPrefixCls('input-number', customizePrefixCls);

  const { status: contextStatus } = React.useContext(FormItemInputContext);
  const mergedStatus = getMergedStatus(contextStatus, customStatus);

  const rootCls = useCSSVarCls(prefixCls);
  const [hashId, cssVarCls] = useStyle(prefixCls, rootCls);

  if (process.env.NODE_ENV !== 'production') {
    const typeWarning = devUseWarning('InputNumber');
    typeWarning(
      !(props.type === 'number' && props.changeOnWheel),
      'usage',
      'When `type=number` is used together with `changeOnWheel`, changeOnWheel may not work properly. Please delete `type=number` if it is not necessary.',
    );
  }

  return (
    <InternalInputNumber
      ref={ref}
      {...rest}
      prefixCls={prefixCls}
      status={mergedStatus}
      className={clsx(cssVarCls, rootCls, hashId, className)}
      rootClassName={rootClassName}
    />
  );
});

const TypedInputNumber = InputNumber as unknown as (<T extends ValueType = ValueType>(
  props: React.PropsWithChildren<InputNumberProps<T>> & React.RefAttributes<RcInputNumberRef>,
) => React.ReactElement) & {
  displayName?: string;
  _InternalPanelDoNotUseOrYouWillBeFired: typeof PureInputNumber;
};

/** @private Internal Component. Do not use in your production. */
const PureInputNumber: React.FC<InputNumberProps> = (props) => (
  <ConfigProvider theme={{ components: { InputNumber: { handleVisible: true } } }}>
    <InputNumber {...props} />
  </ConfigProvider>
);

if (process.env.NODE_ENV !== 'production') {
  InternalInputNumber.displayName = 'InternalInputNumber';
  TypedInputNumber.displayName = 'InputNumber';
}

TypedInputNumber._InternalPanelDoNotUseOrYouWillBeFired = PureInputNumber;

export default TypedInputNumber;
