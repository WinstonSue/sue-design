export function isTooltipOpen() {
  const tooltipEle = document.querySelector('.sue-tooltip')
  if (!tooltipEle) {
    return false
  }

  const ele = tooltipEle as HTMLElement
  if (ele.classList.contains('sue-tooltip-hidden')) {
    return false
  }

  return getComputedStyle(ele).display !== 'none'
}
