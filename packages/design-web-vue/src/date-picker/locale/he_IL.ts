import type { PickerLocale } from '../generatePicker'

import CalendarLocale from '../core/locale/he_IL'
import TimePickerLocale from '../../time-picker/locale/he_IL'

// Merge into a locale object
const locale: PickerLocale = {
  lang: {
    placeholder: 'בחר תאריך',
    rangePlaceholder: ['תאריך התחלה', 'תאריך סיום'],
    ...CalendarLocale,
  },
  timePickerLocale: {
    ...TimePickerLocale,
  },
}

// All settings at:

export default locale
