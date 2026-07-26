import * as React from 'react';
import type { BaseSelectRef } from '@rc-component/select';
import { omit, toArray } from '@rc-component/util';
import { clsx } from 'clsx';

import { useMergeSemantic } from '../_util/hooks/useMergeSemantic';
import type { GenerateSemantic } from '../_util/hooks/useMergeSemantic/semanticType';
import type { InputStatus } from '../_util/statusUtils';
import { devUseWarning } from '../_util/warning';
import type { ConfigConsumerProps } from '../config-provider';
import { ConfigContext } from '../config-provider';
import type {
  BaseOptionType,
  DefaultOptionType,
  InternalSelectProps,
  RefSelectProps,
  SearchConfig,
  SelectProps,
  SelectSemanticAllType,
} from '../select';
import Select from '../select';

export type AutoCompleteSemanticType = {
  classNames?: {
    root?: string;
    prefix?: string;
    input?: string;
    placeholder?: string;
    content?: string;
    popup?: NonNullable<SelectSemanticAllType['classNames']>['popup'];
  };
  styles?: {
    root?: React.CSSProperties;
    prefix?: React.CSSProperties;
    input?: React.CSSProperties;
    placeholder?: React.CSSProperties;
    content?: React.CSSProperties;
    popup?: NonNullable<SelectSemanticAllType['styles']>['popup'];
  };
};

export type AutoCompleteSemanticAllType = GenerateSemantic<
  AutoCompleteSemanticType,
  AutoCompleteProps
>;

export interface AutoCompleteProps<
  ValueType = any,
  OptionType extends BaseOptionType | DefaultOptionType = DefaultOptionType,
> extends Omit<
    InternalSelectProps<ValueType, OptionType>,
    | 'loading'
    | 'mode'
    | 'optionLabelProp'
    | 'labelInValue'
    | 'styles'
    | 'classNames'
    | 'showSearch'
    | 'optionFilterProp'
    | 'filterSort'
  > {
  status?: InputStatus;
  popupMatchSelectWidth?: boolean | number;
  classNames?: AutoCompleteSemanticAllType['classNamesAndFn'];
  styles?: AutoCompleteSemanticAllType['stylesAndFn'];
  popupRender?: (menu: React.ReactElement) => React.ReactElement;
  onOpenChange?: (visible: boolean) => void;
  showSearch?:
    | boolean
    | Pick<
        SearchConfig<OptionType> & { searchIcon?: React.ReactNode },
        'filterOption' | 'onSearch' | 'searchIcon'
      >;
}

function isSelectOptionOrSelectOptGroup(child: any): boolean {
  return child?.type && (child.type.isSelectOption || child.type.isSelectOptGroup);
}

const AutoComplete: React.ForwardRefRenderFunction<RefSelectProps, AutoCompleteProps> = (
  props,
  ref,
) => {
  const {
    prefixCls: customizePrefixCls,
    className,
    style,
    children,
    rootClassName,
    popupRender,
    onOpenChange,
    styles,
    classNames,
    popupMatchSelectWidth,
  } = props;
  const childNodes: React.ReactElement[] = toArray(children);

  // ============================= Input =============================
  let customizeInput: React.ReactElement | undefined;

  if (
    childNodes.length === 1 &&
    React.isValidElement(childNodes[0]) &&
    !isSelectOptionOrSelectOptGroup(childNodes[0])
  ) {
    [customizeInput] = childNodes;
  }

  const getInputElement = customizeInput ? (): React.ReactElement => customizeInput! : undefined;

  // ============================ Options ============================
  let optionChildren: React.ReactNode | undefined;

  if (childNodes.length && isSelectOptionOrSelectOptGroup(childNodes[0])) {
    optionChildren = children;
  }

  // ====================== Warning ======================
  if (process.env.NODE_ENV !== 'production') {
    const warning = devUseWarning('AutoComplete');

    warning(
      !customizeInput || !('size' in props),
      'usage',
      'You need to control style self instead of setting `size` when using customize input.',
    );
  }

  const { getPrefixCls } = React.useContext<ConfigConsumerProps>(ConfigContext);

  const prefixCls = getPrefixCls('select', customizePrefixCls);

  // =========== Merged Props for Semantic ===========
  const mergedProps: AutoCompleteProps = {
    ...props,
    popupRender,
    onOpenChange,
    popupMatchSelectWidth,
  };

  // ========================= Style ==========================
  const [mergedClassNames, mergedStyles] = useMergeSemantic(
    [classNames],
    [styles],
    {
      props: mergedProps,
    },
    {
      popup: {
        _default: 'root',
      },
    },
  );

  const finalClassNames = React.useMemo(
    () => ({
      root: clsx(`${prefixCls}-auto-complete`, className, rootClassName, mergedClassNames.root, {
        [`${prefixCls}-customize`]: customizeInput,
      }),
      prefix: mergedClassNames.prefix,
      input: mergedClassNames.input,
      placeholder: mergedClassNames.placeholder,
      content: mergedClassNames.content,
      popup: {
        root: mergedClassNames.popup.root,
        list: mergedClassNames.popup.list,
        listItem: mergedClassNames.popup.listItem,
      },
    }),
    [prefixCls, className, rootClassName, mergedClassNames, customizeInput],
  );

  const finalStyles = React.useMemo(
    () => ({
      root: { ...mergedStyles.root, ...style },
      input: mergedStyles.input,
      prefix: mergedStyles.prefix,
      placeholder: mergedStyles.placeholder,
      content: mergedStyles.content,
      popup: {
        root: mergedStyles.popup.root,
        list: mergedStyles.popup.list,
        listItem: mergedStyles.popup.listItem,
      },
    }),
    [mergedStyles, style],
  );

  return (
    <Select
      ref={ref}
      suffixIcon={null}
      {...omit(props, ['rootClassName'])}
      prefixCls={prefixCls}
      classNames={finalClassNames}
      styles={finalStyles}
      mode={Select.SECRET_COMBOBOX_MODE_DO_NOT_USE as SelectProps['mode']}
      popupRender={popupRender}
      onOpenChange={onOpenChange}
      popupMatchSelectWidth={popupMatchSelectWidth}
      {...{
        // Internal api
        getInputElement,
      }}
    >
      {optionChildren}
    </Select>
  );
};

const RefAutoComplete = React.forwardRef<RefSelectProps, AutoCompleteProps>(
  AutoComplete,
) as unknown as (<
  ValueType = any,
  OptionType extends BaseOptionType | DefaultOptionType = DefaultOptionType,
>(
  props: React.PropsWithChildren<AutoCompleteProps<ValueType, OptionType>> &
    React.RefAttributes<BaseSelectRef>,
) => React.ReactElement) & {
  displayName?: string;
};

if (process.env.NODE_ENV !== 'production') {
  RefAutoComplete.displayName = 'AutoComplete';
}

export default RefAutoComplete;
