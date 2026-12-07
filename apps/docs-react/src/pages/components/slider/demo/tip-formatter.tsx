import React from 'react';
import type { SliderSingleProps } from '@w-sue/design-web-react';
import { Slider } from '@w-sue/design-web-react';

const formatter: NonNullable<SliderSingleProps['tooltip']>['formatter'] = (value) => `${value}%`;

const App: React.FC = () => (
  <>
    <Slider tooltip={{ formatter }} />
    <Slider tooltip={{ formatter: null }} />
  </>
);

export default App;
