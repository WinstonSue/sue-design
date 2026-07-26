import type { PickerLocale } from '../generatePicker'

import CalendarLocale from '../core/locale/sk_SK'
import TimePickerLocale from '../../time-picker/locale/sk_SK'

// 统一合并为完整的 Locale
const locale: PickerLocale = {
  lang: {
    placeholder: 'Vybrať dátum',
    rangePlaceholder: ['Od', 'Do'],
    ...CalendarLocale,
  },
  timePickerLocale: {
    ...TimePickerLocale,
  },
}

// All settings at:

export default locale
