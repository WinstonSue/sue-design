import type { PickerLocale } from '../generatePicker'

import CalendarLocale from '../core/locale/da_DK'
import TimePickerLocale from '../../time-picker/locale/da_DK'

// Merge into a locale object
const locale: PickerLocale = {
  lang: {
    placeholder: 'Vælg dato',
    rangePlaceholder: ['Startdato', 'Slutdato'],
    ...CalendarLocale,
  },
  timePickerLocale: {
    ...TimePickerLocale,
  },
}

// All settings at:

export default locale
