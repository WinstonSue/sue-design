import type { PickerLocale } from '../generatePicker'

import CalendarLocale from '../core/locale/cs_CZ'
import TimePickerLocale from '../../time-picker/locale/cs_CZ'

// Merge into a locale object
const locale: PickerLocale = {
  lang: {
    placeholder: 'Vybrat datum',
    rangePlaceholder: ['Od', 'Do'],
    ...CalendarLocale,
  },
  timePickerLocale: {
    ...TimePickerLocale,
  },
}

// All settings at:

export default locale
