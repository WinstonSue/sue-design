import React from 'react';
import type { TimePickerProps } from '@w-sue/design-web-react';
import { TimePicker } from '@w-sue/design-web-react';

const onChange: TimePickerProps['onChange'] = (time, timeString) => {
  console.log(time, timeString);
};

const App: React.FC = () => <TimePicker onChange={onChange} needConfirm />;

export default App;
