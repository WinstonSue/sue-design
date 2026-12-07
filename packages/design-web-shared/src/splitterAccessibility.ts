export interface SplitterDraggerInfo {
  index: number;
  value: number;
  min: number;
  max: number;
}

export type SplitterDraggerAccessibility = (info: SplitterDraggerInfo) => {
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-valuetext'?: string;
} | undefined;

export interface SplitterLocale {
  resizePanel: string;
  collapsePanel: string;
  expandPanel: string;
}

function finiteOr(value: number | undefined, fallback: number) {
  return value !== undefined && Number.isFinite(value) ? value : fallback;
}

export function getSplitterPanelRange(
  index: number, sizes: number[], minSizes: number[], maxSizes: number[],
) {
  const value = finiteOr(sizes[index], 0);
  // Pixel constraints are unresolved before the container is first measured.
  const available = 1 - sizes.slice(0, index).reduce((sum, size) => sum + finiteOr(size, 0), 0);
  const measuredPair = sizes[index] + sizes[index + 1];
  const hasPercentSizes = Math.abs(sizes.reduce((sum, size) => sum + size, 0) - 1) < 0.000001;
  const pairSize = hasPercentSizes ? measuredPair : available;
  const min = Math.max(finiteOr(minSizes[index], 0), pairSize - finiteOr(maxSizes[index + 1], 1), 0);
  const max = Math.min(finiteOr(maxSizes[index], 1), pairSize - finiteOr(minSizes[index + 1], 0), 1);

  return {
    index,
    value: Math.round(value * 100),
    min: Math.round(Math.min(min, value) * 100),
    max: Math.round(Math.max(max, value) * 100),
  };
}

export function getSplitterKeyDirection(key: string, vertical: boolean) {
  if (key === (vertical ? 'ArrowUp' : 'ArrowLeft')) return -1;
  if (key === (vertical ? 'ArrowDown' : 'ArrowRight')) return 1;
  return 0;
}

export function getSplitterResizeLabel(index: number, locale: Partial<SplitterLocale>) {
  return (locale.resizePanel ?? 'Resize panel {index}').replace('{index}', String(index + 1));
}

export function getSplitterCollapseLabel(
  index: number, type: 'start' | 'end', reverse: boolean, sizes: number[],
  locale: Partial<SplitterLocale>,
) {
  const side = (type === 'start') !== reverse ? index : index + 1;
  const other = side === index ? index + 1 : index;
  const expanding = sizes[other] === 0;
  const template = expanding
    ? locale.expandPanel ?? 'Expand panel {index}'
    : locale.collapsePanel ?? 'Collapse panel {index}';
  return template.replace('{index}', String((expanding ? other : side) + 1));
}

export function restoreSplitterCollapseFocus(
  origin: HTMLElement, next: HTMLElement | null | undefined, separator: HTMLElement | null | undefined,
) {
  if (!origin.isConnected && origin.ownerDocument.activeElement === origin.ownerDocument.body) {
    (next?.getClientRects().length ? next : separator)?.focus();
  }
}
