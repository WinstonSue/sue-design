import type { PickerLocale } from '../generatePicker'

import CalendarLocale from '../core/locale/kmr_IQ'
import TimePickerLocale from '../../time-picker/locale/kmr_IQ'

// Merge into a locale object
const locale: PickerLocale = {
  lang: {
    placeholder: 'Dîrok hilbijêre',
    rangePlaceholder: ['Dîroka destpêkê', 'Dîroka dawîn'],
    ...CalendarLocale,
  },
  timePickerLocale: {
    ...TimePickerLocale,
  },
}

// All settings at:
export default locale
