import type { PickerLocale } from '../generatePicker'

import CalendarLocale from '../core/locale/mn_MN'
import TimePickerLocale from '../../time-picker/locale/mn_MN'

// Merge into a locale object
const locale: PickerLocale = {
  lang: {
    placeholder: 'Огноо сонгох',
    rangePlaceholder: ['Эхлэх огноо', 'Дуусах огноо'],
    ...CalendarLocale,
  },
  timePickerLocale: {
    ...TimePickerLocale,
  },
}

// All settings at:

export default locale
