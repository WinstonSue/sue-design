import type { PickerLocale } from '../generatePicker'

import CalendarLocale from '../core/locale/ms_MY'
import TimePickerLocale from '../../time-picker/locale/ms_MY'

// Merge into a locale object
const locale: PickerLocale = {
  lang: {
    placeholder: 'Pilih tarikh',
    rangePlaceholder: ['Tarikh mula', 'Tarikh akhir'],
    ...CalendarLocale,
  },
  timePickerLocale: {
    ...TimePickerLocale,
  },
}

// All settings at:

export default locale
