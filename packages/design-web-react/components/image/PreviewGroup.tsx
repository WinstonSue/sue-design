import { SueIcon } from '../_util/icon'
import { ArrowLeftRight, ChevronLeft, ChevronRight, RotateCcw, RotateCw, X, ZoomIn, ZoomOut } from 'lucide-react'
import * as React from 'react';

import RcImage from '@rc-component/image';
import { clsx } from 'clsx';

import type { ImageProps, ImageSemanticAllType } from '.';
import type { MaskType } from '../_util/hooks';
import { useMergeSemantic } from '../_util/hooks/useMergeSemantic';
import type { PreviewGroupProps as RcPreviewGroupProps } from '@rc-component/image/lib/PreviewGroup';
import { useComponentConfig } from '../config-provider/context';
import useCSSVarCls from '../config-provider/hooks/useCSSVarCls';
import useMergedPreviewConfig from './hooks/useMergedPreviewConfig';
import usePreviewConfig from './hooks/usePreviewConfig';
import useStyle from './style';

export const icons = {
  rotateLeft: <SueIcon icon={RotateCcw} />,
  rotateRight: <SueIcon icon={RotateCw} />,
  zoomIn: <SueIcon icon={ZoomIn} />,
  zoomOut: <SueIcon icon={ZoomOut} />,
  close: <SueIcon icon={X} />,
  left: <SueIcon icon={ChevronLeft} />,
  right: <SueIcon icon={ChevronRight} />,
  flipX: <SueIcon icon={ArrowLeftRight} />,
  flipY: <SueIcon icon={ArrowLeftRight} rotate={90} />,
};

type OriginPreviewConfig = Omit<
  NonNullable<Exclude<RcPreviewGroupProps['preview'], boolean>>,
  'maskClosable'
>;

export type GroupPreviewConfig = OriginPreviewConfig & {
  mask?: MaskType;
};

export interface PreviewGroupProps
  extends Omit<RcPreviewGroupProps, 'preview' | 'styles' | 'classNames'> {
  preview?: boolean | GroupPreviewConfig;
  classNames?: ImageSemanticAllType['classNamesAndFn'];
  styles?: ImageSemanticAllType['stylesAndFn'];
}

const InternalPreviewGroup: React.FC<PreviewGroupProps> = ({
  previewPrefixCls: customizePrefixCls,
  preview = true,
  classNames,
  styles,
  ...otherProps
}) => {
  // =============================== MISC ===============================
  // Context
  const {
    getPrefixCls,
    getPopupContainer: getContextPopupContainer,
    direction,
    preview: contextPreview,
    classNames: contextClassNames,
    styles: contextStyles,
  } = useComponentConfig('image');

  const prefixCls = getPrefixCls('image', customizePrefixCls);
  const previewPrefixCls = `${prefixCls}-preview`;

  // ============================== Style ===============================
  const rootCls = useCSSVarCls(prefixCls);
  const [hashId, cssVarCls] = useStyle(prefixCls, rootCls);

  const mergedRootClassName = clsx(hashId, cssVarCls, rootCls);

  // ============================= Preview ==============================
  const previewConfig = usePreviewConfig(preview);
  const contextPreviewConfig = usePreviewConfig(contextPreview);

  // ============================ Semantics =============================

  const memoizedIcons = React.useMemo(
    () => ({
      ...icons,
      left: direction === 'rtl' ? <SueIcon icon={ChevronRight} /> : <SueIcon icon={ChevronLeft} />,
      right: direction === 'rtl' ? <SueIcon icon={ChevronLeft} /> : <SueIcon icon={ChevronRight} />,
    }),
    [direction],
  );

  const [mergedPreview] = useMergedPreviewConfig(
    // Preview config
    previewConfig,
    contextPreviewConfig,

    // MISC
    prefixCls,
    mergedRootClassName,
    getContextPopupContainer,
    icons,
  );

  const { mask: mergedMask, blurClassName } = mergedPreview ?? {};

  // =========== Merged Props for Semantic ===========
  const mergedProps: PreviewGroupProps = {
    ...otherProps,
    preview,
    classNames,
    styles,
  };

  const [mergedClassNames, mergedStyles] = useMergeSemantic(
    [
      contextClassNames,
      classNames,
      {
        popup: {
          mask: clsx(
            {
              [`${prefixCls}-preview-mask-hidden`]: !mergedMask,
            },
            blurClassName,
          ),
        },
      },
    ],
    [contextStyles, styles],
    {
      props: mergedProps as unknown as ImageProps,
    },
    {
      popup: {
        _default: 'root',
      },
    },
  );

  return (
    <RcImage.PreviewGroup
      preview={mergedPreview || false}
      previewPrefixCls={previewPrefixCls}
      icons={memoizedIcons}
      {...otherProps}
      classNames={mergedClassNames}
      styles={mergedStyles}
    />
  );
};

export default InternalPreviewGroup;
