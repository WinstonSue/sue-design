import * as React from 'react';
import CheckCircleFilled from '@ant-design/icons/CheckCircleFilled';
import CloseCircleFilled from '@ant-design/icons/CloseCircleFilled';
import CloseOutlined from '@ant-design/icons/CloseOutlined';
import ExclamationCircleFilled from '@ant-design/icons/ExclamationCircleFilled';
import InfoCircleFilled from '@ant-design/icons/InfoCircleFilled';
import LoadingOutlined from '@ant-design/icons/LoadingOutlined';
import { Notification as RcNotification } from '@rc-component/notification';
import type { NotificationProps as RcNotificationProps } from '@rc-component/notification';
import { clsx } from 'clsx';

import { pickClosable, useClosable } from '../_util/hooks';
import { useMergeSemantic } from '../_util/hooks/useMergeSemantic';
import type { GenerateSemantic } from '../_util/hooks/useMergeSemantic/semanticType';
import { isPlainObject, isReactRenderable } from '../_util/is';
import { ConfigContext } from '../config-provider';
import { useComponentConfig } from '../config-provider/context';
import useCSSVarCls from '../config-provider/hooks/useCSSVarCls';
import type { IconType, NotificationSemanticType } from './interface';
import useStyle, { PurePanelStyle } from './style';

export type AnchorSemanticAllType = GenerateSemantic<NotificationSemanticType, PurePanelProps>;

export const TypeIcon = {
  info: <InfoCircleFilled />,
  success: <CheckCircleFilled />,
  error: <CloseCircleFilled />,
  warning: <ExclamationCircleFilled />,
  loading: <LoadingOutlined />,
};

export function getCloseIcon(prefixCls: string, closeIcon?: React.ReactNode): React.ReactNode {
  if (closeIcon === null || closeIcon === false) {
    return null;
  }
  return closeIcon || <CloseOutlined className={`${prefixCls}-close-icon`} />;
}

export interface PurePanelProps
  extends Omit<
    RcNotificationProps,
    'prefixCls' | 'classNames' | 'styles' | 'title' | 'description' | 'icon' | 'actions' | 'role'
  > {
  prefixCls?: string;
  icon?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  type?: IconType;
  role?: 'alert' | 'status';
  classNames?: AnchorSemanticAllType['classNamesAndFn'];
  styles?: AnchorSemanticAllType['stylesAndFn'];
  closeIcon?: React.ReactNode;
}

/** @private Internal Component. Do not use in your production. */
const PurePanel: React.FC<PurePanelProps> = (props) => {
  const {
    prefixCls: staticPrefixCls,
    icon,
    type,
    title,
    description,
    actions,
    closeIcon: _closeIcon,
    className: notificationClassName,
    style,
    styles,
    classNames: notificationClassNames,
    closable,
    role,
    ...restProps
  } = props;

  const {
    getPrefixCls,
    className: contextClassName,
    style: contextStyle,
    classNames: contextClassNames,
    styles: contextStyles,
  } = useComponentConfig('notification');

  const [mergedClassNames, mergedStyles] = useMergeSemantic(
    [contextClassNames as PurePanelProps['classNames'], notificationClassNames],
    [contextStyles as PurePanelProps['styles'], styles],
    { props },
  );

  const { notification: notificationContext } = React.useContext(ConfigContext);

  const hasTitle = isReactRenderable(title);
  const prefixCls = staticPrefixCls || getPrefixCls('notification');
  const noticePrefixCls = `${prefixCls}-notice`;
  const iconNode = icon || (type ? TypeIcon[type] : null);
  const typeIconCls = !icon && type ? `${noticePrefixCls}-icon-${type}` : undefined;
  const { root: rootClassName, ...contentClassNames } = mergedClassNames;
  const { root: rootStyle, ...contentStyles } = mergedStyles;

  const rootCls = useCSSVarCls(prefixCls);
  const [hashId, cssVarCls] = useStyle(prefixCls, rootCls);
  const [rawClosable, mergedCloseIcon, , ariaProps] = useClosable(
    pickClosable(props),
    pickClosable(notificationContext),
    {
      closable: true,
      closeIcon: <CloseOutlined className={`${prefixCls}-close-icon`} />,
      closeIconRender: (icon) => getCloseIcon(prefixCls, icon),
    },
  );

  const mergedClosable = rawClosable
    ? {
        onClose: isPlainObject(closable) ? closable?.onClose : undefined,
        closeIcon: mergedCloseIcon,
        ...ariaProps,
      }
    : false;

  return (
    <div
      className={clsx(
        `${noticePrefixCls}-pure-panel`,
        hashId,
        notificationClassName,
        cssVarCls,
        rootCls,
        rootClassName,
      )}
      style={rootStyle}
    >
      <PurePanelStyle prefixCls={prefixCls} />
      <RcNotification
        style={{ ...contextStyle, ...style }}
        {...restProps}
        prefixCls={prefixCls}
        duration={null}
        closable={mergedClosable}
        className={contextClassName}
        title={hasTitle ? title : null}
        description={description}
        icon={iconNode}
        actions={actions}
        role={role}
        classNames={{
          ...contentClassNames,
          icon: clsx(typeIconCls, contentClassNames.icon),
        }}
        styles={contentStyles}
      />
    </div>
  );
};

export default PurePanel;
