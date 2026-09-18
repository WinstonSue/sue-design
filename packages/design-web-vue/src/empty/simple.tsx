import { Inbox } from '@lucide/vue'
import { defineComponent } from 'vue'
import { SueIcon } from '../_util/icon'
import useLocale from '../locale/useLocale.ts'

const Simple = defineComponent(
  () => {
    const [locale] = useLocale('Empty')
    return () => (
      <SueIcon
        icon={Inbox}
        size={40}
        strokeWidth={1.5}
        role="img"
        aria-hidden={false}
        aria-label={locale.value?.description || 'Empty'}
      />
    )
  },
  {
    name: 'SimpleImage',
  },
)

export default Simple
