/** Runtime layering policies; component CSS zIndexPopup tokens are fallback styles. */
export const overlayPolicy = {
  baseToken: 'zIndexPopupBase',
  defaultBase: 1000,
  popup: { baselineOffset: 100, step: 1 },
  scope: { step: 1000, components: ['Modal', 'Drawer', 'ImagePreview', 'Tour', 'FullscreenSpin'] },
  feedback: { step: 1, inherit: true },
  preserveAbsoluteZIndex: true,
  retainLeavingLayers: true,
} as const;
