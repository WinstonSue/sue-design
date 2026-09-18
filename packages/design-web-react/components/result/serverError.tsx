import { ServerCrash } from 'lucide-react';
import * as React from 'react';

import { SueIcon } from '../_util/icon';

const ServerError: React.FC = () => (
  <SueIcon
    icon={ServerCrash}
    size={72}
    strokeWidth={1.5}
    role="img"
    aria-hidden={false}
    aria-label="Server Error"
  />
);

export default ServerError;
