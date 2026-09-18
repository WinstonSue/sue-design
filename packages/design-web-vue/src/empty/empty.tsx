import { Inbox } from '@lucide/vue'
import { defineComponent } from 'vue'
import { SueIcon } from '../_util/icon'
import useLocale from '../locale/useLocale.ts'

const Empty = defineComponent(
  () => {
    const [locale] = useLocale('Empty')
    return () => (
      <SueIcon
        icon={Inbox}
        size={64}
        strokeWidth={1.5}
        role="img"
        aria-hidden={false}
        aria-label={locale.value?.description || 'Empty'}
      />
    )
  },
  {
    name: 'EmptyImage',
  },
)

export default Empty
