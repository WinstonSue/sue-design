import type { PickerLocale } from '../generatePicker'

import CalendarLocale from '../core/locale/ro_RO'
import TimePickerLocale from '../../time-picker/locale/ro_RO'

// Merge into a locale object
const locale: PickerLocale = {
  lang: {
    placeholder: 'Selectează data',
    rangePlaceholder: ['Data start', 'Data sfârșit'],
    ...CalendarLocale,
  },
  timePickerLocale: {
    ...TimePickerLocale,
  },
}

// All settings at:

export default locale
