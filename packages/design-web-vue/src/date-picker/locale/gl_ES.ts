import type { PickerLocale } from '../generatePicker'

import CalendarLocale from '../core/locale/gl_ES'
import TimePickerLocale from '../../time-picker/locale/gl_ES'

// Merge into a locale object
const locale: PickerLocale = {
  lang: {
    placeholder: 'Escolla data',
    rangePlaceholder: ['Data inicial', 'Data final'],
    ...CalendarLocale,
  },
  timePickerLocale: {
    ...TimePickerLocale,
  },
}

// All settings at:

export default locale
