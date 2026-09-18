import * as React from 'react';
import { Inbox } from 'lucide-react';

import { SueIcon } from '../_util/icon';
import { useLocale } from '../locale';

const Empty: React.FC = () => {
  const [locale] = useLocale('Empty');

  return (
    <SueIcon
      icon={Inbox}
      size={64}
      strokeWidth={1.5}
      role="img"
      aria-hidden={false}
      aria-label={locale?.description || 'Empty'}
    />
  );
};

if (process.env.NODE_ENV !== 'production') {
  Empty.displayName = 'EmptyImage';
}

export default Empty;
