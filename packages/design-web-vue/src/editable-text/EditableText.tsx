import type { SlotsType } from 'vue'
import type { BlockProps, EditableTextBaseEmits, EditableTextSlots } from './interface'
import { omit } from 'es-toolkit'
import { computed, defineComponent, watchEffect } from 'vue'
import { devUseWarning, isDev } from '../_util/warning'

import Base from './Base'

export type EditableTextBaseEmitsProps = {
  [K in keyof EditableTextBaseEmits as `on${Capitalize<string & K>}`]?: EditableTextBaseEmits[K]
}

const TITLE_ELE_LIST = [1, 2, 3, 4, 5, 6] as const

export interface EditableTextProps extends BlockProps,
  /* @vue-ignore */
  EditableTextBaseEmitsProps {
  level?: (typeof TITLE_ELE_LIST)[number]
}

const EditableText = defineComponent<
  EditableTextProps,
  EditableTextBaseEmits,
  string,
  SlotsType<EditableTextSlots>
>(
  (props, { slots, attrs, emit }) => {
    const level = computed(() => props.level)

    if (isDev) {
      const warning = devUseWarning('EditableText')
      watchEffect(() => {
        warning(
          level.value === undefined || TITLE_ELE_LIST.includes(level.value as any),
          'usage',
          'EditableText only accept `1 | 2 | 3 | 4 | 5 | 6` as `level` value.',
        )
      })
    }

    const component = computed(() => {
      if (level.value === undefined)
        return 'span'
      return TITLE_ELE_LIST.includes(level.value as any) ? `h${level.value}` : 'span'
    })

    const listeners = {
      'onClick': (e: MouseEvent) => emit('click', e),
      'onCopy': (e?: MouseEvent) => emit('copy', e as any),
      'onExpand': (expanded: boolean, e: MouseEvent) => emit('expand', expanded, e),
      'onEditStart': () => emit('edit:start'),
      'onEditChange': (val: string) => emit('edit:change', val),
      'onEditCancel': () => emit('edit:cancel'),
      'onEditEnd': () => emit('edit:end'),
      'onUpdate:expanded': (val: boolean) => emit('update:expanded', val),
      'onUpdate:editing': (val: boolean) => emit('update:editing', val),
    }

    return () => {
      const restAttrs = omit(attrs as any, [
        'onClick',
        'onCopy',
        'onExpand',
        'onEditStart',
        'onEditChange',
        'onEditCancel',
        'onEditEnd',
        'onUpdate:expanded',
        'onUpdate:editing',
      ])
      const restProps = omit(props, ['level', 'component']) as Record<string, any>
      return (
        <Base
          {...(restAttrs as any)}
          {...restProps}
          component={component.value as any}
          v-slots={slots}
          {...listeners}
        />
      )
    }
  },
  {
    name: 'SueEditableText',
    inheritAttrs: false,
  },
)

export default EditableText
