import { SueIcon } from '../_util/icon'
import { Search as SearchIcon } from '@lucide/vue'
import type { SlotsType } from 'vue'
import type { VueNode } from '../_util/type'
import { defineComponent } from 'vue'
import Input from '../input/Input'

export interface TransferSearchProps extends
  /* @vue-ignore */
  TransferSearchEmitsProps {
  prefixCls?: string
  placeholder?: string
  value?: string
  disabled?: boolean
}

export interface TransferSearchEmits {
  change: (e: Event) => void
  clear: () => void
}

export interface TransferSearchEmitsProps {
  onChange?: TransferSearchEmits['change']
  onClear?: TransferSearchEmits['clear']
}

export interface TransferSearchSlots {
  prefix?: () => VueNode
}

const Search = defineComponent<
  TransferSearchProps,
  TransferSearchEmits,
  string,
  SlotsType<TransferSearchSlots>
>(
  (props, { emit, slots }) => {
    const handleChange = (e: Event) => {
      emit('change', e)
      const target = e?.target as HTMLInputElement | null
      if (!target?.value) {
        emit('clear')
      }
    }

    return () => (
      <Input
        placeholder={props.placeholder || ''}
        class={props.prefixCls}
        value={props.value}
        onChange={handleChange}
        disabled={props.disabled}
        allowClear
        prefix={slots?.prefix?.() ?? <SueIcon icon={SearchIcon} />}
      />
    )
  },
  {
    name: 'SueTransferSearch',
    inheritAttrs: false,
  },
)

export default Search
