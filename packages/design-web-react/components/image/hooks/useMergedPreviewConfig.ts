import { usePopupState, type useOverlayLayer } from '../../_util/overlayLayer';
import React from 'react';
import { clsx } from 'clsx';

import type { PreviewConfig } from '..';
import { useMergedMask, useZIndex } from '../../_util/hooks';
import type { MaskType } from '../../_util/hooks';
import { getTransitionName } from '../../_util/motion';
import type { GroupPreviewConfig } from '../PreviewGroup';

const useMergedPreviewConfig = <T extends PreviewConfig | GroupPreviewConfig>(
  previewConfig: T | null,
  contextPreviewConfig: T | null,
  prefixCls: string,
  mergedRootClassName: string,
  getContextPopupContainer: PreviewConfig['getContainer'],
  icons: PreviewConfig['icons'],
  defaultCover?: React.ReactNode,
): readonly [(T & { blurClassName?: string; maskClosable?: boolean }) | null, ReturnType<typeof useOverlayLayer>] => {
  const [previewOpen, changePreviewOpen] = usePopupState(previewConfig?.open, false);
  const [zIndex, , layer] = useZIndex('ImagePreview', previewConfig?.zIndex, previewOpen && !!previewConfig, () => { changePreviewOpen(false); (previewConfig?.onOpenChange as any)?.(false, { current: 0 }); });
  layer.session.options.trap = previewConfig?.focusTrap !== false;
  const closingGeneration = layer.session.generation;
  const [mergedPreviewMask, blurClassName, mergedMaskClosable] = useMergedMask(
    previewConfig?.mask as MaskType,
    contextPreviewConfig?.mask as MaskType,
    `${prefixCls}-preview`,
  );

  const config = React.useMemo(() => {
    if (!previewConfig) {
      return previewConfig;
    }
    const {
      cover,
      getContainer,
      closeIcon,
      rootClassName: previewRootClassName,
    } = previewConfig as PreviewConfig;
    const { closeIcon: contextCloseIcon } = contextPreviewConfig ?? {};

    return {
      motionName: getTransitionName(`${prefixCls}-preview`, 'fade'),
      ...previewConfig,
      ...(defaultCover ? { cover: cover ?? defaultCover } : {}),
      icons,
      getContainer: getContainer ?? getContextPopupContainer,
      zIndex,
      focusTrap: false,
      actionsRender: (...args: any[]) => layer.wrapPopup((previewConfig?.actionsRender as any)?.(...args) ?? args[0]),
      imageRender: (...args: any[]) => layer.wrapPopup((previewConfig?.imageRender as any)?.(...args) ?? args[0]),
      open: previewOpen && layer.allowed,
      onOpenChange: (...args: any[]) => { changePreviewOpen(args[0]); (previewConfig?.onOpenChange as any)?.(...args); },
      afterOpenChange: (visible: boolean): void => { if (!visible && (closingGeneration !== layer.session.generation || layer.session.options.open)) return; layer.afterOpenChange(visible, closingGeneration); previewConfig?.afterOpenChange?.(visible); },
      closeIcon: closeIcon ?? contextCloseIcon,
      rootClassName: clsx(mergedRootClassName, previewRootClassName),
      mask: mergedPreviewMask,
      maskClosable: mergedMaskClosable,
      blurClassName: blurClassName.mask,
    };
  }, [
    previewOpen,
    layer.allowed,
    previewConfig,
    contextPreviewConfig,
    prefixCls,
    mergedRootClassName,
    getContextPopupContainer,
    defaultCover,
    icons,
    zIndex,
    mergedPreviewMask,
    mergedMaskClosable,
    blurClassName,
  ]);
  return [config, layer] as const;
};

export default useMergedPreviewConfig;
