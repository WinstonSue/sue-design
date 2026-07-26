export function isTooltipOpen() {
  const tooltipEle = document.querySelector('.yc-tooltip')
  if (!tooltipEle) {
    return false
  }

  const ele = tooltipEle as HTMLElement
  if (ele.classList.contains('yc-tooltip-hidden')) {
    return false
  }

  return getComputedStyle(ele).display !== 'none'
}
