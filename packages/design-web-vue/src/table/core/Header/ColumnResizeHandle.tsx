import { clsx } from '../../../_util/core'
import { defineComponent, onBeforeUnmount, ref } from 'vue'
import { useInjectTableContext } from '../context/TableContext'
import {
  COLUMN_RESIZE_STEP,
  COLUMN_RESIZE_STEP_LARGE,
  clampColumnWidth,
  readNumericWidth,
  measureColumnResizeState,
} from '../columnResize'

function readSize(node: HTMLElement | null) {
  return node?.offsetWidth || 0
}

const ColumnResizeHandle = defineComponent({
  name: 'TableColumnResizeHandle',
  props: {
    columnId: String,
    width: [Number, String],
    minWidth: Number,
    maxWidth: Number,
    title: String,
  },
  setup(props) {
    const context = useInjectTableContext()
    const dragging = ref(false)
    let listening = false
    let startX = 0
    let startWidth = 0
    let lastWidth = 0
    let changed = false
    let table: HTMLTableElement | null = null
    let previousUserSelect = ''
    let pointerId: number | undefined
    let capture: HTMLElement | null = null

    function cleanup() {
      if (!listening) {
        return
      }
      listening = false
      dragging.value = false
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointercancel', onCancel)
      if (pointerId != null && capture?.hasPointerCapture?.(pointerId)) {
        capture.releasePointerCapture?.(pointerId)
      }
      pointerId = undefined
      capture = null
      document.body.style.userSelect = previousUserSelect
    }

    function finish(emitEnd: boolean) {
      const width = lastWidth
      cleanup()
      if (emitEnd && changed && props.columnId) {
        context.columnResize?.onResizeEnd(props.columnId, width)
      }
    }

    function onMove(event: PointerEvent) {
      if (!listening || !props.columnId || (event.pointerId != null && event.pointerId !== pointerId)) {
        return
      }
      event.preventDefault()
      const delta = event.clientX - startX
      const signed = context.direction === 'rtl' ? -delta : delta
      resizeTo(startWidth + signed)
    }

    function onUp(event: PointerEvent) {
      if (!listening || (event.pointerId != null && event.pointerId !== pointerId)) return
      event.preventDefault()
      finish(true)
    }

    function onCancel(event: PointerEvent) {
      if (event.pointerId == null || event.pointerId === pointerId) finish(false)
    }

    function begin(host: HTMLElement | null) {
      const columnResize = context.columnResize
      if (!columnResize || !props.columnId) {
        return
      }
      table = host?.closest('table') ?? null
      changed = false
      const measured = readSize(host)
      startWidth = measured || columnResize.getWidth?.(props.columnId) || readNumericWidth(props.width)
      lastWidth = clampColumnWidth(startWidth, props)
      startX = 0
    }

    function resizeTo(width: number) {
      const columnResize = context.columnResize
      const next = clampColumnWidth(width, props)
      if (!columnResize || !props.columnId || next === lastWidth) return
      if (!changed && table) {
        const { snapshot, internal } = measureColumnResizeState(table)
        columnResize.onStart(snapshot, internal)
      }
      changed = true
      lastWidth = columnResize.onResize(props.columnId, next)
    }

    function onPointerDown(event: PointerEvent) {
      if (listening || event.isPrimary === false || (event.pointerType === 'mouse' && event.button !== 0)) {
        return
      }
      event.stopPropagation()
      event.preventDefault()
      const handle = event.currentTarget as HTMLElement | null
      begin(handle?.parentElement ?? null)
      startX = event.clientX
      pointerId = event.pointerId
      capture = handle
      if (listening) {
        cleanup()
      }
      listening = true
      dragging.value = true
      previousUserSelect = document.body.style.userSelect
      document.body.style.userSelect = 'none'
      document.addEventListener('pointermove', onMove)
      document.addEventListener('pointerup', onUp)
      document.addEventListener('pointercancel', onCancel)
      handle?.focus({ preventScroll: true })
      if (handle && event.pointerId != null) {
        try {
          handle.setPointerCapture?.(event.pointerId)
        }
        catch {
          // Capture is unavailable when the pointer is already released.
        }
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      event.stopPropagation()
      if (listening) return
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
        return
      }
      event.preventDefault()
      event.stopPropagation()
      const handle = event.currentTarget as HTMLElement | null
      begin(handle?.parentElement ?? null)
      const step = event.shiftKey ? COLUMN_RESIZE_STEP_LARGE : COLUMN_RESIZE_STEP
      let direction = event.key === 'ArrowRight' ? 1 : -1
      if (context.direction === 'rtl') {
        direction = -direction
      }
      if (!props.columnId) {
        return
      }
      resizeTo(startWidth + direction * step)
      if (changed) context.columnResize?.onResizeEnd(props.columnId, lastWidth)
    }

    function stop(event: Event) {
      event.stopPropagation()
      event.preventDefault()
    }

    onBeforeUnmount(() => {
      finish(false)
    })

    return () => {
      const columnResize = context.columnResize
      if (!columnResize || !props.columnId) {
        return null
      }
      const min = typeof props.minWidth === 'number' ? props.minWidth : 40
      const max = typeof props.maxWidth === 'number' ? props.maxWidth : undefined
      const current = columnResize.getWidth?.(props.columnId) || readNumericWidth(props.width) || lastWidth || undefined
      const labelBase = columnResize.label || 'Resize column'
      const label = props.title ? `${labelBase} ${props.title}` : labelBase
      return (
        <span
          class={clsx(`${context.prefixCls}-column-resize-handle`, {
            [`${context.prefixCls}-column-resize-handle-active`]: dragging.value,
          })}
          role="separator"
          aria-orientation="vertical"
          aria-label={label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={current}
          aria-valuetext={typeof current === 'number' ? `${current}px` : undefined}
          tabindex={0}
          onPointerdown={onPointerDown}
          onLostpointercapture={() => { if (listening) finish(false) }}
          onMousedown={stop}
          onTouchstart={stop}
          onClick={stop}
          onKeydown={onKeyDown}
        />
      )
    }
  },
})

export default ColumnResizeHandle
