import type { Ref } from 'vue'
import type { CellRender, CellRenderInfo, SharedPickerProps } from '../../interface'

export default function useCellRender<DateType extends object = any>(
  cellRender: Ref<SharedPickerProps<DateType>['cellRender'] | undefined>,
  range?: Ref<CellRenderInfo<DateType>['range'] | undefined>,
) {
  const mergedCellRender = (current: string | DateType | number, info: CellRenderInfo<DateType>) => {
    if (cellRender.value) {
      return cellRender.value(current, info)
    }

    return info.originNode
  }

  const onInternalCellRender: CellRender<DateType> = (date, info) =>
    mergedCellRender(date, { ...info, range: range?.value })

  return onInternalCellRender
}
