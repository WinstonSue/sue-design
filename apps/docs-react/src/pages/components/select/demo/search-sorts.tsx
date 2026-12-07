import React, { useState } from 'react';
import { Select } from '@w-sue/design-web-react';

const options = [
  { value: '1', label: 'Not Identified' },
  { value: '2', label: 'Closed' },
  { value: '3', label: 'Communicated' },
  { value: '4', label: 'Identified' },
  { value: '5', label: 'Resolved' },
  { value: '6', label: 'Cancelled' },
];

const App: React.FC = () => {
  const [value, setValue] = useState<string>();

  return (
    <Select
      showSearch={{
        optionFilterProp: 'label',
        filterSort: (optionA, optionB) =>
          (optionA?.label ?? '')
            .toString()
            .toLowerCase()
            .localeCompare((optionB?.label ?? '').toString().toLowerCase()),
      }}
      style={{ width: 200 }}
      placeholder="Search to Select"
      value={value}
      onChange={setValue}
      options={options}
    />
  );
};

export default App;
