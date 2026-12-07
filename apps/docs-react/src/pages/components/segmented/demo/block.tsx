import React from 'react';
import { Segmented } from '@w-sue/design-web-react';

const Demo: React.FC = () => (
  <Segmented<string | number> options={[123, 456, 'longtext-longtext-longtext-longtext']} block />
);

export default Demo;
