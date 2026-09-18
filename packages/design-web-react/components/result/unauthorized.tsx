import { ShieldAlert } from 'lucide-react';
import * as React from 'react';

import { SueIcon } from '../_util/icon';

const Unauthorized: React.FC = () => (
  <SueIcon
    icon={ShieldAlert}
    size={72}
    strokeWidth={1.5}
    role="img"
    aria-hidden={false}
    aria-label="Unauthorized"
  />
);

export default Unauthorized;
