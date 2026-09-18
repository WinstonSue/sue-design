import { FileQuestion } from 'lucide-react';
import * as React from 'react';

import { SueIcon } from '../_util/icon';

const NoFound: React.FC = () => (
  <SueIcon
    icon={FileQuestion}
    size={72}
    strokeWidth={1.5}
    role="img"
    aria-hidden={false}
    aria-label="No Found"
  />
);

export default NoFound;
