import type { PickerLocale } from '../generatePicker'

import CalendarLocale from '../core/locale/uz_UZ'
import TimePickerLocale from '../../time-picker/locale/uz_UZ'

// Merge into a locale object
const locale: PickerLocale = {
  lang: {
    placeholder: 'Sanani tanlang',
    yearPlaceholder: 'Yilni tanlang',
    quarterPlaceholder: 'Chorakni tanlang',
    monthPlaceholder: 'Oyni tanlang',
    weekPlaceholder: 'Haftani tanlang',
    rangePlaceholder: ['Boshlanish sanasi', 'Tugallanish sanasi'],
    rangeYearPlaceholder: ['Boshlanish yili', 'Tugallanish yili'],
    rangeMonthPlaceholder: ['Boshlanish oyi', 'Tugallanish oyi'],
    rangeWeekPlaceholder: ['Boshlanish haftasi', 'Tugallanish haftasi'],
    ...CalendarLocale,
  },
  timePickerLocale: {
    ...TimePickerLocale,
  },
}

// All settings at:

export default locale
