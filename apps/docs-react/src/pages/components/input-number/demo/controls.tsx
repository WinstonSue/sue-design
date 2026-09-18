import { ArrowDown, ArrowUp } from 'lucide-react'
import React from 'react';
;
import { InputNumber } from '@sue/design-web-react';

const App: React.FC = () => (
  <InputNumber controls={{ upIcon: <ArrowUp  />, downIcon: <ArrowDown  /> }} />
);

export default App;
