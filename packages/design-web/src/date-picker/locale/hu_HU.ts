import type { PickerLocale } from '../generatePicker'

import CalendarLocale from '../core/locale/hu_HU'
import TimePickerLocale from '../../time-picker/locale/hu_HU'

// Merge into a locale object
const locale: PickerLocale = {
  lang: {
    placeholder: 'Válasszon dátumot',
    rangePlaceholder: ['Kezdő dátum', 'Befejezés dátuma'],
    ...CalendarLocale,
  },
  timePickerLocale: {
    ...TimePickerLocale,
  },
}

// All settings at:

export default locale
