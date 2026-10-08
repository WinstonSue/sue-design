export const isTooltipOpen = () => {
  const tooltipEle = document.querySelector('.sue-tooltip');
  return tooltipEle && !tooltipEle.classList.contains('sue-tooltip-hidden');
};
